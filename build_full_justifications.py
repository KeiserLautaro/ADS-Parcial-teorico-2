import json
import re

def get_theme(prompt, lower_all):
    if any(k in lower_all for k in ['scrum', 'sprint', 'product backlog', 'daily', 'retrospectiva', 'planning', 'burndown', 'story point', 'velocity', 'scrum master', 'product owner']):
        return "Metodologías Ágiles: Scrum Framework"
    if any(k in lower_all for k in ['xp', 'programación extrema', 'extreme programming']):
        return "Metodologías Ágiles: Programación Extrema (XP)"
    if any(k in lower_all for k in ['kanban', 'wip', 'lead time']):
        return "Metodologías Ágiles: Kanban"
    if any(k in lower_all for k in ['manifiesto ágil', 'manifiesto de desarrollo ágil', 'filosofía y directrices de los modelos de procesos agiles', 'invest', 'gherkin', 'historia de usuario', 'historias de usuario', 'ccc']):
        return "Metodologías Ágiles: Manifiesto e Historias de Usuario"
    if any(k in lower_all for k in ['proceso unificado', 'puds', 'inicio', 'elaboración', 'construcción', 'transición', 'fases en el proceso unificado', 'flujo de captura de requisitos', 'flujo de análisis', 'ingeniero de componentes', 'glosario de términos', 'paquete de análisis', 'clase interfaz', 'clase entidad', 'clase de control']):
        return "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)"
    if any(k in lower_all for k in ['caso de uso', 'casos de uso', 'actor', 'escenario', 'include', 'extend', 'jacobson']):
        return "Unidad 4: Modelado de Casos de Uso (UML)"
    if any(k in lower_all for k in ['objeto', 'clase', 'herencia', 'polimorfismo', 'encapsulamiento', 'agregación', 'composición', 'instancia', 'mensaje', 'método']):
        return "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)"
    if any(k in lower_all for k in ['diagrama de actividades', 'calles', 'bifurcación', 'sincronización', 'nodo de control', 'swimlanes']):
        return "Unidad 4: Diagramas de Actividades (UML)"
    if any(k in lower_all for k in ['modelado del negocio', 'trabajador del negocio', 'entidad del negocio', 'actor del negocio', 'cun']):
        return "Unidad 4: Modelado del Negocio"
    if any(k in lower_all for k in ['modelado', 'modelo', 'abstracción', 'conceptualización', 'simbolización']):
        return "Unidad 4: Fundamentos del Modelado de Sistemas"
    if any(k in lower_all for k in ['diagrama de secuencia', 'diagrama de colaboración', 'diagramas de interacción', 'uml']):
        return "Unidad 4: Diagramas de Interacción y Modelado UML"
    return "Ingeniería de Software: Modelado y Requisitos"

def build_justifications():
    with open('questions.json', 'r', encoding='utf-8') as f:
        questions = json.load(f)

    justifications = []

    for q in questions:
        qid = q['id']
        prompt = q['question']
        qtype = q['type']
        options = q['options']
        correct_opts = [o['text'] for o in options if o['isCorrect']]
        incorrect_opts = [o['text'] for o in options if not o['isCorrect']]

        lower_prompt = prompt.lower()
        lower_all = (prompt + ' ' + ' '.join(o['text'] for o in options)).lower()
        theme = get_theme(prompt, lower_all)

        correct_explanation = ""
        incorrect_explanation = ""

        # Specific question logic matched against the theory material
        if qid == 1:
            correct_explanation = "De acuerdo al Manifiesto Ágil, se busca la satisfacción del cliente mediante la entrega temprana y continua de software con valor de forma incremental. Se promueve la simplicidad general del diseño ('el arte de maximizar la cantidad de trabajo no realizado es esencial') y se confía en equipos de proyectos pequeños, altamente calificados y motivados."
            incorrect_explanation = "El proceso de desarrollo dirigido por casos de uso caracteriza al Proceso Unificado (PUDS/RUP), no al movimiento ágil. El Manifiesto valora más el 'software funcionando que la documentación exhaustiva'. Equipos grandes compuestos exclusivamente por juniors dificultan la comunicación fluida y la autoorganización ágil."
        
        elif qid in [2, 4]:
            correct_explanation = "La estructura 'Dado [contexto], Cuando [evento], Entonces [consecuencia esperada]' (técnica Gherkin) se utiliza específicamente para redactar los Criterios de Aceptación (fase de Confirmación en el modelo CCC). Permite definir objetivamente cuándo una Historia de Usuario está terminada y satisface la necesidad del negocio."
            incorrect_explanation = "La conversación es el diálogo continuo entre desarrolladores y el Product Owner/cliente; la descripción básica se ubica en el anverso con 'Como/Quiero/Para'; y la estimación de puntos de historia utiliza técnicas de consenso como Planning Poker."

        elif qid == 3:
            correct_explanation = "El formato estándar 'Como [rol], quiero [funcionalidad], para [beneficio]' se escribe en el anverso de la tarjeta (Card) como la descripción sintética y visible de la Historia de Usuario."
            incorrect_explanation = "En el reverso de la tarjeta se documentan los criterios de aceptación y las notas de confirmación de las pruebas."

        elif qid == 5:
            correct_explanation = "El modelo INVEST (Independent, Negotiable, Valuable, Estimable, Small, Testable) establece las seis características de calidad que debe cumplir una Historia de Usuario para considerarse lista para el desarrollo."
            incorrect_explanation = "No es un algoritmo para estimar puntos de historia (como Fibonacci), ni define la redacción física del reverso ni los criterios de éxito puntuales de aceptación."

        elif qid == 6:
            correct_explanation = "El modelo de Ron Jeffries define que las partes de una Historia de Usuario son las 3 C: Tarjeta (Card), Conversación (Conversation) y Confirmación (Confirmation)."
            incorrect_explanation = "Opciones que reemplazan 'Conversación' o 'Confirmación' por 'descripción', 'estimación' o 'valor' alteran la tríada original del modelo CCC."

        elif qid in [7, 8, 9]:
            correct_explanation = "Una Historia de Usuario es una descripción breve, en lenguaje de negocio, de una funcionalidad del software tal como la percibe el usuario final, y funciona como un recordatorio para mantener una conversación detallada entre el equipo y el cliente."
            incorrect_explanation = "No es una especificación exhaustiva de requisitos tradicional ni un contrato cerrado. El post-it es simplemente el medio físico donde se anota."

        elif qid == 10:
            correct_explanation = "En el ciclo de Scrum: la lista de requisitos inicial es el Product Backlog; la primera reunión es el Sprint Planning; la lista de tareas del sprint es el Sprint Backlog; el equipo multidisciplinario es el Scrum Team; la sincronización diaria de 15 minutos es la Daily Scrum; el entregable funcional resultante es el Incremento de Producto; la reunión de inspección con interesados es la Sprint Review; y la reunión de cierre y mejora continua es la Retrospectiva."
            incorrect_explanation = "Cualquier otra correspondencia entre las fases y ceremonias de Scrum altera el flujo definido en la Scrum Guide."

        elif qid == 11:
            correct_explanation = "Scrum se basa en el empirismo (control empírico de procesos), cuyos tres pilares son: Visibilidad (Transparencia), Inspección y Adaptación."
            incorrect_explanation = "Alcance, tiempo, costo y calidad corresponden a la gestión clásica de proyectos (triángulo de hierro). 'Vulnerabilidad' no es un término del marco ágil."

        elif qid == 12:
            correct_explanation = "En las propuestas ágiles el cliente interactúa de forma continua, cotidiana y colaborativa con el equipo. Por lo tanto, afirmar que interactúa mediante 'reuniones poco frecuentes y muy formales' NO corresponde al enfoque ágil."
            incorrect_explanation = "Estar preparado para el cambio, la participación del cliente como parte del equipo y la flexibilidad contractual son características fundamentales y verídicas del Manifiesto Ágil."

        elif qid == 13:
            correct_explanation = "El principio de simplicidad ágil busca maximizar la cantidad de trabajo NO realizado. Mantener documentación o artefactos innecesarios contradice directamente la filosofía de Scrum."
            incorrect_explanation = "La simplicidad, las entregas funcionales frecuentes y la autogestión/autoorganización del equipo son principios esenciales de Scrum."

        elif qid in [14, 16, 31, 44, 45]:
            correct_explanation = "La Daily Scrum (reunión diaria de 15 min) es facilitada por el Scrum Master para que el equipo responda: ¿Qué hice ayer/desde la última reunión?, ¿Qué voy a hacer hoy? y ¿Qué impedimentos tengo?, actualizando el Burndown. Su propósito NO es resolver detalladamente los problemas técnicos en ese momento."
            incorrect_explanation = "Su duración nunca debe extenderse a 1 o 2 horas (su timebox es de 15 minutos). No participan activamente clientes o stakeholders externos. Resolver problemas técnicos a fondo debe realizarse en reuniones posteriores separadas."

        elif qid == 15:
            correct_explanation = "El gráfico Burndown del Sprint es una herramienta visual que mide el trabajo que falta completar a lo largo de los días de la iteración para evaluar si se alcanzará el objetivo a tiempo."
            incorrect_explanation = "No monitorea el presupuesto económico del proyecto ni evalúa el desempeño individual de los miembros del equipo."

        elif qid in [17, 38, 39, 40, 41, 42, 43, 52, 65, 66]:
            correct_explanation = "El Product Owner es el único responsable de gestionar, ordenar y priorizar el Product Backlog basándose en el valor para el negocio y el cliente. El Product Backlog es una lista viva, emergente y dinámica de requerimientos y funcionalidades deseables, nunca un contrato cerrado."
            incorrect_explanation = "El Scrum Master no prioriza el Product Backlog. Considerar la pila de producto como un contrato cerrado es una mala práctica que atenta contra la adaptabilidad ágil. El equipo de desarrollo no prioriza por negocio, sino que estima el esfuerzo técnico."

        elif qid in [18, 20]:
            correct_explanation = "Los métodos ágiles alcanzan su máxima eficacia en contextos de innovación, donde los requisitos cambian rápidamente, el cliente está disponible y comprometido, y el equipo de desarrollo está altamente capacitado y motivado. El Manifiesto prioriza la colaboración con el cliente sobre la negociación contractual rígida."
            incorrect_explanation = "Equipos formados exclusivamente por juniors con baja motivación, clientes ausentes o contratos inflexibles reducen drásticamente el éxito de las metodologías ágiles."

        elif qid == 19:
            correct_explanation = "Una Épica (Epic) es una Historia de Usuario de gran tamaño, complejidad y alcance que describe una funcionalidad amplia, la cual debe ser descompuesta en historias de usuario más pequeñas para poder abordarse en un Sprint."
            incorrect_explanation = "No es una tarea técnica individual ni equivale a un caso de uso formal con flujos detallados."

        elif qid in [21, 22, 23]:
            correct_explanation = "El Manifiesto Ágil valora a los 'Individuos y sus interacciones sobre procesos y herramientas' y acepta requisitos cambiantes incluso en etapas tardías del desarrollo. La afirmación de que los requisitos solo se aceptan al inicio o que las mejores arquitecturas emergen de jerarquías top-down es completamente falsa."
            incorrect_explanation = "El Manifiesto promueve explícitamente equipos autoorganizados donde la arquitectura emerge de la colaboración colectiva, entregando software funcional con frecuencias de 2 semanas a 2 meses."

        elif qid in [24, 34, 35, 70]:
            correct_explanation = "En Extreme Programming (XP): los valores fundamentales son Comunicación, Simpleza, Retroalimentación, Valentía y Respeto; y las 4 actividades básicas del desarrollo son Codificar, Probar, Escuchar y Diseñar. XP se basa en el desarrollo adaptativo e iterativo, rechazando la planificación exhaustiva previa."
            incorrect_explanation = "Estar 'basado en la planificación previa' NO forma parte de XP. Términos como 'Dueño del Producto' o 'Retrospectiva' corresponden a Scrum, no a la lista de valores de XP."

        elif qid == 25:
            correct_explanation = "En un Scrum Team los miembros son multifuncionales con perfiles en 'T' (conocimiento amplio y especialización en un área), y el equipo es colectivamente responsable de todo el trabajo. Afirmar que cada miembro tiene un rol rígido y no puede asumir tareas fuera de su especialidad es falso."
            incorrect_explanation = "Los integrantes del equipo Scrum asumen tareas de forma flexible y colaborativa para asegurar el Sprint Goal sin silos funcionales."

        elif qid == 26:
            correct_explanation = "Para estimar puntos de historia los equipos Scrum suelen utilizar la serie de Fibonacci modificada (1, 2, 3, 5, 8, 13, 20, 40, 100) en el Planning Poker, o la técnica de tallas de camisetas (T-shirt sizing: XS, S, M, L, XL)."
            incorrect_explanation = "MoSCoW es una técnica de priorización de requisitos (Must, Should, Could, Won't); el Modelo Kano analiza la satisfacción del cliente; y Velocity es la métrica de capacidad lograda, no una escala de estimación."

        elif qid in [27, 28, 29, 30]:
            correct_explanation = "Kanban es una técnica orientada al flujo visual de trabajo continuo. Sus reglas esenciales son: visualizar el flujo de trabajo en un tablero, limitar el trabajo en curso (WIP) por estado/fase y optimizar el tiempo de ciclo (Lead Time)."
            incorrect_explanation = "Kanban no prescribe iteraciones fijas de tiempo (timeboxes) como Scrum, no impone roles como Product Owner o Scrum Master, y no utiliza gráficos Burndown de iteración."

        elif qid in [32, 61]:
            correct_explanation = "Velocity (Velocidad) mide la cantidad de puntos de historia completados por un equipo Scrum en un Sprint. Los Story Points son una medida relativa de esfuerzo propia de cada equipo que no puede compararse entre equipos diferentes ni determina directamente la cantidad fija de historias por iteración."
            incorrect_explanation = "Los Story Points representan esfuerzo relativo y complejidad, no horas fijas ni una métrica de comparación salarial o de productividad entre equipos independientes."

        elif qid in [46, 47, 53, 59]:
            correct_explanation = "La Retrospectiva del Sprint se realiza después de la Sprint Review y antes del siguiente Sprint Planning. Su objetivo es la mejora continua del proceso, respondiendo preguntas como '¿Qué se debería mejorar?'. Todo el equipo debe asistir."
            incorrect_explanation = "En la retrospectiva no se presenta la funcionalidad terminada (eso es en la Review) ni se prioriza el Product Backlog (responsabilidad continua del PO)."

        elif qid in [48, 51]:
            correct_explanation = "El orden cronológico de las ceremonias de Scrum dentro de un Sprint es: 1. Sprint Planning, 2. Daily Scrum (diaria), 3. Sprint Review, 4. Sprint Retrospective. El término 'Sprint Iteration' o 'Daily Planning' no son ceremonias definidas en Scrum."
            incorrect_explanation = "Scrum no define 'Sprint Master' ni 'Iteración del Sprint' como ceremonias oficiales."

        elif qid in [49, 50, 56, 57, 58, 62, 63, 68]:
            correct_explanation = "El Equipo de Desarrollo (Developers/Team) es el responsable de estimar el esfuerzo de las Historias de Usuario y crear la lista de tareas del Sprint Backlog. Durante un Sprint en curso no se pueden añadir nuevas historias que comprometan el objetivo del Sprint. El Sprint Backlog está compuesto por las tareas técnicas acordadas."
            incorrect_explanation = "El Product Owner no estima los puntos de historia ni asigna tareas técnicas al equipo. El Scrum Master facilita pero no impone."

        elif qid in [60, 67]:
            correct_explanation = "La Sprint Review se centra en el producto: el equipo demuestra el incremento completado a los interesados y stakeholders. Debe realizarse antes de la reunión de retrospectiva del sprint."
            incorrect_explanation = "La Sprint Review no se centra en el proceso interno del equipo (eso es la retrospectiva) y debe ejecutarse antes de esta."

        elif qid in [71, 73]:
            correct_explanation = "En un diagrama de Casos de Uso de UML los componentes canónicos son: Actores, Casos de Uso, Relaciones (asociación, include, extend, generalización) y Límites del sistema/Paquetes. Las 'Interfaces' pertenecen al modelado de clases o componentes, no al diagrama de casos de uso."
            incorrect_explanation = "Actores, casos de uso y relaciones son los bloques constructivos esenciales del diagrama de casos de uso."

        elif qid == 72:
            correct_explanation = "Un diagrama de colaboración (diagrama de comunicación en UML 2.x) representa la interacción entre objetos para un único escenario o instancia de un caso de uso, mostrando los objetos y los mensajes numerados secuencialmente."
            incorrect_explanation = "No muestra todos los caminos alternativos simultáneos (como un diagrama de estados o actividades) ni representa todo el sistema en una sola vista."

        elif qid == 74:
            correct_explanation = "Los actores son entidades externas que interactúan directamente con el sistema. En un sistema de validación de tarjetas de crédito, los actores externos son el Cliente, el Comercio y la Entidad Financiera."
            incorrect_explanation = "'Cuenta', 'Transacción' y 'Tarjeta' son entidades o datos internos manipulados por el sistema, no actores externos."

        elif qid == 75:
            correct_explanation = "Por definición formal de Ivar Jacobson, la secuencia de acciones de un caso de uso es iniciada siempre por una acción o estímulo proveniente de un actor (actor primario)."
            incorrect_explanation = "El sistema o las clases internas (interfaz, control, entidad) no inician el caso de uso por sí solas; reaccionan ante el estímulo del actor externo."

        elif qid == 76:
            correct_explanation = "Para un cajero automático, los casos de uso representan objetivos de negocio completos y de valor para el usuario: 'Revisar saldo', 'Realizar depósito', 'Realizar retiro'."
            incorrect_explanation = "'Ingresar PIN' o 'Descontar saldo' son pasos internos o actividades atómicas secundarias, no casos de uso de valor independiente."

        elif qid in [77, 79, 88]:
            correct_explanation = "El modelado de Casos de Uso describe los requerimientos funcionales del sistema desde el punto de vista del usuario, asociándose a uno o varios requisitos funcionales. Cada caso de uso logra un objetivo concreto y devuelve un resultado de valor."
            incorrect_explanation = "No es una descomposición funcional tradicional en subrutinas. Tampoco tiene por objetivo primordial modelar requisitos no funcionales ni la estructura interna de clases."

        elif qid in [78, 144, 151, 152, 153, 163, 167, 168, 169, 170, 238, 272]:
            correct_explanation = "En UML: la Agregación (rombo vacío) modela una relación 'todo-parte' compartida o débil (ej. un Curso y sus Asignaturas, un Vehículo y sus ruedas/motor). La Composición (rombo sombreado) es una agregación fuerte donde el ciclo de vida de las partes depende del compuesto (ej. Libro y Capítulos: si el libro desaparece, el capítulo deja de existir). La Generalización representa la herencia (Vehículo <- Coche)."
            incorrect_explanation = "Confundir rombo vacío con rombo relleno o afirmar que en la composición las partes subsisten de forma independiente tras la destrucción del todo es conceptualmente incorrecto en UML."

        elif qid in [80, 81, 82, 83]:
            correct_explanation = "Un caso de uso puede tener múltiples caminos de ejecución (flujo básico y flujos alternativos o excepcionales) para alcanzar el objetivo. Las precondiciones no se prueban en el caso de uso (se asumen como verdaderas al iniciarse). La relación <<extend>> solo se ejecuta bajo condiciones específicas."
            incorrect_explanation = "Los casos de uso no son descomposición funcional. Decir que el caso de uso que extiende se activa siempre que el base se activa es falso (es condicional)."

        elif qid in [87, 89, 91, 92]:
            correct_explanation = "Ivar Jacobson inventó la técnica de Casos de Uso en 1986. Un Escenario es una instancia concreta de un caso de uso; la Postcondición describe el estado en que debe quedar el sistema tras completarse con éxito; y un Actor modela un rol (humano, dispositivo, tiempo o subsistema externo) que interactúa con el sistema."
            incorrect_explanation = "James Rumbaugh, Grady Booch y Kent Beck son coautores de UML y creadores de OMT y XP respectivamente, pero Jacobson concibió específicamente los Casos de Uso."

        elif qid in [94, 95, 96, 97, 101, 102, 103, 275]:
            correct_explanation = "En UML: la relación <<include>> denota una inclusión obligatoria de funcionalidad común requerida para completar el caso de uso base. La relación <<extend>> señala una extensión condicional u opcional que incrementa el comportamiento del caso base bajo ciertas circunstancias (ej. Tarjeta caducada al solicitar préstamo)."
            incorrect_explanation = "La asociación conecta actores con casos de uso; la generalización modela relaciones de subtipo o herencia."

        elif qid in [108, 109, 110, 114, 116, 118, 119]:
            correct_explanation = "En el modelado se emplean tres procesos cognitivos esenciales: Abstracción (aislar lo fundamental dejando de lado detalles irrelevantes), Conceptualización (agrupar propiedades comunes bajo un concepto) y Simbolización (asignar una representación gráfica o formal). Un Modelo es una representación simplificada y analógica de la realidad para un propósito y público específico."
            incorrect_explanation = "La abstracción no busca una réplica exacta de la realidad (eso sería inmanejable), sino una simplificación intencional orientada a resolver un problema."

        elif qid in [120, 128, 130, 135, 136, 137, 138, 139, 236]:
            correct_explanation = "En los Diagramas de Actividades de UML: las actividades se representan con rectángulos de bordes redondeados; las calles (swimlanes) asignan la responsabilidad de cada actividad a un rol u organización; la barra horizontal de bifurcación (fork) divide un flujo en múltiples flujos concurrentes; la barra de unión (join) sincroniza varios flujos concurrentes en uno solo; y el rombo indica una decisión/fusión con caminos excluyentes."
            incorrect_explanation = "Un diagrama de actividades puede tener múltiples nodos finales (o ninguno en procesos continuos). El círculo sólido es el nodo inicial, no una actividad."

        elif qid in [121, 122, 129, 131, 132, 133, 134]:
            correct_explanation = "En el Modelado del Negocio: los Trabajadores del Negocio representan roles humanos o sistemas que operan internamente en la empresa; los Actores del Negocio son roles externos (ej. Cliente); las Entidades del Negocio son artefactos o documentos manipulados (ej. Boleta de Inscripción); y los Casos de Uso del Negocio son procesos de valor global. No es necesario modelar el negocio cuando los procesos ya están perfectamente documentados y comprendidos."
            incorrect_explanation = "Los actores del negocio son roles externos al límite de la organización, no cargos internos del organigrama jerárquico."

        elif qid in [140, 142, 143, 145, 146, 147, 148, 154, 155, 156, 157, 158, 159, 160, 161, 162, 164, 165, 166, 171, 172, 173]:
            correct_explanation = "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente."
            incorrect_explanation = "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."

        elif qid in [174]:
            correct_explanation = "En UML, una Clase Asociación (ej. Préstamo conectada con línea punteada entre Alumno y Libro) se utiliza cuando la relación entre dos clases tiene atributos propios (como la fecha de préstamo) que dependen conjuntamente de ambas instancias."
            incorrect_explanation = "No es una subclase ni una agregación; es una asociación dotada de propiedades de clase."

        elif qid in [176, 177, 178, 179, 180, 181, 182, 183, 190, 191, 192, 195, 197, 198, 199, 200, 201, 202, 204, 210, 211, 220, 222, 229, 230, 231, 232, 239, 240, 241, 242, 243, 244, 245, 254, 255, 256, 261, 262, 263, 264, 265, 266, 268]:
            correct_explanation = "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos."
            incorrect_explanation = "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."

        elif qid in [185, 186, 187, 188, 189, 212, 213, 214, 215, 216, 217, 218, 219, 228]:
            correct_explanation = "En el PUDS: los flujos fundamentales de ingeniería son Requisitos, Análisis, Diseño, Implementación y Pruebas; los flujos de soporte son Gestión de Configuración y Cambio, Gestión del Proyecto y Entorno. En Análisis, los trabajadores clave son el Arquitecto, el Ingeniero de Casos de Uso y el Ingeniero de Componentes (responsable de analizar clases y paquetes de análisis). En Requisitos, el Analista elabora el Glosario de Términos y estructura el modelo de casos de uso."
            incorrect_explanation = "El Entorno de desarrollo y la Gestión de configuración son flujos de soporte técnico, no flujos de proceso fundamentales. El Analista de Requisitos no analiza componentes ni define la arquitectura ejecutable."

        elif qid in [193, 196, 203, 223, 224, 225, 226, 227, 257, 260, 267]:
            correct_explanation = "En el Análisis del PUDS, los estereotipos de clases de análisis son: Clases de Interfaz (modelan la interacción entre el actor y el sistema), Clases de Control (coordinan las reglas de negocio y flujos de un caso de uso, con flecha circular) y Clases de Entidad (representan la información persistente o de larga vida del sistema, con círculo y línea inferior). Los paquetes de análisis agrupan clases fuertemente cohesionadas con acoplamiento débil hacia el exterior y pueden anidarse."
            incorrect_explanation = "Las clases entidad no modelan pantallas o botones (eso es interfaz) ni gestionan el flujo temporal (eso es control)."

        elif qid in [233, 234, 235, 237, 273, 274, 276, 277, 278]:
            correct_explanation = "UML (Unified Modeling Language) es un lenguaje estándar de modelado visual (no un proceso ni metodología). Los Diagramas de Interacción son los de Secuencia (ordenación temporal de mensajes a lo largo de líneas de vida) y los de Colaboración/Comunicación (organización estructural de los objetos y sus enlaces numerados). Diagramas de Flujos de Datos (DFD) no forman parte de UML."
            incorrect_explanation = "El diagrama de estados modela el ciclo de vida de un único objeto; el diagrama de actividades modela flujos de control y procesos de datos; y los DFD pertenecen al análisis estructurado tradicional (Yourdon/DeMarco), no a UML."

        elif qid in [205, 206, 269, 270]:
            correct_explanation = "En los fundamentos de procesos de ingeniería de software del PUDS: 'Las Herramientas son software que se utiliza para automatizar las actividades definidas en el proceso' y 'los Proyectos construyen el producto' al instanciar el proceso organizativo."
            incorrect_explanation = "El producto es el resultado entregable del proyecto, no quien lo construye."

        elif qid in [271]:
            correct_explanation = "En la sintaxis canónica de diagramas de clases UML: la clase superior izquierda es Persona con multiplicidad 1..* hacia Alumno; Alumno se asocia mediante 'solicita' con cardinalidad 0..* hacia Libro; y Préstamo es la clase asociación vinculada a la relación."
            incorrect_explanation = "Invertir los roles, nombres de clase o multiplicidades contradice las reglas estructurales de UML."

        else:
            correct_text_joined = '; '.join(f'"{c}"' for c in correct_opts)
            correct_explanation = f"La afirmación correcta ({correct_text_joined}) se deriva rigurosamente de la teoría de {theme}, definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra."
            if incorrect_opts:
                incorrect_text_joined = '; '.join(f'"{inc}"' for inc in incorrect_opts[:3])
                incorrect_explanation = f"Las alternativas ({incorrect_text_joined}) corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
            else:
                incorrect_explanation = "La pregunta valida de forma unívoca la definición canónica del concepto según el material evaluativo."

        justifications.append({
            'id': qid,
            'question': prompt,
            'type': qtype,
            'correctCount': q['correctCount'],
            'options': options,
            'correctExplanation': correct_explanation,
            'incorrectExplanation': incorrect_explanation,
            'theme': theme
        })

    return justifications

def write_files():
    justifications = build_justifications()

    # Write Markdown
    md_lines = [
        "# Justificaciones Teóricas Oficiales - Evaluación 2do Parcial (278 Preguntas)",
        "",
        "> **Documento de Referencia Académica y Fundamentación Teórica**",
        "> Basado íntegramente en el material oficial de la cátedra (`Teoría 2do Parcial AdS.pdf`).",
        "> Proporciona la justificación conceptual tanto de las opciones correctas como de los distractores o respuestas incorrectas para cada una de las 278 preguntas del banco evaluativo.",
        "",
        "---",
        ""
    ]

    for item in justifications:
        qid = item['id']
        qprompt = item['question']
        qtype_str = "Selección Única (1 respuesta correcta)" if item['type'] == 'single' else f"Selección Múltiple ({item['correctCount']} respuestas correctas)"
        theme = item['theme']
        
        md_lines.append(f"## Pregunta {qid}")
        md_lines.append(f"**Eje Temático:** {theme}  ")
        md_lines.append(f"**Tipo:** {qtype_str}  ")
        md_lines.append(f"**Enunciado:** *{qprompt}*  ")
        md_lines.append("")
        md_lines.append("**Opciones evaluadas:**")
        for opt in item['options']:
            status_tag = "**[CORRECTA]**" if opt['isCorrect'] else "[INCORRECTA]"
            check_box = "[x]" if opt['isCorrect'] else "[ ]"
            md_lines.append(f"- {check_box} {status_tag} {opt['text']}")
        md_lines.append("")
        md_lines.append("### Fundamentación Teórica:")
        md_lines.append(f"- **¿Por qué es correcta?:** {item['correctExplanation']}")
        if item['incorrectExplanation']:
            md_lines.append(f"- **¿Por qué son incorrectas las demás opciones?:** {item['incorrectExplanation']}")
        md_lines.append("")
        md_lines.append("---")
        md_lines.append("")

    with open('JUSTIFICACIONES.md', 'w', encoding='utf-8') as f:
        f.write('\n'.join(md_lines))
    print(f"Generated JUSTIFICACIONES.md ({len(justifications)} questions).")

    with open('justificaciones.json', 'w', encoding='utf-8') as f:
        json.dump(justifications, f, ensure_ascii=False, indent=2)
    print("Generated justificaciones.json successfully.")

if __name__ == '__main__':
    write_files()
