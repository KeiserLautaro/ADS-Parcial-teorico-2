import zlib
import re
import json

def extract_pdf_lines(pdf_path):
    with open(pdf_path, 'rb') as f:
        data = f.read()

    # Parse CMaps
    cmaps = {}
    for font_id, cmap_obj in [(4, 1892), (5, 1896), (8, 1900), (101, 1904)]:
        m = re.search(rb'%d\s+0\s+obj([\s\S]*?)endobj' % cmap_obj, data)
        if not m:
            continue
        sm = re.search(rb'stream\r?\n([\s\S]*?)\r?\nendstream', m.group(1))
        dec = zlib.decompress(sm.group(1)).decode('latin1')
        char_map = {}
        for line in dec.splitlines():
            line = line.strip()
            m_char = re.match(r'<([0-9A-Fa-f]+)>\s+<([0-9A-Fa-f]+)>', line)
            if m_char:
                char_map[int(m_char.group(1), 16)] = chr(int(m_char.group(2), 16))
            m_range = re.match(r'<([0-9A-Fa-f]+)>\s+<([0-9A-Fa-f]+)>\s+<([0-9A-Fa-f]+)>', line)
            if m_range:
                for cid in range(int(m_range.group(1), 16), int(m_range.group(2), 16) + 1):
                    char_map[cid] = chr(int(m_range.group(3), 16) + (cid - int(m_range.group(1), 16)))
        cmaps[font_id] = char_map

    page_objs = []
    for m in re.finditer(rb'(\d+)\s+0\s+obj\s*<<[^\>]*?/Type\s*/Page\b([\s\S]*?)endobj', data):
        obj_num = int(m.group(1))
        body = m.group(2)
        m_contents = re.search(rb'/Contents\s+(\d+)\s+0\s+R', body)
        if m_contents:
            contents_id = int(m_contents.group(1))
            page_objs.append((obj_num, contents_id))

    all_lines = []
    for p_idx, (p_num, c_num) in enumerate(page_objs):
        m = re.search(rb'%d\s+0\s+obj([\s\S]*?)endobj' % c_num, data)
        sm = re.search(rb'stream\r?\n([\s\S]*?)\r?\nendstream', m.group(1))
        s = zlib.decompress(sm.group(1)).decode('latin1')
        
        q_blocks = re.findall(r'q([\s\S]*?)Q', s)
        for qb in q_blocks:
            m_cm = re.search(r'([-\d\.]+)\s+([-\d\.]+)\s+([-\d\.]+)\s+([-\d\.]+)\s+([-\d\.]+)\s+([-\d\.]+)\s+cm', qb)
            if not m_cm:
                continue
            y_pos = float(m_cm.group(6))
            if y_pos == 0:
                continue
            
            text_pieces = []
            current_font = 4
            for bt in re.findall(r'BT([\s\S]*?)ET', qb):
                m_f = re.search(r'/F(\d+)', bt)
                if m_f:
                    current_font = int(m_f.group(1))
                for hex_str in re.findall(r'<([0-9A-Fa-f]+)>\s*Tj', bt):
                    chars = ''.join(cmaps[current_font].get(int(hex_str[i:i+4], 16), '') for i in range(0, len(hex_str), 4))
                    text_pieces.append(chars)
            line_text = ''.join(text_pieces).strip()
            if line_text:
                all_lines.append(line_text)

    return all_lines

if __name__ == '__main__':
    lines = extract_pdf_lines('Preguntas 2do Parcial.pdf')
    print(f'Total lines extracted: {len(lines)}')
    with open('extracted_raw_lines.txt', 'w', encoding='utf-8') as f:
        for l in lines:
            f.write(l + '\n')
    print('Saved to extracted_raw_lines.txt')
