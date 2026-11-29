Actúa como un desarrollador frontend senior y diseñador UI/UX. Necesito que crees una aplicación web de evaluación tipo cuestionario interactivo, altamente optimizada, fluida, moderna y con un diseño **exclusivamente en Modo Oscuro (Dark Mode)** (paleta de colores con fondos oscuros profundos como `#0f172a` o `#121212`, tarjetas con elevación sutil, buen contraste tipográfico y acentos visuales agradables).

### Restricciones de Entorno e Instalación
- **No instales ninguna biblioteca externa ni dependencias raras** (nada de `npm install`, paquetes extra, frameworks pesados ni librerías de terceros). Usa únicamente herramientas/comandos estándar disponibles en el sistema o el entorno ya existente y genera HTML5 semántico, CSS nativo (variables CSS o estilos limpios) y JavaScript vanilla puro, sin dependencias externas en tiempo de ejecución.

### 1. Extracción y Procesamiento de Datos (Fuente: `Preguntas 2do Parcial.pdf`)
Localiza y lee el archivo **`Preguntas 2do Parcial.pdf`** ubicado en la carpeta del proyecto. Extrae las **278 preguntas** completas y todas sus opciones de respuesta para guardarlas de forma estructurada (por ejemplo, en un archivo `questions.json` o `questions.js` modular).
Al procesar el texto del PDF, aplica estrictamente estas reglas de limpieza:
- **Elimina la numeración:** Borra cualquier número, letra o viñeta inicial de las preguntas y respuestas (ej. elimina `"1."`, `"2)"`, `"Pregunta 1:"`, `"a)"`, etc.). Deja únicamente el texto limpio.
- **Identifica y limpia las respuestas correctas:** Las respuestas correctas están marcadas con la etiqueta `"(correctas)"` (o variaciones similares como `(correcta)`). Usa esta marca para definir internamente qué opciones son correctas en la lógica del programa, pero **elimina por completo la palabra `"(correctas)"`** del texto visible en la interfaz.
- **Clasificación automática de tipo de pregunta:** 
  - Si la pregunta tiene **1 sola respuesta correcta**, configúrala como selección única (renderizada con botones de radio / **círculos**).
  - Si la pregunta tiene **2 o más respuestas correctas**, configúrala como selección múltiple (renderizada con checkboxes / **cuadrados**).
- **Validación de integridad y conteo:** Genera y ejecuta un script rápido de verificación que cuente el total de preguntas extraídas y compruebe que el dataset contenga exactamente las **278 preguntas** sin omisiones ni truncamientos, validando además que cada pregunta tenga al menos una respuesta marcada como correcta antes de construir la interfaz final.

### 2. Flujo y Funcionalidades de la Aplicación
1. **Pantalla de Inicio (Start Screen):**
   - Muestra un título atractivo para la evaluación, una breve descripción (indicando que contiene las 278 preguntas y que no hay límite de tiempo) y un botón principal de **"Comenzar Evaluación"**.
2. **Aleatorización (Shuffle):**
   - Cada vez que el usuario inicie o reinicie el cuestionario, aplica un algoritmo de mezcla aleatoria (como Fisher-Yates) para **desordenar el orden de todas las 278 preguntas**, asegurando que en cada inicio aparezcan en posiciones aleatorias distintas.
3. **Interfaz del Cuestionario:**
   - **Sin límite de tiempo:** El usuario avanza a su propio ritmo.
   - Muestra una barra de progreso visual y un contador actual (ej. *Pregunta 14 de 278*), independiente de la numeración original del PDF.
   - Diferencia visualmente de forma clara las preguntas de **opción única (círculos)** de las de **opción múltiple (cuadrados)**, añadiendo una pequeña etiqueta sutil si es necesario (ej. *"Selecciona una opción"* vs *"Selecciona todas las que correspondan"*).
   - Permite navegar entre preguntas (Anterior / Siguiente) o saltar a preguntas específicas con una interfaz ágil y sin recargas ni retrasos.
4. **Pantalla de Resultados y Revisión:**
   - Al finalizar, muestra el puntaje total obtenido, el porcentaje de aciertos y un desglose claro para revisar en qué preguntas acertó y en cuáles falló.
   - Incluye un botón de **"Volver a intentar"** que reinicie la evaluación barajando nuevamente todas las preguntas desde cero.

### 3. Requisitos Técnicos y Optimización
- Dado el volumen de **278 preguntas**, prioriza el rendimiento: carga perezosa o renderizado eficiente de una pregunta a la vez en el DOM para garantizar 60fps constantes y cero lag.
- Utiliza HTML5 semántico, CSS nativo moderno y JavaScript vanilla limpio/modular.
- Haz que toda la tarjeta de cada opción de respuesta sea clicable (no solo el círculo o el cuadrado), con estados `hover` y `selected` bien definidos.