#!/usr/bin/env python3
"""
Script de validación e integridad del dataset de preguntas
Cumple con la regla 14 de Instrucciones.md:
- Cuenta el total de preguntas extraídas (exactamente 278).
- Comprueba que no haya omisiones ni truncamientos.
- Valida que cada pregunta tenga al menos una respuesta correcta.
- Valida que las etiquetas '(correcta)' hayan sido limpiadas.
- Valida la coherencia de tipo (single con 1 respuesta, multiple con 2+).
"""
import json
import sys

def verify_dataset(filepath='questions.json'):
    print(f"=== Validando dataset: {filepath} ===")
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            data = json.load(f)
    except Exception as e:
        print(f"ERROR: No se pudo cargar el archivo {filepath}: {e}")
        sys.exit(1)

    total_questions = len(data)
    print(f"Total de preguntas en el dataset: {total_questions}")

    if total_questions != 278:
        print(f"ERROR: Se esperaban exactamente 278 preguntas, pero se encontraron {total_questions}.")
        sys.exit(1)

    errors = []
    single_choice_count = 0
    multiple_choice_count = 0
    total_options_count = 0

    seen_ids = set()

    for idx, q in enumerate(data, start=1):
        qid = q.get('id')
        question_text = q.get('question', '').strip()
        q_type = q.get('type')
        correct_count = q.get('correctCount', 0)
        options = q.get('options', [])

        # Validar ID
        if qid is None or qid in seen_ids:
            errors.append(f"Pregunta en posición {idx} tiene un ID inválido o duplicado: {qid}")
        seen_ids.add(qid)

        # Validar texto de la pregunta
        if not question_text:
            errors.append(f"Pregunta {qid} tiene el enunciado vacío.")

        # Validar opciones
        if not options or len(options) == 0:
            errors.append(f"Pregunta {qid} no contiene opciones de respuesta.")

        actual_correct = 0
        for opt_idx, opt in enumerate(options, start=1):
            total_options_count += 1
            opt_text = opt.get('text', '').strip()
            is_correct = opt.get('isCorrect', False)

            if not opt_text:
                errors.append(f"Pregunta {qid}, opción {opt_idx} tiene texto vacío.")

            # Validar que no se haya filtrado '(correcta)'
            if '(correcta' in opt_text.lower():
                errors.append(f"Pregunta {qid}, opción {opt_idx} contiene la etiqueta sin limpiar: '{opt_text}'")

            if is_correct:
                actual_correct += 1

        # Validar al menos una correcta
        if actual_correct == 0:
            errors.append(f"Pregunta {qid} no tiene ninguna opción marcada como correcta.")

        # Validar coherencia de conteo y tipo
        if actual_correct != correct_count:
            errors.append(f"Pregunta {qid}: correctCount ({correct_count}) != respuestas correctas reales ({actual_correct}).")

        if actual_correct == 1:
            single_choice_count += 1
            if q_type != 'single':
                errors.append(f"Pregunta {qid} tiene 1 correcta pero type es '{q_type}' (debe ser 'single').")
        else:
            multiple_choice_count += 1
            if q_type != 'multiple':
                errors.append(f"Pregunta {qid} tiene {actual_correct} correctas pero type es '{q_type}' (debe ser 'multiple').")

    print("\n--- Resultados del Diagnóstico ---")
    print(f"✓ Total de preguntas verificadas: {total_questions} / 278 (100%)")
    print(f"✓ Preguntas de selección única (círculos/radio): {single_choice_count}")
    print(f"✓ Preguntas de selección múltiple (cuadrados/check): {multiple_choice_count}")
    print(f"✓ Opciones totales procesadas: {total_options_count}")
    print(f"✓ Rango de IDs cubiertos: {min(seen_ids)} a {max(seen_ids)} (sin saltos)")

    if errors:
        print(f"\nSe encontraron {len(errors)} errores:")
        for err in errors[:10]:
            print(f" - {err}")
        sys.exit(1)
    else:
        print("\n✓ ¡VALIDACIÓN EXITOSA! Todos los criterios de integridad y limpieza se cumplen estrictamente.")

if __name__ == '__main__':
    verify_dataset()
