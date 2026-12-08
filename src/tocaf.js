// Capítulo TOCAF (Decreto 150/012).
// Incluye Título Preliminar y Títulos I, III, IV, V y VI.
// Quedan afuera el Título II (Patrimonio) y el Título VII (Disposiciones complementarias).

import { STORY_MISSIONS } from './tocafMissions.js';

export const TOCAF_SECTIONS = [
  { id: 'preliminar', title: 'Título Preliminar — Organismos', from: 1, to: 2, accent: 'teal' },
  { id: 'recursos', title: 'Título I — Recursos y fuentes', from: 3, to: 12, accent: 'blue' },
  { id: 'gastos', title: 'Título I — Gastos', from: 13, to: 25, accent: 'violet' },
  { id: 'ordenadores', title: 'Título I — Ordenadores de gastos y pagos', from: 26, to: 32, accent: 'amber' },
  { id: 'contrataciones', title: 'Título I — Contratos del Estado', from: 33, to: 79, accent: 'rose' },
  { id: 'registro', title: 'Título III — Registro', from: 93, to: 103, accent: 'teal' },
  { id: 'control', title: 'Título III — Control', from: 104, to: 127, accent: 'blue' },
  { id: 'rendicion', title: 'Título IV — Rendición de cuentas', from: 128, to: 131, accent: 'violet' },
  { id: 'obligados', title: 'Título V — Obligados a rendir cuentas', from: 132, to: 136, accent: 'amber' },
  { id: 'responsabilidades', title: 'Título VI — Responsabilidades', from: 137, to: 148, accent: 'rose' },
];

const SIGNATURE_MISSIONS = [
  {
    id: 't1',
    order: 1,
    title: 'El primer día en Hacienda',
    subtitle: 'Organismos y recursos del Estado',
    icon: '🏛️',
    accent: 'teal',
    npc: { name: 'Cra. Varela', role: 'Contadora General', avatar: 'sofia' },
    dialogue: [
      {
        speaker: 'Cra. Varela',
        avatar: 'sofia',
        text: 'Bienvenido a Hacienda. Antes de tocar un solo papel, te voy a enseñar las reglas con las que arranca el TOCAF.',
      },
      {
        speaker: 'Cra. Varela',
        avatar: 'sofia',
        text: 'En la lección te explico el artículo 1 (de qué trata) y el artículo 2 (a quiénes alcanza). Prestá atención.',
      },
      {
        speaker: 'Cra. Varela',
        avatar: 'sofia',
        text: 'Después lo vas a demostrar en el desafío.',
      },
    ],
    minigame: {
      type: 'classify',
      prompt: 'Clasificá cada institución: ¿es organismo del TOCAF (art. 2) o no?',
      bins: [
        { id: 'si', label: 'Organismo del TOCAF', color: 'green' },
        { id: 'no', label: 'No es organismo', color: 'red' },
      ],
      items: [
        { id: 'i1', label: 'Poderes del Estado', bin: 'si' },
        { id: 'i2', label: 'Tribunal de Cuentas', bin: 'si' },
        { id: 'i3', label: 'Corte Electoral', bin: 'si' },
        { id: 'i4', label: 'Gobiernos Departamentales', bin: 'si' },
        { id: 'i5', label: 'Entes Autónomos', bin: 'si' },
        { id: 'i6', label: 'Una empresa privada', bin: 'no' },
        { id: 'i7', label: 'Una ONG', bin: 'no' },
        { id: 'i8', label: 'Un club social', bin: 'no' },
      ],
    },
    teach: {
      title: 'El TOCAF: de qué trata y a quién alcanza',
      points: [
        'Art. 1: el TOCAF regula la Contabilidad y Administración Financiera del Estado, según el art. 213 de la Constitución.',
        'Art. 1: se aplica con transparencia, celeridad y eficiencia.',
        'Art. 1: Administración Pública Estatal es toda persona jurídica pública estatal que ejerce función administrativa.',
        'Art. 2: alcanza a los Poderes del Estado, el Tribunal de Cuentas, la Corte Electoral y el Tribunal de lo Contencioso Administrativo.',
        'Art. 2: también a los Gobiernos Departamentales, los Entes Autónomos y los Servicios Descentralizados.',
        'Art. 13: el ejercicio financiero va del 1 de enero al 31 de diciembre.',
      ],
    },
    articles: [1, 2, 3, 4, 8, 13],
    reward: { xp: 80, badge: '🏛️' },
  },
  {
    id: 't2',
    order: 2,
    title: 'El ciclo del gasto',
    subtitle: 'Crédito, compromiso, liquidación y pago',
    icon: '🧾',
    accent: 'blue',
    npc: { name: 'Lic. Pereira', role: 'Auditor interno', avatar: 'mateo' },
    dialogue: [
      {
        speaker: 'Lic. Pereira',
        avatar: 'mateo',
        text: 'Un gasto no se paga porque sí. Hay un camino que empieza en el presupuesto.',
      },
      {
        speaker: 'Lic. Pereira',
        avatar: 'mateo',
        text: 'Primero está el crédito, después el compromiso, luego la liquidación y recién al final el pago.',
      },
      {
        speaker: 'Lic. Pereira',
        avatar: 'mateo',
        text: 'Ordená las etapas del gasto de arriba hacia abajo.',
      },
    ],
    minigame: {
      type: 'order',
      prompt: 'Ordená el ciclo del gasto de arriba hacia abajo.',
      items: [
        { id: 'credito', label: 'Asignación presupuestal (crédito)' },
        { id: 'compromiso', label: 'Compromiso' },
        { id: 'liquidacion', label: 'Liquidación' },
        { id: 'pago', label: 'Pago' },
      ],
      correctOrder: ['credito', 'compromiso', 'liquidacion', 'pago'],
    },
    teach: {
      title: 'El ciclo del gasto',
      points: [
        'Las asignaciones presupuestales son créditos para funcionamiento, inversión y amortización (art. 13).',
        'No puede liquidarse una suma que no corresponda a un compromiso contraído (art. 21).',
        'Los ordenadores primarios de gastos son los jerarcas máximos de cada Administración (art. 26).',
        'El ejercicio financiero va del 1 de enero al 31 de diciembre (art. 13).',
      ],
    },
    articles: [13, 21, 26],
    reward: { xp: 80, badge: '🧾' },
  },
  {
    id: 't3',
    order: 3,
    title: 'La licitación',
    subtitle: 'Formas de contratar del Estado',
    icon: '🛒',
    accent: 'violet',
    npc: { name: 'Lic. Pereira', role: 'Auditor interno', avatar: 'mateo' },
    dialogue: [
      {
        speaker: 'Lic. Pereira',
        avatar: 'mateo',
        text: 'El Estado no compra de cualquier manera. Cada procedimiento tiene su lógica.',
      },
      {
        speaker: 'Lic. Pereira',
        avatar: 'mateo',
        text: 'Licitación, pregón, subasta, convenio marco y regímenes especiales: uní cada uno con su definición.',
      },
      {
        speaker: 'Lic. Pereira',
        avatar: 'mateo',
        text: 'Ojo: la publicidad en el sitio de compras es obligatoria.',
      },
    ],
    minigame: {
      type: 'match',
      prompt: 'Uní cada procedimiento de contratación con su definición.',
      pairs: [
        {
          id: 'p1',
          term: 'Licitación pública',
          definition: 'Procedimiento competitivo general para contratar.',
        },
        {
          id: 'p2',
          term: 'Pregón o puja a la baja',
          definition: 'Se adjudica al precio comparativo menor.',
        },
        {
          id: 'p3',
          term: 'Subasta o remate',
          definition: 'Se adjudica al mejor postor.',
        },
        {
          id: 'p4',
          term: 'Convenio marco',
          definition: 'Bienes y servicios de uso común con tienda virtual.',
        },
        {
          id: 'p5',
          term: 'Régimen especial',
          definition: 'Procedimientos autorizados con dictamen del Tribunal de Cuentas.',
        },
      ],
    },
    teach: {
      title: 'Contrataciones del Estado',
      points: [
        'Las contrataciones se hacen por licitación pública u otro procedimiento competitivo (art. 33).',
        'Pregón o puja a la baja: para gastos, se adjudica al precio comparativo menor (art. 34).',
        'Subasta o remate: para entradas o recursos, se adjudica al mejor postor (art. 35).',
        'Convenios marco: bienes y servicios de uso común, con llamado público y tienda virtual (art. 36).',
        'La convocatoria y los pliegos se publican en el sitio web de compras estatales (art. 50).',
      ],
    },
    articles: [33, 34, 35, 36, 37, 50, 53, 54, 55],
    reward: { xp: 90, badge: '🛒' },
  },
  {
    id: 't4',
    order: 4,
    title: 'El control',
    subtitle: 'Control interno y externo',
    icon: '🛡️',
    accent: 'amber',
    npc: { name: 'Lic. Pereira', role: 'Auditor interno', avatar: 'mateo' },
    dialogue: [
      {
        speaker: 'Lic. Pereira',
        avatar: 'mateo',
        text: 'Acá nadie controla todo. Hay un control interno y un control externo, y cada uno tiene su jefe.',
      },
      {
        speaker: 'Lic. Pereira',
        avatar: 'mateo',
        text: 'La Auditoría Interna de la Nación encabeza el control interno. El Tribunal de Cuentas, el externo.',
      },
      {
        speaker: 'Lic. Pereira',
        avatar: 'mateo',
        text: 'Clasificá cada función en el organismo que corresponde.',
      },
    ],
    minigame: {
      type: 'classify',
      prompt: 'Clasificá cada función según el organismo que la ejerce.',
      bins: [
        { id: 'ain', label: 'Auditoría Interna (control interno)', color: 'blue' },
        { id: 'tdc', label: 'Tribunal de Cuentas (control externo)', color: 'violet' },
      ],
      items: [
        { id: 'c1', label: 'Auditorías de cumplimiento y gestión', bin: 'ain' },
        { id: 'c2', label: 'Superintendencia técnica de auditorías internas', bin: 'ain' },
        { id: 'c3', label: 'Control interno gubernamental', bin: 'ain' },
        { id: 'c4', label: 'Intervención preventiva de gastos y pagos', bin: 'tdc' },
        { id: 'c5', label: 'Dictaminar balances y rendiciones', bin: 'tdc' },
        { id: 'c6', label: 'Control externo de la gestión', bin: 'tdc' },
      ],
    },
    teach: {
      title: 'Control interno y externo',
      points: [
        'El control interno está encabezado por la Auditoría Interna de la Nación (art. 104).',
        'El control externo lo encabeza el Tribunal de Cuentas (art. 111).',
        'El Tribunal interviene preventivamente gastos y pagos y dictamina balances (art. 111).',
        'Las consultas al Tribunal de Cuentas son vinculantes en el caso concreto (art. 112).',
        'Las intervenciones preventivas se entienden tácitas tras ciertos plazos (art. 124).',
      ],
    },
    articles: [93, 94, 95, 100, 101, 104, 111, 112, 124],
    reward: { xp: 90, badge: '🛡️' },
  },
  {
    id: 't5',
    order: 5,
    title: 'Rendir cuentas',
    subtitle: 'Rendición, obligados y responsabilidades',
    icon: '📊',
    accent: 'rose',
    npc: { name: 'Cra. Varela', role: 'Contadora General', avatar: 'sofia' },
    dialogue: [
      {
        speaker: 'Cra. Varela',
        avatar: 'sofia',
        text: 'Todo funcionario que maneja fondos o bienes del Estado tiene que rendir cuentas.',
      },
      {
        speaker: 'Cra. Varela',
        avatar: 'sofia',
        text: 'Y si algo se hace mal, la responsabilidad alcanza a todos los que intervinieron.',
      },
      {
        speaker: 'Cra. Varela',
        avatar: 'sofia',
        text: 'Completá las frases con la palabra correcta.',
      },
    ],
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá (o tocá) la palabra correcta para cada espacio.',
      sentences: [
        {
          id: 's1',
          before: 'La Rendición de Cuentas se presenta dentro de los ',
          after: ' meses de cerrado el ejercicio.',
          answer: '6',
          article: 130,
        },
        {
          id: 's2',
          before: 'Los obligados a rendir cuentas tienen ',
          after: ' días desde el último día del mes en que recibieron los fondos.',
          answer: '60',
          article: 132,
        },
        {
          id: 's3',
          before: 'La responsabilidad administrativa alcanza a quienes gestionan el ',
          after: ' del Estado.',
          answer: 'patrimonio',
          article: 137,
        },
        {
          id: 's4',
          before: 'La responsabilidad es mancomunada y ',
          after: '.',
          answer: 'solidaria',
          article: 139,
        },
      ],
      words: ['6', '60', 'patrimonio', 'solidaria', '30', '120', 'presupuesto'],
    },
    teach: {
      title: 'Rendición y responsabilidades',
      points: [
        'La Rendición de Cuentas y el Balance de Ejecución Presupuestal contienen los estados de ejecución (art. 128).',
        'Se presenta dentro de los 6 meses de cerrado el ejercicio (art. 130).',
        'Los obligados a rendir cuentas tienen 60 días desde el último día del mes en que recibieron fondos o valores (art. 132).',
        'La responsabilidad administrativa alcanza a todos los funcionarios vinculados a la gestión del patrimonio (art. 137).',
        'La responsabilidad es mancomunada y solidaria; se exime quien dejó constancia escrita de su oposición (art. 139).',
      ],
    },
    articles: [128, 130, 132, 133, 137, 138, 139, 144],
    reward: { xp: 100, badge: '📊' },
  },
  {
    id: 't6',
    order: 6,
    title: 'La ruta final del TOCAF',
    subtitle: 'Del recurso a la rendición de cuentas',
    icon: '🏁',
    accent: 'teal',
    npc: { name: 'Cra. Varela', role: 'Contadora General', avatar: 'sofia' },
    dialogue: [
      {
        speaker: 'Cra. Varela',
        avatar: 'sofia',
        text: 'Última misión: la ruta completa de la administración financiera.',
      },
      {
        speaker: 'Cra. Varela',
        avatar: 'sofia',
        text: 'Ordená el ciclo: recursos, gastos, registro, control y rendición de cuentas.',
      },
      {
        speaker: 'Cra. Varela',
        avatar: 'sofia',
        text: 'Si la armás bien, te recibís de especialista en TOCAF.',
      },
    ],
    minigame: {
      type: 'order',
      prompt: 'Ordená el ciclo de la administración financiera de arriba hacia abajo.',
      items: [
        { id: 'recursos', label: 'Recursos y fuentes de financiamiento' },
        { id: 'gastos', label: 'Gastos: compromiso, liquidación y pago' },
        { id: 'registro', label: 'Registro contable' },
        { id: 'control', label: 'Control interno y externo' },
        { id: 'rendicion', label: 'Rendición de Cuentas' },
      ],
      correctOrder: ['recursos', 'gastos', 'registro', 'control', 'rendicion'],
    },
    teach: {
      title: 'La ruta del TOCAF',
      points: [
        'Recursos → Gastos → Registro → Control → Rendición de Cuentas.',
        'El ejercicio financiero va del 1 de enero al 31 de diciembre (art. 13).',
        'La Rendición de Cuentas se presenta dentro de los 6 meses de cerrado el ejercicio (art. 130).',
        'El control interno lo encabeza la Auditoría Interna y el externo el Tribunal de Cuentas (arts. 104 y 111).',
      ],
    },
    articles: [3, 13, 21, 93, 104, 128],
    reward: { xp: 120, badge: '🏁' },
  },
];

// Artículos de consulta que muestra el comodín en cada misión.
const SIGNATURE_RESOURCES = {
  t1: [1, 2, 3, 4, 8, 13],
  t2: [13, 21, 26],
  t3: [33, 34, 35, 36, 37, 50, 53, 54, 55],
  t4: [93, 94, 95, 100, 101, 104, 111, 112, 124],
  t5: [128, 130, 132, 133, 137, 138, 139, 144],
  t6: [3, 13, 21, 93, 104, 128],
};

export const TOCAF_MISSIONS = [...SIGNATURE_MISSIONS, ...STORY_MISSIONS];

export const TOCAF_RESOURCES = {
  ...SIGNATURE_RESOURCES,
  ...Object.fromEntries(STORY_MISSIONS.map((m) => [m.id, m.articles])),
};
