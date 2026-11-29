import zlib
import re
import json

def generate_questions():
    with open('extracted_raw_lines.txt', 'r', encoding='utf-8') as f:
        lines = [line.strip() for line in f if line.strip()]

    q_indices = []
    for idx, l in enumerate(lines):
        m = re.match(r'^(\d+)\.\s*(.*)', l)
        if m:
            q_indices.append((int(m.group(1)), idx))

    parsed_questions = []

    for i in range(len(q_indices)):
        q_num, start_idx = q_indices[i]
        end_idx = q_indices[i+1][1] if i + 1 < len(q_indices) else len(lines)
        q_lines = lines[start_idx:end_idx]
        
        # 1. Clean question prompt
        prompt_raw = q_lines[0]
        prompt_text = re.sub(r'^\d+\.\s*', '', prompt_raw).strip()
        
        # Check if subsequent lines are continuation of prompt (not bulleted)
        opt_raw_lines = []
        idx = 1
        while idx < len(q_lines):
            l = q_lines[idx]
            if not (l.startswith('●') or l.startswith('○')):
                prompt_text += ' ' + l.strip()
                idx += 1
            else:
                break
                
        # Check for intermediate headers like '● Ubicaciones en el diagrama:'
        while idx < len(q_lines):
            l = q_lines[idx]
            if l.startswith('●') and not re.search(r'\(correctas?\)', l, re.IGNORECASE) and idx + 1 < len(q_lines) and q_lines[idx+1].startswith('○'):
                sub_header = re.sub(r'^[●○]\s*', '', l).strip()
                prompt_text += f' ({sub_header})'
                idx += 1
            else:
                opt_raw_lines.append(l)
                idx += 1
                
        # Process options
        options = []
        for opt_raw in opt_raw_lines:
            # Check if correct
            is_correct = bool(re.search(r'\(correctas?\)', opt_raw, re.IGNORECASE))
            
            # Clean text
            opt_text = opt_raw
            # detect letter if needed
            m_letter = re.match(r'^[●○\-\*]\s*([a-zA-Z0-9])[\.\)]\s*', opt_text)
            letter_char = m_letter.group(1).upper() if m_letter else None

            # remove bullet
            opt_text = re.sub(r'^[●○\-\*]\s*', '', opt_text)
            # remove 'Respuesta:\s*'
            opt_text = re.sub(r'^Respuesta:\s*', '', opt_text, flags=re.IGNORECASE)
            # remove 'a.\s*', 'b)\s*', etc.
            opt_text = re.sub(r'^[a-z0-9][\.\)]\s*', '', opt_text, flags=re.IGNORECASE)
            # remove (correcta) / (correctas)
            opt_text = re.sub(r'\s*\((?:correcta|correctas)\)', '', opt_text, flags=re.IGNORECASE)
            opt_text = opt_text.strip()
            
            # If removing the letter made it completely empty (e.g. was just '● a.' or '● c. (correcta)')
            if not opt_text and letter_char:
                opt_text = f"Opción {letter_char}"
            
            options.append({
                'text': opt_text,
                'isCorrect': is_correct
            })
            
        correct_count = sum(1 for o in options if o['isCorrect'])
        q_type = 'single' if correct_count <= 1 else 'multiple'
        
        parsed_questions.append({
            'id': q_num,
            'question': prompt_text,
            'type': q_type,
            'correctCount': correct_count,
            'options': options
        })

    return parsed_questions

def verify_and_save():
    questions = generate_questions()
    print(f"Total questions extracted: {len(questions)}")
    assert len(questions) == 278, f"Expected 278, got {len(questions)}"
    
    single_count = 0
    multi_count = 0
    for q in questions:
        qid = q['id']
        assert q['correctCount'] >= 1, f"Question {qid} has 0 correct answers!"
        assert len(q['options']) >= 1, f"Question {qid} has no options!"
        assert len(q['question']) > 0, f"Question {qid} has empty prompt!"
        if q['type'] == 'single':
            single_count += 1
            assert q['correctCount'] == 1, f"Question {qid} marked single but has {q['correctCount']} correct!"
        else:
            multi_count += 1
            assert q['correctCount'] >= 2, f"Question {qid} marked multiple but has {q['correctCount']} correct!"
            
        for o in q['options']:
            assert len(o['text']) > 0, f"Question {qid} has empty option text!"
            assert '(correcta' not in o['text'].lower(), f"Question {qid} has uncleaned (correcta) in option: {o['text']}"

    print(f"Verification Successful!")
    print(f"- Single choice questions (1 correct): {single_count}")
    print(f"- Multiple choice questions (2+ correct): {multi_count}")
    print(f"- Total verified questions: {len(questions)}")
    
    # Save as JSON
    with open('questions.json', 'w', encoding='utf-8') as f:
        json.dump(questions, f, ensure_ascii=False, indent=2)
    print("Saved questions.json successfully.")

    # Also save as JS file with global / ES export so it works immediately without any fetch / CORS / server requirements if opened via file:// or http://!
    with open('questions.js', 'w', encoding='utf-8') as f:
        f.write("// Dataset de 278 preguntas para el cuestionario interactivo\n")
        f.write("const QUESTIONS_DATA = ")
        json.dump(questions, f, ensure_ascii=False, indent=2)
        f.write(";\n")
        f.write("if (typeof module !== 'undefined' && module.exports) { module.exports = QUESTIONS_DATA; }\n")
    print("Saved questions.js successfully.")

if __name__ == '__main__':
    verify_and_save()
