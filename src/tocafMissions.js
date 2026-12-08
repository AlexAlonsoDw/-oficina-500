// Modo historia del TOCAF: 44 misiones que ENSEÑAN cada punto en el diálogo
// y lo ponen a prueba en el minijuego. Se combinan con las 6 misiones
// "firma" para llegar a 50. Cada misión declara los artículos que cubre.

const BADGES = ['📌', '🔍', '🧾', '🛒', '🛡️', '📊', '🗂️', '🧮', '📇', '⏱️', '⭐', '🌟'];

const NPCS = {
  varela: { name: 'Cra. Varela', role: 'Contadora General', avatar: 'sofia' },
  pereira: { name: 'Lic. Pereira', role: 'Auditor interno', avatar: 'mateo' },
  archivo: { name: 'Don Archivo', role: 'El archivero', avatar: 'archivo' },
  elena: { name: 'Elena', role: 'La Jefa', avatar: 'elena' },
};

function mission(o) {
  return {
    ...o,
    reward: { xp: 40 + o.order * 2, badge: BADGES[(o.order - 1) % BADGES.length] },
  };
}

function talk(npc, lines) {
  return lines.map((text) => ({ speaker: npc.name, avatar: npc.avatar, text }));
}

export const STORY_MISSIONS = [
  // ============ RECURSOS ============
  mission({
    id: 't7', order: 7, title: '¿Qué es un recurso?', subtitle: 'Los recursos y fuentes de financiamiento',
    icon: '💰', accent: 'blue', npc: NPCS.varela, articles: [3, 12],
    dialogue: talk(NPCS.varela, [
      'Abrí bien los ojos: acá entra plata de muchos lados, y todo tiene que estar registrado.',
      'Los recursos son impuestos, tasas, rentas de bienes, productos de empréstitos, servicios retribuidos y otras entradas (art. 3). Se computan como recurso del ejercicio los efectivamente depositados (art. 12).',
      'Separá qué es recurso y qué no.',
    ]),
    minigame: {
      type: 'classify',
      prompt: 'Clasificá: ¿es recurso del Estado (art. 3) o no?',
      bins: [
        { id: 'si', label: 'Es recurso', color: 'green' },
        { id: 'no', label: 'No es recurso', color: 'red' },
      ],
      items: [
        { id: 'i1', label: 'Impuestos, contribuciones y tasas', bin: 'si' },
        { id: 'i2', label: 'Renta y venta de bienes del Estado', bin: 'si' },
        { id: 'i3', label: 'Producto de empréstitos', bin: 'si' },
        { id: 'i4', label: 'Servicios con cobro de retribución', bin: 'si' },
        { id: 'i5', label: 'Gastos de funcionamiento', bin: 'no' },
        { id: 'i6', label: 'Pago de sueldos', bin: 'no' },
      ],
    },
    teach: { title: 'Los recursos del Estado', points: ['Impuestos, tasas, rentas, empréstitos y servicios retribuidos (art. 3).', 'Se computan los efectivamente depositados (art. 12).'] },
  }),

  mission({
    id: 't8', order: 8, title: 'Quién fija y recauda', subtitle: 'Determinación, fijación y recaudación',
    icon: '🏦', accent: 'teal', npc: NPCS.varela, articles: [4, 5, 6, 7],
    dialogue: talk(NPCS.varela, [
      'No es lo mismo determinar un recurso que recaudarlo. Cada uno tiene su actor.',
      'Los recursos se determinan por leyes nacionales o decretos departamentales; los depósitos se hacen en el Banco de la República; y los que recaudan informan a la Contaduría General (arts. 4 a 7).',
      'Completá las frases con la palabra que falta.',
    ]),
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá la palabra correcta a cada espacio.',
      sentences: [
        { id: 's1', before: 'Los recursos se determinan por leyes nacionales o decretos ', after: '.', answer: 'departamentales', article: 4 },
        { id: 's2', before: 'Los depósitos de fondos públicos se hacen en el Banco de la ', after: '.', answer: 'República', article: 4 },
        { id: 's3', before: 'Las instituciones depositarias informan el movimiento a la ', after: ' General de la Nación.', answer: 'Contaduría', article: 6 },
        { id: 's4', before: 'Las oficinas que recaudan informan a la Contaduría ', after: ' o municipal que corresponda.', answer: 'General', article: 7 },
      ],
      words: ['departamentales', 'República', 'Contaduría', 'General', 'Tesorería', 'privada'],
    },
    teach: { title: 'Determinación y recaudación', points: ['Los recursos se determinan por ley o decreto departamental (art. 4).', 'Depósitos en el Banco de la República (art. 4).', 'Los recaudadores informan a la Contaduría (art. 7).'] },
  }),

  mission({
    id: 't9', order: 9, title: 'El destino de los recursos', subtitle: 'Disposición, exoneraciones e incobrables',
    icon: '🧭', accent: 'violet', npc: NPCS.elena, articles: [8, 9, 10, 11],
    dialogue: talk(NPCS.elena, [
      'Ojo: que haya plata no significa que cualquiera pueda usarla.',
      'El destino de los recursos lo dispone solo la ley (o la Junta Departamental); las exoneraciones solo por ley; los incobrables los declaran los ordenadores primarios; y nadie puede usar por sí lo que recauda (arts. 8 a 11).',
      'Completá las reglas.',
    ]),
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá la palabra correcta a cada espacio.',
      sentences: [
        { id: 's1', before: 'El destino de los recursos lo dispone solo la ', after: ' o la Junta Departamental.', answer: 'ley', article: 8 },
        { id: 's2', before: 'Las exoneraciones se disponen por la ley o por los ', after: ' de las Juntas Departamentales.', answer: 'decretos', article: 9 },
        { id: 's3', before: 'Los créditos incobrables los declaran los ordenadores ', after: '.', answer: 'primarios', article: 10 },
        { id: 's4', before: 'Ninguna oficina recaudadora puede ', after: ' por sí los fondos que recaude.', answer: 'utilizar', article: 11 },
      ],
      words: ['ley', 'decretos', 'primarios', 'utilizar', 'depositar', 'cobrar'],
    },
    teach: { title: 'El destino de los recursos', points: ['El destino lo dispone la ley o la Junta Departamental (art. 8).', 'Exoneraciones solo por ley (art. 9).', 'Incobrables: los declaran los ordenadores primarios (art. 10).', 'Nadie usa por sí lo recaudado (art. 11).'] },
  }),

  mission({
    id: 't10', order: 10, title: 'El crédito presupuestal', subtitle: 'Asignaciones y finalidad',
    icon: '🧾', accent: 'amber', npc: NPCS.varela, articles: [13, 16],
    dialogue: talk(NPCS.varela, [
      'Todo gasto nace de un crédito que te da el presupuesto. Sin eso, no hay nada.',
      'Las asignaciones presupuestales son créditos abiertos para funcionamiento, inversión y amortización de deuda; y no pueden destinarse a una finalidad distinta de la asignada (arts. 13 y 16).',
      'Completá las frases.',
    ]),
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá la palabra correcta a cada espacio.',
      sentences: [
        { id: 's1', before: 'Las asignaciones presupuestales son ', after: ' abiertos para realizar gastos.', answer: 'créditos', article: 13 },
        { id: 's2', before: 'El ejercicio financiero va del 1 de enero al 31 de ', after: '.', answer: 'diciembre', article: 13 },
        { id: 's3', before: 'Los créditos no pueden destinarse a una finalidad distinta de la ', after: '.', answer: 'asignada', article: 16 },
      ],
      words: ['créditos', 'diciembre', 'asignada', 'junio', 'autorizada', 'presupuestal'],
    },
    teach: { title: 'Crédito presupuestal', points: ['Asignaciones = créditos para funcionamiento, inversión y amortización (art. 13).', 'Ejercicio: 1 de enero a 31 de diciembre (art. 13).', 'No desviar la finalidad (art. 16).'] },
  }),

  // ============ GASTOS ============
  mission({
    id: 't11', order: 11, title: 'El compromiso', subtitle: 'Cómo se compromete el gasto',
    icon: '📑', accent: 'blue', npc: NPCS.pereira, articles: [14, 15, 17, 18, 19],
    dialogue: talk(NPCS.pereira, [
      'Antes de gastar hay que comprometer: es el acto que destina la plata a un fin.',
      'El compromiso dispone destinar definitivamente la asignación; y no se puede comprometer sin crédito disponible, ni exceder la asignación anual, ni condicionarlo a recursos que todavía no se recaudaron (arts. 14 a 19).',
      'Uní cada concepto con su regla.',
    ]),
    minigame: {
      type: 'match',
      prompt: 'Uní cada concepto con su definición.',
      pairs: [
        { id: 'p1', term: 'Compromiso', definition: 'Acto que destina definitivamente la asignación.' },
        { id: 'p2', term: 'Sin crédito', definition: 'No se comprometen gastos, salvo excepciones.' },
        { id: 'p3', term: 'Límite anual', definition: 'No exceder la asignación anual, salvo casos previstos.' },
        { id: 'p4', term: 'Reserva de créditos', definition: 'Gastos de inversión comprometidos en un ejercicio anterior.' },
        { id: 'p5', term: 'Recursos especiales', definition: 'No comprometer sin recaudación previa.' },
      ],
    },
    teach: { title: 'El compromiso del gasto', points: ['Compromiso: destina definitivamente la asignación (art. 14).', 'No se compromete sin crédito (art. 15).', 'No exceder la asignación anual (art. 17).', 'No condicionar a recursos no recaudados (art. 19).'] },
  }),

  mission({
    id: 't12', order: 12, title: 'Devengado y liquidación', subtitle: 'Cuándo se ejecuta el crédito',
    icon: '⚙️', accent: 'teal', npc: NPCS.pereira, articles: [20, 21],
    dialogue: talk(NPCS.pereira, [
      'Un crédito se ejecuta en un momento preciso, no cuando a uno se le ocurre.',
      'El crédito se ejecuta cuando el gasto se devenga, es decir, cuando surge la obligación de pago; y no se puede liquidar suma que no corresponda a un compromiso (arts. 20 y 21).',
      'Ordená el ciclo del gasto.',
    ]),
    minigame: {
      type: 'order',
      prompt: 'Ordená el ciclo del gasto de arriba hacia abajo.',
      items: [
        { id: 'credito', label: 'Crédito presupuestal' },
        { id: 'compromiso', label: 'Compromiso' },
        { id: 'devengado', label: 'Devengado' },
        { id: 'liquidacion', label: 'Liquidación' },
      ],
      correctOrder: ['credito', 'compromiso', 'devengado', 'liquidacion'],
    },
    teach: { title: 'Devengado y liquidación', points: ['El crédito se ejecuta al devengarse el gasto (art. 20).', 'No se liquida sin compromiso previo (art. 21).'] },
  }),

  mission({
    id: 't13', order: 13, title: 'El pago', subtitle: 'Quién paga y con qué respaldo',
    icon: '💵', accent: 'violet', npc: NPCS.varela, articles: [22, 23],
    dialogue: talk(NPCS.varela, [
      'Llegó el momento de pagar. Pero no cualquiera saca plata de la caja.',
      'El pago lo efectúa la Tesorería General de la Nación, previa orden del ordenador competente; y los documentos de pago deben contener como mínimo el número de documento (arts. 22 y 23).',
      'Completá las frases.',
    ]),
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá la palabra correcta a cada espacio.',
      sentences: [
        { id: 's1', before: 'El pago lo efectúa la Tesorería ', after: ' de la Nación.', answer: 'General', article: 22 },
        { id: 's2', before: 'Se paga previa orden del ', after: ' competente.', answer: 'ordenador', article: 22 },
        { id: 's3', before: 'Los documentos de pago llevan como mínimo el ', after: ' de documento.', answer: 'número', article: 23 },
      ],
      words: ['General', 'ordenador', 'número', 'Ministerio', 'importe', 'fecha'],
    },
    teach: { title: 'El pago', points: ['Paga la Tesorería General (art. 22).', 'Previa orden del ordenador competente (art. 22).', 'Documentos con número mínimo (art. 23).'] },
  }),

  mission({
    id: 't14', order: 14, title: 'Cierre y compensación', subtitle: 'Qué pasa al cerrar el ejercicio',
    icon: '🔒', accent: 'amber', npc: NPCS.varela, articles: [24, 25],
    dialogue: talk(NPCS.varela, [
      'Se termina el año y la caja no queda en cero: algo queda para el ejercicio siguiente.',
      'Las obligaciones no pagadas y las disponibilidades al cierre constituyen deudas y recursos que afectan el ejercicio siguiente; y se puede compensar deudas y créditos a pedido del acreedor (arts. 24 y 25).',
      'Completá las frases.',
    ]),
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá la palabra correcta a cada espacio.',
      sentences: [
        { id: 's1', before: 'Las obligaciones no pagadas al cierre afectan el ejercicio ', after: '.', answer: 'siguiente', article: 24 },
        { id: 's2', before: 'La compensación aplica a los acreedores que la ', after: '.', answer: 'soliciten', article: 25 },
      ],
      words: ['siguiente', 'soliciten', 'anterior', 'impongan', 'paguen'],
    },
    teach: { title: 'Cierre del ejercicio', points: ['Obligaciones no pagadas afectan el ejercicio siguiente (art. 24).', 'Compensación a solicitud del acreedor (art. 25).'] },
  }),

  // ============ ORDENADORES ============
  mission({
    id: 't15', order: 15, title: 'Ordenadores primarios y secundarios', subtitle: 'Quién ordena el gasto',
    icon: '🪪', accent: 'rose', npc: NPCS.elena, articles: [26, 27, 28, 29],
    dialogue: talk(NPCS.elena, [
      'En esta oficina no todos pueden ordenar gastos. Hay jerarquías.',
      'Los ordenadores primarios son los jerarcas máximos de cada Administración; los secundarios son los titulares de órganos sometidos a jerarquía (arts. 26 y 28).',
      'Clasificá cada cargo.',
    ]),
    minigame: {
      type: 'classify',
      prompt: '¿Ordenador primario o secundario?',
      bins: [
        { id: 'primario', label: 'Ordenador primario', color: 'blue' },
        { id: 'secundario', label: 'Ordenador secundario', color: 'violet' },
      ],
      items: [
        { id: 'i1', label: 'Jerarcas máximos de toda Administración', bin: 'primario' },
        { id: 'i2', label: 'Presidente de la República', bin: 'primario' },
        { id: 'i3', label: 'Ministros en su Ministerio', bin: 'secundario' },
        { id: 'i4', label: 'Secretario de la Presidencia', bin: 'secundario' },
        { id: 'i5', label: 'Titulares de órganos sometidos a jerarquía', bin: 'secundario' },
      ],
    },
    teach: { title: 'Ordenadores de gastos', points: ['Primarios: jerarcas máximos (art. 26).', 'Secundarios: titulares de órganos jerarquizados (art. 28).'] },
  }),

  mission({
    id: 't16', order: 16, title: 'Delegación y responsabilidad', subtitle: 'Delegar, pagar y responder',
    icon: '🤝', accent: 'teal', npc: NPCS.pereira, articles: [30, 31, 32],
    dialogue: talk(NPCS.pereira, [
      'El que ordena puede delegar, pero la responsabilidad no se lava las manos.',
      'Los ordenadores pueden delegar la competencia, y el delegatario actúa bajo la responsabilidad del delegante; quien compromete sin autorización responde por el pago (arts. 30 y 32).',
      'Completá las frases.',
    ]),
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá la palabra correcta a cada espacio.',
      sentences: [
        { id: 's1', before: 'Los ordenadores pueden ', after: ' la competencia para ordenar gastos.', answer: 'delegar', article: 30 },
        { id: 's2', before: 'El delegatario actúa bajo la ', after: ' del ordenador delegante.', answer: 'responsabilidad', article: 30 },
        { id: 's3', before: 'Quien compromete sin estar autorizado es ', after: ' del pago.', answer: 'responsable', article: 32 },
      ],
      words: ['delegar', 'responsabilidad', 'responsable', 'pagar', 'ordenar'],
    },
    teach: { title: 'Delegación y responsabilidad', points: ['Se puede delegar la competencia (art. 30).', 'El delegatario actúa bajo responsabilidad del delegante (art. 30).', 'Quien compromete sin autorización responde (art. 32).'] },
  }),

  // ============ CONTRATACIONES ============
  mission({
    id: 't17', order: 17, title: 'Las formas de contratar', subtitle: 'Licitación, pregón y subasta',
    icon: '🛒', accent: 'violet', npc: NPCS.pereira, articles: [33, 34, 35],
    dialogue: talk(NPCS.pereira, [
      'El Estado no compra de cualquier forma: cada procedimiento tiene su lógica.',
      'Las contrataciones se hacen por licitación pública u otro procedimiento competitivo; el pregón o puja a la baja se usa para gastos y se adjudica al precio menor; la subasta para entradas y se adjudica al mejor postor (arts. 33 a 35).',
      'Uní cada procedimiento con su definición.',
    ]),
    minigame: {
      type: 'match',
      prompt: 'Uní cada procedimiento con su definición.',
      pairs: [
        { id: 'p1', term: 'Licitación pública', definition: 'Procedimiento competitivo general para contratar.' },
        { id: 'p2', term: 'Pregón o puja a la baja', definition: 'Para gastos: se adjudica al precio comparativo menor.' },
        { id: 'p3', term: 'Subasta o remate', definition: 'Para entradas: se adjudica al mejor postor.' },
      ],
    },
    teach: { title: 'Formas de contratar', points: ['Licitación pública u otro procedimiento competitivo (art. 33).', 'Pregón: gastos, precio menor (art. 34).', 'Subasta: entradas, mejor postor (art. 35).'] },
  }),

  mission({
    id: 't18', order: 18, title: 'Convenios marco y regímenes especiales', subtitle: 'Contratar distinto',
    icon: '📦', accent: 'amber', npc: NPCS.pereira, articles: [36, 37],
    dialogue: talk(NPCS.pereira, [
      'Hay atajos legales para comprar mejor, pero con condiciones.',
      'Los convenios marco agrupan bienes y servicios de uso común con tienda virtual; los regímenes especiales se autorizan con dictamen favorable del Tribunal de Cuentas (arts. 36 y 37).',
      'Uní cada concepto.',
    ]),
    minigame: {
      type: 'match',
      prompt: 'Uní cada concepto con su definición.',
      pairs: [
        { id: 'p1', term: 'Convenio marco', definition: 'Bienes y servicios de uso común con tienda virtual.' },
        { id: 'p2', term: 'Régimen especial', definition: 'Autorizado con dictamen favorable del Tribunal de Cuentas.' },
      ],
    },
    teach: { title: 'Convenios marco y regímenes', points: ['Convenio marco: bienes de uso común con tienda virtual (art. 36).', 'Régimen especial: con dictamen del Tribunal de Cuentas (art. 37).'] },
  }),

  mission({
    id: 't19', order: 19, title: 'Los inmuebles', subtitle: 'Comprar y alquilar propiedades',
    icon: '🏠', accent: 'blue', npc: NPCS.archivo, articles: [38, 39, 40],
    dialogue: talk(NPCS.archivo, [
      'Los inmuebles son un capítulo aparte: no se compran como lapiceras.',
      'La adquisición de inmuebles por excepción exige tasación previa de la Dirección Nacional de Catastro; y la locación pide informe de Catastro o técnicos (arts. 39 y 40).',
      'Uní cada caso con su requisito.',
    ]),
    minigame: {
      type: 'match',
      prompt: 'Uní cada caso con su requisito.',
      pairs: [
        { id: 'p1', term: 'Adquirir inmueble por excepción', definition: 'Tasación previa de la Dirección Nacional de Catastro.' },
        { id: 'p2', term: 'Locación o arrendamiento de inmueble', definition: 'Informe de Catastro o de técnicos.' },
      ],
    },
    teach: { title: 'Inmuebles', points: ['Adquisición por excepción: tasación de la DNC (art. 39).', 'Locación: informe de Catastro o técnicos (art. 40).'] },
  }),

  mission({
    id: 't20', order: 20, title: 'Permuta y donaciones', subtitle: 'Dar y recibir bienes',
    icon: '🔁', accent: 'teal', npc: NPCS.archivo, articles: [41, 42],
    dialogue: talk(NPCS.archivo, [
      'A veces se cambian bienes o se reciben donaciones. También se controla.',
      'La permuta exige valores equivalentes o compensar la diferencia; las donaciones las acepta el ordenador competente verificando sus condiciones (arts. 41 y 42).',
      'Completá las frases.',
    ]),
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá la palabra correcta a cada espacio.',
      sentences: [
        { id: 's1', before: 'En la permuta, si hay diferencia, se compensa en bienes o en ', after: '.', answer: 'efectivo', article: 41 },
        { id: 's2', before: 'Las donaciones deben ser aceptadas por el ', after: ' competente.', answer: 'ordenador', article: 42 },
      ],
      words: ['efectivo', 'ordenador', 'jerarca', 'Ministerio', 'especie'],
    },
    teach: { title: 'Permuta y donaciones', points: ['Permuta: valores equivalentes o compensación (art. 41).', 'Donaciones: las acepta el ordenador competente (art. 42).'] },
  }),

  mission({
    id: 't21', order: 21, title: 'Agrupar y planificar compras', subtitle: 'Suministros y pliegos',
    icon: '🗃️', accent: 'rose', npc: NPCS.pereira, articles: [43, 45, 46, 47],
    dialogue: talk(NPCS.pereira, [
      'Comprar bien es comprar juntos y con reglas claras.',
      'Los ordenadores agrupan suministros por artículos para facilitar ofertas; se pueden dictar pliegos únicos de bases y condiciones; y pueden contratar las personas con capacidad jurídica (arts. 43, 46 y 47).',
      'Clasificá estas afirmaciones.',
    ]),
    minigame: {
      type: 'classify',
      prompt: '¿Verdadero o falso según el TOCAF?',
      bins: [
        { id: 'v', label: 'Verdadero', color: 'green' },
        { id: 'f', label: 'Falso', color: 'red' },
      ],
      items: [
        { id: 'i1', label: 'Se agrupan suministros por artículos para facilitar ofertas', bin: 'v' },
        { id: 'i2', label: 'Pueden dictarse pliegos únicos de bases y condiciones', bin: 'v' },
        { id: 'i3', label: 'Pueden contratar personas con capacidad jurídica', bin: 'v' },
        { id: 'i4', label: 'Cualquier persona puede contratar con el Estado, sin excepción', bin: 'f' },
      ],
    },
    teach: { title: 'Compras y pliegos', points: ['Agrupar suministros para más ofertas (art. 43).', 'Pliegos únicos de bases y condiciones (art. 47).', 'Capacidad jurídica para contratar (art. 46).'] },
  }),

  mission({
    id: 't22', order: 22, title: 'El pliego particular', subtitle: 'Reglas de cada contratación',
    icon: '📄', accent: 'blue', npc: NPCS.pereira, articles: [48, 49],
    dialogue: talk(NPCS.pereira, [
      'Cada contratación tiene su propio pliego, y no se puede direccionar.',
      'El pliego único se complementa con un pliego particular por contratación; y si las cláusulas hacen que solo una persona pueda cumplirlas, el llamado se puede impugnar (arts. 48 y 49).',
      'Completá las frases.',
    ]),
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá la palabra correcta a cada espacio.',
      sentences: [
        { id: 's1', before: 'El pliego único se complementa con un pliego ', after: ' para cada contratación.', answer: 'particular', article: 48 },
        { id: 's2', before: 'Las cláusulas que solo puede cumplir una persona hacen que el llamado sea ', after: '.', answer: 'impugnable', article: 49 },
      ],
      words: ['particular', 'impugnable', 'general', 'anulable', 'especial'],
    },
    teach: { title: 'El pliego particular', points: ['Pliego particular por contratación (art. 48).', 'Cláusulas dirigidas hacen impugnable el llamado (art. 49).'] },
  }),

  mission({
    id: 't23', order: 23, title: 'La publicidad de los llamados', subtitle: 'Dónde se publican las compras',
    icon: '📢', accent: 'teal', npc: NPCS.elena, articles: [50, 51, 52],
    dialogue: talk(NPCS.elena, [
      'Un llamado que nadie ve es un llamado trucho.',
      'La publicidad es obligatoria en el sitio web de compras; las licitaciones públicas además se publican en el Diario Oficial; y la licitación abreviada sigue sus reglas propias (arts. 50 a 52).',
      'Clasificá cada afirmación.',
    ]),
    minigame: {
      type: 'classify',
      prompt: '¿Verdadero o falso según el TOCAF?',
      bins: [
        { id: 'v', label: 'Verdadero', color: 'green' },
        { id: 'f', label: 'Falso', color: 'red' },
      ],
      items: [
        { id: 'i1', label: 'La publicidad es obligatoria en el sitio web de compras', bin: 'v' },
        { id: 'i2', label: 'Las licitaciones públicas se publican en el Diario Oficial', bin: 'v' },
        { id: 'i3', label: 'No hace falta publicar las contrataciones', bin: 'f' },
      ],
    },
    teach: { title: 'Publicidad de los llamados', points: ['Publicidad obligatoria en el sitio web (art. 50).', 'Licitaciones públicas también en el Diario Oficial (art. 51).'] },
  }),

  mission({
    id: 't24', order: 24, title: 'Publicidad de subasta y pregón', subtitle: 'Cómo se difunden',
    icon: '🔔', accent: 'amber', npc: NPCS.pereira, articles: [53, 54, 55, 56, 57],
    dialogue: talk(NPCS.pereira, [
      'Cada procedimiento tiene su forma de avisar a la plaza.',
      'La subasta se publica con 15 días de antelación; el pregón con 10; las publicaciones deben indicar la administración, el objeto y la fecha de apertura; y en inmuebles basta un diario nacional (arts. 53 a 56).',
      'Clasificá estos datos del llamado.',
    ]),
    minigame: {
      type: 'classify',
      prompt: '¿Qué debe contener la publicación (art. 55) o cuánta antelación hay?',
      bins: [
        { id: 's', label: 'Contenido del llamado', color: 'blue' },
        { id: 'p', label: 'Plazo de antelación', color: 'violet' },
      ],
      items: [
        { id: 'i1', label: 'Administración que formula el llamado', bin: 's' },
        { id: 'i2', label: 'Objeto del llamado', bin: 's' },
        { id: 'i3', label: 'Lugar, fecha y hora de apertura', bin: 's' },
        { id: 'i4', label: '15 días (subasta)', bin: 'p' },
        { id: 'i5', label: '10 días (pregón)', bin: 'p' },
      ],
    },
    teach: { title: 'Publicidad de subasta y pregón', points: ['Subasta: 15 días de antelación (art. 53).', 'Pregón: 10 días (art. 54).', 'Contenido del llamado (art. 55).'] },
  }),

  mission({
    id: 't25', order: 25, title: 'El margen de preferencia', subtitle: 'Comprar nacional primero',
    icon: '🇺🇾', accent: 'rose', npc: NPCS.elena, articles: [58, 61, 62],
    dialogue: talk(NPCS.elena, [
      'El Estado puede priorizar la industria nacional en las compras.',
      'En las contrataciones se otorga un margen de preferencia en el precio de los bienes y servicios nacionales; y en productos extranjeros se aplican las reglas respectivas (arts. 58 y 62).',
      'Completá las frases.',
    ]),
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá la palabra correcta a cada espacio.',
      sentences: [
        { id: 's1', before: 'Se otorga un margen de preferencia en el precio de los bienes ', after: '.', answer: 'nacionales', article: 58 },
        { id: 's2', before: 'El margen de preferencia lo reglamenta el Poder ', after: '.', answer: 'Ejecutivo', article: 61 },
      ],
      words: ['nacionales', 'Ejecutivo', 'extranjeros', 'Legislativo', 'Ministerio'],
    },
    teach: { title: 'Margen de preferencia', points: ['Preferencia en el precio de bienes y servicios nacionales (art. 58).', 'Lo reglamenta el Poder Ejecutivo (art. 61).'] },
  }),

  mission({
    id: 't26', order: 26, title: 'Contratación para el desarrollo', subtitle: 'Impulsar proveedores nacionales',
    icon: '🚀', accent: 'teal', npc: NPCS.pereira, articles: [59, 60],
    dialogue: talk(NPCS.pereira, [
      'Hay un programa para que crezcan los proveedores nacionales.',
      'El Programa de Contratación Pública para el Desarrollo usa regímenes especiales para desarrollar proveedores nacionales, incluyendo un subprograma para micro, pequeñas y medianas empresas (arts. 59 y 60).',
      'Uní cada concepto.',
    ]),
    minigame: {
      type: 'match',
      prompt: 'Uní cada concepto con su definición.',
      pairs: [
        { id: 'p1', term: 'Programa de Contratación Pública para el Desarrollo', definition: 'Regímenes especiales para desarrollar proveedores nacionales.' },
        { id: 'p2', term: 'Subprograma', definition: 'Para micro, pequeñas y medianas empresas.' },
      ],
    },
    teach: { title: 'Contratación para el desarrollo', points: ['Programa para desarrollar proveedores nacionales (art. 59).', 'Subprograma para mipymes (art. 60).'] },
  }),

  mission({
    id: 't27', order: 27, title: 'Las ofertas', subtitle: 'Condiciones, garantía y apertura',
    icon: '📬', accent: 'violet', npc: NPCS.pereira, articles: [63, 64, 65],
    dialogue: talk(NPCS.pereira, [
      'Presentar una oferta tiene reglas, y garantías que la sostienen.',
      'Los oferentes presentan sus ofertas según el pliego, sin omitir exigencias esenciales; pueden garantizar el mantenimiento con depósito, fianza o póliza; y la apertura puede ser presencial o electrónica (arts. 63 a 65).',
      'Completá las frases.',
    ]),
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá la palabra correcta a cada espacio.',
      sentences: [
        { id: 's1', before: 'Los oferentes presentan sus ofertas según el ', after: '.', answer: 'pliego', article: 63 },
        { id: 's2', before: 'La apertura de ofertas puede ser presencial o ', after: '.', answer: 'electrónica', article: 65 },
      ],
      words: ['pliego', 'electrónica', 'Diario', 'manual', 'presencial'],
    },
    teach: { title: 'Las ofertas', points: ['Ofertas según el pliego, sin omitir exigencias (art. 63).', 'Garantía de mantenimiento (art. 64).', 'Apertura presencial o electrónica (art. 65).'] },
  }),

  mission({
    id: 't28', order: 28, title: 'La comisión asesora', subtitle: 'Quién analiza las ofertas',
    icon: '🧑‍⚖️', accent: 'blue', npc: NPCS.elena, articles: [66, 67, 68],
    dialogue: talk(NPCS.elena, [
      'Las ofertas no las mira una sola persona: hay una comisión.',
      'Las Comisiones Asesoras de Adjudicaciones analizan las ofertas; en los procedimientos mayores se da vista; y el ordenador resuelve en el plazo tentativo (arts. 66 a 68).',
      'Ordená el camino de la adjudicación.',
    ]),
    minigame: {
      type: 'order',
      prompt: 'Ordená el camino de la adjudicación.',
      items: [
        { id: 'of', label: 'Recepción de ofertas' },
        { id: 'com', label: 'Informe de la Comisión Asesora' },
        { id: 'vista', label: 'Vista (si corresponde)' },
        { id: 'adj', label: 'Adjudicación del ordenador' },
      ],
      correctOrder: ['of', 'com', 'vista', 'adj'],
    },
    teach: { title: 'La comisión asesora', points: ['Comisiones Asesoras de Adjudicaciones (art. 66).', 'Vista en procedimientos mayores (art. 67).', 'El ordenador resuelve en el plazo (art. 68).'] },
  }),

  mission({
    id: 't29', order: 29, title: 'Perfeccionar y rescindir', subtitle: 'Cuándo nace y muere el contrato',
    icon: '📝', accent: 'teal', npc: NPCS.pereira, articles: [69, 70, 71],
    dialogue: talk(NPCS.pereira, [
      'El contrato nace con una notificación y puede caerse si el otro incumple.',
      'El contrato se perfecciona con la notificación de la adjudicación; la Administración puede rescindirlo por incumplimiento grave; y se pueden actualizar los precios (arts. 69 a 71).',
      'Uní cada concepto.',
    ]),
    minigame: {
      type: 'match',
      prompt: 'Uní cada concepto con su definición.',
      pairs: [
        { id: 'p1', term: 'Perfeccionamiento', definition: 'Con la notificación de la adjudicación.' },
        { id: 'p2', term: 'Rescisión', definition: 'Por incumplimiento grave del adjudicatario.' },
        { id: 'p3', term: 'Actualización de precios', definition: 'Regímenes según la naturaleza del contrato.' },
      ],
    },
    teach: { title: 'Perfeccionamiento y rescisión', points: ['Se perfecciona con la notificación (art. 69).', 'Rescisión por incumplimiento grave (art. 70).', 'Actualización de precios (art. 71).'] },
  }),

  mission({
    id: 't30', order: 30, title: 'Reglas de los contratos', subtitle: 'Ampliación, cesión e incompatibilidades',
    icon: '⚖️', accent: 'amber', npc: NPCS.elena, articles: [72, 73, 74, 75],
    dialogue: talk(NPCS.elena, [
      'Un contrato no es una isla: tiene límites y controles.',
      'Las prestaciones pueden ampliarse hasta un 20%; la cesión del contrato exige consentimiento de la Administración; los actos de contratación se pueden impugnar; y hay incompatibilidades para intervenir (arts. 72 a 75).',
      'Completá las frases.',
    ]),
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá la palabra correcta a cada espacio.',
      sentences: [
        { id: 's1', before: 'Las prestaciones pueden ampliarse hasta un máximo del ', after: ' por ciento.', answer: '20', article: 74 },
        { id: 's2', before: 'La cesión del contrato exige el consentimiento de la ', after: '.', answer: 'Administración', article: 75 },
      ],
      words: ['20', 'Administración', '10', 'Junta', '50'],
    },
    teach: { title: 'Reglas de los contratos', points: ['Ampliación hasta 20% (art. 74).', 'Cesión con consentimiento (art. 75).', 'Los actos se pueden impugnar (art. 73).'] },
  }),

  mission({
    id: 't31', order: 31, title: 'El RUPE', subtitle: 'Registro Único de Proveedores',
    icon: '🗂️', accent: 'rose', npc: NPCS.pereira, articles: [76, 77, 78, 79],
    dialogue: talk(NPCS.pereira, [
      'Para venderle al Estado hay que estar registrado.',
      'La Agencia de Compras administra el Registro Único de Proveedores del Estado; se exigen requisitos para ofertar obras; y las escrituras de inmuebles las autorizan los escribanos del organismo (arts. 76 a 78).',
      'Uní cada concepto.',
    ]),
    minigame: {
      type: 'match',
      prompt: 'Uní cada concepto con su definición.',
      pairs: [
        { id: 'p1', term: 'RUPE', definition: 'Registro Único de Proveedores del Estado.' },
        { id: 'p2', term: 'Requisitos para obras', definition: 'Presentar los certificados que se exigen.' },
        { id: 'p3', term: 'Escrituras de inmuebles', definition: 'Las autorizan los escribanos del organismo.' },
      ],
    },
    teach: { title: 'El RUPE', points: ['Registro Único de Proveedores (art. 76).', 'Requisitos para ofertar obras (art. 77).', 'Escrituras por escribanos del organismo (art. 78).'] },
  }),

  // ============ REGISTRO ============
  mission({
    id: 't32', order: 32, title: 'El sistema de contabilidad', subtitle: 'Cómo se registra la Hacienda',
    icon: '🧮', accent: 'blue', npc: NPCS.varela, articles: [93, 94],
    dialogue: talk(NPCS.varela, [
      'Todo lo que pasa en la Hacienda Pública se registra, y de forma uniforme.',
      'El sistema de contabilidad gubernamental recopila, valúa, procesa y expone los hechos económicos y financieros; y suministra información presupuestaria, financiera, económica y patrimonial (arts. 93 y 94).',
      'Completá las frases.',
    ]),
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá la palabra correcta a cada espacio.',
      sentences: [
        { id: 's1', before: 'El sistema de contabilidad ', after: ' recopila, valúa, procesa y expone los hechos económicos.', answer: 'gubernamental', article: 93 },
        { id: 's2', before: 'El sistema suministra información presupuestaria, financiera, económica y ', after: '.', answer: 'patrimonial', article: 94 },
      ],
      words: ['gubernamental', 'patrimonial', 'municipal', 'contable', 'anual'],
    },
    teach: { title: 'Sistema de contabilidad', points: ['Sistema gubernamental uniforme (art. 93).', 'Información presupuestaria, financiera, económica y patrimonial (art. 94).'] },
  }),

  mission({
    id: 't33', order: 33, title: 'Registro presupuestal y financiero', subtitle: 'Qué se registra como mínimo',
    icon: '📊', accent: 'teal', npc: NPCS.varela, articles: [95, 96],
    dialogue: talk(NPCS.varela, [
      'Hay un mínimo que siempre se registra, sí o sí.',
      'En materia presupuestal se registran los recursos estimados y lo percibido, y los créditos con sus compromisos y obligaciones; en lo financiero, las entradas y salidas. La omisión de registro es falta grave (arts. 95 y 96).',
      'Clasificá cada registro.',
    ]),
    minigame: {
      type: 'classify',
      prompt: '¿Registro presupuestal o financiero?',
      bins: [
        { id: 'pres', label: 'Presupuestal', color: 'blue' },
        { id: 'fin', label: 'Financiero', color: 'violet' },
      ],
      items: [
        { id: 'i1', label: 'Montos estimados de recursos', bin: 'pres' },
        { id: 'i2', label: 'Lo efectivamente percibido', bin: 'pres' },
        { id: 'i3', label: 'Compromisos y obligaciones de gastos', bin: 'pres' },
        { id: 'i4', label: 'Entradas y salidas de fondos', bin: 'fin' },
      ],
    },
    teach: { title: 'Registro presupuestal y financiero', points: ['Presupuestal: recursos y gastos (art. 95).', 'Financiero: entradas y salidas (art. 96).', 'La omisión de registro es falta grave (art. 95).'] },
  }),

  mission({
    id: 't34', order: 34, title: 'Activos, pasivos y responsabilidades', subtitle: 'Qué se anota de cada cosa',
    icon: '⚖️', accent: 'violet', npc: NPCS.varela, articles: [97, 98, 99],
    dialogue: talk(NPCS.varela, [
      'No es lo mismo un activo, un pasivo y una responsabilidad.',
      'En activos se registran las existencias y movimientos; en pasivos, todas las obligaciones, en particular la deuda pública; y para responsabilidades, el movimiento de fondos y valores por los que se rinde cuenta (arts. 97 a 99).',
      'Uní cada concepto.',
    ]),
    minigame: {
      type: 'match',
      prompt: 'Uní cada concepto con lo que se registra.',
      pairs: [
        { id: 'p1', term: 'Activos', definition: 'Existencias y movimientos.' },
        { id: 'p2', term: 'Pasivos', definition: 'Todas las obligaciones, en particular la deuda pública.' },
        { id: 'p3', term: 'Responsabilidades', definition: 'Movimiento de fondos y valores por los que se rinde cuenta.' },
      ],
    },
    teach: { title: 'Activos, pasivos y responsabilidades', points: ['Activos: existencias y movimientos (art. 97).', 'Pasivos: obligaciones y deuda pública (art. 98).', 'Responsabilidades: fondos y valores (art. 99).'] },
  }),

  mission({
    id: 't35', order: 35, title: 'La Contaduría General', subtitle: 'El órgano del sistema contable',
    icon: '🏛️', accent: 'amber', npc: NPCS.varela, articles: [100, 101, 102, 103],
    dialogue: talk(NPCS.varela, [
      'Todo el sistema tiene un capitán: la Contaduría General de la Nación.',
      'La Contaduría General define las normas contables con conformidad del Tribunal de Cuentas, lleva la contabilidad de la Administración Central y las contadurías centrales concilian y participan en arqueos (arts. 100 a 102).',
      'Clasificá cada cometido.',
    ]),
    minigame: {
      type: 'classify',
      prompt: '¿Cometido de la Contaduría General o de las contadurías centrales?',
      bins: [
        { id: 'cgn', label: 'Contaduría General', color: 'blue' },
        { id: 'cc', label: 'Contadurías centrales', color: 'violet' },
      ],
      items: [
        { id: 'i1', label: 'Definir normas y plan de cuentas', bin: 'cgn' },
        { id: 'i2', label: 'Llevar la contabilidad general de la Administración Central', bin: 'cgn' },
        { id: 'i3', label: 'Participar en arqueos de fondos y valores', bin: 'cc' },
        { id: 'i4', label: 'Conciliar saldos de cuentas', bin: 'cc' },
      ],
    },
    teach: { title: 'La Contaduría General', points: ['Define normas con el Tribunal de Cuentas (art. 100).', 'Lleva la contabilidad general (art. 101).', 'Las contadurías centrales concilian y hacen arqueos (art. 102).'] },
  }),

  // ============ CONTROL ============
  mission({
    id: 't36', order: 36, title: 'La Auditoría Interna', subtitle: 'El control interno de la Nación',
    icon: '🛡️', accent: 'rose', npc: NPCS.pereira, articles: [104, 105, 106, 107],
    dialogue: talk(NPCS.pereira, [
      'Acá me tenés a mí: el control interno lo encabeza la Auditoría Interna de la Nación.',
      'La Auditoría Interna hace auditorías de cumplimiento y de gestión y ejerce la superintendencia técnica de las unidades de auditoría interna (arts. 104 y 106).',
      'Clasificá cada cometido.',
    ]),
    minigame: {
      type: 'classify',
      prompt: '¿Cometido de la Auditoría Interna de la Nación o no?',
      bins: [
        { id: 'ain', label: 'Auditoría Interna', color: 'blue' },
        { id: 'no', label: 'No le compete', color: 'red' },
      ],
      items: [
        { id: 'i1', label: 'Auditorías de cumplimiento y de gestión', bin: 'ain' },
        { id: 'i2', label: 'Superintendencia técnica de las unidades de auditoría', bin: 'ain' },
        { id: 'i3', label: 'Intervención preventiva de gastos y pagos', bin: 'no' },
        { id: 'i4', label: 'Promover el enfoque de riesgos', bin: 'ain' },
      ],
    },
    teach: { title: 'La Auditoría Interna', points: ['Encabeza el control interno (art. 104).', 'Auditorías de cumplimiento y gestión (art. 104).', 'Superintendencia técnica (art. 106).'] },
  }),

  mission({
    id: 't37', order: 37, title: 'Consultas e informes', subtitle: 'La Auditoría Interna responde',
    icon: '📋', accent: 'blue', npc: NPCS.pereira, articles: [108, 109, 110],
    dialogue: talk(NPCS.pereira, [
      '¿Tenés una duda de control interno? Hay un órgano que te la aclara.',
      'La Auditoría Interna evacúa consultas con carácter vinculante; al terminar una actuación emite un informe con conclusiones; y eleva copia de los informes definitivos al Poder Ejecutivo (arts. 108 a 110).',
      'Completá las frases.',
    ]),
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá la palabra correcta a cada espacio.',
      sentences: [
        { id: 's1', before: 'Las consultas a la Auditoría Interna tienen carácter ', after: '.', answer: 'vinculante', article: 108 },
        { id: 's2', before: 'Al terminar una actuación, la Auditoría Interna emite un ', after: '.', answer: 'informe', article: 109 },
      ],
      words: ['vinculante', 'informe', 'opcional', 'dictamen', 'resumen'],
    },
    teach: { title: 'Consultas e informes', points: ['Consultas vinculantes (art. 108).', 'Informe con conclusiones (art. 109).', 'Copia de informes al Poder Ejecutivo (art. 110).'] },
  }),

  mission({
    id: 't38', order: 38, title: 'El Tribunal de Cuentas', subtitle: 'El control externo',
    icon: '⚖️', accent: 'violet', npc: NPCS.elena, articles: [111, 112, 113],
    dialogue: talk(NPCS.elena, [
      'Por fuera de cada organismo está el que mira todo: el Tribunal de Cuentas.',
      'El Tribunal encabeza el control externo, interviene preventivamente los gastos y pagos, dictamina balances y rendiciones, y evacúa consultas con efecto vinculante (arts. 111 y 112).',
      'Uní cada función.',
    ]),
    minigame: {
      type: 'match',
      prompt: 'Uní cada función del Tribunal de Cuentas.',
      pairs: [
        { id: 'p1', term: 'Intervención preventiva', definition: 'Certificar la legalidad de gastos y pagos.' },
        { id: 'p2', term: 'Dictaminar balances', definition: 'Sobre rendiciones y balances de ejecución.' },
        { id: 'p3', term: 'Consultas', definition: 'Con efecto vinculante en el caso concreto.' },
      ],
    },
    teach: { title: 'El Tribunal de Cuentas', points: ['Encabeza el control externo (art. 111).', 'Intervención preventiva y dictámenes (art. 111).', 'Consultas vinculantes (art. 112).'] },
  }),

  mission({
    id: 't39', order: 39, title: 'La observación', subtitle: 'Qué pasa si el Tribunal observa un gasto',
    icon: '🚨', accent: 'amber', npc: NPCS.pereira, articles: [114, 115],
    dialogue: talk(NPCS.pereira, [
      'Si el Tribunal observa un gasto, se abre un tire y afloje con reglas.',
      'El Tribunal documenta su oposición; si el ordenador insiste, debe hacerlo en forma fundada; y el Tribunal informa a la Asamblea General (arts. 114 y 115).',
      'Ordená el camino de la observación.',
    ]),
    minigame: {
      type: 'order',
      prompt: 'Ordená el camino de la observación.',
      items: [
        { id: 'obs', label: 'El Tribunal observa el gasto' },
        { id: 'fund', label: 'El ordenador insiste en forma fundada' },
        { id: 'info', label: 'El Tribunal informa a la Asamblea General' },
      ],
      correctOrder: ['obs', 'fund', 'info'],
    },
    teach: { title: 'La observación', points: ['El Tribunal documenta la oposición (art. 114).', 'La insistencia debe ser fundada (art. 114).', 'Informa a la Asamblea General (art. 115).'] },
  }),

  mission({
    id: 't40', order: 40, title: 'Inspecciones y contadurías', subtitle: 'El control dentro de cada organismo',
    icon: '🔎', accent: 'teal', npc: NPCS.varela, articles: [116, 117],
    dialogue: talk(NPCS.varela, [
      'El control no es solo de afuera: adentro también se controla.',
      'Todas las dependencias deben permitir las inspecciones de las contadurías; y donde no hay contaduría central, hace sus veces la contaduría general que corresponda (arts. 116 y 117).',
      'Clasificá estas afirmaciones.',
    ]),
    minigame: {
      type: 'classify',
      prompt: '¿Verdadero o falso según el TOCAF?',
      bins: [
        { id: 'v', label: 'Verdadero', color: 'green' },
        { id: 'f', label: 'Falso', color: 'red' },
      ],
      items: [
        { id: 'i1', label: 'Las dependencias deben permitir las inspecciones', bin: 'v' },
        { id: 'i2', label: 'Sin contaduría central, hace sus veces la contaduría general', bin: 'v' },
        { id: 'i3', label: 'Las dependencias pueden negarse a las inspecciones', bin: 'f' },
      ],
    },
    teach: { title: 'Inspecciones y contadurías', points: ['Obligación de permitir inspecciones (art. 116).', 'Suplencia por la contaduría general (art. 117).'] },
  }),

  mission({
    id: 't41', order: 41, title: 'El respaldo de los fondos', subtitle: 'Nada entra ni sale sin documento',
    icon: '🧾', accent: 'blue', npc: NPCS.varela, articles: [118, 119],
    dialogue: talk(NPCS.varela, [
      'Regla de oro: toda entrada o salida de fondos lleva un documento.',
      'Toda entrada o salida debe estar respaldada en un documento que asegure la recepción e identifique al beneficiario; y se hacen arqueos periódicos (arts. 118 y 119).',
      'Completá las frases.',
    ]),
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá la palabra correcta a cada espacio.',
      sentences: [
        { id: 's1', before: 'Toda entrada o salida de fondos debe estar respaldada en un ', after: '.', answer: 'documento', article: 118 },
        { id: 's2', before: 'El Tribunal y la contaduría hacen ', after: ' periódicos.', answer: 'arqueos', article: 119 },
      ],
      words: ['documento', 'arqueos', 'informe', 'inventarios', 'balances'],
    },
    teach: { title: 'Respaldo de los fondos', points: ['Documento de respaldo obligatorio (art. 118).', 'Arqueos periódicos (art. 119).'] },
  }),

  mission({
    id: 't42', order: 42, title: 'Denunciar irregularidades', subtitle: 'La obligación de avisar',
    icon: '📣', accent: 'rose', npc: NPCS.elena, articles: [120, 121, 122],
    dialogue: talk(NPCS.elena, [
      'Si ves algo raro, callarse no es una opción.',
      'Todo funcionario que conozca irregularidades debe comunicarlo por escrito a su superior; el análisis de eficiencia lo hacen las Oficinas de Planeamiento y Presupuesto; y el control externo de eficiencia lo hace el Tribunal de Cuentas (arts. 120 a 122).',
      'Uní cada función.',
    ]),
    minigame: {
      type: 'match',
      prompt: 'Uní cada función con su órgano.',
      pairs: [
        { id: 'p1', term: 'Denunciar irregularidades', definition: 'Todo funcionario, por escrito a su superior.' },
        { id: 'p2', term: 'Análisis de eficiencia', definition: 'Oficinas de Planeamiento y Presupuesto.' },
        { id: 'p3', term: 'Control externo de eficiencia', definition: 'Tribunal de Cuentas.' },
      ],
    },
    teach: { title: 'Denunciar irregularidades', points: ['Obligación de comunicar irregularidades (art. 120).', 'Eficiencia: Planeamiento y Presupuesto (art. 121).', 'Control externo de eficiencia: Tribunal de Cuentas (art. 122).'] },
  }),

  mission({
    id: 't43', order: 43, title: 'Los plazos del Tribunal', subtitle: 'Cuándo se entiende intervenido',
    icon: '⏱️', accent: 'amber', npc: NPCS.pereira, articles: [123, 124, 125, 126],
    dialogue: talk(NPCS.pereira, [
      'El control previo tiene reloj: si el Tribunal no se pronuncia, se entiende tácito.',
      'La intervención preventiva se entiende tácita tras 48 horas hasta $200.000, 5 días hábiles hasta $10.000.000 y 15 días hábiles por montos mayores (art. 124).',
      'Clasificá cada plazo.',
    ]),
    minigame: {
      type: 'classify',
      prompt: '¿Cuánto tarda la intervención tácita según el monto?',
      bins: [
        { id: 'h48', label: '48 horas', color: 'blue' },
        { id: 'd5', label: '5 días hábiles', color: 'violet' },
        { id: 'd15', label: '15 días hábiles', color: 'amber' },
      ],
      items: [
        { id: 'i1', label: 'Hasta $200.000', bin: 'h48' },
        { id: 'i2', label: 'Entre $200.000 y $10.000.000', bin: 'd5' },
        { id: 'i3', label: 'Más de $10.000.000', bin: 'd15' },
      ],
    },
    teach: { title: 'Plazos del Tribunal', points: ['48 horas hasta $200.000 (art. 124).', '5 días hábiles hasta $10.000.000 (art. 124).', '15 días hábiles por montos mayores (art. 124).'] },
  }),

  mission({
    id: 't44', order: 44, title: 'La intervención de la Contaduría', subtitle: 'El control previo contable',
    icon: '🕐', accent: 'teal', npc: NPCS.varela, articles: [127],
    dialogue: talk(NPCS.varela, [
      'También la Contaduría General interviene antes del gasto.',
      'Las intervenciones preventivas de la Contaduría General de la Nación deben cumplirse dentro de los 5 días hábiles de presentadas (art. 127).',
      'Completá la frase.',
    ]),
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá la palabra correcta.',
      sentences: [
        { id: 's1', before: 'La intervención preventiva de la Contaduría General se cumple dentro de los ', after: ' días hábiles.', answer: '5', article: 127 },
      ],
      words: ['5', '10', '15', '3'],
    },
    teach: { title: 'Intervención de la Contaduría', points: ['5 días hábiles para la intervención preventiva de la CGN (art. 127).'] },
  }),

  // ============ RENDICIÓN ============
  mission({
    id: 't45', order: 45, title: 'La Rendición de Cuentas', subtitle: 'El cierre y el balance',
    icon: '📊', accent: 'rose', npc: NPCS.varela, articles: [128, 129, 130, 131],
    dialogue: talk(NPCS.varela, [
      'Cada año se le rinde cuentas a la Asamblea General. Sin excepciones.',
      'La Rendición de Cuentas contiene los estados de ejecución presupuestal; se presenta dentro de los 6 meses de cerrado el ejercicio; y la Contaduría General consolida todas las cuentas (arts. 128 y 130).',
      'Completá las frases.',
    ]),
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá la palabra correcta a cada espacio.',
      sentences: [
        { id: 's1', before: 'La Rendición de Cuentas se presenta dentro de los ', after: ' meses de cerrado el ejercicio.', answer: '6', article: 130 },
        { id: 's2', before: 'La Contaduría General ', after: ' todas las cuentas del Estado.', answer: 'consolida', article: 130 },
      ],
      words: ['6', 'consolida', '12', 'publica', 'archiva'],
    },
    teach: { title: 'La Rendición de Cuentas', points: ['Contiene los estados de ejecución (art. 128).', '6 meses para presentar (art. 130).', 'Consolidación por la Contaduría General (art. 130).'] },
  }),

  // ============ OBLIGADOS ============
  mission({
    id: 't46', order: 46, title: 'Obligados a rendir cuentas', subtitle: 'Quiénes y en qué plazo',
    icon: '📇', accent: 'blue', npc: NPCS.pereira, articles: [132, 133, 134, 135, 136],
    dialogue: talk(NPCS.pereira, [
      'Si manejás fondos o bienes del Estado, tenés que rendir cuentas. Y rápido.',
      'Todo el que perciba fondos como recaudador, depositario o pagador, o custodie bienes, debe rendir cuenta documentada en 60 días; y los jefes se hacen cargo bajo inventario y arqueo (arts. 132 y 135).',
      'Completá las frases.',
    ]),
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá la palabra correcta a cada espacio.',
      sentences: [
        { id: 's1', before: 'Los obligados a rendir cuentas tienen ', after: ' días desde el último día del mes en que recibieron fondos.', answer: '60', article: 132 },
        { id: 's2', before: 'Los jefes se hacen cargo bajo ', after: ' de bienes y arqueo de fondos.', answer: 'inventario', article: 135 },
      ],
      words: ['60', 'inventario', '30', 'balance', 'informe'],
    },
    teach: { title: 'Obligados a rendir cuentas', points: ['60 días para rendir cuenta (art. 132).', 'Inventario y arqueo al asumir la jefatura (art. 135).'] },
  }),

  // ============ RESPONSABILIDADES ============
  mission({
    id: 't47', order: 47, title: 'Las responsabilidades', subtitle: 'Quiénes y cómo responden',
    icon: '⚖️', accent: 'violet', npc: NPCS.elena, articles: [137, 138, 139],
    dialogue: talk(NPCS.elena, [
      'El que gestiona el patrimonio del Estado responde por lo que hace.',
      'La responsabilidad administrativa alcanza a todos los funcionarios vinculados a la gestión del patrimonio; es mancomunada y solidaria; y se exime quien dejó constancia escrita de su oposición (arts. 137 y 139).',
      'Uní cada concepto.',
    ]),
    minigame: {
      type: 'match',
      prompt: 'Uní cada concepto con su regla.',
      pairs: [
        { id: 'p1', term: 'Responsabilidad administrativa', definition: 'Alcanza a los que gestionan el patrimonio del Estado.' },
        { id: 'p2', term: 'Mancomunada y solidaria', definition: 'A todos los que resuelven, disponen o ejecutan.' },
        { id: 'p3', term: 'Eximente', definition: 'Dejar constancia escrita de la oposición.' },
      ],
    },
    teach: { title: 'Las responsabilidades', points: ['Alcanza a los que gestionan el patrimonio (art. 137).', 'Mancomunada y solidaria (art. 139).', 'Exime la oposición escrita (art. 139).'] },
  }),

  mission({
    id: 't48', order: 48, title: 'Investigar y sancionar', subtitle: 'El sumario y la prescripción',
    icon: '🔍', accent: 'amber', npc: NPCS.pereira, articles: [140, 141, 142, 143, 144, 145, 146],
    dialogue: talk(NPCS.pereira, [
      'Ante una irregularidad se investiga; y las responsabilidades no duran para siempre.',
      'La autoridad manda practicar investigación o sumario; las responsabilidades financiero-contables prescriben a los 10 años; y el cese no exime de responsabilidad civil (arts. 140, 144 y 145).',
      'Completá las frases.',
    ]),
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá la palabra correcta a cada espacio.',
      sentences: [
        { id: 's1', before: 'Ante una irregularidad se manda practicar investigación o ', after: '.', answer: 'sumario', article: 140 },
        { id: 's2', before: 'Las responsabilidades prescriben a los ', after: ' años.', answer: '10', article: 145 },
        { id: 's3', before: 'El cese de funciones no exime de responsabilidad ', after: '.', answer: 'civil', article: 144 },
      ],
      words: ['sumario', '10', 'civil', '5', 'penal'],
    },
    teach: { title: 'Investigar y sancionar', points: ['Investigación o sumario ante irregularidades (art. 140).', 'Prescripción a los 10 años (art. 145).', 'El cese no exime de responsabilidad civil (art. 144).'] },
  }),

  mission({
    id: 't49', order: 49, title: 'El dictamen final', subtitle: 'Cómo concluye el sumario',
    icon: '🏁', accent: 'teal', npc: NPCS.varela, articles: [146, 147, 148],
    dialogue: talk(NPCS.varela, [
      'Todo sumario termina con una decisión, y no se resuelve a ciegas.',
      'Completado el sumario, la autoridad pide el dictamen del Tribunal de Cuentas; al resolver, puede concluir que no hay responsabilidad o determinar la que corresponda (arts. 146 y 147).',
      'Uní cada paso.',
    ]),
    minigame: {
      type: 'order',
      prompt: 'Ordená el cierre del sumario.',
      items: [
        { id: 'sum', label: 'Completar el sumario' },
        { id: 'dic', label: 'Pedir dictamen del Tribunal de Cuentas' },
        { id: 'res', label: 'Resolver la responsabilidad' },
      ],
      correctOrder: ['sum', 'dic', 'res'],
    },
    teach: { title: 'El cierre del sumario', points: ['Se pide dictamen del Tribunal de Cuentas (art. 146).', 'Se resuelve la responsabilidad (art. 147).'] },
  }),

  mission({
    id: 't50', order: 50, title: 'El plan anual de compras', subtitle: 'Planificar las contrataciones',
    icon: '🗓️', accent: 'blue', npc: NPCS.elena, articles: [44],
    dialogue: talk(NPCS.elena, [
      'Comprar sin planear es un desastre. Por eso existe el plan anual.',
      'Los organismos publican un plan anual de contrataciones, que puede ampliarse para los Entes Autónomos y Servicios Descentralizados (art. 44).',
      'Completá las frases.',
    ]),
    minigame: {
      type: 'fill',
      prompt: 'Arrastrá la palabra correcta a cada espacio.',
      sentences: [
        { id: 's1', before: 'Los organismos publican un plan ', after: ' de contrataciones.', answer: 'anual', article: 44 },
        { id: 's2', before: 'El plan anual se amplía para los Entes Autónomos y Servicios ', after: '.', answer: 'Descentralizados', article: 44 },
      ],
      words: ['anual', 'Descentralizados', 'mensual', 'Departamentos', 'trimestral'],
    },
    teach: { title: 'El plan anual', points: ['Existe un plan anual de contrataciones (art. 44).', 'Se amplía para Entes Autónomos y Servicios Descentralizados (art. 44).'] },
  }),
];
