// Catálogo de talleres del Verano BIM + IA 2027. Lo usan el formulario y el panel.
window.TALLERES = [
  { cat: "Inteligencia artificial", items: [
    "Claude para ingenieros", "Claude para arquitectos", "Claude para BIM", "Claude para gestión de proyectos",
    "Claude para ejecución de obras", "Consultas, informes y documentación técnica con IA", "Dashboards con IA",
    "Creación de asistentes técnicos especializados", "Agentes de IA", "Creación de aplicaciones de ingeniería con IA",
    "Arquitectura de sistemas con IA",
    "Claude para ingenieros senior: IA desde cero y a tu ritmo", "IA para profesionales con trayectoria: convierte tu experiencia en ventaja" ]},
  { cat: "BIM + IA", items: [
    "Modelado BIM + IA de arquitectura", "Modelado BIM + IA de estructuras", "Modelado BIM + IA de instalaciones sanitarias",
    "Modelado BIM + IA de instalaciones eléctricas", "Modelado BIM + IA de instalaciones mecánicas",
    "Modelado de infraestructura vial con BIM + IA", "Modelado de puentes con BIM + IA",
    "Modelado de instalaciones industriales con BIM + IA", "Creación de familias paramétricas con IA",
    "Automatización de Revit con Claude", "Generación de planos BIM + IA I: arquitectura",
    "Generación de planos BIM + IA II: estructuras e instalaciones", "Metrados con IA", "Presupuestos BIM",
    "Gestión de costos 5D con BIM", "Coordinación BIM + IA", "Coordinación BIM de hospitales",
    "Coordinación BIM de colegios", "Coordinación BIM de multifamiliares", "Control de calidad de modelos BIM con IA",
    "Revisión de proyectos BIM", "Expedientes técnicos BIM + IA",
    "BIM para profesionales senior: de AutoCAD a Revit sin complicaciones", "Revisar modelos BIM sin ser modelador (para gerentes y supervisores)" ]},
  { cat: "Productividad y ejecución de obras + IA", items: [
    "Last Planner + IA", "Lookahead Planning + IA", "Residente de obra + IA", "Supervisión de obra + IA",
    "Cuaderno de obra + IA", "Gestión de consultas técnicas y RFI con IA", "Control de materiales y almacenes con IA",
    "Gestión de equipos y maquinaria con IA", "Análisis de rendimientos de mano de obra",
    "Valorizaciones y liquidaciones con IA", "Automatización de la oficina técnica de obra" ]},
  { cat: "Gestión de proyectos de construcción", items: [
    "Elaboración de planes de dirección de proyectos con IA", "Gestión del alcance con IA", "Creación de una WBS con IA",
    "Planeamiento de la ejecución con IA", "Gestión del cronograma con IA", "Gestión de costos con IA",
    "Gestión del valor ganado (EVM) con IA", "Gestión de calidad con IA", "Gestión de riesgos con IA",
    "Gestión de interfaces con IA", "Gestión de comunicaciones con IA", "Gestión de interesados con IA",
    "Gestión de adquisiciones con IA", "Gestión de cambios con IA", "Creación de dashboards para Project Managers",
    "Gestión de lecciones aprendidas con IA" ]},
  { cat: "Gestión contractual y contratos colaborativos", items: [
    "Gestión de contratos con IA", "Fundamentos de contratos NEC4", "Contratos colaborativos, BIM y Lean Construction",
    "Análisis de contratos de construcción con IA", "Gestión de alertas tempranas con IA",
    "Gestión de eventos compensables con IA", "Gestión de ampliaciones de plazo", "Gestión de controversias contractuales",
    "Gestión contractual de subcontratistas", "Elaboración de dashboards de gestión contractual" ]},
  { cat: "BIM Management", items: [
    "Gestión BIM", "Gestión de información bajo ISO 19650", "Elaboración de requisitos de intercambio de información (EIR)",
    "Elaboración del Plan de Ejecución BIM (BEP)", "Desarrollo del MIDP y TIDP",
    "Gestión de niveles de información necesaria (LOIN)", "Implementación de entornos de datos comunes (CDE)",
    "Supervisión de proyectos BIM", "Auditoría BIM ISO 19650" ]},
  { cat: "Ingeniería y diseño + IA", items: [
    "Diseño arquitectónico conceptual con IA", "Diseño generativo aplicado a edificaciones",
    "Visualización arquitectónica y renders con IA", "Predimensionamiento estructural asistido por IA",
    "Automatización de memorias de cálculo estructural", "Revisión de memorias de cálculo con IA",
    "Diseño de instalaciones sanitarias asistido por IA", "Diseño de instalaciones eléctricas asistido por IA",
    "Ingeniería de valor con BIM + IA" ]},
  { cat: "Liderazgo y desarrollo profesional", items: [
    "Liderazgo de equipos de construcción", "Liderazgo de equipos híbridos: personas e IA",
    "Comunicación efectiva para profesionales de la construcción", "Estrategia personal y profesional",
    "Desarrollo de marca personal para ingenieros y arquitectos", "Creación de un portafolio profesional con IA",
    "Mentoría y transferencia de conocimiento: enseña lo que sabes", "Consultoría independiente después de los 50" ]},
  { cat: "Transformación organizacional", items: [
    "Diagnóstico de madurez BIM", "Implementación BIM en el sector privado", "Implementación BIM en el sector público",
    "Implementación de PMO", "Implementación de inteligencia artificial", "Gobernanza de datos e inteligencia artificial" ]},
  { cat: "Innovación y tecnologías emergentes", items: [
    "Fotogrametría y generación de modelos 3D", "Scan to BIM y nubes de puntos",
    "Drones para el control y seguimiento de obras", "Integración de GIS, BIM e inteligencia artificial",
    "Internet de las cosas (IoT) aplicado a infraestructura", "Visión artificial para el seguimiento de obras",
    "Gemelos digitales", "Realidad virtual y aumentada en construcción", "Construcción industrializada y modular",
    "Robótica e impresión 3D en construcción" ]}
];
window.MAX_TALLERES = 5;
window.CATEGORIA_DE = Object.fromEntries(window.TALLERES.flatMap(c => c.items.map(i => [i, c.cat])));
