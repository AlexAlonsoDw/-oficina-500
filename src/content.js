// Contenido narrativo y minijuegos de "Oficina 500".
// Cada misión enseña un bloque del Decreto 500/991 con un loop:
// diálogo con NPC -> minijuego de arrastrar -> ficha didáctica + recompensa.

export const MISSIONS = [
  {
    id: 'm1',
    order: 1,
    title: 'Bienvenido a la Oficina 500',
    subtitle: 'Los principios del artículo 2',
    icon: '🧭',
    accent: 'teal',
    npc: { name: 'Elena', role: 'La Jefa', avatar: 'elena' },
    dialogue: [
      {
        speaker: 'Elena',
        avatar: 'elena',
        text: '¡Bienvenido a la Oficina 500! Soy Elena, la jefa. Acá entra todo trámite de la Administración Central.',
      },
      {
        speaker: 'Elena',
        avatar: 'elena',
        text: 'Antes de tocar un expediente, grabate los principios del artículo 2. Son la brújula de todo funcionario.',
      },
      {
        speaker: 'Elena',
        avatar: 'elena',
        text: 'Te dejo una prueba: separá los principios reales de los inventados. Arrastrá cada tarjeta a su columna.',
      },
    ],
    minigame: {
      type: 'classify',
      prompt: 'Arrastrá (o tocá) cada tarjeta y llevala a la columna correcta.',
      bins: [
        { id: 'si', label: 'Es principio (art. 2)', color: 'green' },
        { id: 'no', label: 'No es principio', color: 'red' },
      ],
      items: [
        { id: 'i1', label: 'Imparcialidad', bin: 'si' },
        { id: 'i2', label: 'Secreto administrativo', bin: 'no' },
        { id: 'i3', label: 'Verdad material', bin: 'si' },
        { id: 'i4', label: 'Ritualismo obligatorio', bin: 'no' },
        { id: 'i5', label: 'Gratuidad', bin: 'si' },
        { id: 'i6', label: 'Debido procedimiento', bin: 'si' },
        { id: 'i7', label: 'Buena fe', bin: 'si' },
        { id: 'i8', label: 'Silencio administrativo', bin: 'no' },
      ],
    },
    teach: {
      title: 'Los principios del artículo 2',
      points: [
        'Imparcialidad y legalidad objetiva.',
        'Impulso de oficio y verdad material.',
        'Economía, celeridad y eficacia.',
        'Informalismo y flexibilidad en favor del administrado.',
        'Debido procedimiento y contradicción.',
        'Buena fe, motivación de la decisión y gratuidad.',
      ],
    },
    reward: { xp: 60, badge: '🧭' },
  },
  {
    id: 'm2',
    order: 2,
    title: 'El expediente trabado',
    subtitle: 'Los plazos del procedimiento',
    icon: '⏱️',
    accent: 'blue',
    npc: { name: 'Mateo', role: 'Compañero de oficina', avatar: 'mateo' },
    dialogue: [
      {
        speaker: 'Mateo',
        avatar: 'mateo',
        text: '¡Ey! Soy Mateo. Se nos trabó un expediente por un plazo mal puesto y el jefe no paró de mirarnos.',
      },
      {
        speaker: 'Mateo',
        avatar: 'mateo',
        text: 'En el Decreto 500 los plazos son sagrados. Cada trámite tiene sus días, y confundirlos cuesta caro.',
      },
      {
        speaker: 'Mateo',
        avatar: 'mateo',
        text: 'Clasificá cada actuación con su plazo correcto. Ojo con mezclar 5, 10, 30 y 120 días.',
      },
    ],
    minigame: {
      type: 'classify',
      prompt: 'Llevá cada actuación al plazo que le corresponde.',
      bins: [
        { id: 'd5', label: '5 días', color: 'teal' },
        { id: 'd10', label: '10 días', color: 'blue' },
        { id: 'd30', label: '30 días', color: 'amber' },
        { id: 'd120', label: '120 días', color: 'violet' },
      ],
      items: [
        { id: 'p1', label: 'Dictamen de asesor técnico', bin: 'd5' },
        { id: 'p2', label: 'Notificación (plazo máximo)', bin: 'd5' },
        { id: 'p3', label: 'Vista antes de resolución contraria', bin: 'd10' },
        { id: 'p4', label: 'Vista en procedimiento sancionatorio', bin: 'd10' },
        { id: 'p5', label: 'Instrucción del asunto', bin: 'd30' },
        { id: 'p6', label: 'Trámites de instrucción de la petición', bin: 'd30' },
        { id: 'p7', label: 'Decisión de la autoridad', bin: 'd120' },
      ],
    },
    teach: {
      title: 'Plazos que tenés que saber',
      points: [
        '5 días: dictamen de asesor técnico (art. 59) y notificaciones (art. 92).',
        '10 días: vista antes de una resolución contraria o de una sanción (arts. 75 y 76).',
        '30 días: instrucción del asunto (art. 58).',
        '120 días: decisión de la autoridad (art. 106).',
      ],
    },
    reward: { xp: 70, badge: '⏱️' },
  },
  {
    id: 'm3',
    order: 3,
    title: 'El acto desarmado',
    subtitle: 'La estructura del acto administrativo',
    icon: '📜',
    accent: 'violet',
    npc: { name: 'Don Archivo', role: 'El archivero', avatar: 'archivo' },
    dialogue: [
      {
        speaker: 'Don Archivo',
        avatar: 'archivo',
        text: 'Shhh... soy Don Archivo, el archivero. Encontré un acto administrativo totalmente desarmado.',
      },
      {
        speaker: 'Don Archivo',
        avatar: 'archivo',
        text: 'Todo acto tiene un orden: primero se cuenta el caso, después se funda, y recién al final se decide.',
      },
      {
        speaker: 'Don Archivo',
        avatar: 'archivo',
        text: 'Ordená las partes como manda el artículo 124. Arrastrá cada tarjeta y usá las flechas si te trabás.',
      },
    ],
    minigame: {
      type: 'order',
      prompt: 'Ordená las partes del acto administrativo de arriba hacia abajo.',
      items: [
        { id: 'visto', label: 'Visto' },
        { id: 'resultandos', label: 'Resultandos' },
        { id: 'considerandos', label: 'Considerandos' },
        { id: 'atento', label: 'Atento' },
        { id: 'dispositiva', label: 'Parte dispositiva' },
      ],
      correctOrder: ['visto', 'resultandos', 'considerandos', 'atento', 'dispositiva'],
    },
    teach: {
      title: 'Estructura del acto (art. 124)',
      points: [
        'Visto: sitúa la cuestión que va a ser objeto del acto.',
        'Resultandos: exponen los antecedentes de hecho.',
        'Considerandos: desarrollan los fundamentos de derecho.',
        'Atento: cita las normas y los asesoramientos.',
        'Parte dispositiva: la decisión, numerada o articulada.',
      ],
    },
    reward: { xp: 70, badge: '📜' },
  },
  {
    id: 'm4',
    order: 4,
    title: 'La notificación perdida',
    subtitle: 'Cómo y dónde se notifica',
    icon: '📨',
    accent: 'amber',
    npc: { name: 'Sofía', role: 'Abogada de la oficina', avatar: 'sofia' },
    dialogue: [
      {
        speaker: 'Sofía',
        avatar: 'sofia',
        text: 'Soy Sofía, abogada de la oficina. Una notificación mal hecha tira abajo todo el procedimiento.',
      },
      {
        speaker: 'Sofía',
        avatar: 'sofia',
        text: 'Hay tres grandes caminos: en la oficina, a domicilio o por el Diario Oficial.',
      },
      {
        speaker: 'Sofía',
        avatar: 'sofia',
        text: 'Clasificá cada situación en su canal correcto. Pensá en el artículo 91 y en el 94.',
      },
    ],
    minigame: {
      type: 'classify',
      prompt: 'Llevá cada situación al canal de notificación que corresponde.',
      bins: [
        { id: 'oficina', label: 'En la oficina', color: 'blue' },
        { id: 'domicilio', label: 'A domicilio', color: 'amber' },
        { id: 'diario', label: 'Diario Oficial', color: 'violet' },
      ],
      items: [
        { id: 'n1', label: 'Comparecencia del interesado', bin: 'oficina' },
        { id: 'n2', label: 'Carga de asistencia a la oficina', bin: 'oficina' },
        { id: 'n3', label: 'Telegrama con aviso de entrega', bin: 'domicilio' },
        { id: 'n4', label: 'No se pudo notificar en la oficina', bin: 'domicilio' },
        { id: 'n5', label: 'Se desconoce el domicilio', bin: 'diario' },
        { id: 'n6', label: 'Personas inciertas o grupo indeterminado', bin: 'diario' },
      ],
    },
    teach: {
      title: 'Cómo se notifica',
      points: [
        'Personal o en la oficina: resoluciones que causan gravamen o culminan el procedimiento (art. 91).',
        'A domicilio: cuando no se pudo notificar en la oficina (art. 91).',
        'Diario Oficial: cuando se desconoce el domicilio (art. 94).',
        'Plazo máximo para notificar: 5 días (art. 92).',
      ],
    },
    reward: { xp: 80, badge: '📨' },
  },
  {
    id: 'm5',
    order: 5,
    title: 'El nombre del acto',
    subtitle: 'Reglamento, resolución y compañía',
    icon: '🏷️',
    accent: 'rose',
    npc: { name: 'Elena', role: 'La Jefa', avatar: 'elena' },
    dialogue: [
      {
        speaker: 'Elena',
        avatar: 'elena',
        text: 'Última misión: los actos tienen nombre y apellido, y no es lo mismo un reglamento que una resolución.',
      },
      {
        speaker: 'Elena',
        avatar: 'elena',
        text: 'El artículo 120 los clasifica según sean generales o particulares, abstractos o concretos.',
      },
      {
        speaker: 'Elena',
        avatar: 'elena',
        text: 'Armá el tablero: arrastrá cada definición o caso a su tipo de acto.',
      },
    ],
    minigame: {
      type: 'classify',
      prompt: 'Llevá cada definición o caso al tipo de acto correcto.',
      bins: [
        { id: 'reglamento', label: 'Reglamento', color: 'teal' },
        { id: 'resolucion', label: 'Resolución', color: 'blue' },
        { id: 'general', label: 'Disposición General', color: 'amber' },
        { id: 'singular', label: 'Reglamento Singular', color: 'violet' },
      ],
      items: [
        { id: 'a1', label: 'Normas generales y abstractas', bin: 'reglamento' },
        { id: 'a2', label: 'Normas particulares y concretas', bin: 'resolucion' },
        { id: 'a3', label: 'Normas generales y concretas', bin: 'general' },
        { id: 'a4', label: 'Normas particulares y abstractas', bin: 'singular' },
        { id: 'a5', label: 'Designación de un funcionario', bin: 'resolucion' },
        { id: 'a6', label: 'Promoción de un funcionario', bin: 'resolucion' },
      ],
    },
    teach: {
      title: 'Los nombres del acto (art. 120)',
      points: [
        'Reglamento: normas generales y abstractas.',
        'Resolución: normas particulares y concretas.',
        'Disposición General: normas generales y concretas.',
        'Reglamento Singular: normas particulares y abstractas.',
        'Designaciones y promociones se dictan como resoluciones (art. 122).',
      ],
    },
    reward: { xp: 90, badge: '🏆' },
  },
  {
    id: 'm6',
    order: 6,
    title: 'Un paseo por la oficina',
    subtitle: 'Los objetos y sus artículos',
    icon: '🚶',
    accent: 'blue',
    npc: { name: 'Elena', role: 'La Jefa', avatar: 'elena' },
    dialogue: [
      {
        speaker: 'Elena',
        avatar: 'elena',
        text: 'Antes de sentarte, recorré la oficina. Todo lo que ves tiene su artículo.',
      },
      {
        speaker: 'Elena',
        avatar: 'elena',
        text: 'Caminá tocando el piso y revisá los objetos marcados. Cada uno te enseña algo.',
      },
      {
        speaker: 'Elena',
        avatar: 'elena',
        text: 'Cuando termines el recorrido, volvemos al mapa.',
      },
    ],
    minigame: {
      type: 'explore',
      prompt: 'Recorré la oficina y revisá los 4 objetos marcados.',
      hint: 'Tocá el piso para caminar y los objetos para revisarlos.',
      playerStart: { x: 50, y: 78 },
      objects: [
        {
          id: 'exp',
          label: 'Expediente',
          icon: '📁',
          x: 24,
          y: 40,
          article: 34,
          fact: 'El expediente se forma con asuntos escritos cuando hace falta reunir las actuaciones para resolver (art. 34).',
        },
        {
          id: 'foja',
          label: 'Foja',
          icon: '🔢',
          x: 72,
          y: 42,
          article: 49,
          fact: 'Toda pieza de más de una hoja se folia con guarismos (art. 49).',
        },
        {
          id: 'reloj',
          label: 'Reloj',
          icon: '⏰',
          x: 82,
          y: 18,
          article: 58,
          fact: 'La instrucción del asunto debe terminar en 30 días (art. 58).',
        },
        {
          id: 'bandeja',
          label: 'Bandeja',
          icon: '📨',
          x: 40,
          y: 20,
          article: 91,
          fact: 'Las resoluciones que causan gravamen irreparable se notifican personalmente (art. 91).',
        },
      ],
    },
    teach: {
      title: 'Objetos de la oficina',
      points: [
        'Expediente: se forma con asuntos escritos (art. 34).',
        'Foliatura: toda pieza de más de una hoja se folia (art. 49).',
        'Plazo de instrucción: 30 días (art. 58).',
        'Notificación personal: gravamen irreparable (art. 91).',
      ],
    },
    reward: { xp: 80, badge: '🚶' },
  },
  {
    id: 'm7',
    order: 7,
    title: 'El texto incompleto',
    subtitle: 'Completá las frases del decreto',
    icon: '✍️',
    accent: 'violet',
    npc: { name: 'Don Archivo', role: 'El archivero', avatar: 'archivo' },
    dialogue: [
      {
        speaker: 'Don Archivo',
        avatar: 'archivo',
        text: 'Se me voló un papel y quedaron frases incompletas por todos lados.',
      },
      {
        speaker: 'Don Archivo',
        avatar: 'archivo',
        text: 'Necesito que repongas las palabras que faltan. Cada hueco es un artículo.',
      },
      {
        speaker: 'Don Archivo',
        avatar: 'archivo',
        text: 'Arrastrá la palabra correcta a cada espacio. No te apures.',
      },
    ],
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá (o tocá) la palabra correcta para cada espacio.',
      sentences: [
        {
          id: 's1',
          before: 'Todo acto administrativo debe ser ',
          after: '.',
          answer: 'motivado',
          article: 123,
        },
        {
          id: 's2',
          before: 'Si se desconoce el domicilio, se notifica por el ',
          after: '.',
          answer: 'Diario Oficial',
          article: 94,
        },
        {
          id: 's3',
          before: 'El ',
          after: ' es la norma general y abstracta.',
          answer: 'reglamento',
          article: 120,
        },
        {
          id: 's4',
          before: 'El expediente de más de 40 hojas debe ser ',
          after: '.',
          answer: 'cosido',
          article: 52,
        },
      ],
      words: [
        'motivado',
        'Diario Oficial',
        'reglamento',
        'cosido',
        'resolución',
        'foja',
        'notificación',
      ],
    },
    teach: {
      title: 'Frases para memorizar',
      points: [
        'El acto debe ser motivado (art. 123).',
        'Domicilio desconocido: Diario Oficial (art. 94).',
        'Reglamento: norma general y abstracta (art. 120).',
        'Expediente de más de 40 hojas: cosido (art. 52).',
      ],
    },
    reward: { xp: 90, badge: '✍️' },
  },
  {
    id: 'm8',
    order: 8,
    title: 'Parejas del decreto',
    subtitle: 'Uní cada tipo de acto con su definición',
    icon: '🧩',
    accent: 'amber',
    npc: { name: 'Sofía', role: 'Abogada de la oficina', avatar: 'sofia' },
    dialogue: [
      {
        speaker: 'Sofía',
        avatar: 'sofia',
        text: 'Los actos administrativos se parecen, pero no son iguales. Hay que saber nombrarlos.',
      },
      {
        speaker: 'Sofía',
        avatar: 'sofia',
        text: 'Te mezclé los términos con las definiciones. Uní cada pareja.',
      },
      {
        speaker: 'Sofía',
        avatar: 'sofia',
        text: 'Arrastrá cada término sobre la definición que le corresponde.',
      },
    ],
    minigame: {
      type: 'match',
      prompt: 'Arrastrá cada término a su definición.',
      pairs: [
        {
          id: 'p1',
          term: 'Reglamento',
          definition: 'Normas generales y abstractas.',
        },
        {
          id: 'p2',
          term: 'Resolución',
          definition: 'Normas particulares y concretas.',
        },
        {
          id: 'p3',
          term: 'Disposición General',
          definition: 'Normas generales y concretas.',
        },
        {
          id: 'p4',
          term: 'Reglamento Singular',
          definition: 'Normas particulares y abstractas.',
        },
      ],
    },
    teach: {
      title: 'Los cuatro tipos de acto',
      points: [
        'Reglamento: general y abstracto.',
        'Resolución: particular y concreto.',
        'Disposición General: general y concreto.',
        'Reglamento Singular: particular y abstracto.',
      ],
    },
    reward: { xp: 90, badge: '🧩' },
  },
  {
    id: 'm9',
    order: 9,
    title: 'La oficina de noche',
    subtitle: 'Guardia y objetos del archivo',
    icon: '🌙',
    accent: 'violet',
    npc: { name: 'Don Archivo', role: 'El archivero', avatar: 'archivo' },
    dialogue: [
      {
        speaker: 'Don Archivo',
        avatar: 'archivo',
        text: 'Quedaste de guardia. La oficina de noche es otro mundo.',
      },
      {
        speaker: 'Don Archivo',
        avatar: 'archivo',
        text: 'Recorré el piso con la linterna y revisá los objetos que brillan.',
      },
      {
        speaker: 'Don Archivo',
        avatar: 'archivo',
        text: 'Cada uno guarda un artículo del decreto. No dejes ninguno sin revisar.',
      },
    ],
    minigame: {
      type: 'explore',
      night: true,
      prompt: 'Recorré la oficina de noche y revisá los 4 objetos.',
      hint: 'Tocá el piso para caminar. Los objetos brillan en la oscuridad.',
      playerStart: { x: 50, y: 78 },
      objects: [
        {
          id: 'archivador',
          label: 'Archivador',
          icon: '🗄️',
          x: 22,
          y: 30,
          article: 37,
          fact: 'Cada expediente tiene un número correlativo anual único (art. 37).',
        },
        {
          id: 'foto',
          label: 'Fotocopiadora',
          icon: '🖨️',
          x: 70,
          y: 45,
          article: 23,
          fact: 'Las fotocopias se certifican en el acto, previo cotejo con el original (art. 23).',
        },
        {
          id: 'reloj2',
          label: 'Reloj',
          icon: '🕰️',
          x: 82,
          y: 18,
          article: 114,
          fact: 'Los plazos vencen en el último momento hábil del día (art. 114).',
        },
        {
          id: 'firma',
          label: 'Firmas',
          icon: '✍️',
          x: 40,
          y: 22,
          article: 125,
          fact: 'El Presidente firma las resoluciones con el o los Ministros del ramo (art. 125).',
        },
      ],
    },
    teach: {
      title: 'De guardia en la oficina',
      points: [
        'Número de expediente: correlativo anual único (art. 37).',
        'Fotocopias: certificadas en el acto (art. 23).',
        'Plazos: vencen en el último momento hábil (art. 114).',
        'Firma: Presidente con Ministros (art. 125).',
      ],
    },
    reward: { xp: 100, badge: '🌙' },
  },
  {
    id: 'm10',
    order: 10,
    title: 'La ruta final',
    subtitle: 'Las etapas del procedimiento',
    icon: '🏁',
    accent: 'teal',
    npc: { name: 'Elena', role: 'La Jefa', avatar: 'elena' },
    dialogue: [
      {
        speaker: 'Elena',
        avatar: 'elena',
        text: 'Última misión: la ruta completa del procedimiento.',
      },
      {
        speaker: 'Elena',
        avatar: 'elena',
        text: 'Ordená las etapas desde que entra una petición hasta que se notifica la decisión.',
      },
      {
        speaker: 'Elena',
        avatar: 'elena',
        text: 'Si la armás bien, te recibís de funcionario 500.',
      },
    ],
    minigame: {
      type: 'order',
      prompt: 'Ordená las etapas del procedimiento de arriba hacia abajo.',
      items: [
        { id: 'inicio', label: 'Iniciación (petición o de oficio)' },
        { id: 'instruccion', label: 'Instrucción (pruebas e informes)' },
        { id: 'vista', label: 'Vista (si corresponde)' },
        { id: 'resolucion', label: 'Resolución' },
        { id: 'notificacion', label: 'Notificación' },
      ],
      correctOrder: ['inicio', 'instruccion', 'vista', 'resolucion', 'notificacion'],
    },
    teach: {
      title: 'La ruta del procedimiento',
      points: [
        'Iniciación → Instrucción → Vista → Resolución → Notificación.',
        'La instrucción termina en 30 días (art. 58).',
        'La autoridad decide en 120 días (art. 106).',
        'La notificación se practica en 5 días (art. 92).',
      ],
    },
    reward: { xp: 120, badge: '🏁' },
  },
];

// Artículos de consulta que muestra el comodín en cada misión.
export const MISSION_RESOURCES = {
  m1: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  m2: [58, 59, 75, 76, 92, 106, 107, 115],
  m3: [123, 124],
  m4: [91, 92, 93, 94, 95, 96, 97],
  m5: [120, 121, 122],
  m6: [34, 49, 58, 91],
  m7: [123, 94, 120, 52],
  m8: [120],
  m9: [37, 23, 114, 125],
  m10: [58, 106, 92],
};

export function getMission(id) {
  return MISSIONS.find((mission) => mission.id === id) || null;
}

export function getMissionResources(id) {
  return MISSION_RESOURCES[id] || [];
}
