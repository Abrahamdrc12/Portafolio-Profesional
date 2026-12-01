// =====================================================================
//  AQUÍ EDITAS TODO TU CONTENIDO. Cambia los textos y la página se actualiza sola.
// =====================================================================

export interface Experience {
  company: string;
  role: string;
  place: string;
  period: string;
  bullets: string[];
}

export interface SkillGroup {
  title: string;
  icon: string;
  items: string[];
}

export interface Project {
  name: string;
  description: string;
  tags: string[];
  link?: string;
  linkLabel?: string;
}

export interface Education {
  title: string;
  institution: string;
  place: string;
  period: string;
}

export interface Course {
  title: string;
  issuer: string;
  date: string;
  hours?: string;
}

export const PROFILE = {
  name: 'Abraham David Rodríguez Cumplido',
  shortName: 'Abraham Rodríguez',
  role: 'Ingeniero de Sistemas',
  headline: 'Desarrollador web apasionado por crear soluciones seguras. Aprendiendo ciberseguridad e inteligencia artificial.',
  location: 'Montería, Córdoba, Colombia',
  email: 'abrahamdrc12@gmail.com',
  phone: '+57 322 532 9728',
  whatsapp: 'https://wa.me/573225329728',
  github: 'https://github.com/Abrahamdrc12',
  cv: 'assets/Abraham-Rodriguez-CV.pdf',
  photo: 'assets/foto.jpg',
  startYear: 2022, // año en que empezaste a trabajar (para calcular "años de experiencia")
  about: [
    'Soy Ingeniero de Sistemas con experiencia en el desarrollo de sitios y aplicaciones web con tecnologías modernas como Angular y Spring Framework. He participado en proyectos desafiantes que me permitieron aplicar lo aprendido, fortalecer mis habilidades y mantenerme en constante aprendizaje.',
    'Hoy me interesa y me estoy formando en ciberseguridad y en entrenamiento de modelos de inteligencia artificial, áreas en las que quiero seguir creciendo y aportar valor con soluciones innovadoras y seguras.',
  ],
  highlights: [
    { icon: 'award', label: 'Matrícula profesional', value: 'COPNIA vigente' },
    { icon: 'pin', label: 'Ubicación', value: 'Montería, Colombia · Remoto' },
    { icon: 'shield', label: 'Formándome en', value: 'Ciberseguridad e IA' },
  ],
};

export const EXPERIENCE: Experience[] = [
  {
    company: 'Outlier',
    role: 'Data Labeling · Evaluación de IA',
    place: 'Remoto (Estados Unidos)',
    period: 'feb. 2024 – ene. 2026',
    bullets: [
      'Evaluación de respuestas de IA enfocada en calidad, claridad y correspondencia con las intenciones del usuario.',
      'Participación activa en proyectos de comparación de respuestas, elaboración de prompts y optimización de código.',
      'Análisis crítico de soluciones de IA para garantizar resultados óptimos.',
      'Diseño y desarrollo de modelos de aprendizaje automático y algoritmos de IA.',
      'Desarrollo de pipelines de datos para automatizar el flujo de entrada y salida de información.',
    ],
  },
  {
    company: 'STOA Ingeniería de Avanzada Ltda.',
    role: 'Soporte TI',
    place: 'Remoto',
    period: 'feb. 2024 – ene. 2025',
    bullets: [
      'Administración del sitio web corporativo, implementando actualizaciones y correcciones bajo la dirección de la gerencia.',
      'Gestión de redes sociales (Instagram, TikTok, Facebook) con coherencia y calidad en las publicaciones.',
      'Resolución de problemas técnicos de hardware y software.',
      'Gestión de cuentas de usuario y permisos de acceso.',
      'Documentación detallada de incidencias y de las soluciones aplicadas.',
    ],
  },
  {
    company: 'STOA Ingeniería de Avanzada Ltda.',
    role: 'Desarrollador Web Frontend',
    place: 'Montería, Córdoba',
    period: 'dic. 2022 – ene. 2024',
    bullets: [
      'Responsable del desarrollo frontend del aplicativo web de STOA, empresa destacada en ingeniería civil.',
      'Diseño e implementación de interfaces intuitivas que muestran con claridad la gama de servicios ofrecidos.',
      'Desarrollo con Angular, lazy loading, Bootstrap, pipes y Flex Layout.',
      'Código limpio, bien comentado y alineado con buenas prácticas.',
      'Trabajo cercano con diseñadores y desarrolladores backend para mantener la cohesión del proyecto.',
    ],
  },
  {
    company: 'DINTEL Ingenieros S.A.S.',
    role: 'Tutor de practicantes de Ingeniería de Sistemas',
    place: 'Montería, Córdoba',
    period: 'dic. 2022 – dic. 2023',
    bullets: [
      'Capacitaciones semanales a practicantes y pasantes en TypeScript, HTML, CSS, JavaScript y Angular.',
      'Orientación y asignación de tareas y proyectos según el nivel de cada practicante.',
      'Punto de contacto para resolver dudas y facilitar la integración al equipo.',
      'Evaluación continua del desempeño con retroalimentación constructiva.',
    ],
  },
];

export const SKILLS: SkillGroup[] = [
  { title: 'Frontend', icon: 'layout', items: ['Angular', 'TypeScript', 'JavaScript', 'Vue', 'HTML / CSS', 'Bootstrap'] },
  { title: 'Backend', icon: 'server', items: ['Java', 'Spring Boot', 'Laravel'] },
  { title: 'Bases de datos', icon: 'database', items: ['SQL', 'PostgreSQL', 'MySQL', 'MongoDB'] },
  { title: 'Nube y herramientas', icon: 'cloud', items: ['AWS', 'Git', 'GitHub'] },
  { title: 'IA y ciberseguridad', icon: 'cpu', items: ['Evaluación de modelos', 'Prompts', 'Pipelines de datos', 'Ciberseguridad (básico)'] },
];

// Tienes un proyecto real en el CV (STOA). Agrega más copiando el bloque.
export const PROJECTS: Project[] = [
  {
    name: 'Sitio web corporativo · STOA Ingeniería de Avanzada',
    description:
      'Desarrollo frontend del sitio web de una empresa de ingeniería civil: interfaces claras que presentan sus servicios, con carga diferida de módulos y diseño responsive, trabajando junto a diseñadores y desarrolladores backend.',
    tags: ['Angular', 'Lazy loading', 'Bootstrap', 'Flex Layout'],
  },
  {
    name: 'Más proyectos en GitHub',
    description: 'Código, ejercicios y proyectos personales. Visita mi perfil para ver lo más reciente.',
    tags: ['GitHub', 'Open source'],
    link: PROFILE.github,
    linkLabel: 'Ver perfil',
  },
];

export const EDUCATION: Education[] = [
  {
    title: 'Ingeniero de Sistemas',
    institution: 'Universidad de Córdoba',
    place: 'Montería, Córdoba',
    period: 'Graduado · mar. 2024',
  },
  {
    title: 'Bachiller Agropecuario',
    institution: 'INEM Lorenzo María Lleras',
    place: 'Montería, Córdoba',
    period: '2017',
  },
];

export const COURSES: Course[] = [
  { title: 'Desarrollo con IA: de 0 a Producción', issuer: 'BIG School', date: 'mar. 2026', hours: '6 h' },
  { title: 'Angular: de cero a experto · Edición 2025', issuer: 'Udemy · Fernando Herrera', date: 'sep. 2025', hours: '33.5 h' },
  { title: 'Masterclass MinTIC: Ciberseguridad a la defensiva', issuer: 'MinTIC · IBM SkillsBuild', date: 'ago. 2025', hours: '9 h' },
  { title: 'Masterclass MinTIC: Educación digital y ciberseguridad', issuer: 'MinTIC · IBM SkillsBuild', date: 'ago. 2025', hours: '9 h' },
  { title: 'IA sin misterios: historia, modelos, ética y seguridad', issuer: 'IBM SkillsBuild', date: 'jul. 2025', hours: '8 h' },
  { title: 'Bootcamp de Ciberseguridad · Nivel básico', issuer: 'Talento Tech · Universidad Tecnológica de Bolívar', date: 'sep. 2024', hours: '159 h' },
  { title: 'Diplomado en Desarrollo de Aplicaciones Web con herramientas en la nube', issuer: 'Universidad de Córdoba', date: '2023', hours: '100 h' },
  { title: 'English Does Work · Nivel 1', issuer: 'SENA', date: '2023', hours: '48 h' },
  { title: 'Atención al cliente por medios tecnológicos', issuer: 'SENA', date: '2023', hours: '48 h' },
];
