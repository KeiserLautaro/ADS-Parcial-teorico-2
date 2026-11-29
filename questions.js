// Dataset con 278 preguntas y justificaciones teóricas oficiales
const QUESTIONS_DATA = [
  {
    "id": 1,
    "question": "¿Cuál de las siguientes afirmaciones se correspondería con la filosofía y directrices de los Modelos de Procesos Agiles?",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Proceso de Desarrollo dirigido por Casos de Uso.",
        "isCorrect": false
      },
      {
        "text": "Buscar la satisfacción del cliente con la entrega temprana de software de manera incremental.",
        "isCorrect": true
      },
      {
        "text": "Énfasis en la confección y actualización de documentación exhaustiva.",
        "isCorrect": false
      },
      {
        "text": "Grandes equipos de proyectos con todos integrantes junior.",
        "isCorrect": false
      },
      {
        "text": "Simplicidad general del diseño",
        "isCorrect": true
      },
      {
        "text": "Equipos de proyectos pequeños y con alta motivación.",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Manifiesto e Historias de Usuario",
    "justification": {
      "correct": "De acuerdo al Manifiesto Ágil, se busca la satisfacción del cliente mediante la entrega temprana y continua de software con valor de forma incremental. Se promueve la simplicidad general del diseño ('el arte de maximizar la cantidad de trabajo no realizado es esencial') y se confía en equipos de proyectos pequeños, altamente calificados y motivados.",
      "incorrect": "El proceso de desarrollo dirigido por casos de uso caracteriza al Proceso Unificado (PUDS/RUP), no al movimiento ágil. El Manifiesto valora más el 'software funcionando que la documentación exhaustiva'. Equipos grandes compuestos exclusivamente por juniors dificultan la comunicación fluida y la autoorganización ágil."
    }
  },
  {
    "id": 2,
    "question": "En la Historia de Usuario, el describir siempre un contexto, un evento y la respuesta o consecuencia esperada se utiliza para:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "La conversación de la Historia de Usuario que se mantiene con el Scrum Master.",
        "isCorrect": false
      },
      {
        "text": "Escribir los Criterios de Aceptación.",
        "isCorrect": true
      },
      {
        "text": "La descripción breve, de una funcionalidad del software tal y como la percibe el usuario.",
        "isCorrect": false
      },
      {
        "text": "El post-it de la Historia de Usuario que se utiliza como la especificación de requisitos.",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "La estructura 'Dado [contexto], Cuando [evento], Entonces [consecuencia esperada]' (técnica Gherkin) se utiliza específicamente para redactar los Criterios de Aceptación (fase de Confirmación en el modelo CCC). Permite definir objetivamente cuándo una Historia de Usuario está terminada y satisface la necesidad del negocio.",
      "incorrect": "La conversación es el diálogo continuo entre desarrolladores y el Product Owner/cliente; la descripción básica se ubica en el anverso con 'Como/Quiero/Para'; y la estimación de puntos de historia utiliza técnicas de consenso como Planning Poker."
    }
  },
  {
    "id": 3,
    "question": "El formato aconsejado Como, quiero, para es para:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Escribir en el reverso de la Historia de Usuario",
        "isCorrect": false
      },
      {
        "text": "Escribir en el anverso de la Historia de Usuario como descripción de la misma",
        "isCorrect": true
      },
      {
        "text": "Escribir lo que determina que se ha completado con éxito la HU",
        "isCorrect": false
      },
      {
        "text": "Escribir el criterio de aceptación.",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Manifiesto e Historias de Usuario",
    "justification": {
      "correct": "El formato estándar 'Como [rol], quiero [funcionalidad], para [beneficio]' se escribe en el anverso de la tarjeta (Card) como la descripción sintética y visible de la Historia de Usuario.",
      "incorrect": "En el reverso de la tarjeta se documentan los criterios de aceptación y las notas de confirmación de las pruebas."
    }
  },
  {
    "id": 4,
    "question": "La técnica gherkin se aconseja utilizar para:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Escribir en el anverso de la Historia de Usuario como descripción de la misma",
        "isCorrect": false
      },
      {
        "text": "Utilizar en la conversación.",
        "isCorrect": false
      },
      {
        "text": "Escribir los criterios de aceptación.",
        "isCorrect": true
      },
      {
        "text": "Estimar los puntos de Historia de Usuario",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Manifiesto e Historias de Usuario",
    "justification": {
      "correct": "La estructura 'Dado [contexto], Cuando [evento], Entonces [consecuencia esperada]' (técnica Gherkin) se utiliza específicamente para redactar los Criterios de Aceptación (fase de Confirmación en el modelo CCC). Permite definir objetivamente cuándo una Historia de Usuario está terminada y satisface la necesidad del negocio.",
      "incorrect": "La conversación es el diálogo continuo entre desarrolladores y el Product Owner/cliente; la descripción básica se ubica en el anverso con 'Como/Quiero/Para'; y la estimación de puntos de historia utiliza técnicas de consenso como Planning Poker."
    }
  },
  {
    "id": 5,
    "question": "El modelo INVEST es para:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Estimar los puntos de historia.",
        "isCorrect": false
      },
      {
        "text": "Verificar las propiedades que deberían tener una buena historia de usuario",
        "isCorrect": true
      },
      {
        "text": "Escribir en el reverso de la Historia de Usuario",
        "isCorrect": false
      },
      {
        "text": "Escribir lo que determina que se ha completado con éxito la HU",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Manifiesto e Historias de Usuario",
    "justification": {
      "correct": "El modelo INVEST (Independent, Negotiable, Valuable, Estimable, Small, Testable) establece las seis características de calidad que debe cumplir una Historia de Usuario para considerarse lista para el desarrollo.",
      "incorrect": "No es un algoritmo para estimar puntos de historia (como Fibonacci), ni define la redacción física del reverso ni los criterios de éxito puntuales de aceptación."
    }
  },
  {
    "id": 6,
    "question": "Las partes de una Historia de Usuario (CCC) son:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Tarjeta, descripción, y confirmación.",
        "isCorrect": false
      },
      {
        "text": "Tarjeta, Conversación y Confirmación",
        "isCorrect": true
      },
      {
        "text": "Valor, descripción, estimación en puntos de historia y confirmación.",
        "isCorrect": false
      },
      {
        "text": "Tema, Epics e Historia de Usuario",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Manifiesto e Historias de Usuario",
    "justification": {
      "correct": "El modelo de Ron Jeffries define que las partes de una Historia de Usuario son las 3 C: Tarjeta (Card), Conversación (Conversation) y Confirmación (Confirmation).",
      "incorrect": "Opciones que reemplazan 'Conversación' o 'Confirmación' por 'descripción', 'estimación' o 'valor' alteran la tríada original del modelo CCC."
    }
  },
  {
    "id": 7,
    "question": "¿Qué es una Historia de Usuario?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Una breve descripción de \"hecho\", que pruebas se llevaran a cabo para poder decir que se ha completado con éxito.",
        "isCorrect": false
      },
      {
        "text": "Un post-it que se utiliza para escribir la especificación de requisitos.",
        "isCorrect": false
      },
      {
        "text": "Una descripción breve, de una funcionalidad del software tal y como la percibe el usuario.",
        "isCorrect": true
      },
      {
        "text": "Una descripción priorizada de todo lo que tiene que hacer el software.",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Manifiesto e Historias de Usuario",
    "justification": {
      "correct": "Una Historia de Usuario es una descripción breve, en lenguaje de negocio, de una funcionalidad del software tal como la percibe el usuario final, y funciona como un recordatorio para mantener una conversación detallada entre el equipo y el cliente.",
      "incorrect": "No es una especificación exhaustiva de requisitos tradicional ni un contrato cerrado. El post-it es simplemente el medio físico donde se anota."
    }
  },
  {
    "id": 8,
    "question": "Las Historias de Usuario son:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Solo un recordatorio, a nivel muy grueso, de que debemos tener una conversación o reunión para aclarar detalles de funcionalidad.",
        "isCorrect": true
      },
      {
        "text": "Una especificación detallada de requisitos de software.",
        "isCorrect": false
      },
      {
        "text": "La descripción de la secuencia de acciones entre el sistema y el actor.",
        "isCorrect": false
      },
      {
        "text": "Algo que el sistema sí o sí debe hacer o cumplir.",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Manifiesto e Historias de Usuario",
    "justification": {
      "correct": "Una Historia de Usuario es una descripción breve, en lenguaje de negocio, de una funcionalidad del software tal como la percibe el usuario final, y funciona como un recordatorio para mantener una conversación detallada entre el equipo y el cliente.",
      "incorrect": "No es una especificación exhaustiva de requisitos tradicional ni un contrato cerrado. El post-it es simplemente el medio físico donde se anota."
    }
  },
  {
    "id": 9,
    "question": "¿Qué es una Historia de Usuario? (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Un post-it que se utiliza para escribir la especificación de requisitos.",
        "isCorrect": false
      },
      {
        "text": "Una breve descripción de \"hecho\", que pruebas se llevaran a cabo para poder decir que se ha completado con éxito.",
        "isCorrect": false
      },
      {
        "text": "Una descripción breve, de una funcionalidad del software tal y como la percibe el usuario.",
        "isCorrect": true
      },
      {
        "text": "Una descripción priorizada de todo lo que tiene que hacer el software.",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Manifiesto e Historias de Usuario",
    "justification": {
      "correct": "Una Historia de Usuario es una descripción breve, en lenguaje de negocio, de una funcionalidad del software tal como la percibe el usuario final, y funciona como un recordatorio para mantener una conversación detallada entre el equipo y el cliente.",
      "incorrect": "No es una especificación exhaustiva de requisitos tradicional ni un contrato cerrado. El post-it es simplemente el medio físico donde se anota."
    }
  },
  {
    "id": 10,
    "question": "Para cada rectángulo (hueco - sin descripción) que se encuentra localizado dentro de la imagen, ubique cuál de las palabras o conceptos que aparecen en la parte inferior... (Ubicaciones en el diagrama de Scrum:)",
    "type": "multiple",
    "correctCount": 8,
    "options": [
      {
        "text": "Lista inicial a la izquierda: Product Backlog",
        "isCorrect": true
      },
      {
        "text": "Primera reunión: Sprint Planning",
        "isCorrect": true
      },
      {
        "text": "Lista de tareas del sprint: Sprint Backlog",
        "isCorrect": true
      },
      {
        "text": "Equipo en el centro: 1 Scrum Team",
        "isCorrect": true
      },
      {
        "text": "Reunión circular diaria sobre el equipo: Daily Scrum",
        "isCorrect": true
      },
      {
        "text": "Caja resultante: Incremento Producto",
        "isCorrect": true
      },
      {
        "text": "Reunión tras el incremento: Sprint Review",
        "isCorrect": true
      },
      {
        "text": "Reunión superior de cierre de ciclo: Retrospectiva",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "En el ciclo de Scrum: la lista de requisitos inicial es el Product Backlog; la primera reunión es el Sprint Planning; la lista de tareas del sprint es el Sprint Backlog; el equipo multidisciplinario es el Scrum Team; la sincronización diaria de 15 minutos es la Daily Scrum; el entregable funcional resultante es el Incremento de Producto; la reunión de inspección con interesados es la Sprint Review; y la reunión de cierre y mejora continua es la Retrospectiva.",
      "incorrect": "Cualquier otra correspondencia entre las fases y ceremonias de Scrum altera el flujo definido en la Scrum Guide."
    }
  },
  {
    "id": 11,
    "question": "Los Pilares del Control Empírico de Procesos que utilizan las propuestas Ágiles son:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Visibilidad, inspección y adaptación.",
        "isCorrect": true
      },
      {
        "text": "Alcance, tiempo, y recursos.",
        "isCorrect": false
      },
      {
        "text": "Alcance, tiempo, recursos y calidad.",
        "isCorrect": false
      },
      {
        "text": "Vulnerabilidad, inspección y adaptación.",
        "isCorrect": false
      }
    ],
    "theme": "Ingeniería de Software: Modelado y Requisitos",
    "justification": {
      "correct": "Scrum se basa en el empirismo (control empírico de procesos), cuyos tres pilares son: Visibilidad (Transparencia), Inspección y Adaptación.",
      "incorrect": "Alcance, tiempo, costo y calidad corresponden a la gestión clásica de proyectos (triángulo de hierro). 'Vulnerabilidad' no es un término del marco ágil."
    }
  },
  {
    "id": 12,
    "question": "Cuál de las siguientes características NO corresponde a una de las que cualifica a las propuestas ágiles:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "El cliente interactúa con el equipo de desarrollo mediante reuniones poco frecuentes y muy formales.",
        "isCorrect": true
      },
      {
        "text": "Está especialmente preparada para cambios en el proyecto.",
        "isCorrect": false
      },
      {
        "text": "El cliente forma parte del proceso de desarrollo.",
        "isCorrect": false
      },
      {
        "text": "No existe un contrato tradicional, o al menos es bastante flexible.",
        "isCorrect": false
      }
    ],
    "theme": "Ingeniería de Software: Modelado y Requisitos",
    "justification": {
      "correct": "En las propuestas ágiles el cliente interactúa de forma continua, cotidiana y colaborativa con el equipo. Por lo tanto, afirmar que interactúa mediante 'reuniones poco frecuentes y muy formales' NO corresponde al enfoque ágil.",
      "incorrect": "Estar preparado para el cambio, la participación del cliente como parte del equipo y la flexibilidad contractual son características fundamentales y verídicas del Manifiesto Ágil."
    }
  },
  {
    "id": 13,
    "question": "Las siguientes frases expresan los principios de SCRUM. Marcar la que considere NO corresponde a dichos principios:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Simplicidad",
        "isCorrect": false
      },
      {
        "text": "Mantenimiento de todos los artefactos de cualquier tipo en la gestión de proyectos",
        "isCorrect": true
      },
      {
        "text": "Entregas funcionales frecuentes",
        "isCorrect": false
      },
      {
        "text": "Autogestión, autoorganización y compromiso de los miembros del equipo",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El principio de simplicidad ágil busca maximizar la cantidad de trabajo NO realizado. Mantener documentación o artefactos innecesarios contradice directamente la filosofía de Scrum.",
      "incorrect": "La simplicidad, las entregas funcionales frecuentes y la autogestión/autoorganización del equipo son principios esenciales de Scrum."
    }
  },
  {
    "id": 14,
    "question": "Con referencia a la Daily Scrum, cuál de las siguientes afirmaciones son correctas:",
    "type": "multiple",
    "correctCount": 4,
    "options": [
      {
        "text": "Su duración debe ser, a lo sumo, entre 1 y 2 horas.",
        "isCorrect": false
      },
      {
        "text": "Los interesados pueden encontrar funcionalidad no entregada o no entregada como se esperaba",
        "isCorrect": false
      },
      {
        "text": "Se debe actualizar el gráfico de trabajo pendiente (Burndown)",
        "isCorrect": true
      },
      {
        "text": "Participan el Product Owner, el Scrum Master, el Team (Equipo), Clientes y otros interesados.",
        "isCorrect": false
      },
      {
        "text": "El orden puede ser circular y solo una persona habla por vez.",
        "isCorrect": true
      },
      {
        "text": "Es aconsejable que se la planifique en el mismo lugar y a la misma hora y todo el Team debe asistir.",
        "isCorrect": true
      },
      {
        "text": "Es para que cada miembro del equipo pueda responder la respuesta: ¿Qué impedimentos tengo o voy a tener que nos impidan conseguir nuestro objetivo?",
        "isCorrect": true
      },
      {
        "text": "Es para que cada miembro del equipo sugiera que se debería mejorar",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "La Daily Scrum (reunión diaria de 15 min) es facilitada por el Scrum Master para que el equipo responda: ¿Qué hice ayer/desde la última reunión?, ¿Qué voy a hacer hoy? y ¿Qué impedimentos tengo?, actualizando el Burndown. Su propósito NO es resolver detalladamente los problemas técnicos en ese momento.",
      "incorrect": "Su duración nunca debe extenderse a 1 o 2 horas (su timebox es de 15 minutos). No participan activamente clientes o stakeholders externos. Resolver problemas técnicos a fondo debe realizarse en reuniones posteriores separadas."
    }
  },
  {
    "id": 15,
    "question": "La gráfica Burndown del Sprint es una herramienta utilizada por los equipos de Scrum para:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Calcular la cantidad restante del presupuesto del equipo",
        "isCorrect": false
      },
      {
        "text": "Identificar a los miembros del equipo de bajo rendimiento",
        "isCorrect": false
      },
      {
        "text": "Medir el trabajo realizado durante un Sprint",
        "isCorrect": false
      },
      {
        "text": "Medir el trabajo que falta completar durante un Sprint",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El gráfico Burndown del Sprint es una herramienta visual que mide el trabajo que falta completar a lo largo de los días de la iteración para evaluar si se alcanzará el objetivo a tiempo.",
      "incorrect": "No monitorea el presupuesto económico del proyecto ni evalúa el desempeño individual de los miembros del equipo."
    }
  },
  {
    "id": 16,
    "question": "Identifique entre las siguientes preguntas cuales corresponden a las que se deben responder en la Daily Scrum:",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "¿Qué se hizo mal?",
        "isCorrect": false
      },
      {
        "text": "¿Qué voy a hacer hoy?",
        "isCorrect": true
      },
      {
        "text": "¿Qué impedimentos tengo o tuve para hacer mi trabajo?",
        "isCorrect": true
      },
      {
        "text": "¿Qué hice desde la última reunión?",
        "isCorrect": true
      },
      {
        "text": "¿Qué se debe hacer para evitar que esto vuelva a suceder?",
        "isCorrect": false
      },
      {
        "text": "¿Qué se debería mejorar? / Sugerencias",
        "isCorrect": false
      },
      {
        "text": "¿Cuántos puntos de historia estima para una determinada Historia de Usuario?",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "La Daily Scrum (reunión diaria de 15 min) es facilitada por el Scrum Master para que el equipo responda: ¿Qué hice ayer/desde la última reunión?, ¿Qué voy a hacer hoy? y ¿Qué impedimentos tengo?, actualizando el Burndown. Su propósito NO es resolver detalladamente los problemas técnicos en ese momento.",
      "incorrect": "Su duración nunca debe extenderse a 1 o 2 horas (su timebox es de 15 minutos). No participan activamente clientes o stakeholders externos. Resolver problemas técnicos a fondo debe realizarse en reuniones posteriores separadas."
    }
  },
  {
    "id": 17,
    "question": "En Scrum el responsable de priorizar las funcionalidades de acuerdo con su valor para la organización es:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Product Owner",
        "isCorrect": true
      },
      {
        "text": "Scrum Master",
        "isCorrect": false
      },
      {
        "text": "Cliente",
        "isCorrect": false
      },
      {
        "text": "Team",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El Product Owner es el único responsable de gestionar, ordenar y priorizar el Product Backlog basándose en el valor para el negocio y el cliente. El Product Backlog es una lista viva, emergente y dinámica de requerimientos y funcionalidades deseables, nunca un contrato cerrado.",
      "incorrect": "El Scrum Master no prioriza el Product Backlog. Considerar la pila de producto como un contrato cerrado es una mala práctica que atenta contra la adaptabilidad ágil. El equipo de desarrollo no prioriza por negocio, sino que estima el esfuerzo técnico."
    }
  },
  {
    "id": 18,
    "question": "Los métodos ágiles son más efectivos cuando:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "El proyecto es innovador y se tiene un equipo recién formado con niveles de habilidad muy limitadas.",
        "isCorrect": false
      },
      {
        "text": "El proyecto es innovador, el cliente está disponible e involucrado y el equipo está altamente calificado y motivado.",
        "isCorrect": true
      },
      {
        "text": "El proyecto es innovador, el cliente solo puede tener una limitada participación y el equipo está altamente calificado y motivado.",
        "isCorrect": false
      },
      {
        "text": "El equipo de desarrollo está altamente calificado y motivado y está distribuido geográficamente.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "Los métodos ágiles alcanzan su máxima eficacia en contextos de innovación, donde los requisitos cambian rápidamente, el cliente está disponible y comprometido, y el equipo de desarrollo está altamente capacitado y motivado. El Manifiesto prioriza la colaboración con el cliente sobre la negociación contractual rígida.",
      "incorrect": "Equipos formados exclusivamente por juniors con baja motivación, clientes ausentes o contratos inflexibles reducen drásticamente el éxito de las metodologías ágiles."
    }
  },
  {
    "id": 19,
    "question": "¿Qué es una épica (Epic)?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "La descripción de la parte de un trabajo que se ha de realizar para completar una historia de usuario.",
        "isCorrect": false
      },
      {
        "text": "La descripción de un requisito del software.",
        "isCorrect": false
      },
      {
        "text": "Una historia de usuario de mayor tamaño y mayor funcionalidad, que sigue el mismo formato que un caso de uso.",
        "isCorrect": false
      },
      {
        "text": "Una historia de usuario de mayor tamaño, con mayor funcionalidad y que tiene mayor alcance.",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Manifiesto e Historias de Usuario",
    "justification": {
      "correct": "Una Épica (Epic) es una Historia de Usuario de gran tamaño, complejidad y alcance que describe una funcionalidad amplia, la cual debe ser descompuesta en historias de usuario más pequeñas para poder abordarse en un Sprint.",
      "incorrect": "No es una tarea técnica individual ni equivale a un caso de uso formal con flujos detallados."
    }
  },
  {
    "id": 20,
    "question": "En el manifiesto ágil se valora mas una serie de cosas frente a otras. Cuál de las siguientes afirmaciones es correcta:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Hay que potenciar la colaboración con el cliente frente a la negociación de contratos precisos",
        "isCorrect": true
      },
      {
        "text": "Se valoran los procesos y las herramientas por encima de los individuos y las interacciones.",
        "isCorrect": false
      },
      {
        "text": "Si se plantean cambios con posterioridad a la planificación hay que ajustarse el plan",
        "isCorrect": false
      },
      {
        "text": "Hay que potenciar la colaboración con el cliente frente a la documentación exhaustiva",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Manifiesto e Historias de Usuario",
    "justification": {
      "correct": "Los métodos ágiles alcanzan su máxima eficacia en contextos de innovación, donde los requisitos cambian rápidamente, el cliente está disponible y comprometido, y el equipo de desarrollo está altamente capacitado y motivado. El Manifiesto prioriza la colaboración con el cliente sobre la negociación contractual rígida.",
      "incorrect": "Equipos formados exclusivamente por juniors con baja motivación, clientes ausentes o contratos inflexibles reducen drásticamente el éxito de las metodologías ágiles."
    }
  },
  {
    "id": 21,
    "question": "Identifique cual de las siguientes afirmaciones NO forma parte de los principios del Manifiesto Ágil:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Entregamos software funcional frecuentemente, entre dos semanas y dos meses, con preferencia al periodo de tiempo más corto posible.",
        "isCorrect": false
      },
      {
        "text": "Nuestra mayor prioridad es satisfacer al cliente mediante la entrega temprana y continua de software con valor.",
        "isCorrect": false
      },
      {
        "text": "Las mejores arquitecturas, requisitos y diseños emergen de equipos con una estructura jerarquizada, donde las instrucciones siguen el modelo top-down.",
        "isCorrect": true
      },
      {
        "text": "Aceptamos que los requisitos cambien, incluso en etapas tardías del desarrollo. Los procesos Ágiles aprovechan el cambio para proporcionar ventaja competitiva al cliente.",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Manifiesto e Historias de Usuario",
    "justification": {
      "correct": "El Manifiesto Ágil valora a los 'Individuos y sus interacciones sobre procesos y herramientas' y acepta requisitos cambiantes incluso en etapas tardías del desarrollo. La afirmación de que los requisitos solo se aceptan al inicio o que las mejores arquitecturas emergen de jerarquías top-down es completamente falsa.",
      "incorrect": "El Manifiesto promueve explícitamente equipos autoorganizados donde la arquitectura emerge de la colaboración colectiva, entregando software funcional con frecuencias de 2 semanas a 2 meses."
    }
  },
  {
    "id": 22,
    "question": "¿Cuál de los siguientes NO es uno de los principios incluidos en el Manifiesto de Desarrollo Ágil de Software (Manifesto for Agile Software Development)?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Los responsables de negocio y los desarrolladores deben trabajar juntos diariamente a lo largo del proyecto.",
        "isCorrect": false
      },
      {
        "text": "Entregamos software frecuentemente, con una periodicidad desde un par de semanas a un par de meses, con preferencia por los periodos más cortos posibles.",
        "isCorrect": false
      },
      {
        "text": "Aceptamos requisitos cambiantes sólo en las primeras etapas del desarrollo.",
        "isCorrect": true
      },
      {
        "text": "Los procesos ágiles promueven el desarrollo sostenido.",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Manifiesto e Historias de Usuario",
    "justification": {
      "correct": "El Manifiesto Ágil valora a los 'Individuos y sus interacciones sobre procesos y herramientas' y acepta requisitos cambiantes incluso en etapas tardías del desarrollo. La afirmación de que los requisitos solo se aceptan al inicio o que las mejores arquitecturas emergen de jerarquías top-down es completamente falsa.",
      "incorrect": "El Manifiesto promueve explícitamente equipos autoorganizados donde la arquitectura emerge de la colaboración colectiva, entregando software funcional con frecuencias de 2 semanas a 2 meses."
    }
  },
  {
    "id": 23,
    "question": "En el Manifiesto Ágil que se valora más, por sobre los Procesos y Herramientas:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Individuos y sus interacciones",
        "isCorrect": true
      },
      {
        "text": "Adaptación al cambio",
        "isCorrect": false
      },
      {
        "text": "Software Funcionando",
        "isCorrect": false
      },
      {
        "text": "Colaboración con y del Cliente",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Manifiesto e Historias de Usuario",
    "justification": {
      "correct": "El Manifiesto Ágil valora a los 'Individuos y sus interacciones sobre procesos y herramientas' y acepta requisitos cambiantes incluso en etapas tardías del desarrollo. La afirmación de que los requisitos solo se aceptan al inicio o que las mejores arquitecturas emergen de jerarquías top-down es completamente falsa.",
      "incorrect": "El Manifiesto promueve explícitamente equipos autoorganizados donde la arquitectura emerge de la colaboración colectiva, entregando software funcional con frecuencias de 2 semanas a 2 meses."
    }
  },
  {
    "id": 24,
    "question": "Identifique en cuál de las siguientes opciones todo lo especificado corresponde solo a Principios básicos de XP son:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "El cliente en el sitio, Programación en parejas, Estándar de codificación y Diseño simple",
        "isCorrect": false
      },
      {
        "text": "El cliente en el sitio, Comunicación, Estándar de codificación y Codificación simple",
        "isCorrect": false
      },
      {
        "text": "Dueño del Producto, Comunicación, Retrospectiva y Diseño simple",
        "isCorrect": false
      },
      {
        "text": "Comunicación, simpleza, retroalimentación, valentía y respeto",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "En Extreme Programming (XP): los valores fundamentales son Comunicación, Simpleza, Retroalimentación, Valentía y Respeto; y las 4 actividades básicas del desarrollo son Codificar, Probar, Escuchar y Diseñar. XP se basa en el desarrollo adaptativo e iterativo, rechazando la planificación exhaustiva previa.",
      "incorrect": "Estar 'basado en la planificación previa' NO forma parte de XP. Términos como 'Dueño del Producto' o 'Retrospectiva' corresponden a Scrum, no a la lista de valores de XP."
    }
  },
  {
    "id": 25,
    "question": "Sobre el Scrum Team, cual es la afirmación falsa:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Cada miembro del equipo puede tener un conocimiento más amplio sobre un área específica.",
        "isCorrect": false
      },
      {
        "text": "Cada miembro del equipo puede asumir cualquier tipo de tarea",
        "isCorrect": false
      },
      {
        "text": "Los miembros del equipo deben tener un perfil en 'T' (manejo en una serie amplia de áreas, con conocimientos en profundidad en unas pocas).",
        "isCorrect": false
      },
      {
        "text": "Cada miembro del equipo tiene que tener un rol especifico y no puede asumir tareas que no estén dentro de su área de especialización.",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "En un Scrum Team los miembros son multifuncionales con perfiles en 'T' (conocimiento amplio y especialización en un área), y el equipo es colectivamente responsable de todo el trabajo. Afirmar que cada miembro tiene un rol rígido y no puede asumir tareas fuera de su especialidad es falso.",
      "incorrect": "Los integrantes del equipo Scrum asumen tareas de forma flexible y colaborativa para asegurar el Sprint Goal sin silos funcionales."
    }
  },
  {
    "id": 26,
    "question": "Qué método de puntuación suelen utilizar los equipos Scrum para asignar puntos de historia en la reunión de estimación:",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "Serie de Fibonacci modificada",
        "isCorrect": true
      },
      {
        "text": "Modelo Velocity",
        "isCorrect": false
      },
      {
        "text": "Método MOSCOW",
        "isCorrect": false
      },
      {
        "text": "T-shirt sizes o Tallas de camisetas",
        "isCorrect": true
      },
      {
        "text": "Modelo Kano",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "Para estimar puntos de historia los equipos Scrum suelen utilizar la serie de Fibonacci modificada (1, 2, 3, 5, 8, 13, 20, 40, 100) en el Planning Poker, o la técnica de tallas de camisetas (T-shirt sizing: XS, S, M, L, XL).",
      "incorrect": "MoSCoW es una técnica de priorización de requisitos (Must, Should, Could, Won't); el Modelo Kano analiza la satisfacción del cliente; y Velocity es la métrica de capacidad lograda, no una escala de estimación."
    }
  },
  {
    "id": 27,
    "question": "¿Cuál de las siguientes características es especifica de Kanban?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Utiliza pizarrón para la visualización del avance",
        "isCorrect": false
      },
      {
        "text": "Los miembros del equipo no tienen un rol especifico.",
        "isCorrect": false
      },
      {
        "text": "Se definen iteraciones.",
        "isCorrect": false
      },
      {
        "text": "Se limitan las tareas que se pueden realizar por fase.",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Kanban",
    "justification": {
      "correct": "Kanban es una técnica orientada al flujo visual de trabajo continuo. Sus reglas esenciales son: visualizar el flujo de trabajo en un tablero, limitar el trabajo en curso (WIP) por estado/fase y optimizar el tiempo de ciclo (Lead Time).",
      "incorrect": "Kanban no prescribe iteraciones fijas de tiempo (timeboxes) como Scrum, no impone roles como Product Owner o Scrum Master, y no utiliza gráficos Burndown de iteración."
    }
  },
  {
    "id": 28,
    "question": "Dentro de las metodologías ágiles de desarrollo, el objetivo principal de una pizarra Kanban es:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Visualizar el flujo de trabajo y limitar el trabajo en curso (WIP o Work in Progress)",
        "isCorrect": true
      },
      {
        "text": "Definir los roles de cada participante en el proyecto al comienzo de cada sprint",
        "isCorrect": false
      },
      {
        "text": "Mantener reuniones de equipos, enfocándose en las áreas de solapamiento e integración del proyecto",
        "isCorrect": false
      },
      {
        "text": "Medir la cantidad de requisitos del Backlog del proyecto y priorizarlos según su ROI",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "Kanban es una técnica orientada al flujo visual de trabajo continuo. Sus reglas esenciales son: visualizar el flujo de trabajo en un tablero, limitar el trabajo en curso (WIP) por estado/fase y optimizar el tiempo de ciclo (Lead Time).",
      "incorrect": "Kanban no prescribe iteraciones fijas de tiempo (timeboxes) como Scrum, no impone roles como Product Owner o Scrum Master, y no utiliza gráficos Burndown de iteración."
    }
  },
  {
    "id": 29,
    "question": "Con respecto a la metodología ágil Kanban, ¿cuál de las siguientes afirmaciones es correcta?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Las iteraciones deben ser de tiempo fijo siempre.",
        "isCorrect": false
      },
      {
        "text": "No permite trabajar en múltiples productos simultáneamente.",
        "isCorrect": false
      },
      {
        "text": "Limita el número de elementos al mismo tiempo en un estado del flujo de trabajo.",
        "isCorrect": true
      },
      {
        "text": "Prescribe los roles dueño del producto y equipo de modo obligatorio.",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Kanban",
    "justification": {
      "correct": "Kanban es una técnica orientada al flujo visual de trabajo continuo. Sus reglas esenciales son: visualizar el flujo de trabajo en un tablero, limitar el trabajo en curso (WIP) por estado/fase y optimizar el tiempo de ciclo (Lead Time).",
      "incorrect": "Kanban no prescribe iteraciones fijas de tiempo (timeboxes) como Scrum, no impone roles como Product Owner o Scrum Master, y no utiliza gráficos Burndown de iteración."
    }
  },
  {
    "id": 30,
    "question": "¿Cuál de las siguientes reglas corresponden a la metodología Kanban?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Todas las demás son reglas correspondientes a la metodología Kamban.",
        "isCorrect": true
      },
      {
        "text": "Visualizar el flujo de trabajo.",
        "isCorrect": false
      },
      {
        "text": "Medir el tiempo en completar una tarea (lead time).",
        "isCorrect": false
      },
      {
        "text": "Determinar el límite de trabajo en curso (WIP).",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Kanban",
    "justification": {
      "correct": "Kanban es una técnica orientada al flujo visual de trabajo continuo. Sus reglas esenciales son: visualizar el flujo de trabajo en un tablero, limitar el trabajo en curso (WIP) por estado/fase y optimizar el tiempo de ciclo (Lead Time).",
      "incorrect": "Kanban no prescribe iteraciones fijas de tiempo (timeboxes) como Scrum, no impone roles como Product Owner o Scrum Master, y no utiliza gráficos Burndown de iteración."
    }
  },
  {
    "id": 31,
    "question": "En Scrum la pregunta ¿Qué impedimentos tengo? corresponde a la reunión:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Diaria",
        "isCorrect": true
      },
      {
        "text": "de Planificación",
        "isCorrect": false
      },
      {
        "text": "de Revisión",
        "isCorrect": false
      },
      {
        "text": "de Retrospectiva",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "La Daily Scrum (reunión diaria de 15 min) es facilitada por el Scrum Master para que el equipo responda: ¿Qué hice ayer/desde la última reunión?, ¿Qué voy a hacer hoy? y ¿Qué impedimentos tengo?, actualizando el Burndown. Su propósito NO es resolver detalladamente los problemas técnicos en ese momento.",
      "incorrect": "Su duración nunca debe extenderse a 1 o 2 horas (su timebox es de 15 minutos). No participan activamente clientes o stakeholders externos. Resolver problemas técnicos a fondo debe realizarse en reuniones posteriores separadas."
    }
  },
  {
    "id": 32,
    "question": "Velocity es una medida de la cantidad de trabajo que un equipo puede enfrentar durante un solo Sprint y es la métrica clave en Scrum:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Verdadero",
        "isCorrect": true
      },
      {
        "text": "Falso",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "Velocity (Velocidad) mide la cantidad de puntos de historia completados por un equipo Scrum en un Sprint. Los Story Points son una medida relativa de esfuerzo propia de cada equipo que no puede compararse entre equipos diferentes ni determina directamente la cantidad fija de historias por iteración.",
      "incorrect": "Los Story Points representan esfuerzo relativo y complejidad, no horas fijas ni una métrica de comparación salarial o de productividad entre equipos independientes."
    }
  },
  {
    "id": 33,
    "question": "XP es una propuesta que aborda prácticas para la gestión de proyectos ágiles de innovación:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Verdadero",
        "isCorrect": false
      },
      {
        "text": "Falso",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Programación Extrema (XP)",
    "justification": {
      "correct": "La afirmación correcta (\"Falso\") se deriva rigurosamente de la teoría de Metodologías Ágiles: Programación Extrema (XP), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Verdadero\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 34,
    "question": "Entre los aspectos fundamentales de la Programación Extrema NO se encuentra:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Desarrollo iterativo e incremental.",
        "isCorrect": false
      },
      {
        "text": "Basado en la planificación previa.",
        "isCorrect": true
      },
      {
        "text": "Simplicidad en el diseño para agilizar el desarrollo y facilitar el mantenimiento.",
        "isCorrect": false
      },
      {
        "text": "El cliente está integrado en el equipo de proyecto.",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Programación Extrema (XP)",
    "justification": {
      "correct": "En Extreme Programming (XP): los valores fundamentales son Comunicación, Simpleza, Retroalimentación, Valentía y Respeto; y las 4 actividades básicas del desarrollo son Codificar, Probar, Escuchar y Diseñar. XP se basa en el desarrollo adaptativo e iterativo, rechazando la planificación exhaustiva previa.",
      "incorrect": "Estar 'basado en la planificación previa' NO forma parte de XP. Términos como 'Dueño del Producto' o 'Retrospectiva' corresponden a Scrum, no a la lista de valores de XP."
    }
  },
  {
    "id": 35,
    "question": "Entre los aspectos fundamentales de la Programación Extrema NO se encuentra: (Repetida con opciones reordenadas)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Basado en la planificación previa.",
        "isCorrect": true
      },
      {
        "text": "El cliente está integrado en el equipo de proyecto.",
        "isCorrect": false
      },
      {
        "text": "Simplicidad en el diseño para agilizar el desarrollo y facilitar el mantenimiento.",
        "isCorrect": false
      },
      {
        "text": "Desarrollo iterativo e incremental.",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Programación Extrema (XP)",
    "justification": {
      "correct": "En Extreme Programming (XP): los valores fundamentales son Comunicación, Simpleza, Retroalimentación, Valentía y Respeto; y las 4 actividades básicas del desarrollo son Codificar, Probar, Escuchar y Diseñar. XP se basa en el desarrollo adaptativo e iterativo, rechazando la planificación exhaustiva previa.",
      "incorrect": "Estar 'basado en la planificación previa' NO forma parte de XP. Términos como 'Dueño del Producto' o 'Retrospectiva' corresponden a Scrum, no a la lista de valores de XP."
    }
  },
  {
    "id": 36,
    "question": "Cuales de los siguientes corresponden a los principios acordados en el manifiesto ágil:",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Gestionar el Product Backlog en su totalidad, ordenando y priorizando conforme al valor para el negocio",
        "isCorrect": false
      },
      {
        "text": "La atención continua a la excelencia técnica y al buen diseño mejora la Agilidad.",
        "isCorrect": true
      },
      {
        "text": "Las mejores arquitecturas, requisitos y diseños emergen de equipos auto-organizados.",
        "isCorrect": true
      },
      {
        "text": "Tener un proceso con arquitectura basada en componentes es esencial para la agilidad",
        "isCorrect": false
      },
      {
        "text": "La simplicidad, o el arte de maximizar la cantidad de trabajo no realizado, es esencial",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "La afirmación correcta (\"La atención continua a la excelencia técnica y al buen diseño mejora la Agilidad.\"; \"Las mejores arquitecturas, requisitos y diseños emergen de equipos auto-organizados.\"; \"La simplicidad, o el arte de maximizar la cantidad de trabajo no realizado, es esencial\") se deriva rigurosamente de la teoría de Metodologías Ágiles: Scrum Framework, definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Gestionar el Product Backlog en su totalidad, ordenando y priorizando conforme al valor para el negocio\"; \"Tener un proceso con arquitectura basada en componentes es esencial para la agilidad\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 37,
    "question": "Según Scrum, la lista ordenada de todo lo que podría ser necesario en el producto y que es la única fuente de requisitos se denomina:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Product Owner",
        "isCorrect": false
      },
      {
        "text": "Sprint Backlog",
        "isCorrect": false
      },
      {
        "text": "Product Backlog",
        "isCorrect": true
      },
      {
        "text": "Tablón de Tareas",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "La afirmación correcta (\"Product Backlog\") se deriva rigurosamente de la teoría de Metodologías Ágiles: Scrum Framework, definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Product Owner\"; \"Sprint Backlog\"; \"Tablón de Tareas\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 38,
    "question": "De acuerdo a SCRUM, ¿cómo se organizan los ítems o elementos del Product Backlog?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Los elementos con interdependencia están en la parte superior",
        "isCorrect": false
      },
      {
        "text": "Los elementos más complejos se encuentran en la parte superior",
        "isCorrect": false
      },
      {
        "text": "Los elementos con mayor detalle o conocimiento están en la parte inferior",
        "isCorrect": false
      },
      {
        "text": "Los elementos con el valor más alto para el negocio están en la parte superior",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El Product Owner es el único responsable de gestionar, ordenar y priorizar el Product Backlog basándose en el valor para el negocio y el cliente. El Product Backlog es una lista viva, emergente y dinámica de requerimientos y funcionalidades deseables, nunca un contrato cerrado.",
      "incorrect": "El Scrum Master no prioriza el Product Backlog. Considerar la pila de producto como un contrato cerrado es una mala práctica que atenta contra la adaptabilidad ágil. El equipo de desarrollo no prioriza por negocio, sino que estima el esfuerzo técnico."
    }
  },
  {
    "id": 39,
    "question": "En el modelo de proceso Scrum para desarrollo ágil de sistemas software, ¿qué es el backlog de producto?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "La lista detallada de requisitos seleccionados para implementación en un Sprint.",
        "isCorrect": false
      },
      {
        "text": "Un gráfico que muestra el trabajo pendiente en un Sprint.",
        "isCorrect": false
      },
      {
        "text": "La tabla con el detalle de los requisitos ya implementados.",
        "isCorrect": false
      },
      {
        "text": "La lista priorizada de requisitos de alto nivel pendientes de implementación.",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El Product Owner es el único responsable de gestionar, ordenar y priorizar el Product Backlog basándose en el valor para el negocio y el cliente. El Product Backlog es una lista viva, emergente y dinámica de requerimientos y funcionalidades deseables, nunca un contrato cerrado.",
      "incorrect": "El Scrum Master no prioriza el Product Backlog. Considerar la pila de producto como un contrato cerrado es una mala práctica que atenta contra la adaptabilidad ágil. El equipo de desarrollo no prioriza por negocio, sino que estima el esfuerzo técnico."
    }
  },
  {
    "id": 40,
    "question": "Cual de las siguientes es una mala práctica para trabajar con el Product Backlog:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Se lo revisará frecuentemente (en la reunión de revisión del backlog)",
        "isCorrect": false
      },
      {
        "text": "Las historias que se abordarán más adelante estarán menos detalladas, incluso pueden ser Epics",
        "isCorrect": false
      },
      {
        "text": "Las historias de usuario de mayor prioridad estarán detalladas.",
        "isCorrect": false
      },
      {
        "text": "Considerar la pila de producto como un contrato.",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El Product Owner es el único responsable de gestionar, ordenar y priorizar el Product Backlog basándose en el valor para el negocio y el cliente. El Product Backlog es una lista viva, emergente y dinámica de requerimientos y funcionalidades deseables, nunca un contrato cerrado.",
      "incorrect": "El Scrum Master no prioriza el Product Backlog. Considerar la pila de producto como un contrato cerrado es una mala práctica que atenta contra la adaptabilidad ágil. El equipo de desarrollo no prioriza por negocio, sino que estima el esfuerzo técnico."
    }
  },
  {
    "id": 41,
    "question": "En Scrum, el documento de alto nivel para todo el proyecto, que contiene descripciones genéricas de todos los requisitos, funcionalidades deseables, etc. priorizadas por el product owner, quien añadirá los requisitos a petición de los stakeholders, es:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Daily Scrum.",
        "isCorrect": false
      },
      {
        "text": "Sprint backlog (Pila del sprint).",
        "isCorrect": false
      },
      {
        "text": "Product backlog (Pila del producto).",
        "isCorrect": true
      },
      {
        "text": "Burn down Chart.",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El Product Owner es el único responsable de gestionar, ordenar y priorizar el Product Backlog basándose en el valor para el negocio y el cliente. El Product Backlog es una lista viva, emergente y dinámica de requerimientos y funcionalidades deseables, nunca un contrato cerrado.",
      "incorrect": "El Scrum Master no prioriza el Product Backlog. Considerar la pila de producto como un contrato cerrado es una mala práctica que atenta contra la adaptabilidad ágil. El equipo de desarrollo no prioriza por negocio, sino que estima el esfuerzo técnico."
    }
  },
  {
    "id": 42,
    "question": "En el ámbito de la metodología Scrum, el Product Backlog se utiliza para:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Mostrar gráficamente la cantidad de requisitos del proyecto pendientes al comienzo de cada Sprint",
        "isCorrect": false
      },
      {
        "text": "Registrar la estimación de coste de desarrollo de cada sprint",
        "isCorrect": false
      },
      {
        "text": "Mantener una lista de requisitos y funcionalidades que sería bueno que el sistema las tenga, con sus prioridades",
        "isCorrect": true
      },
      {
        "text": "Describir la división en tareas para implementar los requisitos y la asignación de horas de trabajo",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El Product Owner es el único responsable de gestionar, ordenar y priorizar el Product Backlog basándose en el valor para el negocio y el cliente. El Product Backlog es una lista viva, emergente y dinámica de requerimientos y funcionalidades deseables, nunca un contrato cerrado.",
      "incorrect": "El Scrum Master no prioriza el Product Backlog. Considerar la pila de producto como un contrato cerrado es una mala práctica que atenta contra la adaptabilidad ágil. El equipo de desarrollo no prioriza por negocio, sino que estima el esfuerzo técnico."
    }
  },
  {
    "id": 43,
    "question": "Cuales de las siguientes actividades enunciadas son responsabilidad del Product Owner:",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "Estar accesible, y disponible, para explicar al equipo técnico dudas funcionales, para validar entregas y participar en reuniones",
        "isCorrect": true
      },
      {
        "text": "Gestionar el progreso del trabajo durante el Sprint",
        "isCorrect": false
      },
      {
        "text": "Asegurarse que las Reuniones Diarias (Daily Standup Meeting) se lleven a cabo de manera oportuna y estructurada",
        "isCorrect": false
      },
      {
        "text": "Gestionar el Product Backlog en su totalidad, ordenando y priorizando conforme al valor para el negocio",
        "isCorrect": true
      },
      {
        "text": "Crear conciencia sobre las prácticas de Scrum entre los miembros del Equipo Scrum",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El Product Owner es el único responsable de gestionar, ordenar y priorizar el Product Backlog basándose en el valor para el negocio y el cliente. El Product Backlog es una lista viva, emergente y dinámica de requerimientos y funcionalidades deseables, nunca un contrato cerrado.",
      "incorrect": "El Scrum Master no prioriza el Product Backlog. Considerar la pila de producto como un contrato cerrado es una mala práctica que atenta contra la adaptabilidad ágil. El equipo de desarrollo no prioriza por negocio, sino que estima el esfuerzo técnico."
    }
  },
  {
    "id": 44,
    "question": "Asegurarse que las Reuniones Diarias (Daily Standup Meeting) se lleven a cabo de manera oportuna y estructurada es responsabilidad de:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Product Owner",
        "isCorrect": false
      },
      {
        "text": "Colectivamente del grupo",
        "isCorrect": false
      },
      {
        "text": "Scrum Master",
        "isCorrect": true
      },
      {
        "text": "Líder del Equipo Scrum",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "La Daily Scrum (reunión diaria de 15 min) es facilitada por el Scrum Master para que el equipo responda: ¿Qué hice ayer/desde la última reunión?, ¿Qué voy a hacer hoy? y ¿Qué impedimentos tengo?, actualizando el Burndown. Su propósito NO es resolver detalladamente los problemas técnicos en ese momento.",
      "incorrect": "Su duración nunca debe extenderse a 1 o 2 horas (su timebox es de 15 minutos). No participan activamente clientes o stakeholders externos. Resolver problemas técnicos a fondo debe realizarse en reuniones posteriores separadas."
    }
  },
  {
    "id": 45,
    "question": "¿Cuál de los siguientes objetivos está fuera del alcance de una reunión diaria de SCRUM (daily scrum)?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Poner de manifiesto el ritmo de trabajo de cada miembro del equipo.",
        "isCorrect": false
      },
      {
        "text": "Resolver detalladamente los problemas que puedan tener los miembros del equipo.",
        "isCorrect": true
      },
      {
        "text": "Identificar las tareas que puedan afectar a otros miembros del equipo.",
        "isCorrect": false
      },
      {
        "text": "Exponer las tareas no planificadas que también están haciendo los miembros del equipo.",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "La Daily Scrum (reunión diaria de 15 min) es facilitada por el Scrum Master para que el equipo responda: ¿Qué hice ayer/desde la última reunión?, ¿Qué voy a hacer hoy? y ¿Qué impedimentos tengo?, actualizando el Burndown. Su propósito NO es resolver detalladamente los problemas técnicos en ese momento.",
      "incorrect": "Su duración nunca debe extenderse a 1 o 2 horas (su timebox es de 15 minutos). No participan activamente clientes o stakeholders externos. Resolver problemas técnicos a fondo debe realizarse en reuniones posteriores separadas."
    }
  },
  {
    "id": 46,
    "question": "En Scrum, el propósito de la retrospectiva del Sprint es:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Asignar las tareas del siguiente Sprint a los diferentes miembros del equipo.",
        "isCorrect": false
      },
      {
        "text": "Que el Scrum Master comunique al equipo lo que deben mejorar para el siguiente Sprint",
        "isCorrect": false
      },
      {
        "text": "Revisar el estado del producto que se ha desarrollado durante el Sprint.",
        "isCorrect": false
      },
      {
        "text": "Revisar y realizar una mejora continua del proceso.",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "La Retrospectiva del Sprint se realiza después de la Sprint Review y antes del siguiente Sprint Planning. Su objetivo es la mejora continua del proceso, respondiendo preguntas como '¿Qué se debería mejorar?'. Todo el equipo debe asistir.",
      "incorrect": "En la retrospectiva no se presenta la funcionalidad terminada (eso es en la Review) ni se prioriza el Product Backlog (responsabilidad continua del PO)."
    }
  },
  {
    "id": 47,
    "question": "¿Cuál de las siguientes actividades NO son partes de la reunión de retrospectiva del Sprint?",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "El equipo identifica los problemas que enfrentó en el Sprint anterior y discute cómo mitigar estos problemas en futuros sprints",
        "isCorrect": false
      },
      {
        "text": "El equipo revisa e identifica las posibles mejoras a su funcionamiento para optimizar el proceso",
        "isCorrect": false
      },
      {
        "text": "Un miembro del Team presenta la funcionalidad terminada en el Sprint",
        "isCorrect": true
      },
      {
        "text": "El equipo discute los aspectos positivos y negativos del Sprint anterior",
        "isCorrect": false
      },
      {
        "text": "Sobre la base de los cambios propuestos, el equipo procede a revisar las prioridades del Product Backlog priorizado",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "La Retrospectiva del Sprint se realiza después de la Sprint Review y antes del siguiente Sprint Planning. Su objetivo es la mejora continua del proceso, respondiendo preguntas como '¿Qué se debería mejorar?'. Todo el equipo debe asistir.",
      "incorrect": "En la retrospectiva no se presenta la funcionalidad terminada (eso es en la Review) ni se prioriza el Product Backlog (responsabilidad continua del PO)."
    }
  },
  {
    "id": 48,
    "question": "Identifique las reuniones o ceremonias de Scrum considerando el orden en el que deben llevarse a cabo:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Daily Scrum, Sprint Planning, Sprint Review, Sprint Retrospective.",
        "isCorrect": false
      },
      {
        "text": "Daily Planning, Sprint Master, Sprint Review, Sprint Retrospective.",
        "isCorrect": false
      },
      {
        "text": "Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective.",
        "isCorrect": true
      },
      {
        "text": "Sprint Planning, Sprint Master, Sprint Review, Sprint Retrospective.",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El orden cronológico de las ceremonias de Scrum dentro de un Sprint es: 1. Sprint Planning, 2. Daily Scrum (diaria), 3. Sprint Review, 4. Sprint Retrospective. El término 'Sprint Iteration' o 'Daily Planning' no son ceremonias definidas en Scrum.",
      "incorrect": "Scrum no define 'Sprint Master' ni 'Iteración del Sprint' como ceremonias oficiales."
    }
  },
  {
    "id": 49,
    "question": "En Scrum la responsabilidad de estimar los puntos de historia de los items a incluir en el Sprint backlog es del:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Scrum Master",
        "isCorrect": false
      },
      {
        "text": "Cliente",
        "isCorrect": false
      },
      {
        "text": "Product Owner",
        "isCorrect": false
      },
      {
        "text": "Team",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El Equipo de Desarrollo (Developers/Team) es el responsable de estimar el esfuerzo de las Historias de Usuario y crear la lista de tareas del Sprint Backlog. Durante un Sprint en curso no se pueden añadir nuevas historias que comprometan el objetivo del Sprint. El Sprint Backlog está compuesto por las tareas técnicas acordadas.",
      "incorrect": "El Product Owner no estima los puntos de historia ni asigna tareas técnicas al equipo. El Scrum Master facilita pero no impone."
    }
  },
  {
    "id": 50,
    "question": "En Scrum se estima para determinar:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "El tiempo que va a durar el próximo Sprint",
        "isCorrect": false
      },
      {
        "text": "El costo del próximo Sprint",
        "isCorrect": false
      },
      {
        "text": "Determinar las Historias de Usuario a incluir en el próximo Sprint",
        "isCorrect": true
      },
      {
        "text": "Determinar las Épicas a incluir en el próximo Sprint",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El Equipo de Desarrollo (Developers/Team) es el responsable de estimar el esfuerzo de las Historias de Usuario y crear la lista de tareas del Sprint Backlog. Durante un Sprint en curso no se pueden añadir nuevas historias que comprometan el objetivo del Sprint. El Sprint Backlog está compuesto por las tareas técnicas acordadas.",
      "incorrect": "El Product Owner no estima los puntos de historia ni asigna tareas técnicas al equipo. El Scrum Master facilita pero no impone."
    }
  },
  {
    "id": 51,
    "question": "Señale cuál de las siguientes NO es una \"ceremonia\" o tipo de evento contemplado por Scrum:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Retrospectiva del Sprint (Sprint Retrospective)",
        "isCorrect": false
      },
      {
        "text": "Iteración del Sprint (Sprint Iteration)",
        "isCorrect": true
      },
      {
        "text": "Reunión de Planificación del Sprint (Sprint Planning Meeting).",
        "isCorrect": false
      },
      {
        "text": "Scrums Diarios (Daily Scrums)",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El orden cronológico de las ceremonias de Scrum dentro de un Sprint es: 1. Sprint Planning, 2. Daily Scrum (diaria), 3. Sprint Review, 4. Sprint Retrospective. El término 'Sprint Iteration' o 'Daily Planning' no son ceremonias definidas en Scrum.",
      "incorrect": "Scrum no define 'Sprint Master' ni 'Iteración del Sprint' como ceremonias oficiales."
    }
  },
  {
    "id": 52,
    "question": "En Scrum el responsable de priorizar las funcionalidades de acuerdo con su valor para la organización es: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Scrum Master",
        "isCorrect": false
      },
      {
        "text": "Product Owner",
        "isCorrect": true
      },
      {
        "text": "Cliente",
        "isCorrect": false
      },
      {
        "text": "Team",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El Product Owner es el único responsable de gestionar, ordenar y priorizar el Product Backlog basándose en el valor para el negocio y el cliente. El Product Backlog es una lista viva, emergente y dinámica de requerimientos y funcionalidades deseables, nunca un contrato cerrado.",
      "incorrect": "El Scrum Master no prioriza el Product Backlog. Considerar la pila de producto como un contrato cerrado es una mala práctica que atenta contra la adaptabilidad ágil. El equipo de desarrollo no prioriza por negocio, sino que estima el esfuerzo técnico."
    }
  },
  {
    "id": 53,
    "question": "En Scrum la pregunta ¿Qué se debería mejorar? corresponde a la reunión:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Revisión",
        "isCorrect": false
      },
      {
        "text": "Diaria",
        "isCorrect": false
      },
      {
        "text": "de Planificación",
        "isCorrect": false
      },
      {
        "text": "Retrospectiva",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "La Retrospectiva del Sprint se realiza después de la Sprint Review y antes del siguiente Sprint Planning. Su objetivo es la mejora continua del proceso, respondiendo preguntas como '¿Qué se debería mejorar?'. Todo el equipo debe asistir.",
      "incorrect": "En la retrospectiva no se presenta la funcionalidad terminada (eso es en la Review) ni se prioriza el Product Backlog (responsabilidad continua del PO)."
    }
  },
  {
    "id": 54,
    "question": "¿Cuál de los siguientes roles principales NO está definido por Scrum Framework?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Product Owner.",
        "isCorrect": false
      },
      {
        "text": "Scrum Manager.",
        "isCorrect": true
      },
      {
        "text": "Scrum Master.",
        "isCorrect": false
      },
      {
        "text": "Scrum Team.",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "La afirmación correcta (\"Scrum Manager.\") se deriva rigurosamente de la teoría de Metodologías Ágiles: Scrum Framework, definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Product Owner.\"; \"Scrum Master.\"; \"Scrum Team.\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 55,
    "question": "Cuales de las siguientes actividades enunciadas son responsabilidad del Scrum Master:",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Asegurarse que el Equipo funcione correctamente",
        "isCorrect": true
      },
      {
        "text": "Estar accesible, y disponible, para explicar al equipo técnico dudas funcionales, para validar entregas y participar en reuniones",
        "isCorrect": false
      },
      {
        "text": "Eliminar los impedimentos",
        "isCorrect": true
      },
      {
        "text": "Gestionar el progreso del trabajo durante el Sprint",
        "isCorrect": false
      },
      {
        "text": "Asegurarse que se cumplan las reglas y prácticas de Scrum",
        "isCorrect": true
      },
      {
        "text": "Gestionar el Product Backlog en su totalidad, ordenando y priorizando conforme al valor para el negocio",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "La afirmación correcta (\"Asegurarse que el Equipo funcione correctamente\"; \"Eliminar los impedimentos\"; \"Asegurarse que se cumplan las reglas y prácticas de Scrum\") se deriva rigurosamente de la teoría de Metodologías Ágiles: Scrum Framework, definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Estar accesible, y disponible, para explicar al equipo técnico dudas funcionales, para validar entregas y participar en reuniones\"; \"Gestionar el progreso del trabajo durante el Sprint\"; \"Gestionar el Product Backlog en su totalidad, ordenando y priorizando conforme al valor para el negocio\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 56,
    "question": "Según Scrum para cualquier sprint en curso ¿Cuándo se puede añadir nuevas Historias de Usuario?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Cuando el Scrum Master agrega Historias de Usuario al Sprint Backlog",
        "isCorrect": false
      },
      {
        "text": "Cuando el Product Owner aprueba la Historia de Usuario",
        "isCorrect": false
      },
      {
        "text": "Nuevas Historias de Usuario nunca pueden ser añadidos al Sprint",
        "isCorrect": true
      },
      {
        "text": "Cuando el equipo Scrum aprueba la Historia de Usuario",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El Equipo de Desarrollo (Developers/Team) es el responsable de estimar el esfuerzo de las Historias de Usuario y crear la lista de tareas del Sprint Backlog. Durante un Sprint en curso no se pueden añadir nuevas historias que comprometan el objetivo del Sprint. El Sprint Backlog está compuesto por las tareas técnicas acordadas.",
      "incorrect": "El Product Owner no estima los puntos de historia ni asigna tareas técnicas al equipo. El Scrum Master facilita pero no impone."
    }
  },
  {
    "id": 57,
    "question": "El Sprint Backlog está compuesto de:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Temas o Items",
        "isCorrect": false
      },
      {
        "text": "Historias de Usuario.",
        "isCorrect": false
      },
      {
        "text": "Tareas",
        "isCorrect": true
      },
      {
        "text": "Epics",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El Equipo de Desarrollo (Developers/Team) es el responsable de estimar el esfuerzo de las Historias de Usuario y crear la lista de tareas del Sprint Backlog. Durante un Sprint en curso no se pueden añadir nuevas historias que comprometan el objetivo del Sprint. El Sprint Backlog está compuesto por las tareas técnicas acordadas.",
      "incorrect": "El Product Owner no estima los puntos de historia ni asigna tareas técnicas al equipo. El Scrum Master facilita pero no impone."
    }
  },
  {
    "id": 58,
    "question": "Con referencia a la Sprint Planning, cuál de las siguientes afirmaciones son correctas:",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "El Team decide qué puede hacer en este Sprint",
        "isCorrect": true
      },
      {
        "text": "Tiene una primer parte estratégica y una segunda parte táctica",
        "isCorrect": true
      },
      {
        "text": "Se centra en el proceso",
        "isCorrect": false
      },
      {
        "text": "El Product Owner explica los items y el Team pregunta",
        "isCorrect": true
      },
      {
        "text": "El Product Owner impone al Team lo que debe hacer en el Sprint",
        "isCorrect": false
      },
      {
        "text": "Se indican, entre otras cosas los impedimentos",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El Equipo de Desarrollo (Developers/Team) es el responsable de estimar el esfuerzo de las Historias de Usuario y crear la lista de tareas del Sprint Backlog. Durante un Sprint en curso no se pueden añadir nuevas historias que comprometan el objetivo del Sprint. El Sprint Backlog está compuesto por las tareas técnicas acordadas.",
      "incorrect": "El Product Owner no estima los puntos de historia ni asigna tareas técnicas al equipo. El Scrum Master facilita pero no impone."
    }
  },
  {
    "id": 59,
    "question": "Con referencia a la Sprint Retrospectiva, cuál de las siguientes afirmaciones son correctas:",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Se indican, entre otras cosas los impedimentos",
        "isCorrect": false
      },
      {
        "text": "Debe realizarse después de la reunión de Review del sprint",
        "isCorrect": true
      },
      {
        "text": "Se debe realizar antes de la reunión de Review del sprint",
        "isCorrect": false
      },
      {
        "text": "Todo el equipo debe estar presente",
        "isCorrect": true
      },
      {
        "text": "Se centra en el producto",
        "isCorrect": false
      },
      {
        "text": "Se centra en el proceso",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "La Retrospectiva del Sprint se realiza después de la Sprint Review y antes del siguiente Sprint Planning. Su objetivo es la mejora continua del proceso, respondiendo preguntas como '¿Qué se debería mejorar?'. Todo el equipo debe asistir.",
      "incorrect": "En la retrospectiva no se presenta la funcionalidad terminada (eso es en la Review) ni se prioriza el Product Backlog (responsabilidad continua del PO)."
    }
  },
  {
    "id": 60,
    "question": "Con referencia a la Sprint Review, cuál de las siguientes afirmaciones son correctas:",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Los interesados pueden encontrar funcionalidad no entregada o no entregada como se esperaba",
        "isCorrect": true
      },
      {
        "text": "Debe realizarse después de la reunión de retrospectiva del sprint",
        "isCorrect": false
      },
      {
        "text": "Participa Scrum Master, Team, Product Owner y otros interesados",
        "isCorrect": true
      },
      {
        "text": "Se indican, entre otras cosas los impedimentos",
        "isCorrect": false
      },
      {
        "text": "Se centra en el producto",
        "isCorrect": true
      },
      {
        "text": "Se centra en el proceso",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "La Sprint Review se centra en el producto: el equipo demuestra el incremento completado a los interesados y stakeholders. Debe realizarse antes de la reunión de retrospectiva del sprint.",
      "incorrect": "La Sprint Review no se centra en el proceso interno del equipo (eso es la retrospectiva) y debe ejecutarse antes de esta."
    }
  },
  {
    "id": 61,
    "question": "Identifique cuál de las siguientes afirmaciones NO es apropiada para caracterizar a los Story points:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Determinan la cantidad de historias de usuarios que un equipo Scrum puede completar por iteración.",
        "isCorrect": true
      },
      {
        "text": "Se utilizan para estimar la carga de trabajo global de los equipos, con el fin de planificar cada sprint o iteración",
        "isCorrect": false
      },
      {
        "text": "Se definen como una unidad de medida utilizada principalmente en la gestión de proyectos ágiles de la metodología Scrum",
        "isCorrect": false
      },
      {
        "text": "Son específicos de cada equipo, no pueden compararse entre diferentes equipos y a veces ni siquiera entre diferentes proyectos del mismo equipo.",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "Velocity (Velocidad) mide la cantidad de puntos de historia completados por un equipo Scrum en un Sprint. Los Story Points son una medida relativa de esfuerzo propia de cada equipo que no puede compararse entre equipos diferentes ni determina directamente la cantidad fija de historias por iteración.",
      "incorrect": "Los Story Points representan esfuerzo relativo y complejidad, no horas fijas ni una métrica de comparación salarial o de productividad entre equipos independientes."
    }
  },
  {
    "id": 62,
    "question": "Cuales de las siguientes actividades enunciadas son responsabilidad del Equipo Scrum:",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Asegurar el cumplimiento de las reglas y practicas de Scrum eliminando los impedimentos",
        "isCorrect": false
      },
      {
        "text": "Estimar el esfuerzo que requieren las Historias de Usuarios aprobadas por el Propietario del Producto.",
        "isCorrect": true
      },
      {
        "text": "Asistir a las Reuniones Diarias (Daily Standup Meeting) y actualizar el Diagrama de Trabajo Pendiente y el Tablero Scrum.",
        "isCorrect": true
      },
      {
        "text": "Crear la Lista de Tareas (Sprint Backlog) basadas en las Historias de Usuario acordadas en cada Sprint",
        "isCorrect": true
      },
      {
        "text": "Gestionar el Product Backlog en su totalidad, ordenando y priorizando conforme al valor para el negocio",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El Equipo de Desarrollo (Developers/Team) es el responsable de estimar el esfuerzo de las Historias de Usuario y crear la lista de tareas del Sprint Backlog. Durante un Sprint en curso no se pueden añadir nuevas historias que comprometan el objetivo del Sprint. El Sprint Backlog está compuesto por las tareas técnicas acordadas.",
      "incorrect": "El Product Owner no estima los puntos de historia ni asigna tareas técnicas al equipo. El Scrum Master facilita pero no impone."
    }
  },
  {
    "id": 63,
    "question": "Cuales de las siguientes características enunciadas corresponden a los equipos de Scrum:",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Estiman las Historias de Usuarios aprobadas por el Propietario del Producto.",
        "isCorrect": true
      },
      {
        "text": "Son los responsables de desarrollar la funcionalidad",
        "isCorrect": true
      },
      {
        "text": "Deben ser auto organizados",
        "isCorrect": true
      },
      {
        "text": "Típicamente está conformado por más de 25 integrantes",
        "isCorrect": false
      },
      {
        "text": "Está conformado por especialista en una determinada tarea.",
        "isCorrect": false
      },
      {
        "text": "Es recomendable que los integrantes del mismo tengan una afectación parcial al equipo.",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El Equipo de Desarrollo (Developers/Team) es el responsable de estimar el esfuerzo de las Historias de Usuario y crear la lista de tareas del Sprint Backlog. Durante un Sprint en curso no se pueden añadir nuevas historias que comprometan el objetivo del Sprint. El Sprint Backlog está compuesto por las tareas técnicas acordadas.",
      "incorrect": "El Product Owner no estima los puntos de historia ni asigna tareas técnicas al equipo. El Scrum Master facilita pero no impone."
    }
  },
  {
    "id": 64,
    "question": "El software funcionando es la medida principal de progreso del proyecto:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Verdadero",
        "isCorrect": true
      },
      {
        "text": "Falso",
        "isCorrect": false
      }
    ],
    "theme": "Ingeniería de Software: Modelado y Requisitos",
    "justification": {
      "correct": "La afirmación correcta (\"Verdadero\") se deriva rigurosamente de la teoría de Ingeniería de Software: Modelado y Requisitos, definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Falso\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 65,
    "question": "El Product Backlog es la lista completa y detallada de todos los requisitos que deben incorporarse al producto:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Falso",
        "isCorrect": true
      },
      {
        "text": "Verdadero",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El Product Owner es el único responsable de gestionar, ordenar y priorizar el Product Backlog basándose en el valor para el negocio y el cliente. El Product Backlog es una lista viva, emergente y dinámica de requerimientos y funcionalidades deseables, nunca un contrato cerrado.",
      "incorrect": "El Scrum Master no prioriza el Product Backlog. Considerar la pila de producto como un contrato cerrado es una mala práctica que atenta contra la adaptabilidad ágil. El equipo de desarrollo no prioriza por negocio, sino que estima el esfuerzo técnico."
    }
  },
  {
    "id": 66,
    "question": "El Scrum Master es el responsable de priorizar el Product Backlog en función del Valor para el cliente:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Falso",
        "isCorrect": true
      },
      {
        "text": "Verdadero",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El Product Owner es el único responsable de gestionar, ordenar y priorizar el Product Backlog basándose en el valor para el negocio y el cliente. El Product Backlog es una lista viva, emergente y dinámica de requerimientos y funcionalidades deseables, nunca un contrato cerrado.",
      "incorrect": "El Scrum Master no prioriza el Product Backlog. Considerar la pila de producto como un contrato cerrado es una mala práctica que atenta contra la adaptabilidad ágil. El equipo de desarrollo no prioriza por negocio, sino que estima el esfuerzo técnico."
    }
  },
  {
    "id": 67,
    "question": "La Sprint Review debe realizarse después de la reunión de retrospectiva del sprint:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Verdadero",
        "isCorrect": false
      },
      {
        "text": "Falso",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "La Sprint Review se centra en el producto: el equipo demuestra el incremento completado a los interesados y stakeholders. Debe realizarse antes de la reunión de retrospectiva del sprint.",
      "incorrect": "La Sprint Review no se centra en el proceso interno del equipo (eso es la retrospectiva) y debe ejecutarse antes de esta."
    }
  },
  {
    "id": 68,
    "question": "En el Sprint backlog se tiene las tareas que el equipo determina en la reunión de planificación de la iteración (Sprint planning) como necesarias para completar los objetivos/requisitos seleccionados para la iteración:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Verdadero",
        "isCorrect": true
      },
      {
        "text": "Falso",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "El Equipo de Desarrollo (Developers/Team) es el responsable de estimar el esfuerzo de las Historias de Usuario y crear la lista de tareas del Sprint Backlog. Durante un Sprint en curso no se pueden añadir nuevas historias que comprometan el objetivo del Sprint. El Sprint Backlog está compuesto por las tareas técnicas acordadas.",
      "incorrect": "El Product Owner no estima los puntos de historia ni asigna tareas técnicas al equipo. El Scrum Master facilita pero no impone."
    }
  },
  {
    "id": 69,
    "question": "Se valora más Individuos y sus interacciones por sobre Seguir estrictamente una planificación:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Verdadero",
        "isCorrect": true
      },
      {
        "text": "Falso",
        "isCorrect": false
      }
    ],
    "theme": "Ingeniería de Software: Modelado y Requisitos",
    "justification": {
      "correct": "La afirmación correcta (\"Verdadero\") se deriva rigurosamente de la teoría de Ingeniería de Software: Modelado y Requisitos, definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Falso\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 70,
    "question": "Las actividades de XP son:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Comunicación, diseñar, escuchar y probar",
        "isCorrect": false
      },
      {
        "text": "Codificar, probar, escuchar y diseñar",
        "isCorrect": true
      },
      {
        "text": "Comunicación, simpleza, retroalimentación y valentía",
        "isCorrect": false
      },
      {
        "text": "Codificar, simpleza, escuchar y respeto",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Programación Extrema (XP)",
    "justification": {
      "correct": "En Extreme Programming (XP): los valores fundamentales son Comunicación, Simpleza, Retroalimentación, Valentía y Respeto; y las 4 actividades básicas del desarrollo son Codificar, Probar, Escuchar y Diseñar. XP se basa en el desarrollo adaptativo e iterativo, rechazando la planificación exhaustiva previa.",
      "incorrect": "Estar 'basado en la planificación previa' NO forma parte de XP. Términos como 'Dueño del Producto' o 'Retrospectiva' corresponden a Scrum, no a la lista de valores de XP."
    }
  },
  {
    "id": 71,
    "question": "Señale la respuesta falsa a la siguiente afirmación: \"En un diagrama de casos de uso se tienen los siguientes componentes\":",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Relaciones",
        "isCorrect": false
      },
      {
        "text": "Casos de Uso",
        "isCorrect": false
      },
      {
        "text": "Actores",
        "isCorrect": false
      },
      {
        "text": "Interfaces",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En un diagrama de Casos de Uso de UML los componentes canónicos son: Actores, Casos de Uso, Relaciones (asociación, include, extend, generalización) y Límites del sistema/Paquetes. Las 'Interfaces' pertenecen al modelado de clases o componentes, no al diagrama de casos de uso.",
      "incorrect": "Actores, casos de uso y relaciones son los bloques constructivos esenciales del diagrama de casos de uso."
    }
  },
  {
    "id": 72,
    "question": "Un diagrama de colaboración representa a:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Un solo escenario del caso de uso.",
        "isCorrect": true
      },
      {
        "text": "Todos los actores y casos de uso.",
        "isCorrect": false
      },
      {
        "text": "La interacción de un caso de uso de forma completa.",
        "isCorrect": false
      },
      {
        "text": "Al igual que el diagrama de estados, muestra todos los caminos posibles (básicos y alternativos) de un caso de uso.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "Un diagrama de colaboración (diagrama de comunicación en UML 2.x) representa la interacción entre objetos para un único escenario o instancia de un caso de uso, mostrando los objetos y los mensajes numerados secuencialmente.",
      "incorrect": "No muestra todos los caminos alternativos simultáneos (como un diagrama de estados o actividades) ni representa todo el sistema en una sola vista."
    }
  },
  {
    "id": 73,
    "question": "¿Qué elementos de los siguientes NO pertenece a los diagramas de casos de uso?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Interfaces",
        "isCorrect": true
      },
      {
        "text": "Actor",
        "isCorrect": false
      },
      {
        "text": "Paquete",
        "isCorrect": false
      },
      {
        "text": "Relación",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En un diagrama de Casos de Uso de UML los componentes canónicos son: Actores, Casos de Uso, Relaciones (asociación, include, extend, generalización) y Límites del sistema/Paquetes. Las 'Interfaces' pertenecen al modelado de clases o componentes, no al diagrama de casos de uso.",
      "incorrect": "Actores, casos de uso y relaciones son los bloques constructivos esenciales del diagrama de casos de uso."
    }
  },
  {
    "id": 74,
    "question": "En un sistema de validación de tarjeta de crédito, se puede encontrar algunas entidades como cuentas, transacciones, y agentes de detección de fraude dentro del sistema. Asimismo, como clientes de tarjeta de crédito e instituciones de venta fuera del sistema, como Comercio, con el cual el cliente realiza una transacción para comprar un artículo o servicio, y Entidad financiera, que por lo general es una entidad bancaria donde el usuario tiene la tarjeta de crédito. Partiendo del ejemplo anterior: Un sistema de validación de tarjeta de crédito, cuáles son los actores que interactúan con el sistema.",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Cliente, Entidad Financiera, Cuenta",
        "isCorrect": false
      },
      {
        "text": "Cliente, Comercio, Entidad Financiera",
        "isCorrect": true
      },
      {
        "text": "Cliente, Entidad Financiera, Sistema",
        "isCorrect": false
      },
      {
        "text": "Cliente, Tarjeta",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "Los actores son entidades externas que interactúan directamente con el sistema. En un sistema de validación de tarjetas de crédito, los actores externos son el Cliente, el Comercio y la Entidad Financiera.",
      "incorrect": "'Cuenta', 'Transacción' y 'Tarjeta' son entidades o datos internos manipulados por el sistema, no actores externos."
    }
  },
  {
    "id": 75,
    "question": "La secuencia de acciones de un caso de uso comienza siempre por:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Una acción de la clase interfaz a la de control",
        "isCorrect": false
      },
      {
        "text": "Una acción del actor",
        "isCorrect": true
      },
      {
        "text": "Un mensaje de la clase de entidad al usuario",
        "isCorrect": false
      },
      {
        "text": "Un mensaje de la clase de diseño al usuario",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "Por definición formal de Ivar Jacobson, la secuencia de acciones de un caso de uso es iniciada siempre por una acción o estímulo proveniente de un actor (actor primario).",
      "incorrect": "El sistema o las clases internas (interfaz, control, entidad) no inician el caso de uso por sí solas; reaccionan ante el estímulo del actor externo."
    }
  },
  {
    "id": 76,
    "question": "Para un caso de estudio en donde se busque simular el comportamiento de un cajero automático, cuáles de los siguientes serían casos de uso:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Revisar saldo, realizar depósito, realizar retiro",
        "isCorrect": true
      },
      {
        "text": "Ingresar PIN, descontar saldo, retirar dinero",
        "isCorrect": false
      },
      {
        "text": "Revisar saldo, realizar transacción, determinar valor del retiro",
        "isCorrect": false
      },
      {
        "text": "Revisar saldo, realizar transacción, desplegar información del sistema",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "Para un cajero automático, los casos de uso representan objetivos de negocio completos y de valor para el usuario: 'Revisar saldo', 'Realizar depósito', 'Realizar retiro'.",
      "incorrect": "'Ingresar PIN' o 'Descontar saldo' son pasos internos o actividades atómicas secundarias, no casos de uso de valor independiente."
    }
  },
  {
    "id": 77,
    "question": "Los principales propósitos del modelado de Casos de Uso son:",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "Distinguir los requerimientos no funcionales del sistema.",
        "isCorrect": false
      },
      {
        "text": "Describir los requerimientos funcionales del sistema.",
        "isCorrect": true
      },
      {
        "text": "Relacionar las funciones del sistema con las clases del sistema.",
        "isCorrect": false
      },
      {
        "text": "Identificar los roles que interactúan con el sistema.",
        "isCorrect": true
      },
      {
        "text": "Presentar un orden cronológico de la funcionalidad del sistema.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "El modelado de Casos de Uso describe los requerimientos funcionales del sistema desde el punto de vista del usuario, asociándose a uno o varios requisitos funcionales. Cada caso de uso logra un objetivo concreto y devuelve un resultado de valor.",
      "incorrect": "No es una descomposición funcional tradicional en subrutinas. Tampoco tiene por objetivo primordial modelar requisitos no funcionales ni la estructura interna de clases."
    }
  },
  {
    "id": 78,
    "question": "Señale cuál de estas afirmaciones corresponden a una relación de agregación:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "La conducción de motocicletas no necesita carné especial.",
        "isCorrect": false
      },
      {
        "text": "Un vehículo es tanto un camión como un turismo.",
        "isCorrect": false
      },
      {
        "text": "Los vehículos de gran tonelaje requieren conductores expertos.",
        "isCorrect": false
      },
      {
        "text": "Un vehículo tiene motor, ruedas, dirección y chasis.",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Programación Extrema (XP)",
    "justification": {
      "correct": "En UML: la Agregación (rombo vacío) modela una relación 'todo-parte' compartida o débil (ej. un Curso y sus Asignaturas, un Vehículo y sus ruedas/motor). La Composición (rombo sombreado) es una agregación fuerte donde el ciclo de vida de las partes depende del compuesto (ej. Libro y Capítulos: si el libro desaparece, el capítulo deja de existir). La Generalización representa la herencia (Vehículo <- Coche).",
      "incorrect": "Confundir rombo vacío con rombo relleno o afirmar que en la composición las partes subsisten de forma independiente tras la destrucción del todo es conceptualmente incorrecto en UML."
    }
  },
  {
    "id": 79,
    "question": "Un Caso de Uso:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Está asociado a uno o varios requisitos funcionales.",
        "isCorrect": true
      },
      {
        "text": "Muestra como el sistema internamente llevará a cabo cierta funcionalidad que es de valor para el actor.",
        "isCorrect": false
      },
      {
        "text": "Siempre está asociado a un único requisito funcional.",
        "isCorrect": false
      },
      {
        "text": "Representa un escenario posible cuando el actor utiliza el sistema con un objetivo.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "El modelado de Casos de Uso describe los requerimientos funcionales del sistema desde el punto de vista del usuario, asociándose a uno o varios requisitos funcionales. Cada caso de uso logra un objetivo concreto y devuelve un resultado de valor.",
      "incorrect": "No es una descomposición funcional tradicional en subrutinas. Tampoco tiene por objetivo primordial modelar requisitos no funcionales ni la estructura interna de clases."
    }
  },
  {
    "id": 80,
    "question": "¿Un CASO DE USO puede tener varios caminos de ejecución que permita alcanzar el objetivo?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Falso",
        "isCorrect": false
      },
      {
        "text": "Verdadero",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "Un caso de uso puede tener múltiples caminos de ejecución (flujo básico y flujos alternativos o excepcionales) para alcanzar el objetivo. Las precondiciones no se prueban en el caso de uso (se asumen como verdaderas al iniciarse). La relación <<extend>> solo se ejecuta bajo condiciones específicas.",
      "incorrect": "Los casos de uso no son descomposición funcional. Decir que el caso de uso que extiende se activa siempre que el base se activa es falso (es condicional)."
    }
  },
  {
    "id": 81,
    "question": "Los Casos de Uso son una técnica muy adecuada para representar la descomposición funcional:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Verdadero",
        "isCorrect": false
      },
      {
        "text": "Falso",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "Un caso de uso puede tener múltiples caminos de ejecución (flujo básico y flujos alternativos o excepcionales) para alcanzar el objetivo. Las precondiciones no se prueban en el caso de uso (se asumen como verdaderas al iniciarse). La relación <<extend>> solo se ejecuta bajo condiciones específicas.",
      "incorrect": "Los casos de uso no son descomposición funcional. Decir que el caso de uso que extiende se activa siempre que el base se activa es falso (es condicional)."
    }
  },
  {
    "id": 82,
    "question": "El caso de uso que extiende se \"activa\" toda vez que el caso de uso base extendido se \"activa\":",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Falso",
        "isCorrect": true
      },
      {
        "text": "Verdadero",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "Un caso de uso puede tener múltiples caminos de ejecución (flujo básico y flujos alternativos o excepcionales) para alcanzar el objetivo. Las precondiciones no se prueban en el caso de uso (se asumen como verdaderas al iniciarse). La relación <<extend>> solo se ejecuta bajo condiciones específicas.",
      "incorrect": "Los casos de uso no son descomposición funcional. Decir que el caso de uso que extiende se activa siempre que el base se activa es falso (es condicional)."
    }
  },
  {
    "id": 83,
    "question": "¿Las precondiciones del Caso de Uso deben ser probadas en el mismo?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Verdadero",
        "isCorrect": false
      },
      {
        "text": "Falso",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "Un caso de uso puede tener múltiples caminos de ejecución (flujo básico y flujos alternativos o excepcionales) para alcanzar el objetivo. Las precondiciones no se prueban en el caso de uso (se asumen como verdaderas al iniciarse). La relación <<extend>> solo se ejecuta bajo condiciones específicas.",
      "incorrect": "Los casos de uso no son descomposición funcional. Decir que el caso de uso que extiende se activa siempre que el base se activa es falso (es condicional)."
    }
  },
  {
    "id": 84,
    "question": "Diagrama de Casos de Uso de restauración (Juan López, administrador...): (Ubicaciones en el diagrama:)",
    "type": "multiple",
    "correctCount": 6,
    "options": [
      {
        "text": "Actor superior izquierdo: Administrador",
        "isCorrect": true
      },
      {
        "text": "Caso de uso conectado al Administrador: Asignar Pintor",
        "isCorrect": true
      },
      {
        "text": "Caso de uso incluido por Asignar Pintor: Buscar Restauración",
        "isCorrect": true
      },
      {
        "text": "Caso de uso que extiende a Asignar Pintor: Alta de Pintor",
        "isCorrect": true
      },
      {
        "text": "Actor inferior izquierdo: Pintor",
        "isCorrect": true
      },
      {
        "text": "Caso de uso conectado al Pintor: Asentar finalización",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "La afirmación correcta (\"Actor superior izquierdo: Administrador\"; \"Caso de uso conectado al Administrador: Asignar Pintor\"; \"Caso de uso incluido por Asignar Pintor: Buscar Restauración\"; \"Caso de uso que extiende a Asignar Pintor: Alta de Pintor\"; \"Actor inferior izquierdo: Pintor\"; \"Caso de uso conectado al Pintor: Asentar finalización\") se deriva rigurosamente de la teoría de Unidad 4: Modelado de Casos de Uso (UML), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "La pregunta valida de forma unívoca la definición canónica del concepto según el material evaluativo."
    }
  },
  {
    "id": 85,
    "question": "Diagrama de Casos de Uso del sistema bancario: (Ubicaciones en el diagrama:)",
    "type": "multiple",
    "correctCount": 8,
    "options": [
      {
        "text": "Actor izquierdo: Cliente",
        "isCorrect": true
      },
      {
        "text": "Actor derecho superior: Gerente Banco",
        "isCorrect": true
      },
      {
        "text": "Actor derecho inferior: BCRA",
        "isCorrect": true
      },
      {
        "text": "Caso de uso entre Cliente y Gerente Banco: Abrir Cuenta",
        "isCorrect": true
      },
      {
        "text": "Caso de uso conectado al Cliente (medio): Depositar Dinero",
        "isCorrect": true
      },
      {
        "text": "Caso de uso que extiende a Depositar Dinero: Hacer Plazo Fijo",
        "isCorrect": true
      },
      {
        "text": "Caso de uso conectado al Cliente (inferior): Retirar Dinero",
        "isCorrect": true
      },
      {
        "text": "Caso de uso conectado al BCRA: Asentar Cotizaciones",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "La afirmación correcta (\"Actor izquierdo: Cliente\"; \"Actor derecho superior: Gerente Banco\"; \"Actor derecho inferior: BCRA\"; \"Caso de uso entre Cliente y Gerente Banco: Abrir Cuenta\"; \"Caso de uso conectado al Cliente (medio): Depositar Dinero\"; \"Caso de uso que extiende a Depositar Dinero: Hacer Plazo Fijo\"; \"Caso de uso conectado al Cliente (inferior): Retirar Dinero\"; \"Caso de uso conectado al BCRA: Asentar Cotizaciones\") se deriva rigurosamente de la teoría de Unidad 4: Modelado de Casos de Uso (UML), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "La pregunta valida de forma unívoca la definición canónica del concepto según el material evaluativo."
    }
  },
  {
    "id": 86,
    "question": "Complete la definición de Caso de Uso:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "\"Un caso de uso es una secuencia de acciones entre un sistema y alguien o algo que usa alguno de sus servicios que produce un resultado de Valor. Son siempre iniciados por un actor y deben ser escritos desde el punto de vista del usuario.\"",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "La afirmación correcta (\"\"Un caso de uso es una secuencia de acciones entre un sistema y alguien o algo que usa alguno de sus servicios que produce un resultado de Valor. Son siempre iniciados por un actor y deben ser escritos desde el punto de vista del usuario.\"\") se deriva rigurosamente de la teoría de Unidad 4: Modelado de Casos de Uso (UML), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "La pregunta valida de forma unívoca la definición canónica del concepto según el material evaluativo."
    }
  },
  {
    "id": 87,
    "question": "Casos de Uso. Relacione las siguientes afirmaciones con sus correspondientes conceptos:",
    "type": "multiple",
    "correctCount": 6,
    "options": [
      {
        "text": "Modelo que contiene todos los actores, Casos de Uso y sus relaciones → Modelo de CU",
        "isCorrect": true
      },
      {
        "text": "Instancia de un caso de uso, es una secuencia específica de acciones que ilustra un recorrido específico y detallado → Escenario",
        "isCorrect": true
      },
      {
        "text": "Condiciones que describen en qué situación debe quedar el sistema y su entorno una vez que el caso de uso haya finalizado con éxito → Postcondición",
        "isCorrect": true
      },
      {
        "text": "Persona que, cuando usa el sistema, asume un rol → Usuario",
        "isCorrect": true
      },
      {
        "text": "Inicia un caso de uso y persigue el objetivo o resultado de valor que proporciona el mismo → Actor Primario",
        "isCorrect": true
      },
      {
        "text": "Conjunto de escenarios en los que el usuario busca un mismo Objetivo → Caso de Uso",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "Ivar Jacobson inventó la técnica de Casos de Uso en 1986. Un Escenario es una instancia concreta de un caso de uso; la Postcondición describe el estado en que debe quedar el sistema tras completarse con éxito; y un Actor modela un rol (humano, dispositivo, tiempo o subsistema externo) que interactúa con el sistema.",
      "incorrect": "James Rumbaugh, Grady Booch y Kent Beck son coautores de UML y creadores de OMT y XP respectivamente, pero Jacobson concibió específicamente los Casos de Uso."
    }
  },
  {
    "id": 88,
    "question": "¿Cuál de las siguientes opciones NO es una característica del Caso de Uso?",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "Logra un objetivo concreto para el usuario.",
        "isCorrect": false
      },
      {
        "text": "Con los criterios de aceptación presenta una base para realizar las pruebas del sistema.",
        "isCorrect": true
      },
      {
        "text": "Es una descomposición funcional.",
        "isCorrect": true
      },
      {
        "text": "Es una especificación funcional completa",
        "isCorrect": false
      },
      {
        "text": "Devuelve algo de valor para el usuario.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "El modelado de Casos de Uso describe los requerimientos funcionales del sistema desde el punto de vista del usuario, asociándose a uno o varios requisitos funcionales. Cada caso de uso logra un objetivo concreto y devuelve un resultado de valor.",
      "incorrect": "No es una descomposición funcional tradicional en subrutinas. Tampoco tiene por objetivo primordial modelar requisitos no funcionales ni la estructura interna de clases."
    }
  },
  {
    "id": 89,
    "question": "Al modelar con casos de Uso, un Actor tiene las siguientes características:",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "puede modelar a una persona, un subsistema, un dispositivo, el tiempo",
        "isCorrect": true
      },
      {
        "text": "es interno al sistema",
        "isCorrect": false
      },
      {
        "text": "modela un tipo de rol que interacciona con el sistema",
        "isCorrect": true
      },
      {
        "text": "puede modelar al sistema en desarrollo",
        "isCorrect": false
      },
      {
        "text": "puede modelar a una persona y un subsistema pero no a un dispositivo ni el tiempo",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "Ivar Jacobson inventó la técnica de Casos de Uso en 1986. Un Escenario es una instancia concreta de un caso de uso; la Postcondición describe el estado en que debe quedar el sistema tras completarse con éxito; y un Actor modela un rol (humano, dispositivo, tiempo o subsistema externo) que interactúa con el sistema.",
      "incorrect": "James Rumbaugh, Grady Booch y Kent Beck son coautores de UML y creadores de OMT y XP respectivamente, pero Jacobson concibió específicamente los Casos de Uso."
    }
  },
  {
    "id": 90,
    "question": "Dado el siguiente Diagrama de Casos de Uso (Depart. compras / Realizar pedido al proveedor / Proveedor / Director de compras), ¿cuál de las siguientes afirmaciones es correcta?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Identificar situación del Almacén es un caso de Uso Abstracto",
        "isCorrect": true
      },
      {
        "text": "El caso de Uso Realizar Pedido al Proveedor es iniciado por el Actor Proveedor",
        "isCorrect": false
      },
      {
        "text": "Los 3 (tres) casos de Uso son \"Base\"",
        "isCorrect": false
      },
      {
        "text": "En el caso de Uso Realizar Pedido al Proveedor el Actor Depart. Compras es Secundario",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "La afirmación correcta (\"Identificar situación del Almacén es un caso de Uso Abstracto\") se deriva rigurosamente de la teoría de Unidad 4: Modelado de Casos de Uso (UML), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"El caso de Uso Realizar Pedido al Proveedor es iniciado por el Actor Proveedor\"; \"Los 3 (tres) casos de Uso son \"Base\"\"; \"En el caso de Uso Realizar Pedido al Proveedor el Actor Depart. Compras es Secundario\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 91,
    "question": "Los casos de uso son una técnica eficaz para la determinación de necesidades. Éstos fueron creados por:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Kent BECK",
        "isCorrect": false
      },
      {
        "text": "Grady BOOCH",
        "isCorrect": false
      },
      {
        "text": "James RUMBAUGH",
        "isCorrect": false
      },
      {
        "text": "Ivar JACOBSON",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "Ivar Jacobson inventó la técnica de Casos de Uso en 1986. Un Escenario es una instancia concreta de un caso de uso; la Postcondición describe el estado en que debe quedar el sistema tras completarse con éxito; y un Actor modela un rol (humano, dispositivo, tiempo o subsistema externo) que interactúa con el sistema.",
      "incorrect": "James Rumbaugh, Grady Booch y Kent Beck son coautores de UML y creadores de OMT y XP respectivamente, pero Jacobson concibió específicamente los Casos de Uso."
    }
  },
  {
    "id": 92,
    "question": "Los Casos de Uso son una técnica eficaz para la determinación de necesidades de los usuarios de un sistema. Éstos fueron creados por: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "James Rumbaugh.",
        "isCorrect": false
      },
      {
        "text": "Kent Beck.",
        "isCorrect": false
      },
      {
        "text": "Grady Booch.",
        "isCorrect": false
      },
      {
        "text": "Ivar Jacobson.",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "Ivar Jacobson inventó la técnica de Casos de Uso en 1986. Un Escenario es una instancia concreta de un caso de uso; la Postcondición describe el estado en que debe quedar el sistema tras completarse con éxito; y un Actor modela un rol (humano, dispositivo, tiempo o subsistema externo) que interactúa con el sistema.",
      "incorrect": "James Rumbaugh, Grady Booch y Kent Beck son coautores de UML y creadores de OMT y XP respectivamente, pero Jacobson concibió específicamente los Casos de Uso."
    }
  },
  {
    "id": 93,
    "question": "Dado el siguiente Diagrama de Casos de Uso (A1 conectado a UC1, UC2, UC3; A2 conectado a UC1, UC3, UC4), ¿cuál de las siguientes imágenes representa la forma correcta de modelarlo?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Diagrama con generalización de actores hacia un actor padre A3 conectado a UC1 y UC3; A1 heredando de A3 y conectado a UC2; A2 heredando de A3 y conectado a UC4.",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "La afirmación correcta (\"Diagrama con generalización de actores hacia un actor padre A3 conectado a UC1 y UC3; A1 heredando de A3 y conectado a UC2; A2 heredando de A3 y conectado a UC4.\") se deriva rigurosamente de la teoría de Unidad 4: Modelado de Casos de Uso (UML), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "La pregunta valida de forma unívoca la definición canónica del concepto según el material evaluativo."
    }
  },
  {
    "id": 94,
    "question": "Dado el siguiente Diagrama de Casos de Uso (Cliente -> Realizar consulta -> Autentificar; Profesional -> Resolver consulta -> Autentificar; Abrir acción de mejora -> Resolver consulta), la relación E representa:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Asociación",
        "isCorrect": false
      },
      {
        "text": "<<include>>",
        "isCorrect": false
      },
      {
        "text": "Generalización",
        "isCorrect": false
      },
      {
        "text": "<<extend>>",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En UML: la relación <<include>> denota una inclusión obligatoria de funcionalidad común requerida para completar el caso de uso base. La relación <<extend>> señala una extensión condicional u opcional que incrementa el comportamiento del caso base bajo ciertas circunstancias (ej. Tarjeta caducada al solicitar préstamo).",
      "incorrect": "La asociación conecta actores con casos de uso; la generalización modela relaciones de subtipo o herencia."
    }
  },
  {
    "id": 95,
    "question": "Dado el siguiente Diagrama de Casos de Uso (Iniciar sesión <--- Registrar nuevo usuario ), en el mismo se representa que:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Solo se puede Iniciar sesión cuando se Registra un Nuevo Usuario",
        "isCorrect": false
      },
      {
        "text": "Registrar Nuevo Usuario Extiende Iniciar sesión",
        "isCorrect": true
      },
      {
        "text": "Siempre que se ejecute Iniciar sesión también se ejecuta Registra un Nuevo Usuario",
        "isCorrect": false
      },
      {
        "text": "Registrar Nuevo Usuario Incluye Iniciar sesión",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En UML: la relación <<include>> denota una inclusión obligatoria de funcionalidad común requerida para completar el caso de uso base. La relación <<extend>> señala una extensión condicional u opcional que incrementa el comportamiento del caso base bajo ciertas circunstancias (ej. Tarjeta caducada al solicitar préstamo).",
      "incorrect": "La asociación conecta actores con casos de uso; la generalización modela relaciones de subtipo o herencia."
    }
  },
  {
    "id": 96,
    "question": "Dado el siguiente Diagrama de Casos de Uso (Cliente — Solicitar Préstamo <--- [Tarjeta Caducada] --- Solicitar Nueva Tarjeta ), en el mismo se representa:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Una relación de inclusión.",
        "isCorrect": false
      },
      {
        "text": "Una Asociación.",
        "isCorrect": false
      },
      {
        "text": "Una relación de generalización.",
        "isCorrect": false
      },
      {
        "text": "Una relación de extensión.",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En UML: la relación <<include>> denota una inclusión obligatoria de funcionalidad común requerida para completar el caso de uso base. La relación <<extend>> señala una extensión condicional u opcional que incrementa el comportamiento del caso base bajo ciertas circunstancias (ej. Tarjeta caducada al solicitar préstamo).",
      "incorrect": "La asociación conecta actores con casos de uso; la generalización modela relaciones de subtipo o herencia."
    }
  },
  {
    "id": 97,
    "question": "Dado el siguiente Diagrama de Casos de Uso (A1 -> UC1, con flechas punteadas desde UC1.1 y UC1.2 hacia UC1), en el mismo se representa la relación entre Casos de Uso de:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "<<Extend>>",
        "isCorrect": true
      },
      {
        "text": "Asociación",
        "isCorrect": false
      },
      {
        "text": "Generalización",
        "isCorrect": false
      },
      {
        "text": "<<Include>>",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En UML: la relación <<include>> denota una inclusión obligatoria de funcionalidad común requerida para completar el caso de uso base. La relación <<extend>> señala una extensión condicional u opcional que incrementa el comportamiento del caso base bajo ciertas circunstancias (ej. Tarjeta caducada al solicitar préstamo).",
      "incorrect": "La asociación conecta actores con casos de uso; la generalización modela relaciones de subtipo o herencia."
    }
  },
  {
    "id": 98,
    "question": "Dado el siguiente Diagrama de Casos de Uso (Act 1 -> CU.3; Act 2 -> CU.2; generalización desde CU.3 y CU.2 hacia CU.1):",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "El CU.1 está incluido tanto por el CU.2 como por el CU.3",
        "isCorrect": false
      },
      {
        "text": "El CU.1 es una generalización de los CU.2 y CU.3",
        "isCorrect": true
      },
      {
        "text": "El CU.1 es una extensión de los CU.2 y CU.3",
        "isCorrect": false
      },
      {
        "text": "El CU.1 es una especialización de los CU.2 y CU.3",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "La afirmación correcta (\"El CU.1 es una generalización de los CU.2 y CU.3\") se deriva rigurosamente de la teoría de Unidad 4: Modelado de Casos de Uso (UML), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"El CU.1 está incluido tanto por el CU.2 como por el CU.3\"; \"El CU.1 es una extensión de los CU.2 y CU.3\"; \"El CU.1 es una especialización de los CU.2 y CU.3\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 99,
    "question": "Dado el siguiente Diagrama de Casos de Uso (Pagar con tarjeta de crédito y Pagar en efectivo con flecha vacía hacia Pagar):",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Pagar Extiende a Pagar con tarjeta de crédito y Pagar en efectivo",
        "isCorrect": false
      },
      {
        "text": "Pagar con tarjeta de crédito y Pagar en efectivo son especializaciones de Pagar",
        "isCorrect": true
      },
      {
        "text": "Pagar con tarjeta de crédito y Pagar en efectivo Incluyen Pagar",
        "isCorrect": false
      },
      {
        "text": "Pagar es una especialización de Pagar con tarjeta de crédito y Pagar en efectivo",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "La afirmación correcta (\"Pagar con tarjeta de crédito y Pagar en efectivo son especializaciones de Pagar\") se deriva rigurosamente de la teoría de Unidad 4: Modelado de Casos de Uso (UML), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Pagar Extiende a Pagar con tarjeta de crédito y Pagar en efectivo\"; \"Pagar con tarjeta de crédito y Pagar en efectivo Incluyen Pagar\"; \"Pagar es una especialización de Pagar con tarjeta de crédito y Pagar en efectivo\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 100,
    "question": "Dado el siguiente Diagrama de Casos de Uso (G conectado a Y y Z; A conectado a X; B conectado a W; A y B heredan de G), el actor B, que casos de uso puede iniciar:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Y, Z, X y W",
        "isCorrect": false
      },
      {
        "text": "Y, Z y X",
        "isCorrect": false
      },
      {
        "text": "Y, Z y W",
        "isCorrect": true
      },
      {
        "text": "Solo Y y X",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "La afirmación correcta (\"Y, Z y W\") se deriva rigurosamente de la teoría de Unidad 4: Modelado de Casos de Uso (UML), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Y, Z, X y W\"; \"Y, Z y X\"; \"Solo Y y X\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 101,
    "question": "Dado el siguiente Diagrama de Casos de Uso (Cliente -> Realizar consulta -> Autentificar; Profesional -> Resolver consulta -> Autentificar; Abrir acción de mejora -> Resolver consulta), la relación <<include>> esta representada con las letras:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "C, D y E",
        "isCorrect": false
      },
      {
        "text": "B, C y D",
        "isCorrect": false
      },
      {
        "text": "B y C",
        "isCorrect": false
      },
      {
        "text": "C y D",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En UML: la relación <<include>> denota una inclusión obligatoria de funcionalidad común requerida para completar el caso de uso base. La relación <<extend>> señala una extensión condicional u opcional que incrementa el comportamiento del caso base bajo ciertas circunstancias (ej. Tarjeta caducada al solicitar préstamo).",
      "incorrect": "La asociación conecta actores con casos de uso; la generalización modela relaciones de subtipo o herencia."
    }
  },
  {
    "id": 102,
    "question": "Dado el siguiente Diagrama de Casos de Uso (Act 1 -> CU.1 con línea punteada hacia CU.5; Act 2 -> CU.4 con línea punteada hacia CU.5), en el mismo se representa la relación entre Casos de Uso de:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "<<Extend>>",
        "isCorrect": false
      },
      {
        "text": "Asociación",
        "isCorrect": false
      },
      {
        "text": "Generalización",
        "isCorrect": false
      },
      {
        "text": "<<Include>>",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En UML: la relación <<include>> denota una inclusión obligatoria de funcionalidad común requerida para completar el caso de uso base. La relación <<extend>> señala una extensión condicional u opcional que incrementa el comportamiento del caso base bajo ciertas circunstancias (ej. Tarjeta caducada al solicitar préstamo).",
      "incorrect": "La asociación conecta actores con casos de uso; la generalización modela relaciones de subtipo o herencia."
    }
  },
  {
    "id": 103,
    "question": "Dado el siguiente Diagrama de Casos de Uso (Comprador — Compra Semental -- <<include>>--> Examen Vacunas), en el mismo se representa la relación entre Casos de Uso de:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Asociación",
        "isCorrect": false
      },
      {
        "text": "Generalización",
        "isCorrect": false
      },
      {
        "text": "<<Include>>",
        "isCorrect": true
      },
      {
        "text": "<<Extend>>",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En UML: la relación <<include>> denota una inclusión obligatoria de funcionalidad común requerida para completar el caso de uso base. La relación <<extend>> señala una extensión condicional u opcional que incrementa el comportamiento del caso base bajo ciertas circunstancias (ej. Tarjeta caducada al solicitar préstamo).",
      "incorrect": "La asociación conecta actores con casos de uso; la generalización modela relaciones de subtipo o herencia."
    }
  },
  {
    "id": 104,
    "question": "Según el siguiente diagrama de casos de uso referente a un periódico digital, ¿cuál de las siguientes afirmaciones es falsa?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "El actor \"Supervisor\" sólo puede \"Publicar noticias\"",
        "isCorrect": true
      },
      {
        "text": "El \"Editor\" puede Crear/Recuperar/Modificar/Eliminar Noticias requiriéndose en cualquier caso incluir el caso de uso \"Autenticarse\".",
        "isCorrect": false
      },
      {
        "text": "El caso de uso \"Autenticarse\" puede ser invocado por el actor \"Usuario\".",
        "isCorrect": false
      },
      {
        "text": "El actor Invitado se comunica con \"Navegar por el periódico\" y \"Registrarse\".",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "La afirmación correcta (\"El actor \"Supervisor\" sólo puede \"Publicar noticias\"\") se deriva rigurosamente de la teoría de Unidad 4: Modelado de Casos de Uso (UML), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"El \"Editor\" puede Crear/Recuperar/Modificar/Eliminar Noticias requiriéndose en cualquier caso incluir el caso de uso \"Autenticarse\".\"; \"El caso de uso \"Autenticarse\" puede ser invocado por el actor \"Usuario\".\"; \"El actor Invitado se comunica con \"Navegar por el periódico\" y \"Registrarse\".\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 105,
    "question": "El Modelado Visual favorece mucho la comunicación entre miembros del equipo de proyecto, pero limita la comunicación con los usuarios.",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Falso",
        "isCorrect": true
      },
      {
        "text": "Verdadero",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Fundamentos del Modelado de Sistemas",
    "justification": {
      "correct": "La afirmación correcta (\"Falso\") se deriva rigurosamente de la teoría de Unidad 4: Fundamentos del Modelado de Sistemas, definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Verdadero\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 106,
    "question": "Qué objetivos perseguimos cuando a partir de la realidad construimos MODELO del sistema existente?",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Utilizarlo durante la ingeniería de requisitos ya que conducen a los requisitos para el nuevo sistema",
        "isCorrect": true
      },
      {
        "text": "Explicar los requisitos propuestos a otros participantes del sistema",
        "isCorrect": false
      },
      {
        "text": "Utilizar como base para discutir sus fortalezas y debilidades",
        "isCorrect": true
      },
      {
        "text": "Entenderlo y aclarar lo que hace el sistema existente",
        "isCorrect": true
      },
      {
        "text": "Discutir las propuestas de diseño y documentar el sistema para la implementación.",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Programación Extrema (XP)",
    "justification": {
      "correct": "La afirmación correcta (\"Utilizarlo durante la ingeniería de requisitos ya que conducen a los requisitos para el nuevo sistema\"; \"Utilizar como base para discutir sus fortalezas y debilidades\"; \"Entenderlo y aclarar lo que hace el sistema existente\") se deriva rigurosamente de la teoría de Metodologías Ágiles: Programación Extrema (XP), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Explicar los requisitos propuestos a otros participantes del sistema\"; \"Discutir las propuestas de diseño y documentar el sistema para la implementación.\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 107,
    "question": "En el proyecto de software un único modelo resulta insuficiente, es necesario desarrollar varios modelos mostrando diferentes aspectos del mismo como ser la estructura, el comportamiento, etc.",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Verdadero",
        "isCorrect": true
      },
      {
        "text": "Falso",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Fundamentos del Modelado de Sistemas",
    "justification": {
      "correct": "La afirmación correcta (\"Verdadero\") se deriva rigurosamente de la teoría de Unidad 4: Fundamentos del Modelado de Sistemas, definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Falso\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 108,
    "question": "Como se denomina al proceso mental, que se utiliza en el modelado, mediante el cual se centra en algunos aspectos o cualidades y aísla o deja de lado otros:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Abstracción",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Fundamentos del Modelado de Sistemas",
    "justification": {
      "correct": "En el modelado se emplean tres procesos cognitivos esenciales: Abstracción (aislar lo fundamental dejando de lado detalles irrelevantes), Conceptualización (agrupar propiedades comunes bajo un concepto) y Simbolización (asignar una representación gráfica o formal). Un Modelo es una representación simplificada y analógica de la realidad para un propósito y público específico.",
      "incorrect": "La abstracción no busca una réplica exacta de la realidad (eso sería inmanejable), sino una simplificación intencional orientada a resolver un problema."
    }
  },
  {
    "id": 109,
    "question": "Es uno de los procesos cognitivos implicado en la modelización, por el cual se extrae lo fundamental, se centra en algunos aspectos o cualidades y aísla o deja de lado otros con el propósito de crear el modelo que es una representación formalizada y subjetiva de la realidad:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Sincronización",
        "isCorrect": false
      },
      {
        "text": "Concentración",
        "isCorrect": false
      },
      {
        "text": "Conceptualización",
        "isCorrect": false
      },
      {
        "text": "Abstracción",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Diagramas de Actividades (UML)",
    "justification": {
      "correct": "En el modelado se emplean tres procesos cognitivos esenciales: Abstracción (aislar lo fundamental dejando de lado detalles irrelevantes), Conceptualización (agrupar propiedades comunes bajo un concepto) y Simbolización (asignar una representación gráfica o formal). Un Modelo es una representación simplificada y analógica de la realidad para un propósito y público específico.",
      "incorrect": "La abstracción no busca una réplica exacta de la realidad (eso sería inmanejable), sino una simplificación intencional orientada a resolver un problema."
    }
  },
  {
    "id": 110,
    "question": "Como se denomina a la representación simplificada de la realidad que incluye sólo aquellos detalles relevantes para algún determinado propósito:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Modelo",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Fundamentos del Modelado de Sistemas",
    "justification": {
      "correct": "En el modelado se emplean tres procesos cognitivos esenciales: Abstracción (aislar lo fundamental dejando de lado detalles irrelevantes), Conceptualización (agrupar propiedades comunes bajo un concepto) y Simbolización (asignar una representación gráfica o formal). Un Modelo es una representación simplificada y analógica de la realidad para un propósito y público específico.",
      "incorrect": "La abstracción no busca una réplica exacta de la realidad (eso sería inmanejable), sino una simplificación intencional orientada a resolver un problema."
    }
  },
  {
    "id": 111,
    "question": "Para cada rectángulo (hueco - sin descripción) que se encuentra localizado a la derecha de la imagen, ubique cuál de las definiciones que aparecen en la parte inferior le corresponde al nivel de aprovechamiento del modelo...",
    "type": "multiple",
    "correctCount": 4,
    "options": [
      {
        "text": "Nivel 3: Generar parcial o totalmente una implementación a partir de los modelos",
        "isCorrect": true
      },
      {
        "text": "Nivel 2: Tomar decisiones de análisis/diseño que condicionen la implementación",
        "isCorrect": true
      },
      {
        "text": "Nivel 1: Comunicar ideas y estudiar alternativas",
        "isCorrect": true
      },
      {
        "text": "Nivel 0: \"Documentar\" (a posteriori)",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "La afirmación correcta (\"Nivel 3: Generar parcial o totalmente una implementación a partir de los modelos\"; \"Nivel 2: Tomar decisiones de análisis/diseño que condicionen la implementación\"; \"Nivel 1: Comunicar ideas y estudiar alternativas\"; \"Nivel 0: \"Documentar\" (a posteriori)\") se deriva rigurosamente de la teoría de Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "La pregunta valida de forma unívoca la definición canónica del concepto según el material evaluativo."
    }
  },
  {
    "id": 112,
    "question": "El modelado es la parte esencial de todas las actividades que conducen a la producción de software de calidad:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Verdadero",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Fundamentos del Modelado de Sistemas",
    "justification": {
      "correct": "La afirmación correcta (\"Verdadero\") se deriva rigurosamente de la teoría de Unidad 4: Fundamentos del Modelado de Sistemas, definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "La pregunta valida de forma unívoca la definición canónica del concepto según el material evaluativo."
    }
  },
  {
    "id": 113,
    "question": "¿De qué depende la necesidad de modelado del software, así como también la formalidad y rigurosidad con la que debe realizarse?",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "Nunca es necesario modelar y menos con rigurosidad.",
        "isCorrect": false
      },
      {
        "text": "Depende de la experiencia que tiene el jefe de proyectos y su equipo.",
        "isCorrect": false
      },
      {
        "text": "Siempre debe modelarse y con rigurosidad.",
        "isCorrect": false
      },
      {
        "text": "Depende de la envergadura y/o complejidad del software a desarrollar",
        "isCorrect": true
      },
      {
        "text": "Por lo general no es necesario modelar, y si se lo hace es sin rigurosidad",
        "isCorrect": false
      },
      {
        "text": "Debe estar acorde a la explotación que se va hacer de los modelos",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Programación Extrema (XP)",
    "justification": {
      "correct": "La afirmación correcta (\"Depende de la envergadura y/o complejidad del software a desarrollar\"; \"Debe estar acorde a la explotación que se va hacer de los modelos\") se deriva rigurosamente de la teoría de Metodologías Ágiles: Programación Extrema (XP), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Nunca es necesario modelar y menos con rigurosidad.\"; \"Depende de la experiencia que tiene el jefe de proyectos y su equipo.\"; \"Siempre debe modelarse y con rigurosidad.\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 114,
    "question": "¿Cuales de las siguientes afirmaciones son válidas con referencia al MODELADO?",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Se modela con fines de Representación (de algo que existe) o Construcción (algo que No existe)",
        "isCorrect": true
      },
      {
        "text": "El modelo que construimos es una representación \"alternativa\" de la realidad.",
        "isCorrect": false
      },
      {
        "text": "Solo modelamos con fines de Construcción (algo que No existe)",
        "isCorrect": false
      },
      {
        "text": "Siempre que modelamos lo hacemos con un propósito determinado y se destina a un público especifico",
        "isCorrect": true
      },
      {
        "text": "Todo modelo que se confecciona es dependiente de la plataforma a utilizar para la solución a desarrollar.",
        "isCorrect": false
      },
      {
        "text": "El modelo que construimos una descripción analógica de una realidad",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el modelado se emplean tres procesos cognitivos esenciales: Abstracción (aislar lo fundamental dejando de lado detalles irrelevantes), Conceptualización (agrupar propiedades comunes bajo un concepto) y Simbolización (asignar una representación gráfica o formal). Un Modelo es una representación simplificada y analógica de la realidad para un propósito y público específico.",
      "incorrect": "La abstracción no busca una réplica exacta de la realidad (eso sería inmanejable), sino una simplificación intencional orientada a resolver un problema."
    }
  },
  {
    "id": 115,
    "question": "Las características de las buenas herramientas de modelado de sistemas es que deben:",
    "type": "multiple",
    "correctCount": 4,
    "options": [
      {
        "text": "permitir representar la totalidad en una sola hoja",
        "isCorrect": false
      },
      {
        "text": "tener redundancia mínima",
        "isCorrect": true
      },
      {
        "text": "ser transparente para quien lo utilice",
        "isCorrect": true
      },
      {
        "text": "permitir que el sistema sea visto en segmentos en forma descendente",
        "isCorrect": true
      },
      {
        "text": "ser Orientada a Objetos",
        "isCorrect": false
      },
      {
        "text": "ser gráfica con detalles textuales de apoyo",
        "isCorrect": true
      },
      {
        "text": "ser gráfica con el mismo nivel de detalle",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "La afirmación correcta (\"tener redundancia mínima\"; \"ser transparente para quien lo utilice\"; \"permitir que el sistema sea visto en segmentos en forma descendente\"; \"ser gráfica con detalles textuales de apoyo\") se deriva rigurosamente de la teoría de Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"permitir representar la totalidad en una sola hoja\"; \"ser Orientada a Objetos\"; \"ser gráfica con el mismo nivel de detalle\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 116,
    "question": "En el modelado, lo que describe las propiedades comunes a un conjunto de objetos o fenómenos (tiene nombre, propósito y miembros) es un:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Gráfico",
        "isCorrect": false
      },
      {
        "text": "Concepto",
        "isCorrect": true
      },
      {
        "text": "Modelo",
        "isCorrect": false
      },
      {
        "text": "Símbolo",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el modelado se emplean tres procesos cognitivos esenciales: Abstracción (aislar lo fundamental dejando de lado detalles irrelevantes), Conceptualización (agrupar propiedades comunes bajo un concepto) y Simbolización (asignar una representación gráfica o formal). Un Modelo es una representación simplificada y analógica de la realidad para un propósito y público específico.",
      "incorrect": "La abstracción no busca una réplica exacta de la realidad (eso sería inmanejable), sino una simplificación intencional orientada a resolver un problema."
    }
  },
  {
    "id": 117,
    "question": "Para definir cuánto y cómo modelar se debe considerar:",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "La herramienta de modelado que se utilice",
        "isCorrect": false
      },
      {
        "text": "No es necesario evaluar o considerar nada, siempre se debe utilizar herramientas sofisticadas y modelar de manera precisa.",
        "isCorrect": false
      },
      {
        "text": "La envergadura y/o complejidad del producto o sistema a construir.",
        "isCorrect": true
      },
      {
        "text": "No es necesario evaluar o considerar nada, siempre se debe utilizar herramientas simples y modelar mínimamente.",
        "isCorrect": false
      },
      {
        "text": "La explotación que se haga de los modelos.",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Programación Extrema (XP)",
    "justification": {
      "correct": "La afirmación correcta (\"La envergadura y/o complejidad del producto o sistema a construir.\"; \"La explotación que se haga de los modelos.\") se deriva rigurosamente de la teoría de Metodologías Ágiles: Programación Extrema (XP), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"La herramienta de modelado que se utilice\"; \"No es necesario evaluar o considerar nada, siempre se debe utilizar herramientas sofisticadas y modelar de manera precisa.\"; \"No es necesario evaluar o considerar nada, siempre se debe utilizar herramientas simples y modelar mínimamente.\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 118,
    "question": "El modelado facilita:",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "El entendimiento al tener una réplica exacta de la realidad",
        "isCorrect": false
      },
      {
        "text": "La comunicación de ideas",
        "isCorrect": true
      },
      {
        "text": "El conocimiento al ser una representación alternativa del producto.",
        "isCorrect": false
      },
      {
        "text": "La comprensión de la realidad al ser una réplica exacta de la misma.",
        "isCorrect": false
      },
      {
        "text": "La evaluación de alternativas",
        "isCorrect": true
      },
      {
        "text": "La aproximación gradual al producto",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Fundamentos del Modelado de Sistemas",
    "justification": {
      "correct": "En el modelado se emplean tres procesos cognitivos esenciales: Abstracción (aislar lo fundamental dejando de lado detalles irrelevantes), Conceptualización (agrupar propiedades comunes bajo un concepto) y Simbolización (asignar una representación gráfica o formal). Un Modelo es una representación simplificada y analógica de la realidad para un propósito y público específico.",
      "incorrect": "La abstracción no busca una réplica exacta de la realidad (eso sería inmanejable), sino una simplificación intencional orientada a resolver un problema."
    }
  },
  {
    "id": 119,
    "question": "En el proceso de MODELADO se emplean procesos cognitivos de:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Actualización, Conceptualización y Simbolización",
        "isCorrect": false
      },
      {
        "text": "Actualización, Concentración y Simbolización",
        "isCorrect": false
      },
      {
        "text": "Abstracción, Conceptualización y Sincronización",
        "isCorrect": false
      },
      {
        "text": "Abstracción, Conceptualización y Simbolización",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Diagramas de Actividades (UML)",
    "justification": {
      "correct": "En el modelado se emplean tres procesos cognitivos esenciales: Abstracción (aislar lo fundamental dejando de lado detalles irrelevantes), Conceptualización (agrupar propiedades comunes bajo un concepto) y Simbolización (asignar una representación gráfica o formal). Un Modelo es una representación simplificada y analógica de la realidad para un propósito y público específico.",
      "incorrect": "La abstracción no busca una réplica exacta de la realidad (eso sería inmanejable), sino una simplificación intencional orientada a resolver un problema."
    }
  },
  {
    "id": 120,
    "question": "En la siguiente imagen se representa un (diagrama con carriles Pasajero, Vendedor, Airline, nodos de actividad, barra de bifurcación/unión):",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Diagrama de Actividades",
        "isCorrect": true
      },
      {
        "text": "Diagrama de Secuencia",
        "isCorrect": false
      },
      {
        "text": "Diagrama de Casos de Uso del Negocio",
        "isCorrect": false
      },
      {
        "text": "Diagrama de Colaboración",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En los Diagramas de Actividades de UML: las actividades se representan con rectángulos de bordes redondeados; las calles (swimlanes) asignan la responsabilidad de cada actividad a un rol u organización; la barra horizontal de bifurcación (fork) divide un flujo en múltiples flujos concurrentes; la barra de unión (join) sincroniza varios flujos concurrentes en uno solo; y el rombo indica una decisión/fusión con caminos excluyentes.",
      "incorrect": "Un diagrama de actividades puede tener múltiples nodos finales (o ninguno en procesos continuos). El círculo sólido es el nodo inicial, no una actividad."
    }
  },
  {
    "id": 121,
    "question": "En el Modelado del Negocio, representan documentos de la organización, contratos, información solicitada, conocimiento, etc:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Trabajadores del negocio",
        "isCorrect": false
      },
      {
        "text": "Entidades del negocio",
        "isCorrect": true
      },
      {
        "text": "Actores del Negocio",
        "isCorrect": false
      },
      {
        "text": "Casos de Uso del Negocio",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En el Modelado del Negocio: los Trabajadores del Negocio representan roles humanos o sistemas que operan internamente en la empresa; los Actores del Negocio son roles externos (ej. Cliente); las Entidades del Negocio son artefactos o documentos manipulados (ej. Boleta de Inscripción); y los Casos de Uso del Negocio son procesos de valor global. No es necesario modelar el negocio cuando los procesos ya están perfectamente documentados y comprendidos.",
      "incorrect": "Los actores del negocio son roles externos al límite de la organización, no cargos internos del organigrama jerárquico."
    }
  },
  {
    "id": 122,
    "question": "La siguiente imagen (\"Boleta de Inscripcion\") representa:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Una Entidad del Negocio",
        "isCorrect": true
      },
      {
        "text": "Un Trabajador del Negocio",
        "isCorrect": false
      },
      {
        "text": "Un Caso de Uso del Negocio",
        "isCorrect": false
      },
      {
        "text": "Un Actor del Negocio",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En el Modelado del Negocio: los Trabajadores del Negocio representan roles humanos o sistemas que operan internamente en la empresa; los Actores del Negocio son roles externos (ej. Cliente); las Entidades del Negocio son artefactos o documentos manipulados (ej. Boleta de Inscripción); y los Casos de Uso del Negocio son procesos de valor global. No es necesario modelar el negocio cuando los procesos ya están perfectamente documentados y comprendidos.",
      "incorrect": "Los actores del negocio son roles externos al límite de la organización, no cargos internos del organigrama jerárquico."
    }
  },
  {
    "id": 123,
    "question": "¿Al modelar el negocio para encontrar las necesidades, es mejor hacer el análisis basado en:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Las personas que llevan a cabo las tareas",
        "isCorrect": false
      },
      {
        "text": "Los procesos involucrados en el negocio.",
        "isCorrect": true
      },
      {
        "text": "Las categorías de trabajo realizado, utilizando para ello una lista de categorías propuestas",
        "isCorrect": false
      },
      {
        "text": "Las áreas funcionales involucradas en el negocio",
        "isCorrect": false
      }
    ],
    "theme": "Ingeniería de Software: Modelado y Requisitos",
    "justification": {
      "correct": "La afirmación correcta (\"Los procesos involucrados en el negocio.\") se deriva rigurosamente de la teoría de Ingeniería de Software: Modelado y Requisitos, definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Las personas que llevan a cabo las tareas\"; \"Las categorías de trabajo realizado, utilizando para ello una lista de categorías propuestas\"; \"Las áreas funcionales involucradas en el negocio\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 124,
    "question": "Entender la estructura y la dinámica de la organización para la cual el sistema va a ser desarrollado (organización objetivo) es un objetivo del:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Modelado de Clases",
        "isCorrect": false
      },
      {
        "text": "Modelado del Negocio",
        "isCorrect": true
      },
      {
        "text": "Modelado del Dominio",
        "isCorrect": false
      },
      {
        "text": "Modelado de CU",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "La afirmación correcta (\"Modelado del Negocio\") se deriva rigurosamente de la teoría de Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Modelado de Clases\"; \"Modelado del Dominio\"; \"Modelado de CU\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 125,
    "question": "¿Cuáles de los siguientes objetivos enunciados corresponden al Modelado del Negocio?",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Asegurar que los clientes, usuarios finales, desarrolladores y otros roles tengan un entendimiento común de la organización (Visión compartida).",
        "isCorrect": true
      },
      {
        "text": "Comprender la estructura y la dinámica de la organización objetivo.",
        "isCorrect": true
      },
      {
        "text": "Comprender los problemas actuales de la organización (y su impacto) e identificar problemas potenciales.",
        "isCorrect": true
      },
      {
        "text": "Descomponer el dominio del problema en unidades comprensibles (conceptos), para contribuir a esclarecer la terminología o nomenclatura.",
        "isCorrect": false
      },
      {
        "text": "Establecer con precisión o detalle las funcionalidades del software que se va a implementar ya que va a ser una copia del modelo actual de trabajo.",
        "isCorrect": false
      },
      {
        "text": "Mostrar a los clientes, usuarios finales, desarrolladores y otros roles cual es la solución de sistema propuesto.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado del Negocio",
    "justification": {
      "correct": "La afirmación correcta (\"Asegurar que los clientes, usuarios finales, desarrolladores y otros roles tengan un entendimiento común de la organización (Visión compartida).\"; \"Comprender la estructura y la dinámica de la organización objetivo.\"; \"Comprender los problemas actuales de la organización (y su impacto) e identificar problemas potenciales.\") se deriva rigurosamente de la teoría de Unidad 4: Modelado del Negocio, definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Descomponer el dominio del problema en unidades comprensibles (conceptos), para contribuir a esclarecer la terminología o nomenclatura.\"; \"Establecer con precisión o detalle las funcionalidades del software que se va a implementar ya que va a ser una copia del modelo actual de trabajo.\"; \"Mostrar a los clientes, usuarios finales, desarrolladores y otros roles cual es la solución de sistema propuesto.\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 126,
    "question": "Cual de los siguientes enunciado corresponde a una regla de negocio:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "El Secretario Administrativo podrá actualizar el importe correspondiente a la matrícula para el ciclo lectivo.",
        "isCorrect": false
      },
      {
        "text": "Incrementar un 15% la cantidad de estudiantes en el próximo Ciclo Lectivo",
        "isCorrect": false
      },
      {
        "text": "Los estudiantes interesados podrán consultar el importe correspondiente a su matrícula.",
        "isCorrect": false
      },
      {
        "text": "A los estudiantes que pagan de contado su matrícula se les efectúa un descuento del 10% sobre el importe de la misma",
        "isCorrect": true
      }
    ],
    "theme": "Ingeniería de Software: Modelado y Requisitos",
    "justification": {
      "correct": "La afirmación correcta (\"A los estudiantes que pagan de contado su matrícula se les efectúa un descuento del 10% sobre el importe de la misma\") se deriva rigurosamente de la teoría de Ingeniería de Software: Modelado y Requisitos, definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"El Secretario Administrativo podrá actualizar el importe correspondiente a la matrícula para el ciclo lectivo.\"; \"Incrementar un 15% la cantidad de estudiantes en el próximo Ciclo Lectivo\"; \"Los estudiantes interesados podrán consultar el importe correspondiente a su matrícula.\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 127,
    "question": "En un sistema para una institución que dicta cursos de especialización en informática, cual de los siguientes enunciados es un ejemplo de Reglas del Negocio:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Ofrecer descuento a los estudiantes en su matrícula conforme al período de tiempo en el que efectúe su inscripción",
        "isCorrect": false
      },
      {
        "text": "A los estudiantes que pagan de contado su matrícula se les aplica un 10% de descuento sobre el importe de la misma.",
        "isCorrect": true
      },
      {
        "text": "Incrementar la cantidad de estudiantes nuevos en un 15% en el próximo ciclo lectivo.",
        "isCorrect": false
      },
      {
        "text": "Actualizar los cursos que se dictan para adecuarlos a las nueva tecnologías.",
        "isCorrect": false
      }
    ],
    "theme": "Ingeniería de Software: Modelado y Requisitos",
    "justification": {
      "correct": "La afirmación correcta (\"A los estudiantes que pagan de contado su matrícula se les aplica un 10% de descuento sobre el importe de la misma.\") se deriva rigurosamente de la teoría de Ingeniería de Software: Modelado y Requisitos, definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Ofrecer descuento a los estudiantes en su matrícula conforme al período de tiempo en el que efectúe su inscripción\"; \"Incrementar la cantidad de estudiantes nuevos en un 15% en el próximo ciclo lectivo.\"; \"Actualizar los cursos que se dictan para adecuarlos a las nueva tecnologías.\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 128,
    "question": "¿Qué tipo de nodo de control se emplea en un diagrama de actividades de UML 2.0 para indicar la sincronización de varios flujos concurrentes en uno solo?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "División (fork node).",
        "isCorrect": false
      },
      {
        "text": "Union (join node)",
        "isCorrect": true
      },
      {
        "text": "Bifurcación (decision node)",
        "isCorrect": false
      },
      {
        "text": "Fusión (merge node)",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Diagramas de Actividades (UML)",
    "justification": {
      "correct": "En los Diagramas de Actividades de UML: las actividades se representan con rectángulos de bordes redondeados; las calles (swimlanes) asignan la responsabilidad de cada actividad a un rol u organización; la barra horizontal de bifurcación (fork) divide un flujo en múltiples flujos concurrentes; la barra de unión (join) sincroniza varios flujos concurrentes en uno solo; y el rombo indica una decisión/fusión con caminos excluyentes.",
      "incorrect": "Un diagrama de actividades puede tener múltiples nodos finales (o ninguno en procesos continuos). El círculo sólido es el nodo inicial, no una actividad."
    }
  },
  {
    "id": 129,
    "question": "La siguiente imagen (ícono de trabajador del negocio) representa:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Un Trabajador del Negocio",
        "isCorrect": true
      },
      {
        "text": "Una Entidad del Negocio",
        "isCorrect": false
      },
      {
        "text": "Un Actor del Negocio",
        "isCorrect": false
      },
      {
        "text": "Un Caso de Uso del Negocio",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En el Modelado del Negocio: los Trabajadores del Negocio representan roles humanos o sistemas que operan internamente en la empresa; los Actores del Negocio son roles externos (ej. Cliente); las Entidades del Negocio son artefactos o documentos manipulados (ej. Boleta de Inscripción); y los Casos de Uso del Negocio son procesos de valor global. No es necesario modelar el negocio cuando los procesos ya están perfectamente documentados y comprendidos.",
      "incorrect": "Los actores del negocio son roles externos al límite de la organización, no cargos internos del organigrama jerárquico."
    }
  },
  {
    "id": 130,
    "question": "Un Diagrama de Actividad solo puede tener una única actividad final:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Falso",
        "isCorrect": true
      },
      {
        "text": "Verdadero",
        "isCorrect": false
      }
    ],
    "theme": "Ingeniería de Software: Modelado y Requisitos",
    "justification": {
      "correct": "En los Diagramas de Actividades de UML: las actividades se representan con rectángulos de bordes redondeados; las calles (swimlanes) asignan la responsabilidad de cada actividad a un rol u organización; la barra horizontal de bifurcación (fork) divide un flujo en múltiples flujos concurrentes; la barra de unión (join) sincroniza varios flujos concurrentes en uno solo; y el rombo indica una decisión/fusión con caminos excluyentes.",
      "incorrect": "Un diagrama de actividades puede tener múltiples nodos finales (o ninguno en procesos continuos). El círculo sólido es el nodo inicial, no una actividad."
    }
  },
  {
    "id": 131,
    "question": "¿Cuándo NO será necesario hacer el modelo del negocio?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "La organización ha enfrentado un reciente proceso de reingeniería de negocios",
        "isCorrect": false
      },
      {
        "text": "Existen flujos de trabajo complejos dentro de la organización que no están documentados",
        "isCorrect": false
      },
      {
        "text": "El software por construir será utilizado por una porción importante de la organización.",
        "isCorrect": false
      },
      {
        "text": "Los flujos de trabajo de la organización están bien documentados",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Fundamentos del Modelado de Sistemas",
    "justification": {
      "correct": "En el Modelado del Negocio: los Trabajadores del Negocio representan roles humanos o sistemas que operan internamente en la empresa; los Actores del Negocio son roles externos (ej. Cliente); las Entidades del Negocio son artefactos o documentos manipulados (ej. Boleta de Inscripción); y los Casos de Uso del Negocio son procesos de valor global. No es necesario modelar el negocio cuando los procesos ya están perfectamente documentados y comprendidos.",
      "incorrect": "Los actores del negocio son roles externos al límite de la organización, no cargos internos del organigrama jerárquico."
    }
  },
  {
    "id": 132,
    "question": "Cuál de las siguientes consideraciones NO sería apropiada para caracterizar a un Actor del Negocio:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "En el diagrama de Actividad se representan en calles.",
        "isCorrect": false
      },
      {
        "text": "Siempre está asociado con el nombre de un cargo en el organigrama",
        "isCorrect": true
      },
      {
        "text": "Son roles (humanos, software o hardware), no personas con nombres propios.",
        "isCorrect": false
      },
      {
        "text": "Se encuentran dentro del ambiente del negocio o campo de acción.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En el Modelado del Negocio: los Trabajadores del Negocio representan roles humanos o sistemas que operan internamente en la empresa; los Actores del Negocio son roles externos (ej. Cliente); las Entidades del Negocio son artefactos o documentos manipulados (ej. Boleta de Inscripción); y los Casos de Uso del Negocio son procesos de valor global. No es necesario modelar el negocio cuando los procesos ya están perfectamente documentados y comprendidos.",
      "incorrect": "Los actores del negocio son roles externos al límite de la organización, no cargos internos del organigrama jerárquico."
    }
  },
  {
    "id": 133,
    "question": "La siguiente imagen (\"Cliente\") representa:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Un Caso de Uso del Negocio",
        "isCorrect": false
      },
      {
        "text": "Un Actor del Negocio",
        "isCorrect": true
      },
      {
        "text": "Un Trabajador del Negocio",
        "isCorrect": false
      },
      {
        "text": "Un Actor del Sistema",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En el Modelado del Negocio: los Trabajadores del Negocio representan roles humanos o sistemas que operan internamente en la empresa; los Actores del Negocio son roles externos (ej. Cliente); las Entidades del Negocio son artefactos o documentos manipulados (ej. Boleta de Inscripción); y los Casos de Uso del Negocio son procesos de valor global. No es necesario modelar el negocio cuando los procesos ya están perfectamente documentados y comprendidos.",
      "incorrect": "Los actores del negocio son roles externos al límite de la organización, no cargos internos del organigrama jerárquico."
    }
  },
  {
    "id": 134,
    "question": "La siguiente imagen (\"Realizar Solicitud\") representa:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Una Clase Entidad",
        "isCorrect": false
      },
      {
        "text": "Un Caso de Uso del Negocio",
        "isCorrect": true
      },
      {
        "text": "Una Actividad del Negocio",
        "isCorrect": false
      },
      {
        "text": "Un Caso de Uso del Sistema",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Modelado del Negocio: los Trabajadores del Negocio representan roles humanos o sistemas que operan internamente en la empresa; los Actores del Negocio son roles externos (ej. Cliente); las Entidades del Negocio son artefactos o documentos manipulados (ej. Boleta de Inscripción); y los Casos de Uso del Negocio son procesos de valor global. No es necesario modelar el negocio cuando los procesos ya están perfectamente documentados y comprendidos.",
      "incorrect": "Los actores del negocio son roles externos al límite de la organización, no cargos internos del organigrama jerárquico."
    }
  },
  {
    "id": 135,
    "question": "En el Diagrama de Actividades cual de los siguientes símbolos se utiliza para representar una Actividad:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Símbolo inicial (círculo sólido)",
        "isCorrect": false
      },
      {
        "text": "Rectángulo con bordes redondeados",
        "isCorrect": true
      },
      {
        "text": "Rombo de decisión",
        "isCorrect": false
      },
      {
        "text": "Círculo final",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Diagramas de Actividades (UML)",
    "justification": {
      "correct": "En los Diagramas de Actividades de UML: las actividades se representan con rectángulos de bordes redondeados; las calles (swimlanes) asignan la responsabilidad de cada actividad a un rol u organización; la barra horizontal de bifurcación (fork) divide un flujo en múltiples flujos concurrentes; la barra de unión (join) sincroniza varios flujos concurrentes en uno solo; y el rombo indica una decisión/fusión con caminos excluyentes.",
      "incorrect": "Un diagrama de actividades puede tener múltiples nodos finales (o ninguno en procesos continuos). El círculo sólido es el nodo inicial, no una actividad."
    }
  },
  {
    "id": 136,
    "question": "El símbolo que se muestra a continuación (barra horizontal de unión/sincronización) indica:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Combinación de dos o más actividades simultáneas y las vuelve a introducir en un flujo en el que solo ocurre una actividad a la vez.",
        "isCorrect": true
      },
      {
        "text": "Bifurcación, divide el flujo de una sola actividad en dos o más actividades simultáneas.",
        "isCorrect": false
      },
      {
        "text": "Una decisión y siempre tiene, al menos, dos caminos que se separan",
        "isCorrect": false
      },
      {
        "text": "El estado final de una actividad y representa la conclusión de todos los flujos de un proceso",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Diagramas de Actividades (UML)",
    "justification": {
      "correct": "En los Diagramas de Actividades de UML: las actividades se representan con rectángulos de bordes redondeados; las calles (swimlanes) asignan la responsabilidad de cada actividad a un rol u organización; la barra horizontal de bifurcación (fork) divide un flujo en múltiples flujos concurrentes; la barra de unión (join) sincroniza varios flujos concurrentes en uno solo; y el rombo indica una decisión/fusión con caminos excluyentes.",
      "incorrect": "Un diagrama de actividades puede tener múltiples nodos finales (o ninguno en procesos continuos). El círculo sólido es el nodo inicial, no una actividad."
    }
  },
  {
    "id": 137,
    "question": "El símbolo que se muestra a continuación (barra horizontal de bifurcación) indica:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Una decisión y siempre tiene, al menos, dos caminos que se separan",
        "isCorrect": false
      },
      {
        "text": "El estado final de una actividad y representa la conclusión de todos los flujos de un proceso",
        "isCorrect": false
      },
      {
        "text": "Combinación de dos actividades simultáneas y las vuelve a introducir en un flujo en el que solo ocurre una actividad a la vez.",
        "isCorrect": false
      },
      {
        "text": "Bifurcación, divide el flujo de una sola actividad en dos actividades simultáneas.",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Diagramas de Actividades (UML)",
    "justification": {
      "correct": "En los Diagramas de Actividades de UML: las actividades se representan con rectángulos de bordes redondeados; las calles (swimlanes) asignan la responsabilidad de cada actividad a un rol u organización; la barra horizontal de bifurcación (fork) divide un flujo en múltiples flujos concurrentes; la barra de unión (join) sincroniza varios flujos concurrentes en uno solo; y el rombo indica una decisión/fusión con caminos excluyentes.",
      "incorrect": "Un diagrama de actividades puede tener múltiples nodos finales (o ninguno en procesos continuos). El círculo sólido es el nodo inicial, no una actividad."
    }
  },
  {
    "id": 138,
    "question": "En el diagrama de actividad, símbolo que se muestra a continuación (rombo de decisión) indica:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Combinación de dos actividades simultáneas y las vuelve a introducir en un flujo en el que solo ocurre una actividad a la vez.",
        "isCorrect": false
      },
      {
        "text": "El estado final de una actividad y representa la conclusión de todos los flujos de un proceso",
        "isCorrect": false
      },
      {
        "text": "Bifurcación, divide el flujo de una sola actividad en dos actividades simultáneas.",
        "isCorrect": false
      },
      {
        "text": "Una decisión y siempre tiene, al menos, dos caminos que se separan.",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Diagramas de Actividades (UML)",
    "justification": {
      "correct": "En los Diagramas de Actividades de UML: las actividades se representan con rectángulos de bordes redondeados; las calles (swimlanes) asignan la responsabilidad de cada actividad a un rol u organización; la barra horizontal de bifurcación (fork) divide un flujo en múltiples flujos concurrentes; la barra de unión (join) sincroniza varios flujos concurrentes en uno solo; y el rombo indica una decisión/fusión con caminos excluyentes.",
      "incorrect": "Un diagrama de actividades puede tener múltiples nodos finales (o ninguno en procesos continuos). El círculo sólido es el nodo inicial, no una actividad."
    }
  },
  {
    "id": 139,
    "question": "El uso de calles en un diagrama de actividad permite:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Indicar quien es el responsable de realizar la actividad",
        "isCorrect": true
      },
      {
        "text": "Separar en bloque un diagrama de actividades cuando es demasiado grande para facilitar su comprensión",
        "isCorrect": false
      },
      {
        "text": "Involucrar los objetos a determinadas actividades",
        "isCorrect": false
      },
      {
        "text": "Indicar como cambia el estado de los objetos al realizar determinadas acciones",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En los Diagramas de Actividades de UML: las actividades se representan con rectángulos de bordes redondeados; las calles (swimlanes) asignan la responsabilidad de cada actividad a un rol u organización; la barra horizontal de bifurcación (fork) divide un flujo en múltiples flujos concurrentes; la barra de unión (join) sincroniza varios flujos concurrentes en uno solo; y el rombo indica una decisión/fusión con caminos excluyentes.",
      "incorrect": "Un diagrama de actividades puede tener múltiples nodos finales (o ninguno en procesos continuos). El círculo sólido es el nodo inicial, no una actividad."
    }
  },
  {
    "id": 140,
    "question": "En Orientación a Objetos ¿Cuál de las siguientes afirmaciones es incorrecta?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "En el caso de enlace dinámico, la llamada al método se resuelve en tiempo de ejecución",
        "isCorrect": false
      },
      {
        "text": "Polimorfismo: distintas instancias del mismo tipo de objeto pueden responder a un mismo mensaje de distinta forma",
        "isCorrect": false
      },
      {
        "text": "Se pueden crear instancias de una clase abstracta",
        "isCorrect": true
      },
      {
        "text": "Un enlace estático se resuelve en tiempo de compilación",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 141,
    "question": "Identifique entre los siguientes elementos cuáles son los que intervienen en los diagramas de clases:",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "Actores",
        "isCorrect": false
      },
      {
        "text": "Roles",
        "isCorrect": false
      },
      {
        "text": "Multiplicidad",
        "isCorrect": true
      },
      {
        "text": "Asociaciones",
        "isCorrect": true
      },
      {
        "text": "Inclusión",
        "isCorrect": false
      },
      {
        "text": "Casos de Uso",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "La afirmación correcta (\"Multiplicidad\"; \"Asociaciones\") se deriva rigurosamente de la teoría de Unidad 4: Modelado de Casos de Uso (UML), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Actores\"; \"Roles\"; \"Inclusión\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 142,
    "question": "Dentro de la orientación a objetos, ¿qué término expresa que los datos de un objeto sólo pueden ser manipulados mediante los mensajes y métodos predefinidos en el mismo?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Encapsulamiento",
        "isCorrect": true
      },
      {
        "text": "Persistencia",
        "isCorrect": false
      },
      {
        "text": "Herencia",
        "isCorrect": false
      },
      {
        "text": "Reusabilidad",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Programación Extrema (XP)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 143,
    "question": "En la orientación a objetos, la propiedad que permite ocultar detalles de un objeto se denomina:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Polimorfismo",
        "isCorrect": false
      },
      {
        "text": "Identidad",
        "isCorrect": false
      },
      {
        "text": "Reusabilidad",
        "isCorrect": false
      },
      {
        "text": "Encapsulamiento",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 144,
    "question": "Orientación a Objetos. En la siguiente Imagen (Vehículo <- Coche con flecha de generalización) se representa una relación de:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Asociación",
        "isCorrect": false
      },
      {
        "text": "Generalización",
        "isCorrect": true
      },
      {
        "text": "Composición",
        "isCorrect": false
      },
      {
        "text": "Agregación",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En UML: la Agregación (rombo vacío) modela una relación 'todo-parte' compartida o débil (ej. un Curso y sus Asignaturas, un Vehículo y sus ruedas/motor). La Composición (rombo sombreado) es una agregación fuerte donde el ciclo de vida de las partes depende del compuesto (ej. Libro y Capítulos: si el libro desaparece, el capítulo deja de existir). La Generalización representa la herencia (Vehículo <- Coche).",
      "incorrect": "Confundir rombo vacío con rombo relleno o afirmar que en la composición las partes subsisten de forma independiente tras la destrucción del todo es conceptualmente incorrecto en UML."
    }
  },
  {
    "id": 145,
    "question": "Se presenta cuando una clase toma características y/o comportamientos de otra clase:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Sobregarga",
        "isCorrect": false
      },
      {
        "text": "Polimorfismo",
        "isCorrect": false
      },
      {
        "text": "Ocultamiento",
        "isCorrect": false
      },
      {
        "text": "Herencia",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 146,
    "question": "En la Orientación a Objetos, la herencia permite:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "El pase de propiedades de una clase a una subclase",
        "isCorrect": true
      },
      {
        "text": "El pase de valores de una clase a una variable",
        "isCorrect": false
      },
      {
        "text": "El pase de propiedades de una variable a una clase",
        "isCorrect": false
      },
      {
        "text": "El pase de propiedades de una subclase a una clase",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 147,
    "question": "¿Qué significa instanciar una clase?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Conectar dos clases entre sí",
        "isCorrect": false
      },
      {
        "text": "Duplicar una clase",
        "isCorrect": false
      },
      {
        "text": "Eliminar una clase",
        "isCorrect": false
      },
      {
        "text": "Crear un objeto a partir de la clase",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 148,
    "question": "En Orientación a Objetos, ¿Cuando decimos que instanciamos que hacemos? (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Creamos una clase a partir de un objeto.",
        "isCorrect": false
      },
      {
        "text": "Conectamos dos clases entre sí.",
        "isCorrect": false
      },
      {
        "text": "Creamos una clase a partir de otra clase.",
        "isCorrect": false
      },
      {
        "text": "Creamos un objeto a partir de la clase.",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 149,
    "question": "En el paradigma Orientado a Objetos, Identifique cuál de las siguientes afirmaciones es correcta:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Los objetos colaboran e interactúan entre sí por medio de mensajes",
        "isCorrect": true
      },
      {
        "text": "Sólo cuando recibe un mensaje, el objeto ejecuta una acción",
        "isCorrect": false
      },
      {
        "text": "Los objetos responden a los mensajes mediante los atributos que tiene definidos",
        "isCorrect": false
      },
      {
        "text": "Siempre que un objeto envíe mensajes sintácticamente iguales a objetos de distinto tipo, todos ellos ejecutan la misma acción.",
        "isCorrect": false
      },
      {
        "text": "Un Mensaje es el Algoritmo asociado a un objeto (o a una clase de objetos) y cuya ejecución se desencadena tras la recepción de un método.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "La afirmación correcta (\"Los objetos colaboran e interactúan entre sí por medio de mensajes\") se deriva rigurosamente de la teoría de Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Sólo cuando recibe un mensaje, el objeto ejecuta una acción\"; \"Los objetos responden a los mensajes mediante los atributos que tiene definidos\"; \"Siempre que un objeto envíe mensajes sintácticamente iguales a objetos de distinto tipo, todos ellos ejecutan la misma acción.\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 150,
    "question": "Cual de las siguientes afirmaciones son válidas para definir a las metodologías Orientadas a Objetos:",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "Las Propiedades del Objeto se representan en sus métodos.",
        "isCorrect": false
      },
      {
        "text": "Los Objetos se analizan desde lo general a lo particular.",
        "isCorrect": false
      },
      {
        "text": "Cualquiera de las clases se puede instanciar.",
        "isCorrect": false
      },
      {
        "text": "Se ven a los sistemas como un conjunto de objetos que colaboran entre sí.",
        "isCorrect": true
      },
      {
        "text": "Los Objetos se analizan desde lo particular a lo general.",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "La afirmación correcta (\"Se ven a los sistemas como un conjunto de objetos que colaboran entre sí.\"; \"Los Objetos se analizan desde lo particular a lo general.\") se deriva rigurosamente de la teoría de Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Las Propiedades del Objeto se representan en sus métodos.\"; \"Los Objetos se analizan desde lo general a lo particular.\"; \"Cualquiera de las clases se puede instanciar.\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 151,
    "question": "Orientación a Objetos. En la siguiente Imagen (Curso <>--- 1.. Asignatura) se representa una relación de:*",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Generalización",
        "isCorrect": false
      },
      {
        "text": "Agregación",
        "isCorrect": true
      },
      {
        "text": "Composición",
        "isCorrect": false
      },
      {
        "text": "Asociación",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En UML: la Agregación (rombo vacío) modela una relación 'todo-parte' compartida o débil (ej. un Curso y sus Asignaturas, un Vehículo y sus ruedas/motor). La Composición (rombo sombreado) es una agregación fuerte donde el ciclo de vida de las partes depende del compuesto (ej. Libro y Capítulos: si el libro desaparece, el capítulo deja de existir). La Generalización representa la herencia (Vehículo <- Coche).",
      "incorrect": "Confundir rombo vacío con rombo relleno o afirmar que en la composición las partes subsisten de forma independiente tras la destrucción del todo es conceptualmente incorrecto en UML."
    }
  },
  {
    "id": 152,
    "question": "Orientación a Objetos. En la siguiente Imagen (Cliente --- vive en --- Dirección) se representa una relación de:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Generalización",
        "isCorrect": false
      },
      {
        "text": "Composición",
        "isCorrect": false
      },
      {
        "text": "Agregación",
        "isCorrect": false
      },
      {
        "text": "Asociación",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En UML: la Agregación (rombo vacío) modela una relación 'todo-parte' compartida o débil (ej. un Curso y sus Asignaturas, un Vehículo y sus ruedas/motor). La Composición (rombo sombreado) es una agregación fuerte donde el ciclo de vida de las partes depende del compuesto (ej. Libro y Capítulos: si el libro desaparece, el capítulo deja de existir). La Generalización representa la herencia (Vehículo <- Coche).",
      "incorrect": "Confundir rombo vacío con rombo relleno o afirmar que en la composición las partes subsisten de forma independiente tras la destrucción del todo es conceptualmente incorrecto en UML."
    }
  },
  {
    "id": 153,
    "question": "Orientación a Objetos. En la siguiente Imagen (Libro <#>--- 1.. Capitulo) se representa una relación de:*",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Asociación",
        "isCorrect": false
      },
      {
        "text": "Generalización",
        "isCorrect": false
      },
      {
        "text": "Composición",
        "isCorrect": true
      },
      {
        "text": "Agregación",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En UML: la Agregación (rombo vacío) modela una relación 'todo-parte' compartida o débil (ej. un Curso y sus Asignaturas, un Vehículo y sus ruedas/motor). La Composición (rombo sombreado) es una agregación fuerte donde el ciclo de vida de las partes depende del compuesto (ej. Libro y Capítulos: si el libro desaparece, el capítulo deja de existir). La Generalización representa la herencia (Vehículo <- Coche).",
      "incorrect": "Confundir rombo vacío con rombo relleno o afirmar que en la composición las partes subsisten de forma independiente tras la destrucción del todo es conceptualmente incorrecto en UML."
    }
  },
  {
    "id": 154,
    "question": "Toda Entidad del mundo real que tiene características (atributos), propiedades y cumple con determinadas funciones es:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Un Objeto",
        "isCorrect": true
      },
      {
        "text": "Una Abstracción",
        "isCorrect": false
      },
      {
        "text": "Una Clase",
        "isCorrect": false
      },
      {
        "text": "Una instancia de un Objeto",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 155,
    "question": "¿Cuál de las siguientes definiciones se ajusta mejor a lo que se entiende por un \"objeto\" en Orientada a Objetos?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Un objeto es parte de la herencia de una clase.",
        "isCorrect": false
      },
      {
        "text": "Una clase es una instancia de un objeto generada por \"upcasting\"",
        "isCorrect": false
      },
      {
        "text": "Un objeto es una instancia de una clase.",
        "isCorrect": true
      },
      {
        "text": "Un objeto es una instancia de una metaclase.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 156,
    "question": "¿Cómo se denomina cada uno de los objetos individuales pertenecientes a una clase?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Participación",
        "isCorrect": false
      },
      {
        "text": "Ente",
        "isCorrect": false
      },
      {
        "text": "Abstracción",
        "isCorrect": false
      },
      {
        "text": "Instancia",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 157,
    "question": "Están conformados por datos o propiedades, por un comportamiento y poseen una identidad o identificación única respecto a otros objetos:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Comportamiento",
        "isCorrect": false
      },
      {
        "text": "Objetos",
        "isCorrect": true
      },
      {
        "text": "Clases",
        "isCorrect": false
      },
      {
        "text": "Herencia",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 158,
    "question": "Cuál de estas afirmaciones sobre orientación a objetos es FALSA:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Un objeto es la instancia de una clase.",
        "isCorrect": false
      },
      {
        "text": "Las clases se pueden organizar en una jerarquía de herencias.",
        "isCorrect": false
      },
      {
        "text": "Una nueva clase toma sus métodos y datos de su objeto padre.",
        "isCorrect": true
      },
      {
        "text": "Una de sus características es la reusabilidad.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 159,
    "question": "En programación orientada a objetos, la propiedad por la cual un mismo mensaje puede originar conductas diferentes al ser recibido por distintos objetos se denomina:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Polimorfismo",
        "isCorrect": true
      },
      {
        "text": "Encapsulamiento",
        "isCorrect": false
      },
      {
        "text": "Herencia",
        "isCorrect": false
      },
      {
        "text": "Reusabilidad",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 160,
    "question": "Identifique entre las siguientes cuáles son una de las Propiedades o características fundamentales que tiene un \"objeto\":",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Identidad",
        "isCorrect": true
      },
      {
        "text": "Comportamiento",
        "isCorrect": true
      },
      {
        "text": "Generalización",
        "isCorrect": false
      },
      {
        "text": "Herencia",
        "isCorrect": false
      },
      {
        "text": "Estado",
        "isCorrect": true
      },
      {
        "text": "Agregación",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 161,
    "question": "¿Cuál de los siguientes NO es una propiedad del modelo orientado a objetos?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Encapsulamiento",
        "isCorrect": false
      },
      {
        "text": "Abstracción",
        "isCorrect": false
      },
      {
        "text": "Herencia",
        "isCorrect": false
      },
      {
        "text": "Independencia",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 162,
    "question": "La relación entre estado y comportamiento de un objeto se da por que:",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "El estado de un Objeto condiciona su futuro comportamiento.",
        "isCorrect": true
      },
      {
        "text": "Los Objetos no tienen estado.",
        "isCorrect": false
      },
      {
        "text": "El estado de un Objeto es dependiente el polimorfismo que el mismo tiene.",
        "isCorrect": false
      },
      {
        "text": "El estado de un Objeto es el resultado de su último comportamiento.",
        "isCorrect": true
      },
      {
        "text": "El estado de un Objeto es totalmente independiente a su comportamiento.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 163,
    "question": "Señale cuál de estas afirmaciones corresponden a una relación de agregación: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Un vehículo es tanto un camión como un turismo.",
        "isCorrect": false
      },
      {
        "text": "La conducción de motocicletas no necesita carné especial.",
        "isCorrect": false
      },
      {
        "text": "Los vehículos de gran tonelaje requieren conductores expertos.",
        "isCorrect": false
      },
      {
        "text": "Un vehículo tiene motor, ruedas, dirección y chasis.",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Programación Extrema (XP)",
    "justification": {
      "correct": "En UML: la Agregación (rombo vacío) modela una relación 'todo-parte' compartida o débil (ej. un Curso y sus Asignaturas, un Vehículo y sus ruedas/motor). La Composición (rombo sombreado) es una agregación fuerte donde el ciclo de vida de las partes depende del compuesto (ej. Libro y Capítulos: si el libro desaparece, el capítulo deja de existir). La Generalización representa la herencia (Vehículo <- Coche).",
      "incorrect": "Confundir rombo vacío con rombo relleno o afirmar que en la composición las partes subsisten de forma independiente tras la destrucción del todo es conceptualmente incorrecto en UML."
    }
  },
  {
    "id": 164,
    "question": "Complete las frases sobre Orientación a Objetos:",
    "type": "multiple",
    "correctCount": 4,
    "options": [
      {
        "text": "Todo objeto tiene identidad + estado + comportamiento",
        "isCorrect": true
      },
      {
        "text": "Protocolo es el conjunto de mensajes a los cuales un objeto puede responder.",
        "isCorrect": true
      },
      {
        "text": "El Estado de un objeto condiciona sus futuros comportamientos.",
        "isCorrect": true
      },
      {
        "text": "Al enviarle un Mensaje a un objeto, este responde activando el Método asociado al mismo.",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 165,
    "question": "Orientación a Objetos. Relacione los siguientes afirmaciones con sus correspondientes conceptos:",
    "type": "multiple",
    "correctCount": 5,
    "options": [
      {
        "text": "Indica que sabe hacer el objeto, cuales son sus responsabilidades → Comportamiento",
        "isCorrect": true
      },
      {
        "text": "Mecanismo que permite definir e invocar funciones idénticas en denominación e interfaz, pero con implementación diferente → Polimorfismo",
        "isCorrect": true
      },
      {
        "text": "Plantilla para construir (instanciar) objetos → Clase",
        "isCorrect": true
      },
      {
        "text": "Cualidad de los objetos de ocultar detalles de implementación y su estado interno → Encapsulamiento",
        "isCorrect": true
      },
      {
        "text": "Se utilizan para representar aquellas características propias del objeto y a los objetos con los que deberá colaborar a lo largo de su vida → Atributos",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 166,
    "question": "Orientación a Objetos. En la columna B escriba el concepto cuya definición se ha establecido en la columna A:",
    "type": "multiple",
    "correctCount": 5,
    "options": [
      {
        "text": "Generalización de los objetos que tienen los mismos atributos y comportamiento → Clase",
        "isCorrect": true
      },
      {
        "text": "Cualidad que tienen los objetos de ocultar detalles de implementación y su estado interno → Encapsulamiento",
        "isCorrect": true
      },
      {
        "text": "Mecanismo que permite definir una clase de objetos tomando como base la definición de otra clase → Herencia",
        "isCorrect": true
      },
      {
        "text": "Mecanismo que permite definir e invocar funciones idénticas en denominación e interfaz, pero con implementación diferente → Polimorfismo",
        "isCorrect": true
      },
      {
        "text": "Cada átomo de comportamiento que se desencadena a consecuencia de un estímulo externo, representado en forma de mensaje enviado por otro objeto → Metodo",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 167,
    "question": "Señale cuál de estas afirmaciones corresponden a una relación de agregación: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Un vehículo es tanto un camión como un turismo.",
        "isCorrect": false
      },
      {
        "text": "Los vehículos de gran tonelaje requieren conductores expertos",
        "isCorrect": false
      },
      {
        "text": "La conducción de motocicletas no necesita carné especial",
        "isCorrect": false
      },
      {
        "text": "Un vehículo tiene motor, ruedas, dirección y chasis",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Programación Extrema (XP)",
    "justification": {
      "correct": "En UML: la Agregación (rombo vacío) modela una relación 'todo-parte' compartida o débil (ej. un Curso y sus Asignaturas, un Vehículo y sus ruedas/motor). La Composición (rombo sombreado) es una agregación fuerte donde el ciclo de vida de las partes depende del compuesto (ej. Libro y Capítulos: si el libro desaparece, el capítulo deja de existir). La Generalización representa la herencia (Vehículo <- Coche).",
      "incorrect": "Confundir rombo vacío con rombo relleno o afirmar que en la composición las partes subsisten de forma independiente tras la destrucción del todo es conceptualmente incorrecto en UML."
    }
  },
  {
    "id": 168,
    "question": "En Orientación a Objetos las relaciones todo - partes, cuales de las siguientes son afirmaciones que corresponden a la Composición:",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "Las partes pueden cambiar de un agregado a otro",
        "isCorrect": false
      },
      {
        "text": "Las partes pueden existir incluso después de que el agregado sea \"desmontado\" o destruido",
        "isCorrect": false
      },
      {
        "text": "El ciclo de vida de las partes depende del ciclo de vida del agregado",
        "isCorrect": true
      },
      {
        "text": "El ciclo de vida del agregado depende del ciclo de vida de las partes",
        "isCorrect": false
      },
      {
        "text": "Es una forma fuerte de agregación",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En UML: la Agregación (rombo vacío) modela una relación 'todo-parte' compartida o débil (ej. un Curso y sus Asignaturas, un Vehículo y sus ruedas/motor). La Composición (rombo sombreado) es una agregación fuerte donde el ciclo de vida de las partes depende del compuesto (ej. Libro y Capítulos: si el libro desaparece, el capítulo deja de existir). La Generalización representa la herencia (Vehículo <- Coche).",
      "incorrect": "Confundir rombo vacío con rombo relleno o afirmar que en la composición las partes subsisten de forma independiente tras la destrucción del todo es conceptualmente incorrecto en UML."
    }
  },
  {
    "id": 169,
    "question": "Respecto las relaciones de agregación y composición entre clases de objetos, es cierto que:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "La b) y además, la agregación se representa en el diagrama de clases mediante una línea de asociación entre las clases implicadas, finalizada en un rombo vacío en el extremo del \"todo\" (siendo b: \"La agregación expresa una relación 'todo / parte' o 'forma parte de' entre los objetos implicados. La composición es una forma más fuerte de agregación, de forma que si el 'objeto compuesto' es eliminado o desaparece, el 'objeto componente' deja de existir.\")",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Programación Extrema (XP)",
    "justification": {
      "correct": "En UML: la Agregación (rombo vacío) modela una relación 'todo-parte' compartida o débil (ej. un Curso y sus Asignaturas, un Vehículo y sus ruedas/motor). La Composición (rombo sombreado) es una agregación fuerte donde el ciclo de vida de las partes depende del compuesto (ej. Libro y Capítulos: si el libro desaparece, el capítulo deja de existir). La Generalización representa la herencia (Vehículo <- Coche).",
      "incorrect": "Confundir rombo vacío con rombo relleno o afirmar que en la composición las partes subsisten de forma independiente tras la destrucción del todo es conceptualmente incorrecto en UML."
    }
  },
  {
    "id": 170,
    "question": "Orientación a Objetos. En la siguiente Imagen (Departamento 0..1 --- dirige / director --- 1 Profesor) se representa una relación de:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Asociación",
        "isCorrect": true
      },
      {
        "text": "Composición",
        "isCorrect": false
      },
      {
        "text": "Dependencia",
        "isCorrect": false
      },
      {
        "text": "Agregación",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En UML: la Agregación (rombo vacío) modela una relación 'todo-parte' compartida o débil (ej. un Curso y sus Asignaturas, un Vehículo y sus ruedas/motor). La Composición (rombo sombreado) es una agregación fuerte donde el ciclo de vida de las partes depende del compuesto (ej. Libro y Capítulos: si el libro desaparece, el capítulo deja de existir). La Generalización representa la herencia (Vehículo <- Coche).",
      "incorrect": "Confundir rombo vacío con rombo relleno o afirmar que en la composición las partes subsisten de forma independiente tras la destrucción del todo es conceptualmente incorrecto en UML."
    }
  },
  {
    "id": 171,
    "question": "Cuál de las siguientes NO es una de las características fundamentales de un \"objeto\" son:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Generalización",
        "isCorrect": true
      },
      {
        "text": "Estado",
        "isCorrect": false
      },
      {
        "text": "Identidad",
        "isCorrect": false
      },
      {
        "text": "Comportamiento",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 172,
    "question": "En Orientación a Objetos ¿Cómo se denomina la clase que no tiene instancias?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Invisible",
        "isCorrect": false
      },
      {
        "text": "Huérfana",
        "isCorrect": false
      },
      {
        "text": "Abstracta",
        "isCorrect": true
      },
      {
        "text": "No existen clases sin instancias",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 173,
    "question": "En Orientación a Objetos, una clase abstracta No puede:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Ser superclase",
        "isCorrect": false
      },
      {
        "text": "Contener métodos no abstractos",
        "isCorrect": false
      },
      {
        "text": "Implementar una interfaz",
        "isCorrect": false
      },
      {
        "text": "Ser instanciada",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En el Paradigma Orientado a Objetos: una Clase es la plantilla que define atributos y comportamientos; un Objeto es una Instancia concreta de una clase caracterizada por Identidad, Estado y Comportamiento. El Encapsulamiento oculta la estructura interna permitiendo acceso solo por su interfaz; el Polimorfismo permite responder de distinta forma a un mismo mensaje; y una Clase Abstracta NO puede ser instanciada directamente.",
      "incorrect": "Afirmar que se pueden crear instancias de una clase abstracta es una incorrección clásica en POO. Las nuevas clases heredan de otras clases (superclases), no de 'objetos padre'. La independencia no es una propiedad fundamental de objetos ya que estos colaboran enviándose mensajes."
    }
  },
  {
    "id": 174,
    "question": "Orientación a Objetos. En el siguiente diagrama UML (Alumno * --- solicita --- 0.. Libro, con clase Préstamo conectada por línea punteada):*",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Préstamo como SubClase de Alumno y Libro",
        "isCorrect": false
      },
      {
        "text": "Una Composición de Préstamo, Alumno y Libro",
        "isCorrect": false
      },
      {
        "text": "Un enlace de la asociación solicita",
        "isCorrect": false
      },
      {
        "text": "Préstamo como Clase Asociación",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En UML, una Clase Asociación (ej. Préstamo conectada con línea punteada entre Alumno y Libro) se utiliza cuando la relación entre dos clases tiene atributos propios (como la fecha de préstamo) que dependen conjuntamente de ambas instancias.",
      "incorrect": "No es una subclase ni una agregación; es una asociación dotada de propiedades de clase."
    }
  },
  {
    "id": 175,
    "question": "Conjunto de objetos del Contexto del Problema, que tienen las mismas características y el mismo comportamiento:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Comportamiento del Objeto",
        "isCorrect": false
      },
      {
        "text": "Atributo",
        "isCorrect": false
      },
      {
        "text": "Instancias de Objeto",
        "isCorrect": false
      },
      {
        "text": "Clase",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "La afirmación correcta (\"Clase\") se deriva rigurosamente de la teoría de Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Comportamiento del Objeto\"; \"Atributo\"; \"Instancias de Objeto\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 176,
    "question": "Identifique cual de las siguientes imágenes del Flujo de Captura de Requisitos del Proceso Unificado es la correcta:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Opción A",
        "isCorrect": false
      },
      {
        "text": "Opción B",
        "isCorrect": false
      },
      {
        "text": "Opción C",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 177,
    "question": "Cuál de los siguientes son Objetivos de la fase de Inicio del Proceso Unificado?",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Identificar los riesgos críticos y elaborar un plan para mitigarlos",
        "isCorrect": true
      },
      {
        "text": "Determinar la Viabilidad del Proyecto",
        "isCorrect": true
      },
      {
        "text": "Establecer al menos una solución potencial, identificando una arquitectura candidata",
        "isCorrect": true
      },
      {
        "text": "Elaborar el plan detallado para cada iteración de la fase de construcción",
        "isCorrect": false
      },
      {
        "text": "Obtener una comprensión detallada de los requisitos especificando la mayoría de los Casos de Uso",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 178,
    "question": "Fase del Proceso Unificado en la que se realiza si es necesario la conversión de datos, entrenamiento de usuarios corrección de defectos de la versión beta y ayuda en línea:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Construcción",
        "isCorrect": false
      },
      {
        "text": "Elaboración",
        "isCorrect": false
      },
      {
        "text": "Transición",
        "isCorrect": true
      },
      {
        "text": "Inicio",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 179,
    "question": "Fase del Proceso Unificado en la que se somete el producto a prueba de un grupo mínimo de usuario y se realizan las modificaciones en respuesta a las observaciones hechas por los mismo (usuarios):",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Transición",
        "isCorrect": true
      },
      {
        "text": "Inicio",
        "isCorrect": false
      },
      {
        "text": "Construcción",
        "isCorrect": false
      },
      {
        "text": "Elaboración",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 180,
    "question": "¿Cuál de las Fases del Proceso Unificado se da por concluida cuando el cliente y los usuarios están conformes con el producto?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Construcción",
        "isCorrect": false
      },
      {
        "text": "Modelado",
        "isCorrect": false
      },
      {
        "text": "Transición",
        "isCorrect": true
      },
      {
        "text": "Elaboración",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 181,
    "question": "Identifique entre las siguientes, cuales son las fases en el Proceso Unificado:",
    "type": "multiple",
    "correctCount": 4,
    "options": [
      {
        "text": "Requisitos",
        "isCorrect": false
      },
      {
        "text": "Construcción",
        "isCorrect": true
      },
      {
        "text": "Arquitectura",
        "isCorrect": false
      },
      {
        "text": "Elaboración",
        "isCorrect": true
      },
      {
        "text": "Transición",
        "isCorrect": true
      },
      {
        "text": "Análisis",
        "isCorrect": false
      },
      {
        "text": "Inicio",
        "isCorrect": true
      },
      {
        "text": "Implementación",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 182,
    "question": "Las fases del proceso unificado de desarrollo son:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Investigación, Desarrollo, Prueba, Implementación",
        "isCorrect": false
      },
      {
        "text": "Inicio, Elaboración, Construcción, Transición",
        "isCorrect": true
      },
      {
        "text": "Inicio, Investigación, Construcción, Prueba",
        "isCorrect": false
      },
      {
        "text": "Requisitos, Análisis, Diseño, Implementación y Prueba",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Manifiesto e Historias de Usuario",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 183,
    "question": "La mayor parte del flujo de Análisis en el Proceso Unificado se lleva a cabo en la:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Disciplina Elaboración",
        "isCorrect": false
      },
      {
        "text": "Fase Construcción",
        "isCorrect": false
      },
      {
        "text": "Fase Elaboración",
        "isCorrect": true
      },
      {
        "text": "Fase Inicio",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 184,
    "question": "Identifique cual de las siguientes imágenes del Flujo de Análisis del Proceso Unificado es la correcta:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "FA_Err2",
        "isCorrect": false
      },
      {
        "text": "FA_Corr",
        "isCorrect": true
      },
      {
        "text": "FA_Err3",
        "isCorrect": false
      },
      {
        "text": "FA_Err",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "La afirmación correcta (\"FA_Corr\") se deriva rigurosamente de la teoría de Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"FA_Err2\"; \"FA_Err3\"; \"FA_Err\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 185,
    "question": "De acuerdo al PUDS, ¿cuál de los siguientes NO es un flujo de trabajo del proceso?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Pruebas",
        "isCorrect": false
      },
      {
        "text": "Modelado de negocio",
        "isCorrect": false
      },
      {
        "text": "Entorno de desarrollo.",
        "isCorrect": true
      },
      {
        "text": "Despliegue",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el PUDS: los flujos fundamentales de ingeniería son Requisitos, Análisis, Diseño, Implementación y Pruebas; los flujos de soporte son Gestión de Configuración y Cambio, Gestión del Proyecto y Entorno. En Análisis, los trabajadores clave son el Arquitecto, el Ingeniero de Casos de Uso y el Ingeniero de Componentes (responsable de analizar clases y paquetes de análisis). En Requisitos, el Analista elabora el Glosario de Términos y estructura el modelo de casos de uso.",
      "incorrect": "El Entorno de desarrollo y la Gestión de configuración son flujos de soporte técnico, no flujos de proceso fundamentales. El Analista de Requisitos no analiza componentes ni define la arquitectura ejecutable."
    }
  },
  {
    "id": 186,
    "question": "De acuerdo al Proceso Unificado, de los siguientes ¿Cuáles son flujo de trabajo de soporte?",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "Elaboración",
        "isCorrect": false
      },
      {
        "text": "Despliegue",
        "isCorrect": false
      },
      {
        "text": "Pruebas",
        "isCorrect": false
      },
      {
        "text": "Gestión de la configuración",
        "isCorrect": true
      },
      {
        "text": "Identificar las HU a incluir en el Sprint",
        "isCorrect": false
      },
      {
        "text": "Entorno de desarrollo",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "En el PUDS: los flujos fundamentales de ingeniería son Requisitos, Análisis, Diseño, Implementación y Pruebas; los flujos de soporte son Gestión de Configuración y Cambio, Gestión del Proyecto y Entorno. En Análisis, los trabajadores clave son el Arquitecto, el Ingeniero de Casos de Uso y el Ingeniero de Componentes (responsable de analizar clases y paquetes de análisis). En Requisitos, el Analista elabora el Glosario de Términos y estructura el modelo de casos de uso.",
      "incorrect": "El Entorno de desarrollo y la Gestión de configuración son flujos de soporte técnico, no flujos de proceso fundamentales. El Analista de Requisitos no analiza componentes ni define la arquitectura ejecutable."
    }
  },
  {
    "id": 187,
    "question": "De acuerdo al Proceso Unificado, de los siguientes ¿Cuáles son flujo de trabajo de soporte? (Repetida)",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "Despliegue",
        "isCorrect": false
      },
      {
        "text": "Identificar las HU a incluir en el Sprint",
        "isCorrect": false
      },
      {
        "text": "Gestión de la configuración",
        "isCorrect": true
      },
      {
        "text": "Pruebas",
        "isCorrect": false
      },
      {
        "text": "Construcción",
        "isCorrect": false
      },
      {
        "text": "Entorno de desarrollo",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "En el PUDS: los flujos fundamentales de ingeniería son Requisitos, Análisis, Diseño, Implementación y Pruebas; los flujos de soporte son Gestión de Configuración y Cambio, Gestión del Proyecto y Entorno. En Análisis, los trabajadores clave son el Arquitecto, el Ingeniero de Casos de Uso y el Ingeniero de Componentes (responsable de analizar clases y paquetes de análisis). En Requisitos, el Analista elabora el Glosario de Términos y estructura el modelo de casos de uso.",
      "incorrect": "El Entorno de desarrollo y la Gestión de configuración son flujos de soporte técnico, no flujos de proceso fundamentales. El Analista de Requisitos no analiza componentes ni define la arquitectura ejecutable."
    }
  },
  {
    "id": 188,
    "question": "Identifique entre los siguientes, cuales son flujos de trabajo fundamentales en el Proceso Unificado:",
    "type": "multiple",
    "correctCount": 4,
    "options": [
      {
        "text": "Transición",
        "isCorrect": false
      },
      {
        "text": "Requisitos",
        "isCorrect": true
      },
      {
        "text": "Análisis",
        "isCorrect": true
      },
      {
        "text": "Construcción",
        "isCorrect": false
      },
      {
        "text": "Pruebas",
        "isCorrect": true
      },
      {
        "text": "Implementación",
        "isCorrect": true
      },
      {
        "text": "Arquitectura",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el PUDS: los flujos fundamentales de ingeniería son Requisitos, Análisis, Diseño, Implementación y Pruebas; los flujos de soporte son Gestión de Configuración y Cambio, Gestión del Proyecto y Entorno. En Análisis, los trabajadores clave son el Arquitecto, el Ingeniero de Casos de Uso y el Ingeniero de Componentes (responsable de analizar clases y paquetes de análisis). En Requisitos, el Analista elabora el Glosario de Términos y estructura el modelo de casos de uso.",
      "incorrect": "El Entorno de desarrollo y la Gestión de configuración son flujos de soporte técnico, no flujos de proceso fundamentales. El Analista de Requisitos no analiza componentes ni define la arquitectura ejecutable."
    }
  },
  {
    "id": 189,
    "question": "Identifique entre los siguientes, cuales son flujos de trabajo fundamentales en el Proceso Unificado: (Repetida)",
    "type": "multiple",
    "correctCount": 4,
    "options": [
      {
        "text": "Pruebas",
        "isCorrect": true
      },
      {
        "text": "Requisitos",
        "isCorrect": true
      },
      {
        "text": "Transición",
        "isCorrect": false
      },
      {
        "text": "Análisis",
        "isCorrect": true
      },
      {
        "text": "Implementación",
        "isCorrect": true
      },
      {
        "text": "Arquitectura",
        "isCorrect": false
      },
      {
        "text": "Construcción",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el PUDS: los flujos fundamentales de ingeniería son Requisitos, Análisis, Diseño, Implementación y Pruebas; los flujos de soporte son Gestión de Configuración y Cambio, Gestión del Proyecto y Entorno. En Análisis, los trabajadores clave son el Arquitecto, el Ingeniero de Casos de Uso y el Ingeniero de Componentes (responsable de analizar clases y paquetes de análisis). En Requisitos, el Analista elabora el Glosario de Términos y estructura el modelo de casos de uso.",
      "incorrect": "El Entorno de desarrollo y la Gestión de configuración son flujos de soporte técnico, no flujos de proceso fundamentales. El Analista de Requisitos no analiza componentes ni define la arquitectura ejecutable."
    }
  },
  {
    "id": 190,
    "question": "Señale la afirmación falsa sobre la vida del Proceso Unificado:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Cada fase termina con un hito.",
        "isCorrect": false
      },
      {
        "text": "Un hito controla el progreso del proyecto.",
        "isCorrect": false
      },
      {
        "text": "El resultado de una iteración es una versión ejecutable orientada a la entrega.",
        "isCorrect": true
      },
      {
        "text": "Dentro de cada fase se puede, a su vez, descomponer el trabajo en iteraciones con sus incrementos resultantes.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 191,
    "question": "En el del Proceso Unificado la mayor cantidad de iteraciones suele realizarse en la:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Fase Elaboración",
        "isCorrect": false
      },
      {
        "text": "Fase Construcción",
        "isCorrect": true
      },
      {
        "text": "Disciplina Elaboración",
        "isCorrect": false
      },
      {
        "text": "Fase de Inicio",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 192,
    "question": "En el Proceso Unificado, el recorrido más o menos completo a lo largo de todos los flujos de trabajos fundamentales es:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Un Hito",
        "isCorrect": false
      },
      {
        "text": "Una Iteración",
        "isCorrect": false
      },
      {
        "text": "Una Fase",
        "isCorrect": false
      },
      {
        "text": "Un Ciclo",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 193,
    "question": "En el análisis del proceso unificado las clases entidad:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Modelan exclusivamente la interacción del usuario y el sistema a desarrollar.",
        "isCorrect": false
      },
      {
        "text": "Representa la lógica de negocio asociada a la clase de control.",
        "isCorrect": false
      },
      {
        "text": "Modelan la interacción entre el actor y el sistema a desarrollar.",
        "isCorrect": false
      },
      {
        "text": "Representan la información de larga vida en el sistema.",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Análisis del PUDS, los estereotipos de clases de análisis son: Clases de Interfaz (modelan la interacción entre el actor y el sistema), Clases de Control (coordinan las reglas de negocio y flujos de un caso de uso, con flecha circular) y Clases de Entidad (representan la información persistente o de larga vida del sistema, con círculo y línea inferior). Los paquetes de análisis agrupan clases fuertemente cohesionadas con acoplamiento débil hacia el exterior y pueden anidarse.",
      "incorrect": "Las clases entidad no modelan pantallas o botones (eso es interfaz) ni gestionan el flujo temporal (eso es control)."
    }
  },
  {
    "id": 194,
    "question": "Cual de los siguientes artefactos son resultantes del trabajo de captura de requisitos no funcionales:",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "Lista de características",
        "isCorrect": false
      },
      {
        "text": "Modelo del Dominio",
        "isCorrect": false
      },
      {
        "text": "Lista de requisitos adicionales",
        "isCorrect": true
      },
      {
        "text": "Casos de uso concretos",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "La afirmación correcta (\"Lista de requisitos adicionales\"; \"Casos de uso concretos\") se deriva rigurosamente de la teoría de Unidad 4: Modelado de Casos de Uso (UML), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Lista de características\"; \"Modelo del Dominio\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 195,
    "question": "En el Proceso Unificado de Desarrollo de Software:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "La dimensión temporal del proceso se expresa en términos de ciclos, fases, iteraciones e hitos",
        "isCorrect": true
      },
      {
        "text": "La dimensión temporal del proceso se expresa en términos de actividades, productos intermedios, perfiles de trabajo o roles y flujos de trabajo.",
        "isCorrect": false
      },
      {
        "text": "La dimensión estática del proceso se expresa en términos de ciclos, fases, iteraciones e hitos",
        "isCorrect": false
      },
      {
        "text": "En la dimensión estática, cada ciclo se compone de cuatro fases secuenciales (inicio, elaboración, construcción y transición)",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Programación Extrema (XP)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 196,
    "question": "En cuanto a los paquetes de análisis:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "El acoplamiento entre los paquetes debe ser débil",
        "isCorrect": true
      },
      {
        "text": "Son artefactos que existen en tiempo de ejecución",
        "isCorrect": false
      },
      {
        "text": "Un paquete agrupa el conjunto de clases de análisis necesarias para soportar dos o mas procesos de negocio invocados por dos o más actores",
        "isCorrect": false
      },
      {
        "text": "Facilitan el razonamiento sobre el sistema ya que permiten agrupar en un solo paquete todas las clases de análisis que están débilmente cohesionadas",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En el Análisis del PUDS, los estereotipos de clases de análisis son: Clases de Interfaz (modelan la interacción entre el actor y el sistema), Clases de Control (coordinan las reglas de negocio y flujos de un caso de uso, con flecha circular) y Clases de Entidad (representan la información persistente o de larga vida del sistema, con círculo y línea inferior). Los paquetes de análisis agrupan clases fuertemente cohesionadas con acoplamiento débil hacia el exterior y pueden anidarse.",
      "incorrect": "Las clases entidad no modelan pantallas o botones (eso es interfaz) ni gestionan el flujo temporal (eso es control)."
    }
  },
  {
    "id": 197,
    "question": "Para el Proceso Unificado, el plan detallado para cada iteración de la fase de construcción se lo establece en:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "La Fase Construcción",
        "isCorrect": false
      },
      {
        "text": "La Fase Inicio",
        "isCorrect": false
      },
      {
        "text": "La Fase Elaboración",
        "isCorrect": true
      },
      {
        "text": "El Flujo Elaboración",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 198,
    "question": "¿Cuáles de las siguientes características son las que resumen al Proceso Unificado?",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Está orientado a equipos pequeños e impuesto internamente",
        "isCorrect": false
      },
      {
        "text": "Preparado para cambios en el proyecto",
        "isCorrect": false
      },
      {
        "text": "Dirigido por casos de uso",
        "isCorrect": true
      },
      {
        "text": "Iterativo e Incremental",
        "isCorrect": true
      },
      {
        "text": "Centrado en las personas",
        "isCorrect": false
      },
      {
        "text": "Centrado en la arquitectura",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 199,
    "question": "¿Cuáles de las siguientes afirmaciones son correctas sobre el ciclo de vida en el Proceso Unificado?",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Propone iteraciones controladas, lo que reduce el costo del riesgo a un solo incremento",
        "isCorrect": true
      },
      {
        "text": "Es la mejor propuesta metodológica para cualquier tipo de proyecto.",
        "isCorrect": false
      },
      {
        "text": "Es la primer propuesta metodológica ágil",
        "isCorrect": false
      },
      {
        "text": "La vida de un sistema se repite a lo largo de una serie de ciclos donde cada ciclo concluye con una versión del producto",
        "isCorrect": true
      },
      {
        "text": "Es un marco genérico que puede especializarse de acuerdo al proyecto particular",
        "isCorrect": true
      },
      {
        "text": "Es un estándar para desarrollar software de Calidad",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 200,
    "question": "Cuáles de las siguientes son mejores prácticas que el Proceso Unificado define como implementarlas?",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Modelar Visualmente",
        "isCorrect": true
      },
      {
        "text": "Que responsables del negocio y desarrolladores trabajen juntos de forma cotidiana",
        "isCorrect": false
      },
      {
        "text": "Evitar la documentación exhaustiva",
        "isCorrect": false
      },
      {
        "text": "Verificar la Calidad Continuamente",
        "isCorrect": true
      },
      {
        "text": "Usar Arquitecturas Basadas en Componentes",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 201,
    "question": "En el Proceso Unificado, en todas las iteraciones se dedica aproximadamente el mismo esfuerzo a los distintos flujos de trabajo:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Falso",
        "isCorrect": true
      },
      {
        "text": "Verdadero",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 202,
    "question": "El PU es un marco de trabajo que se puede adaptar conforme al proyecto particular:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Verdadero",
        "isCorrect": true
      },
      {
        "text": "Falso",
        "isCorrect": false
      }
    ],
    "theme": "Ingeniería de Software: Modelado y Requisitos",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 203,
    "question": "Un paquete de Análisis puede estar compuesto de otros paquetes de Análisis:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Falso",
        "isCorrect": false
      },
      {
        "text": "Verdadero",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Análisis del PUDS, los estereotipos de clases de análisis son: Clases de Interfaz (modelan la interacción entre el actor y el sistema), Clases de Control (coordinan las reglas de negocio y flujos de un caso de uso, con flecha circular) y Clases de Entidad (representan la información persistente o de larga vida del sistema, con círculo y línea inferior). Los paquetes de análisis agrupan clases fuertemente cohesionadas con acoplamiento débil hacia el exterior y pueden anidarse.",
      "incorrect": "Las clases entidad no modelan pantallas o botones (eso es interfaz) ni gestionan el flujo temporal (eso es control)."
    }
  },
  {
    "id": 204,
    "question": "El Proceso Unificado está dirigido por:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Casos de Uso",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 205,
    "question": "Complete la frase: \"Las [Herramientas] son software que se utiliza para automatizar las actividades definidas en el proceso\":",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Herramientas",
        "isCorrect": true
      }
    ],
    "theme": "Ingeniería de Software: Modelado y Requisitos",
    "justification": {
      "correct": "En los fundamentos de procesos de ingeniería de software del PUDS: 'Las Herramientas son software que se utiliza para automatizar las actividades definidas en el proceso' y 'los Proyectos construyen el producto' al instanciar el proceso organizativo.",
      "incorrect": "El producto es el resultado entregable del proyecto, no quien lo construye."
    }
  },
  {
    "id": 206,
    "question": "Complete la frase: \"Según el Proceso Unificado, los [Proyectos] construyen el producto\":",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Proyectos",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En los fundamentos de procesos de ingeniería de software del PUDS: 'Las Herramientas son software que se utiliza para automatizar las actividades definidas en el proceso' y 'los Proyectos construyen el producto' al instanciar el proceso organizativo.",
      "incorrect": "El producto es el resultado entregable del proyecto, no quien lo construye."
    }
  },
  {
    "id": 207,
    "question": "Diagrama de trabajadores y actividades del PU (Arquitecto -> Analizar una clase -> Ingeniero de componentes -> Analizar un paquete):",
    "type": "multiple",
    "correctCount": 4,
    "options": [
      {
        "text": "Trabajador superior: Arquitecto",
        "isCorrect": true
      },
      {
        "text": "Actividad media: Analizar una clase",
        "isCorrect": true
      },
      {
        "text": "Trabajador inferior: Ingeniero de componentes",
        "isCorrect": true
      },
      {
        "text": "Actividad derecha: Analizar un paquete",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "La afirmación correcta (\"Trabajador superior: Arquitecto\"; \"Actividad media: Analizar una clase\"; \"Trabajador inferior: Ingeniero de componentes\"; \"Actividad derecha: Analizar un paquete\") se deriva rigurosamente de la teoría de Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "La pregunta valida de forma unívoca la definición canónica del concepto según el material evaluativo."
    }
  },
  {
    "id": 208,
    "question": "Diagrama del Flujo de Captura de Requisitos del PU (Analista de Sistemas -> Priorizar los casos de uso -> Detallar un caso de uso -> Diseñador de Interfaces de Usuarios / Estructurar el modelo de casos de uso):",
    "type": "multiple",
    "correctCount": 5,
    "options": [
      {
        "text": "Trabajador 1: Analista de Sistemas",
        "isCorrect": true
      },
      {
        "text": "Actividad 2: Priorizar los casos de uso",
        "isCorrect": true
      },
      {
        "text": "Actividad 3: Detallar un caso de uso",
        "isCorrect": true
      },
      {
        "text": "Trabajador 4: Diseñador de Interfaces de Usuarios",
        "isCorrect": true
      },
      {
        "text": "Actividad superior derecha: Estructurar el modelo de casos de uso",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "La afirmación correcta (\"Trabajador 1: Analista de Sistemas\"; \"Actividad 2: Priorizar los casos de uso\"; \"Actividad 3: Detallar un caso de uso\"; \"Trabajador 4: Diseñador de Interfaces de Usuarios\"; \"Actividad superior derecha: Estructurar el modelo de casos de uso\") se deriva rigurosamente de la teoría de Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "La pregunta valida de forma unívoca la definición canónica del concepto según el material evaluativo."
    }
  },
  {
    "id": 209,
    "question": "Diagrama del Flujo de Captura de Requisitos del PU (Arquitecto -> Priorizar los casos de uso -> Especificador de Casos Uso -> Detallar un caso de uso -> Estructurar el modelo de casos de uso -> Prototipar la interfaz de usuario):",
    "type": "multiple",
    "correctCount": 6,
    "options": [
      {
        "text": "Trabajador 2: Arquitecto",
        "isCorrect": true
      },
      {
        "text": "Actividad 2: Priorizar los casos de uso",
        "isCorrect": true
      },
      {
        "text": "Trabajador 3: Especificador de Casos Uso",
        "isCorrect": true
      },
      {
        "text": "Actividad 3: Detallar un caso de uso",
        "isCorrect": true
      },
      {
        "text": "Actividad superior derecha: Estructurar el modelo de casos de uso",
        "isCorrect": true
      },
      {
        "text": "Actividad inferior derecha: Prototipar la interfaz de usuario",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "La afirmación correcta (\"Trabajador 2: Arquitecto\"; \"Actividad 2: Priorizar los casos de uso\"; \"Trabajador 3: Especificador de Casos Uso\"; \"Actividad 3: Detallar un caso de uso\"; \"Actividad superior derecha: Estructurar el modelo de casos de uso\"; \"Actividad inferior derecha: Prototipar la interfaz de usuario\") se deriva rigurosamente de la teoría de Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "La pregunta valida de forma unívoca la definición canónica del concepto según el material evaluativo."
    }
  },
  {
    "id": 210,
    "question": "Diagrama bidimensional del Proceso Unificado (Fases, Disciplinas e Iteraciones):",
    "type": "multiple",
    "correctCount": 5,
    "options": [
      {
        "text": "Encabezado superior: Fases",
        "isCorrect": true
      },
      {
        "text": "Columna izquierda: Disciplinas",
        "isCorrect": true
      },
      {
        "text": "Fases: Inicio, Elaboración, Construcción, Transición",
        "isCorrect": true
      },
      {
        "text": "Disciplinas: Requisitos, Análisis, Implementación",
        "isCorrect": true
      },
      {
        "text": "Iteraciones: iter. #1, iter. #2, iter. #n, iter. #n+1, iter. #n+2, iter. #m+1",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 211,
    "question": "Proceso Unificado. Relacione los siguientes Afirmaciones con sus correspondientes Conceptos:",
    "type": "multiple",
    "correctCount": 9,
    "options": [
      {
        "text": "Intervalo de tiempo entre dos hitos → Fase",
        "isCorrect": true
      },
      {
        "text": "Flujo cuyas actividades son: Encontrar actores y casos de uso, Priorizar casos de uso, Detallar un caso de uso, Prototipar la interfaz de usuario, Estructurar el modelo de casos de uso → Captura de Requisitos",
        "isCorrect": true
      },
      {
        "text": "Fase que tiene por objetivo diseñar, implementar y probar una arquitectura correcta, y completar el plan del proyecto → Elaboración",
        "isCorrect": true
      },
      {
        "text": "Trabajador responsable de la integridad del modelo de análisis, y que el mismo sea correcto y legible como un todo → Arquitecto",
        "isCorrect": true
      },
      {
        "text": "Trabajador responsable de Estructurar el modelo de casos de uso → Analista de Sistema",
        "isCorrect": true
      },
      {
        "text": "Es la instancia de un proyecto → Ninguno es Válido",
        "isCorrect": true
      },
      {
        "text": "Fase en la que el criterio esencial es que el sistema alcance una operatividad final → Transición",
        "isCorrect": true
      },
      {
        "text": "Fase que incluye la conversión de datos, entrenamiento de usuarios corrección de defectos de la versión beta y ayuda en línea → Transición",
        "isCorrect": true
      },
      {
        "text": "Paso a través de las 4 fases principales → Ciclo o Miniproyecto",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 212,
    "question": "En el Proceso Unificado, cuales de las siguientes actividades pertenecen al flujo de trabajo o disciplina Análisis:",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Analizar un Paquete",
        "isCorrect": true
      },
      {
        "text": "Analizar una clase",
        "isCorrect": true
      },
      {
        "text": "Encontrar Actores y Casos de Uso",
        "isCorrect": false
      },
      {
        "text": "Analizar un caso de uso",
        "isCorrect": true
      },
      {
        "text": "Priorizar los casos de uso",
        "isCorrect": false
      },
      {
        "text": "Establecer la arquitectura",
        "isCorrect": false
      },
      {
        "text": "Analizar la estructura del modelo de casos de uso",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el PUDS: los flujos fundamentales de ingeniería son Requisitos, Análisis, Diseño, Implementación y Pruebas; los flujos de soporte son Gestión de Configuración y Cambio, Gestión del Proyecto y Entorno. En Análisis, los trabajadores clave son el Arquitecto, el Ingeniero de Casos de Uso y el Ingeniero de Componentes (responsable de analizar clases y paquetes de análisis). En Requisitos, el Analista elabora el Glosario de Términos y estructura el modelo de casos de uso.",
      "incorrect": "El Entorno de desarrollo y la Gestión de configuración son flujos de soporte técnico, no flujos de proceso fundamentales. El Analista de Requisitos no analiza componentes ni define la arquitectura ejecutable."
    }
  },
  {
    "id": 213,
    "question": "En el PU, Trabajador (Worker) que participa del flujo de trabajo Análisis y es el responsable de la actividad analizar una clase:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Ingeniero de Casos de Uso",
        "isCorrect": false
      },
      {
        "text": "Ingeniero de Componentes",
        "isCorrect": true
      },
      {
        "text": "Arquitecto",
        "isCorrect": false
      },
      {
        "text": "Analista",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el PUDS: los flujos fundamentales de ingeniería son Requisitos, Análisis, Diseño, Implementación y Pruebas; los flujos de soporte son Gestión de Configuración y Cambio, Gestión del Proyecto y Entorno. En Análisis, los trabajadores clave son el Arquitecto, el Ingeniero de Casos de Uso y el Ingeniero de Componentes (responsable de analizar clases y paquetes de análisis). En Requisitos, el Analista elabora el Glosario de Términos y estructura el modelo de casos de uso.",
      "incorrect": "El Entorno de desarrollo y la Gestión de configuración son flujos de soporte técnico, no flujos de proceso fundamentales. El Analista de Requisitos no analiza componentes ni define la arquitectura ejecutable."
    }
  },
  {
    "id": 214,
    "question": "En el PU, los principales Trabajadores (Workers) involucrados en el Análisis son:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Arquitecto; Ingeniero de Componentes; Integrador al nivel de Sistema",
        "isCorrect": false
      },
      {
        "text": "Arquitecto; Ingeniero de Casos de Uso; Diseñador de la Interfaz a Usuario; Ingeniero de Componentes",
        "isCorrect": false
      },
      {
        "text": "Arquitecto; Ingeniero de Casos de Uso; Ingeniero de Componentes",
        "isCorrect": true
      },
      {
        "text": "Arquitecto; Ingeniero de Casos de Uso; Analista de Clases de Análisis",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el PUDS: los flujos fundamentales de ingeniería son Requisitos, Análisis, Diseño, Implementación y Pruebas; los flujos de soporte son Gestión de Configuración y Cambio, Gestión del Proyecto y Entorno. En Análisis, los trabajadores clave son el Arquitecto, el Ingeniero de Casos de Uso y el Ingeniero de Componentes (responsable de analizar clases y paquetes de análisis). En Requisitos, el Analista elabora el Glosario de Términos y estructura el modelo de casos de uso.",
      "incorrect": "El Entorno de desarrollo y la Gestión de configuración son flujos de soporte técnico, no flujos de proceso fundamentales. El Analista de Requisitos no analiza componentes ni define la arquitectura ejecutable."
    }
  },
  {
    "id": 215,
    "question": "Cuál de los siguientes Artefactos son responsabilidad del Analista en el Proceso Unificado?",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "Glosario de Términos",
        "isCorrect": true
      },
      {
        "text": "Descripción de la arquitectura",
        "isCorrect": false
      },
      {
        "text": "Paquetes de Análisis",
        "isCorrect": false
      },
      {
        "text": "Realización de Casos de Uso",
        "isCorrect": false
      },
      {
        "text": "Modelo de Casos de Uso",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el PUDS: los flujos fundamentales de ingeniería son Requisitos, Análisis, Diseño, Implementación y Pruebas; los flujos de soporte son Gestión de Configuración y Cambio, Gestión del Proyecto y Entorno. En Análisis, los trabajadores clave son el Arquitecto, el Ingeniero de Casos de Uso y el Ingeniero de Componentes (responsable de analizar clases y paquetes de análisis). En Requisitos, el Analista elabora el Glosario de Términos y estructura el modelo de casos de uso.",
      "incorrect": "El Entorno de desarrollo y la Gestión de configuración son flujos de soporte técnico, no flujos de proceso fundamentales. El Analista de Requisitos no analiza componentes ni define la arquitectura ejecutable."
    }
  },
  {
    "id": 216,
    "question": "En el PU, los principales Artefactos involucrados en la Captura de Requerimientos son:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "El modelo de Casos de Uso; La descripción de los Actores; La descripción de la Arquitectura; El Glosario de términos y EL Prototipo de Interfaz a Usuario",
        "isCorrect": true
      },
      {
        "text": "El modelo de Casos de Uso; Las Realizaciones de Casos de Uso al nivel de Análisis; La descripción de los Actores; La descripción de la Arquitectura; El Glosario de términos y EL Prototipo de Interfaz a Usuario",
        "isCorrect": false
      },
      {
        "text": "Las Clases de Análisis; Las Realizaciones de Casos de Uso al nivel de Análisis; Los Paquetes de Análisis y La descripción de la Arquitectura.",
        "isCorrect": false
      },
      {
        "text": "El modelo de Casos de Uso; Las Clases de Análisis; La descripción de los Actores; La descripción de la Arquitectura; El Glosario de términos y El Prototipo de Interfaz a Usuario.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el PUDS: los flujos fundamentales de ingeniería son Requisitos, Análisis, Diseño, Implementación y Pruebas; los flujos de soporte son Gestión de Configuración y Cambio, Gestión del Proyecto y Entorno. En Análisis, los trabajadores clave son el Arquitecto, el Ingeniero de Casos de Uso y el Ingeniero de Componentes (responsable de analizar clases y paquetes de análisis). En Requisitos, el Analista elabora el Glosario de Términos y estructura el modelo de casos de uso.",
      "incorrect": "El Entorno de desarrollo y la Gestión de configuración son flujos de soporte técnico, no flujos de proceso fundamentales. El Analista de Requisitos no analiza componentes ni define la arquitectura ejecutable."
    }
  },
  {
    "id": 217,
    "question": "En el PU, Trabajador (Worker) que participa del flujo de trabajo Captura de Requisitos responsable de la actividad Priorizar Casos de Uso:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Ingeniero de Casos de Uso",
        "isCorrect": false
      },
      {
        "text": "Arquitecto",
        "isCorrect": true
      },
      {
        "text": "Especificador de Casos de Uso",
        "isCorrect": false
      },
      {
        "text": "Analista",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En el PUDS: los flujos fundamentales de ingeniería son Requisitos, Análisis, Diseño, Implementación y Pruebas; los flujos de soporte son Gestión de Configuración y Cambio, Gestión del Proyecto y Entorno. En Análisis, los trabajadores clave son el Arquitecto, el Ingeniero de Casos de Uso y el Ingeniero de Componentes (responsable de analizar clases y paquetes de análisis). En Requisitos, el Analista elabora el Glosario de Términos y estructura el modelo de casos de uso.",
      "incorrect": "El Entorno de desarrollo y la Gestión de configuración son flujos de soporte técnico, no flujos de proceso fundamentales. El Analista de Requisitos no analiza componentes ni define la arquitectura ejecutable."
    }
  },
  {
    "id": 218,
    "question": "En el Proceso Unificado, cuales de las siguientes actividades son responsabilidad del trabajador Analista:",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "Analizar un caso de uso",
        "isCorrect": false
      },
      {
        "text": "Encontrar Actores y Casos de Uso",
        "isCorrect": true
      },
      {
        "text": "Estructurar el modelo de casos de uso",
        "isCorrect": true
      },
      {
        "text": "Analizar un Paquete",
        "isCorrect": false
      },
      {
        "text": "Priorizar los casos de uso",
        "isCorrect": false
      },
      {
        "text": "Establecer la arquitectura",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el PUDS: los flujos fundamentales de ingeniería son Requisitos, Análisis, Diseño, Implementación y Pruebas; los flujos de soporte son Gestión de Configuración y Cambio, Gestión del Proyecto y Entorno. En Análisis, los trabajadores clave son el Arquitecto, el Ingeniero de Casos de Uso y el Ingeniero de Componentes (responsable de analizar clases y paquetes de análisis). En Requisitos, el Analista elabora el Glosario de Términos y estructura el modelo de casos de uso.",
      "incorrect": "El Entorno de desarrollo y la Gestión de configuración son flujos de soporte técnico, no flujos de proceso fundamentales. El Analista de Requisitos no analiza componentes ni define la arquitectura ejecutable."
    }
  },
  {
    "id": 219,
    "question": "En el PU, la Elaboración del Glosario de Términos es responsabilidad de:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "El Arquitecto en el Flujo de Trabajo Captura de Requisitos",
        "isCorrect": false
      },
      {
        "text": "El Analista en el Flujo de Trabajo Análisis",
        "isCorrect": false
      },
      {
        "text": "El Arquitecto en el Flujo de Trabajo Análisis",
        "isCorrect": false
      },
      {
        "text": "El Analista en el Flujo de Trabajo Captura de Requisitos",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el PUDS: los flujos fundamentales de ingeniería son Requisitos, Análisis, Diseño, Implementación y Pruebas; los flujos de soporte son Gestión de Configuración y Cambio, Gestión del Proyecto y Entorno. En Análisis, los trabajadores clave son el Arquitecto, el Ingeniero de Casos de Uso y el Ingeniero de Componentes (responsable de analizar clases y paquetes de análisis). En Requisitos, el Analista elabora el Glosario de Términos y estructura el modelo de casos de uso.",
      "incorrect": "El Entorno de desarrollo y la Gestión de configuración son flujos de soporte técnico, no flujos de proceso fundamentales. El Analista de Requisitos no analiza componentes ni define la arquitectura ejecutable."
    }
  },
  {
    "id": 220,
    "question": "Identifique cual de las siguientes afirmaciones es INCORRECTA en relación con el Proceso Unificado de Desarrollo Software:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Modelo de proceso inspirado en los modelos de ciclo de vida iterativos para el desarrollo de sistemas software.",
        "isCorrect": false
      },
      {
        "text": "Los proyectos se organizan en cinco fases: Inicio, Elaboración, Construcción, Transición y Entrega.",
        "isCorrect": true
      },
      {
        "text": "Es un modelo centrado en la arquitectura.",
        "isCorrect": false
      },
      {
        "text": "Está dirigido por casos de uso.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 221,
    "question": "En el PU, ¿Cuál de los siguientes símbolos hace referencia a los objetos interfaz?:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Opción A",
        "isCorrect": false
      },
      {
        "text": "Opción B",
        "isCorrect": false
      },
      {
        "text": "Opción C",
        "isCorrect": true
      },
      {
        "text": "Opción D",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "La afirmación correcta (\"Opción C\") se deriva rigurosamente de la teoría de Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Opción A\"; \"Opción B\"; \"Opción D\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 222,
    "question": "Identifique cual de las siguientes afirmaciones es INCORRECTA en relación con el Proceso Unificado de Desarrollo Software: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Es un modelo centrado en la arquitectura.",
        "isCorrect": false
      },
      {
        "text": "Está dirigido por casos de uso.",
        "isCorrect": false
      },
      {
        "text": "Los proyectos se organizan en cinco fases: Inicio, Elaboración, Construcción, Transición y Entrega.",
        "isCorrect": true
      },
      {
        "text": "Modelo de proceso inspirado en los modelos de ciclo de vida iterativos para el desarrollo de sistemas software.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 223,
    "question": "En el PU, en la siguiente Imagen (círculo con flecha circular \"Autenticar\") se representa:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Una Clase Interfaz",
        "isCorrect": false
      },
      {
        "text": "Un Caso de Uso del Negocio",
        "isCorrect": false
      },
      {
        "text": "Una Clase Entidad",
        "isCorrect": false
      },
      {
        "text": "Una Clase de Control",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Análisis del PUDS, los estereotipos de clases de análisis son: Clases de Interfaz (modelan la interacción entre el actor y el sistema), Clases de Control (coordinan las reglas de negocio y flujos de un caso de uso, con flecha circular) y Clases de Entidad (representan la información persistente o de larga vida del sistema, con círculo y línea inferior). Los paquetes de análisis agrupan clases fuertemente cohesionadas con acoplamiento débil hacia el exterior y pueden anidarse.",
      "incorrect": "Las clases entidad no modelan pantallas o botones (eso es interfaz) ni gestionan el flujo temporal (eso es control)."
    }
  },
  {
    "id": 224,
    "question": "En el PU, Clases del análisis que modelan la interacción entre el actor y el sistema a desarrollar:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Entidad",
        "isCorrect": false
      },
      {
        "text": "Interfaz",
        "isCorrect": true
      },
      {
        "text": "Conceptual",
        "isCorrect": false
      },
      {
        "text": "Control",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En el Análisis del PUDS, los estereotipos de clases de análisis son: Clases de Interfaz (modelan la interacción entre el actor y el sistema), Clases de Control (coordinan las reglas de negocio y flujos de un caso de uso, con flecha circular) y Clases de Entidad (representan la información persistente o de larga vida del sistema, con círculo y línea inferior). Los paquetes de análisis agrupan clases fuertemente cohesionadas con acoplamiento débil hacia el exterior y pueden anidarse.",
      "incorrect": "Las clases entidad no modelan pantallas o botones (eso es interfaz) ni gestionan el flujo temporal (eso es control)."
    }
  },
  {
    "id": 225,
    "question": "En el PU, en la siguiente Imagen (\"Autenticar\") se representa: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Una Clase Interfaz",
        "isCorrect": false
      },
      {
        "text": "Un Caso de Uso del Negocio",
        "isCorrect": false
      },
      {
        "text": "Una Clase Entidad",
        "isCorrect": false
      },
      {
        "text": "Una Clase de Control",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Análisis del PUDS, los estereotipos de clases de análisis son: Clases de Interfaz (modelan la interacción entre el actor y el sistema), Clases de Control (coordinan las reglas de negocio y flujos de un caso de uso, con flecha circular) y Clases de Entidad (representan la información persistente o de larga vida del sistema, con círculo y línea inferior). Los paquetes de análisis agrupan clases fuertemente cohesionadas con acoplamiento débil hacia el exterior y pueden anidarse.",
      "incorrect": "Las clases entidad no modelan pantallas o botones (eso es interfaz) ni gestionan el flujo temporal (eso es control)."
    }
  },
  {
    "id": 226,
    "question": "En el PU, según los estereotipos de clases de análisis. En la siguiente Imagen (círculo con línea inferior \"UsuariosDelBanco\") se representa:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Una Clase Entidad",
        "isCorrect": true
      },
      {
        "text": "Un Caso de Uso del Negocio",
        "isCorrect": false
      },
      {
        "text": "Una Clase Interfaz",
        "isCorrect": false
      },
      {
        "text": "Una Clase de Control",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Análisis del PUDS, los estereotipos de clases de análisis son: Clases de Interfaz (modelan la interacción entre el actor y el sistema), Clases de Control (coordinan las reglas de negocio y flujos de un caso de uso, con flecha circular) y Clases de Entidad (representan la información persistente o de larga vida del sistema, con círculo y línea inferior). Los paquetes de análisis agrupan clases fuertemente cohesionadas con acoplamiento débil hacia el exterior y pueden anidarse.",
      "incorrect": "Las clases entidad no modelan pantallas o botones (eso es interfaz) ni gestionan el flujo temporal (eso es control)."
    }
  },
  {
    "id": 227,
    "question": "En el PU, según los estereotipos de clases de análisis. En la siguiente Imagen (\"Usuarios Del Banco\") se representa: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Una Clase Entidad",
        "isCorrect": true
      },
      {
        "text": "Un Caso de Uso del Negocio",
        "isCorrect": false
      },
      {
        "text": "Una Clase Interfaz",
        "isCorrect": false
      },
      {
        "text": "Una Clase de Control",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Análisis del PUDS, los estereotipos de clases de análisis son: Clases de Interfaz (modelan la interacción entre el actor y el sistema), Clases de Control (coordinan las reglas de negocio y flujos de un caso de uso, con flecha circular) y Clases de Entidad (representan la información persistente o de larga vida del sistema, con círculo y línea inferior). Los paquetes de análisis agrupan clases fuertemente cohesionadas con acoplamiento débil hacia el exterior y pueden anidarse.",
      "incorrect": "Las clases entidad no modelan pantallas o botones (eso es interfaz) ni gestionan el flujo temporal (eso es control)."
    }
  },
  {
    "id": 228,
    "question": "En el Análisis del Proceso Unificado, con referencia a las Clases del Análisis, cuál de las siguientes afirmaciones es verdadera:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Se debe identificar solo una clase de Control por cada actor",
        "isCorrect": false
      },
      {
        "text": "Cada clase de interfaz debería asociarse con al menos un actor, y viceversa",
        "isCorrect": true
      },
      {
        "text": "Una clase entidad no puede aparecer en varias realizaciones de Caso de Uso",
        "isCorrect": false
      },
      {
        "text": "Se debe identificar solo una clase Control de control por cada escenario del Caso de Uso",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el PUDS: los flujos fundamentales de ingeniería son Requisitos, Análisis, Diseño, Implementación y Pruebas; los flujos de soporte son Gestión de Configuración y Cambio, Gestión del Proyecto y Entorno. En Análisis, los trabajadores clave son el Arquitecto, el Ingeniero de Casos de Uso y el Ingeniero de Componentes (responsable de analizar clases y paquetes de análisis). En Requisitos, el Analista elabora el Glosario de Términos y estructura el modelo de casos de uso.",
      "incorrect": "El Entorno de desarrollo y la Gestión de configuración son flujos de soporte técnico, no flujos de proceso fundamentales. El Analista de Requisitos no analiza componentes ni define la arquitectura ejecutable."
    }
  },
  {
    "id": 229,
    "question": "En el del Proceso Unificado cuando deberían estar detallados o especificados la mayoría de los Casos de Uso:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Al finalizar la Fase Elaboración",
        "isCorrect": true
      },
      {
        "text": "Al finalizar la fase Inicio",
        "isCorrect": false
      },
      {
        "text": "Al Inicio de la Fase Elaboración",
        "isCorrect": false
      },
      {
        "text": "Al finalizar la Fase Construcción",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 230,
    "question": "En el Proceso Unificado, la viabilidad del proyecto se la debe determinar en:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "La disciplina inicio",
        "isCorrect": false
      },
      {
        "text": "La fase elaboración",
        "isCorrect": false
      },
      {
        "text": "La disciplina captura de requisitos",
        "isCorrect": false
      },
      {
        "text": "La fase inicio",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 231,
    "question": "Fase del Proceso Unificado que tiene por objetivo diseñar, implementar y probar una arquitectura correcta, y completar el plan del proyecto:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Transición",
        "isCorrect": false
      },
      {
        "text": "Inicio",
        "isCorrect": false
      },
      {
        "text": "Elaboración",
        "isCorrect": true
      },
      {
        "text": "Construcción",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 232,
    "question": "Cuál de los siguientes son Objetivos de la fase de Elaboración del Proceso Unificado?",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Establecer al menos una solución potencial, identificando una arquitectura candidata",
        "isCorrect": false
      },
      {
        "text": "Extensión de la arquitectura candidata hasta las proporciones de una línea base",
        "isCorrect": true
      },
      {
        "text": "Elaborar el plan detallado para cada iteración de la fase de construcción",
        "isCorrect": true
      },
      {
        "text": "Determinar la Viabilidad del Proyecto",
        "isCorrect": false
      },
      {
        "text": "Obtener una comprensión detallada de los requisitos especificando la mayoría de los Casos de Uso que representan un porcentaje elevado de la funcionalidad que ha de desarrollarse",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 233,
    "question": "En la siguiente imagen (WinPréstamos, Socio, Video, Préstamo, Encargado, prestar(video, socio), verificar situación socio...) se representa un:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Diagrama de Actividades",
        "isCorrect": false
      },
      {
        "text": "Diagrama de Secuencia",
        "isCorrect": false
      },
      {
        "text": "Diagrama de Colaboración",
        "isCorrect": true
      },
      {
        "text": "Diagrama de Casos de Uso del Negocio",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "UML (Unified Modeling Language) es un lenguaje estándar de modelado visual (no un proceso ni metodología). Los Diagramas de Interacción son los de Secuencia (ordenación temporal de mensajes a lo largo de líneas de vida) y los de Colaboración/Comunicación (organización estructural de los objetos y sus enlaces numerados). Diagramas de Flujos de Datos (DFD) no forman parte de UML.",
      "incorrect": "El diagrama de estados modela el ciclo de vida de un único objeto; el diagrama de actividades modela flujos de control y procesos de datos; y los DFD pertenecen al análisis estructurado tradicional (Yourdon/DeMarco), no a UML."
    }
  },
  {
    "id": 234,
    "question": "¿Cuál de los siguientes diagramas NO se utiliza en UML?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Diagrama de secuencia",
        "isCorrect": false
      },
      {
        "text": "Diagrama global de interacciones",
        "isCorrect": false
      },
      {
        "text": "Diagrama de casos de uso",
        "isCorrect": false
      },
      {
        "text": "Diagrama de flujos de datos",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "UML (Unified Modeling Language) es un lenguaje estándar de modelado visual (no un proceso ni metodología). Los Diagramas de Interacción son los de Secuencia (ordenación temporal de mensajes a lo largo de líneas de vida) y los de Colaboración/Comunicación (organización estructural de los objetos y sus enlaces numerados). Diagramas de Flujos de Datos (DFD) no forman parte de UML.",
      "incorrect": "El diagrama de estados modela el ciclo de vida de un único objeto; el diagrama de actividades modela flujos de control y procesos de datos; y los DFD pertenecen al análisis estructurado tradicional (Yourdon/DeMarco), no a UML."
    }
  },
  {
    "id": 235,
    "question": "Si se le pidiera mostrar la interacción de los actores y el sistema en un diagrama UML. ¿Cuál de los siguientes diagramas utilizaría?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Diagrama de Estado.",
        "isCorrect": false
      },
      {
        "text": "Diagrama de actividades.",
        "isCorrect": false
      },
      {
        "text": "Diagrama de secuencias",
        "isCorrect": true
      },
      {
        "text": "Diagrama de casos de uso.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "UML (Unified Modeling Language) es un lenguaje estándar de modelado visual (no un proceso ni metodología). Los Diagramas de Interacción son los de Secuencia (ordenación temporal de mensajes a lo largo de líneas de vida) y los de Colaboración/Comunicación (organización estructural de los objetos y sus enlaces numerados). Diagramas de Flujos de Datos (DFD) no forman parte de UML.",
      "incorrect": "El diagrama de estados modela el ciclo de vida de un único objeto; el diagrama de actividades modela flujos de control y procesos de datos; y los DFD pertenecen al análisis estructurado tradicional (Yourdon/DeMarco), no a UML."
    }
  },
  {
    "id": 236,
    "question": "Si se le pidiera mostrar las actividades incluidas en un proceso o en el procesamiento de datos en un diagrama UML. ¿Cuál de los siguientes diagramas utilizaría?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Diagrama de casos de uso.",
        "isCorrect": false
      },
      {
        "text": "Diagrama de Estado.",
        "isCorrect": false
      },
      {
        "text": "Diagrama de secuencias",
        "isCorrect": false
      },
      {
        "text": "Diagrama de actividades.",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En los Diagramas de Actividades de UML: las actividades se representan con rectángulos de bordes redondeados; las calles (swimlanes) asignan la responsabilidad de cada actividad a un rol u organización; la barra horizontal de bifurcación (fork) divide un flujo en múltiples flujos concurrentes; la barra de unión (join) sincroniza varios flujos concurrentes en uno solo; y el rombo indica una decisión/fusión con caminos excluyentes.",
      "incorrect": "Un diagrama de actividades puede tener múltiples nodos finales (o ninguno en procesos continuos). El círculo sólido es el nodo inicial, no una actividad."
    }
  },
  {
    "id": 237,
    "question": "UML es:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Un Proceso",
        "isCorrect": false
      },
      {
        "text": "Una Metodología",
        "isCorrect": false
      },
      {
        "text": "Un Lenguaje",
        "isCorrect": true
      },
      {
        "text": "Un Modelo",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Fundamentos del Modelado de Sistemas",
    "justification": {
      "correct": "UML (Unified Modeling Language) es un lenguaje estándar de modelado visual (no un proceso ni metodología). Los Diagramas de Interacción son los de Secuencia (ordenación temporal de mensajes a lo largo de líneas de vida) y los de Colaboración/Comunicación (organización estructural de los objetos y sus enlaces numerados). Diagramas de Flujos de Datos (DFD) no forman parte de UML.",
      "incorrect": "El diagrama de estados modela el ciclo de vida de un único objeto; el diagrama de actividades modela flujos de control y procesos de datos; y los DFD pertenecen al análisis estructurado tradicional (Yourdon/DeMarco), no a UML."
    }
  },
  {
    "id": 238,
    "question": "En el UML, ¿cómo se muestra la \"agregación compuesta\" en el extremo correspondiente al compuesto?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Asterisco.",
        "isCorrect": false
      },
      {
        "text": "Diamante (rombo) sombreado.",
        "isCorrect": true
      },
      {
        "text": "Punta de flecha en blanco.",
        "isCorrect": false
      },
      {
        "text": "Punta de flecha sombreada.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En UML: la Agregación (rombo vacío) modela una relación 'todo-parte' compartida o débil (ej. un Curso y sus Asignaturas, un Vehículo y sus ruedas/motor). La Composición (rombo sombreado) es una agregación fuerte donde el ciclo de vida de las partes depende del compuesto (ej. Libro y Capítulos: si el libro desaparece, el capítulo deja de existir). La Generalización representa la herencia (Vehículo <- Coche).",
      "incorrect": "Confundir rombo vacío con rombo relleno o afirmar que en la composición las partes subsisten de forma independiente tras la destrucción del todo es conceptualmente incorrecto en UML."
    }
  },
  {
    "id": 239,
    "question": "Cuál de los siguientes son Objetivos de la fase de Inicio del Proceso Unificado? (Repetida)",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Identificar los riesgos críticos y elaborar un plan para mitigarlos",
        "isCorrect": true
      },
      {
        "text": "Determinar la Viabilidad del Proyecto",
        "isCorrect": true
      },
      {
        "text": "Establecer al menos una solución potencial, identificando una arquitectura candidata",
        "isCorrect": true
      },
      {
        "text": "Elaborar el plan detallado para cada iteración de la fase de construcción",
        "isCorrect": false
      },
      {
        "text": "Obtener una comprensión detallada de los requisitos especificando la mayoría de los Casos de Uso",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 240,
    "question": "Fase del Proceso Unificado en la que se realiza si es necesario la conversión de datos, entrenamiento de usuarios corrección de defectos de la versión beta y ayuda en línea: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Construcción",
        "isCorrect": false
      },
      {
        "text": "Elaboración",
        "isCorrect": false
      },
      {
        "text": "Transición",
        "isCorrect": true
      },
      {
        "text": "Inicio",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 241,
    "question": "Fase del Proceso Unificado en la que se somete el producto a prueba de un grupo mínimo de usuario y se realizan las modificaciones en respuesta a las observaciones hechas por los mismo (usuarios): (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Transición",
        "isCorrect": true
      },
      {
        "text": "Inicio",
        "isCorrect": false
      },
      {
        "text": "Construcción",
        "isCorrect": false
      },
      {
        "text": "Elaboración",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 242,
    "question": "¿Cuál de las Fases del Proceso Unificado se da por concluida cuando el cliente y los usuarios están conformes con el producto? (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Construcción",
        "isCorrect": false
      },
      {
        "text": "Modelado",
        "isCorrect": false
      },
      {
        "text": "Transición",
        "isCorrect": true
      },
      {
        "text": "Elaboración",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 243,
    "question": "Identifique entre las siguientes, cuales son las fases en el Proceso Unificado: (Repetida)",
    "type": "multiple",
    "correctCount": 4,
    "options": [
      {
        "text": "Requisitos",
        "isCorrect": false
      },
      {
        "text": "Construcción",
        "isCorrect": true
      },
      {
        "text": "Arquitectura",
        "isCorrect": false
      },
      {
        "text": "Elaboración",
        "isCorrect": true
      },
      {
        "text": "Transición",
        "isCorrect": true
      },
      {
        "text": "Análisis",
        "isCorrect": false
      },
      {
        "text": "Inicio",
        "isCorrect": true
      },
      {
        "text": "Implementación",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 244,
    "question": "Las fases del proceso unificado de desarrollo son: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Investigación, Desarrollo, Prueba, Implementación",
        "isCorrect": false
      },
      {
        "text": "Inicio, Elaboración, Construcción, Transición",
        "isCorrect": true
      },
      {
        "text": "Inicio, Investigación, Construcción, Prueba",
        "isCorrect": false
      },
      {
        "text": "Requisitos, Análisis, Diseño, Implementación y Prueba",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Manifiesto e Historias de Usuario",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 245,
    "question": "La mayor parte del flujo de Análisis en el Proceso Unificado se lleva a cabo en la: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Disciplina Elaboración",
        "isCorrect": false
      },
      {
        "text": "Fase Construcción",
        "isCorrect": false
      },
      {
        "text": "Fase Elaboración",
        "isCorrect": true
      },
      {
        "text": "Fase Inicio",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 246,
    "question": "Identifique cual de las siguientes imágenes del Flujo de Análisis del Proceso Unificado es la correcta: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "FA_Err2",
        "isCorrect": false
      },
      {
        "text": "FA_Corr",
        "isCorrect": true
      },
      {
        "text": "FA_Err3",
        "isCorrect": false
      },
      {
        "text": "FA_Err",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "La afirmación correcta (\"FA_Corr\") se deriva rigurosamente de la teoría de Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"FA_Err2\"; \"FA_Err3\"; \"FA_Err\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 247,
    "question": "Imagen del Flujo de Captura de Requisitos del PU (Analista de Sistemas -> Priorizar los casos de uso -> Detallar un caso de uso -> Diseñador de Interfaces de Usuarios / Estructurar el modelo de casos de uso): (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Opción C",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "La afirmación correcta (\"Opción C\") se deriva rigurosamente de la teoría de Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "La pregunta valida de forma unívoca la definición canónica del concepto según el material evaluativo."
    }
  },
  {
    "id": 248,
    "question": "Identifique cual de las siguientes imágenes del Flujo de Captura de Requisitos del Proceso Unificado es la correcta: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Opción A",
        "isCorrect": false
      },
      {
        "text": "Opción B",
        "isCorrect": false
      },
      {
        "text": "Opción C",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "La afirmación correcta (\"Opción C\") se deriva rigurosamente de la teoría de Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Opción A\"; \"Opción B\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 249,
    "question": "De acuerdo al PUDS, ¿cuál de los siguientes NO es un flujo de trabajo del proceso? (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Pruebas",
        "isCorrect": false
      },
      {
        "text": "Modelado de negocio",
        "isCorrect": false
      },
      {
        "text": "Entorno de desarrollo.",
        "isCorrect": true
      },
      {
        "text": "Despliegue",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "La afirmación correcta (\"Entorno de desarrollo.\") se deriva rigurosamente de la teoría de Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Pruebas\"; \"Modelado de negocio\"; \"Despliegue\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 250,
    "question": "De acuerdo al Proceso Unificado, de los siguientes ¿Cuáles son flujo de trabajo de soporte? (Repetida)",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "Elaboración",
        "isCorrect": false
      },
      {
        "text": "Despliegue",
        "isCorrect": false
      },
      {
        "text": "Pruebas",
        "isCorrect": false
      },
      {
        "text": "Gestión de la configuración",
        "isCorrect": true
      },
      {
        "text": "Identificar las HU a incluir en el Sprint",
        "isCorrect": false
      },
      {
        "text": "Entorno de desarrollo",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "La afirmación correcta (\"Gestión de la configuración\"; \"Entorno de desarrollo\") se deriva rigurosamente de la teoría de Metodologías Ágiles: Scrum Framework, definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Elaboración\"; \"Despliegue\"; \"Pruebas\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 251,
    "question": "De acuerdo al Proceso Unificado, de los siguientes ¿Cuáles son flujo de trabajo de soporte? (Repetida)",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "Despliegue",
        "isCorrect": false
      },
      {
        "text": "Identificar las HU a incluir en el Sprint",
        "isCorrect": false
      },
      {
        "text": "Gestión de la configuración",
        "isCorrect": true
      },
      {
        "text": "Pruebas",
        "isCorrect": false
      },
      {
        "text": "Construcción",
        "isCorrect": false
      },
      {
        "text": "Entorno de desarrollo",
        "isCorrect": true
      }
    ],
    "theme": "Metodologías Ágiles: Scrum Framework",
    "justification": {
      "correct": "La afirmación correcta (\"Gestión de la configuración\"; \"Entorno de desarrollo\") se deriva rigurosamente de la teoría de Metodologías Ágiles: Scrum Framework, definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Despliegue\"; \"Identificar las HU a incluir en el Sprint\"; \"Pruebas\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 252,
    "question": "Identifique entre los siguientes, cuales son flujos de trabajo fundamentales en el Proceso Unificado: (Repetida)",
    "type": "multiple",
    "correctCount": 4,
    "options": [
      {
        "text": "Transición",
        "isCorrect": false
      },
      {
        "text": "Requisitos",
        "isCorrect": true
      },
      {
        "text": "Análisis",
        "isCorrect": true
      },
      {
        "text": "Construcción",
        "isCorrect": false
      },
      {
        "text": "Pruebas",
        "isCorrect": true
      },
      {
        "text": "Implementación",
        "isCorrect": true
      },
      {
        "text": "Arquitectura",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "La afirmación correcta (\"Requisitos\"; \"Análisis\"; \"Pruebas\"; \"Implementación\") se deriva rigurosamente de la teoría de Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Transición\"; \"Construcción\"; \"Arquitectura\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 253,
    "question": "Identifique entre los siguientes, cuales son flujos de trabajo fundamentales en el Proceso Unificado: (Repetida)",
    "type": "multiple",
    "correctCount": 4,
    "options": [
      {
        "text": "Pruebas",
        "isCorrect": true
      },
      {
        "text": "Requisitos",
        "isCorrect": true
      },
      {
        "text": "Transición",
        "isCorrect": false
      },
      {
        "text": "Análisis",
        "isCorrect": true
      },
      {
        "text": "Implementación",
        "isCorrect": true
      },
      {
        "text": "Arquitectura",
        "isCorrect": false
      },
      {
        "text": "Construcción",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "La afirmación correcta (\"Pruebas\"; \"Requisitos\"; \"Análisis\"; \"Implementación\") se deriva rigurosamente de la teoría de Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Transición\"; \"Arquitectura\"; \"Construcción\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 254,
    "question": "Señale la afirmación falsa sobre la vida del Proceso Unificado: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Cada fase termina con un hito.",
        "isCorrect": false
      },
      {
        "text": "Un hito controla el progreso del proyecto.",
        "isCorrect": false
      },
      {
        "text": "El resultado de una iteración es una versión ejecutable orientada a la entrega.",
        "isCorrect": true
      },
      {
        "text": "Dentro de cada fase se puede, a su vez, descomponer el trabajo en iteraciones con sus incrementos resultantes.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 255,
    "question": "En el del Proceso Unificado la mayor cantidad de iteraciones suele realizarse en la: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Fase Elaboración",
        "isCorrect": false
      },
      {
        "text": "Fase Construcción",
        "isCorrect": true
      },
      {
        "text": "Disciplina Elaboración",
        "isCorrect": false
      },
      {
        "text": "Fase de Inicio",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 256,
    "question": "En el Proceso Unificado, el recorrido más o menos completo a lo largo de todos los flujos de trabajos fundamentales es: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Un Hito",
        "isCorrect": false
      },
      {
        "text": "Una Iteración",
        "isCorrect": false
      },
      {
        "text": "Una Fase",
        "isCorrect": false
      },
      {
        "text": "Un Ciclo",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 257,
    "question": "En el análisis del proceso unificado las clases entidad: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Modelan exclusivamente la interacción del usuario y el sistema a desarrollar.",
        "isCorrect": false
      },
      {
        "text": "Representa la lógica de negocio asociada a la clase de control.",
        "isCorrect": false
      },
      {
        "text": "Modelan la interacción entre el actor y el sistema a desarrollar.",
        "isCorrect": false
      },
      {
        "text": "Representan la información de larga vida en el sistema.",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Análisis del PUDS, los estereotipos de clases de análisis son: Clases de Interfaz (modelan la interacción entre el actor y el sistema), Clases de Control (coordinan las reglas de negocio y flujos de un caso de uso, con flecha circular) y Clases de Entidad (representan la información persistente o de larga vida del sistema, con círculo y línea inferior). Los paquetes de análisis agrupan clases fuertemente cohesionadas con acoplamiento débil hacia el exterior y pueden anidarse.",
      "incorrect": "Las clases entidad no modelan pantallas o botones (eso es interfaz) ni gestionan el flujo temporal (eso es control)."
    }
  },
  {
    "id": 258,
    "question": "Cual de los siguientes artefactos son resultantes del trabajo de captura de requisitos no funcionales: (Repetida)",
    "type": "multiple",
    "correctCount": 2,
    "options": [
      {
        "text": "Lista de características",
        "isCorrect": false
      },
      {
        "text": "Modelo del Dominio",
        "isCorrect": false
      },
      {
        "text": "Lista de requisitos adicionales",
        "isCorrect": true
      },
      {
        "text": "Casos de uso concretos",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "La afirmación correcta (\"Lista de requisitos adicionales\"; \"Casos de uso concretos\") se deriva rigurosamente de la teoría de Unidad 4: Modelado de Casos de Uso (UML), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"Lista de características\"; \"Modelo del Dominio\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 259,
    "question": "En el Proceso Unificado de Desarrollo de Software: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "La dimensión temporal del proceso se expresa en términos de ciclos, fases, iteraciones e hitos",
        "isCorrect": true
      },
      {
        "text": "La dimensión temporal del proceso se expresa en términos de actividades, productos intermedios, perfiles de trabajo o roles y flujos de trabajo.",
        "isCorrect": false
      },
      {
        "text": "La dimensión estática del proceso se expresa en términos de ciclos, fases, iteraciones e hitos",
        "isCorrect": false
      },
      {
        "text": "En la dimensión estática, cada ciclo se compone de cuatro fases secuenciales (inicio, elaboración, construcción y transición)",
        "isCorrect": false
      }
    ],
    "theme": "Metodologías Ágiles: Programación Extrema (XP)",
    "justification": {
      "correct": "La afirmación correcta (\"La dimensión temporal del proceso se expresa en términos de ciclos, fases, iteraciones e hitos\") se deriva rigurosamente de la teoría de Metodologías Ágiles: Programación Extrema (XP), definiendo los principios y normas expuestos en la bibliografía oficial de la cátedra.",
      "incorrect": "Las alternativas (\"La dimensión temporal del proceso se expresa en términos de actividades, productos intermedios, perfiles de trabajo o roles y flujos de trabajo.\"; \"La dimensión estática del proceso se expresa en términos de ciclos, fases, iteraciones e hitos\"; \"En la dimensión estática, cada ciclo se compone de cuatro fases secuenciales (inicio, elaboración, construcción y transición)\") corresponden a conceptos ajenos a la formulación o incurren en contradicciones directas con la teoría de la unidad."
    }
  },
  {
    "id": 260,
    "question": "En cuanto a los paquetes de análisis: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "El acoplamiento entre los paquetes debe ser débil",
        "isCorrect": true
      },
      {
        "text": "Son artefactos que existen en tiempo de ejecución",
        "isCorrect": false
      },
      {
        "text": "Un paquete agrupa el conjunto de clases de análisis necesarias para soportar dos o mas procesos de negocio invocados por dos o más actores",
        "isCorrect": false
      },
      {
        "text": "Facilitan el razonamiento sobre el sistema ya que permiten agrupar en un solo paquete todas las clases de análisis que están débilmente cohesionadas",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En el Análisis del PUDS, los estereotipos de clases de análisis son: Clases de Interfaz (modelan la interacción entre el actor y el sistema), Clases de Control (coordinan las reglas de negocio y flujos de un caso de uso, con flecha circular) y Clases de Entidad (representan la información persistente o de larga vida del sistema, con círculo y línea inferior). Los paquetes de análisis agrupan clases fuertemente cohesionadas con acoplamiento débil hacia el exterior y pueden anidarse.",
      "incorrect": "Las clases entidad no modelan pantallas o botones (eso es interfaz) ni gestionan el flujo temporal (eso es control)."
    }
  },
  {
    "id": 261,
    "question": "Para el Proceso Unificado, el plan detallado para cada iteración de la fase de construcción se lo establece en: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "La Fase Construcción",
        "isCorrect": false
      },
      {
        "text": "La Fase Inicio",
        "isCorrect": false
      },
      {
        "text": "La Fase Elaboración",
        "isCorrect": true
      },
      {
        "text": "El Flujo Elaboración",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 262,
    "question": "¿Cuáles de las siguientes características son las que resumen al Proceso Unificado? (Repetida)",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Está orientado a equipos pequeños e impuesto internamente",
        "isCorrect": false
      },
      {
        "text": "Preparado para cambios en el proyecto",
        "isCorrect": false
      },
      {
        "text": "Dirigido por casos de uso",
        "isCorrect": true
      },
      {
        "text": "Iterativo e Incremental",
        "isCorrect": true
      },
      {
        "text": "Centrado en las personas",
        "isCorrect": false
      },
      {
        "text": "Centrado en la arquitectura",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 263,
    "question": "¿Cuáles de las siguientes afirmaciones son correctas sobre el ciclo de vida en el Proceso Unificado? (Repetida)",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Propone iteraciones controladas, lo que reduce el costo del riesgo a un solo incremento",
        "isCorrect": true
      },
      {
        "text": "Es la mejor propuesta metodológica para cualquier tipo de proyecto.",
        "isCorrect": false
      },
      {
        "text": "Es la primer propuesta metodológica ágil",
        "isCorrect": false
      },
      {
        "text": "La vida de un sistema se repite a lo largo de una serie de ciclos donde cada ciclo concluye con una versión del producto",
        "isCorrect": true
      },
      {
        "text": "Es un marco genérico que puede especializarse de acuerdo al proyecto particular",
        "isCorrect": true
      },
      {
        "text": "Es un estándar para desarrollar software de Calidad",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 264,
    "question": "Cuáles de las siguientes son mejores prácticas que el Proceso Unificado define como implementarlas? (Repetida)",
    "type": "multiple",
    "correctCount": 3,
    "options": [
      {
        "text": "Modelar Visualmente",
        "isCorrect": true
      },
      {
        "text": "Que responsables del negocio y desarrolladores trabajen juntos de forma cotidiana",
        "isCorrect": false
      },
      {
        "text": "Evitar la documentación exhaustiva",
        "isCorrect": false
      },
      {
        "text": "Verificar la Calidad Continuamente",
        "isCorrect": true
      },
      {
        "text": "Usar Arquitecturas Basadas en Componentes",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 265,
    "question": "En el Proceso Unificado, en todas las iteraciones se dedica aproximadamente el mismo esfuerzo a los distintos flujos de trabajo: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Falso",
        "isCorrect": true
      },
      {
        "text": "Verdadero",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 266,
    "question": "El PU es un marco de trabajo que se puede adaptar conforme al proyecto particular: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Verdadero",
        "isCorrect": true
      },
      {
        "text": "Falso",
        "isCorrect": false
      }
    ],
    "theme": "Ingeniería de Software: Modelado y Requisitos",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 267,
    "question": "Un paquete de Análisis puede estar compuesto de otros paquetes de Análisis: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Falso",
        "isCorrect": false
      },
      {
        "text": "Verdadero",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Análisis del PUDS, los estereotipos de clases de análisis son: Clases de Interfaz (modelan la interacción entre el actor y el sistema), Clases de Control (coordinan las reglas de negocio y flujos de un caso de uso, con flecha circular) y Clases de Entidad (representan la información persistente o de larga vida del sistema, con círculo y línea inferior). Los paquetes de análisis agrupan clases fuertemente cohesionadas con acoplamiento débil hacia el exterior y pueden anidarse.",
      "incorrect": "Las clases entidad no modelan pantallas o botones (eso es interfaz) ni gestionan el flujo temporal (eso es control)."
    }
  },
  {
    "id": 268,
    "question": "El Proceso Unificado está dirigido por: (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Casos de Uso",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En el Proceso Unificado de Desarrollo de Software (PUDS): las 4 fases secuenciales son Inicio (viabilidad y riesgos críticos), Elaboración (establecer la línea base arquitectónica y detallar la mayoría de casos de uso), Construcción (desarrollo masivo del software en múltiples iteraciones) y Transición (puesta en marcha, versión beta, formación de usuarios y aprobación final). El PUDS es dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. La dimensión dinámica se expresa en ciclos, fases, iteraciones e hitos.",
      "incorrect": "El PUDS no tiene una 5ta fase llamada 'Entrega'. Las iteraciones dentro de cada fase no dedican el mismo esfuerzo a los flujos: la fase de Elaboración concentra el análisis, mientras que la Construcción concentra la implementación."
    }
  },
  {
    "id": 269,
    "question": "Complete la frase: \"Las [Herramientas] son software que se utiliza para automatizar las actividades definidas en el proceso\": (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Herramientas",
        "isCorrect": true
      }
    ],
    "theme": "Ingeniería de Software: Modelado y Requisitos",
    "justification": {
      "correct": "En los fundamentos de procesos de ingeniería de software del PUDS: 'Las Herramientas son software que se utiliza para automatizar las actividades definidas en el proceso' y 'los Proyectos construyen el producto' al instanciar el proceso organizativo.",
      "incorrect": "El producto es el resultado entregable del proyecto, no quien lo construye."
    }
  },
  {
    "id": 270,
    "question": "Complete la frase: \"Según el Proceso Unificado, los [Proyectos] construyen el producto\": (Repetida)",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Proyectos",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 5: El Proceso Unificado de Desarrollo de Software (PUDS)",
    "justification": {
      "correct": "En los fundamentos de procesos de ingeniería de software del PUDS: 'Las Herramientas son software que se utiliza para automatizar las actividades definidas en el proceso' y 'los Proyectos construyen el producto' al instanciar el proceso organizativo.",
      "incorrect": "El producto es el resultado entregable del proyecto, no quien lo construye."
    }
  },
  {
    "id": 271,
    "question": "Para cada rectángulo (hueco sin descripción) que se encuentra localizado dentro de la imagen, ubique cuál de las palabras que aparecen en la parte inferior le corresponde de acuerdo a la sintaxis de UML (Persona / Autor, rol 4, 1, 1.., Alumno * --- solicita --- 0.. Libro, Préstamo):",
    "type": "multiple",
    "correctCount": 10,
    "options": [
      {
        "text": "Clase superior izquierda: Persona",
        "isCorrect": true
      },
      {
        "text": "Nombre de rol: rol 4",
        "isCorrect": true
      },
      {
        "text": "Multiplicidad superior: 1",
        "isCorrect": true
      },
      {
        "text": "Multiplicidad inferior: 1..*",
        "isCorrect": true
      },
      {
        "text": "Clase media: Alumno",
        "isCorrect": true
      },
      {
        "text": "Multiplicidad izquierda: *****",
        "isCorrect": true
      },
      {
        "text": "Nombre de asociación: solicita",
        "isCorrect": true
      },
      {
        "text": "Multiplicidad derecha: 0..*",
        "isCorrect": true
      },
      {
        "text": "Clase derecha: Libro",
        "isCorrect": true
      },
      {
        "text": "Clase inferior: Préstamo",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En la sintaxis canónica de diagramas de clases UML: la clase superior izquierda es Persona con multiplicidad 1..* hacia Alumno; Alumno se asocia mediante 'solicita' con cardinalidad 0..* hacia Libro; y Préstamo es la clase asociación vinculada a la relación.",
      "incorrect": "Invertir los roles, nombres de clase o multiplicidades contradice las reglas estructurales de UML."
    }
  },
  {
    "id": 272,
    "question": "En UML la forma especial de asociación que especifica una relación todo-parte entre el agregado y un componente se denomina:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Dependencia",
        "isCorrect": false
      },
      {
        "text": "Asociación fuerte",
        "isCorrect": false
      },
      {
        "text": "Generalización",
        "isCorrect": false
      },
      {
        "text": "Agregación",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "En UML: la Agregación (rombo vacío) modela una relación 'todo-parte' compartida o débil (ej. un Curso y sus Asignaturas, un Vehículo y sus ruedas/motor). La Composición (rombo sombreado) es una agregación fuerte donde el ciclo de vida de las partes depende del compuesto (ej. Libro y Capítulos: si el libro desaparece, el capítulo deja de existir). La Generalización representa la herencia (Vehículo <- Coche).",
      "incorrect": "Confundir rombo vacío con rombo relleno o afirmar que en la composición las partes subsisten de forma independiente tras la destrucción del todo es conceptualmente incorrecto en UML."
    }
  },
  {
    "id": 273,
    "question": "Dentro de UML (Universal Modeling Language), existen los siguientes diagramas de interacción:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Diagramas de Comnunicación y Diagramas de Actividades",
        "isCorrect": false
      },
      {
        "text": "Diagramas de Actividades y Diagramas de Secuencia",
        "isCorrect": false
      },
      {
        "text": "Diagramas de Comunicación y Diagramas de Flujo",
        "isCorrect": false
      },
      {
        "text": "Diagramas de Colaboración y Diagramas de Secuencia",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Diagramas de Interacción y Modelado UML",
    "justification": {
      "correct": "UML (Unified Modeling Language) es un lenguaje estándar de modelado visual (no un proceso ni metodología). Los Diagramas de Interacción son los de Secuencia (ordenación temporal de mensajes a lo largo de líneas de vida) y los de Colaboración/Comunicación (organización estructural de los objetos y sus enlaces numerados). Diagramas de Flujos de Datos (DFD) no forman parte de UML.",
      "incorrect": "El diagrama de estados modela el ciclo de vida de un único objeto; el diagrama de actividades modela flujos de control y procesos de datos; y los DFD pertenecen al análisis estructurado tradicional (Yourdon/DeMarco), no a UML."
    }
  },
  {
    "id": 274,
    "question": "¿Qué diagrama UML describe básicamente cómo los objetos (e instancias) intercambian mensajes en un orden determinado?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Diagrama de secuencia.",
        "isCorrect": true
      },
      {
        "text": "Diagrama de estado.",
        "isCorrect": false
      },
      {
        "text": "Diagrama de despliegue.",
        "isCorrect": false
      },
      {
        "text": "Diagrama de Flujo de Datos.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "UML (Unified Modeling Language) es un lenguaje estándar de modelado visual (no un proceso ni metodología). Los Diagramas de Interacción son los de Secuencia (ordenación temporal de mensajes a lo largo de líneas de vida) y los de Colaboración/Comunicación (organización estructural de los objetos y sus enlaces numerados). Diagramas de Flujos de Datos (DFD) no forman parte de UML.",
      "incorrect": "El diagrama de estados modela el ciclo de vida de un único objeto; el diagrama de actividades modela flujos de control y procesos de datos; y los DFD pertenecen al análisis estructurado tradicional (Yourdon/DeMarco), no a UML."
    }
  },
  {
    "id": 275,
    "question": "Elija la opción que corresponde a una relación entre Casos de Usos en UML:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Vincula.",
        "isCorrect": false
      },
      {
        "text": "Referencia.",
        "isCorrect": false
      },
      {
        "text": "Hereda.",
        "isCorrect": false
      },
      {
        "text": "Extiende.",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "En UML: la relación <<include>> denota una inclusión obligatoria de funcionalidad común requerida para completar el caso de uso base. La relación <<extend>> señala una extensión condicional u opcional que incrementa el comportamiento del caso base bajo ciertas circunstancias (ej. Tarjeta caducada al solicitar préstamo).",
      "incorrect": "La asociación conecta actores con casos de uso; la generalización modela relaciones de subtipo o herencia."
    }
  },
  {
    "id": 276,
    "question": "En la siguiente imagen (:Encargado, :WInPréstamos, :Socio, :Video, :Préstamo con mensajes numerados 1 a 5) se representa un:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Diagrama de Secuencia",
        "isCorrect": false
      },
      {
        "text": "Diagrama de Colaboración",
        "isCorrect": true
      },
      {
        "text": "Diagrama de Actividades",
        "isCorrect": false
      },
      {
        "text": "Diagrama de Casos de Uso del Negocio",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "UML (Unified Modeling Language) es un lenguaje estándar de modelado visual (no un proceso ni metodología). Los Diagramas de Interacción son los de Secuencia (ordenación temporal de mensajes a lo largo de líneas de vida) y los de Colaboración/Comunicación (organización estructural de los objetos y sus enlaces numerados). Diagramas de Flujos de Datos (DFD) no forman parte de UML.",
      "incorrect": "El diagrama de estados modela el ciclo de vida de un único objeto; el diagrama de actividades modela flujos de control y procesos de datos; y los DFD pertenecen al análisis estructurado tradicional (Yourdon/DeMarco), no a UML."
    }
  },
  {
    "id": 277,
    "question": "¿Qué tipo de diagramas de UML (Unified Modeling Language) permiten describir el comportamiento dinámico del sistema de información mediante el paso de mensajes entre los objetos del mismo?",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Diagramas de Actividades.",
        "isCorrect": false
      },
      {
        "text": "Diagramas de casos de uso.",
        "isCorrect": false
      },
      {
        "text": "Diagramas de interacción.",
        "isCorrect": true
      },
      {
        "text": "Diagramas de estados.",
        "isCorrect": false
      }
    ],
    "theme": "Unidad 4: Modelado de Casos de Uso (UML)",
    "justification": {
      "correct": "UML (Unified Modeling Language) es un lenguaje estándar de modelado visual (no un proceso ni metodología). Los Diagramas de Interacción son los de Secuencia (ordenación temporal de mensajes a lo largo de líneas de vida) y los de Colaboración/Comunicación (organización estructural de los objetos y sus enlaces numerados). Diagramas de Flujos de Datos (DFD) no forman parte de UML.",
      "incorrect": "El diagrama de estados modela el ciclo de vida de un único objeto; el diagrama de actividades modela flujos de control y procesos de datos; y los DFD pertenecen al análisis estructurado tradicional (Yourdon/DeMarco), no a UML."
    }
  },
  {
    "id": 278,
    "question": "Un Diagrama de Secuencia de UML:",
    "type": "single",
    "correctCount": 1,
    "options": [
      {
        "text": "Establece las relaciones que existen entre los objetos y las clases.",
        "isCorrect": false
      },
      {
        "text": "Representa los componentes del sistema y las dependencias existentes entre ellos.",
        "isCorrect": false
      },
      {
        "text": "Establece los estados y las transiciones entre los estados de los elementos del sistema.",
        "isCorrect": false
      },
      {
        "text": "Ilustra haciendo hincapié en la ordenación temporal de los mensajes que se intercambian entre los objetos que interactúan en un proceso.",
        "isCorrect": true
      }
    ],
    "theme": "Unidad 4 / 6: Paradigma Orientado a Objetos y Diagrama de Clases (UML)",
    "justification": {
      "correct": "UML (Unified Modeling Language) es un lenguaje estándar de modelado visual (no un proceso ni metodología). Los Diagramas de Interacción son los de Secuencia (ordenación temporal de mensajes a lo largo de líneas de vida) y los de Colaboración/Comunicación (organización estructural de los objetos y sus enlaces numerados). Diagramas de Flujos de Datos (DFD) no forman parte de UML.",
      "incorrect": "El diagrama de estados modela el ciclo de vida de un único objeto; el diagrama de actividades modela flujos de control y procesos de datos; y los DFD pertenecen al análisis estructurado tradicional (Yourdon/DeMarco), no a UML."
    }
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = QUESTIONS_DATA; }
