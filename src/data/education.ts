/**
 * Education & Certifications Data
 *
 * Fuente única de la formación: títulos, programas completos y cursos
 * individuales. Cada entrada corresponde a un certificado real; las horas y
 * fechas son las que figuran en el documento emitido por la institución.
 */

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  description: string;
  url?: string;
  icon: 'code' | 'database' | 'cpu' | 'graduation' | 'brain';
  color: string;
}

export interface Program {
  id: string;
  name: string;
  issuer: string;
  date: string;
  hours?: number;
  summary: string;
  /** Formaciones o módulos que componen el programa. */
  tracks?: string[];
  color: string;
  icon: 'brain' | 'database' | 'cloud' | 'shield' | 'code-bracket';
}

export interface Course {
  name: string;
  issuer: string;
  date: string;
  hours?: number;
}

export interface CourseGroup {
  id: string;
  title: string;
  description: string;
  color: string;
  courses: Course[];
}

export const education: EducationItem[] = [
  {
    id: 'ingenieria-software',
    institution: 'Corporación Universitaria Tecnológica del Oriente',
    degree: 'Ingeniería de Software',
    period: 'En curso · 8.º semestre',
    location: 'Bucaramanga, Santander',
    description: 'Pregrado en curso, en continuidad con el título de Tecnólogo en Análisis y Desarrollo de Software.',
    icon: 'graduation',
    color: '#00d4ff'
  },
  {
    id: 'fullstackopen',
    institution: 'University of Helsinki — Full Stack Open',
    degree: 'Programa Full-Stack moderno',
    period: '2025 - 2026',
    location: 'Online · Edición en español',
    description: 'Programa oficial de la Universidad de Helsinki sobre desarrollo full-stack moderno: React, Redux, Node.js, Express, GraphQL, TypeScript, testing, CI/CD, contenedores y arquitecturas escalables.',
    url: 'https://fullstackopen.com/es/',
    icon: 'code',
    color: '#3b82f6'
  },
  {
    id: 'one-ai-for-tech',
    institution: 'Oracle Next Education + Alura Latam',
    degree: 'ONE AI for Tech — Ingeniería de Agentes e IA Generativa',
    period: 'Jun 2026 - Jul 2026',
    location: 'Online · LATAM',
    description: 'Cinco formaciones certificadas (154 h): agentes y multiagentes con LangGraph, RAG avanzado con LangChain, orquestación de LLMs con Gemini y Python, automatización con n8n y despliegue en Oracle Cloud Infrastructure.',
    url: 'https://app.aluracursos.com/imersao/inmersion-one-lad',
    icon: 'brain',
    color: '#f97316'
  },
  {
    id: 'sena-tech',
    institution: 'SENA',
    degree: 'Tecnólogo en Análisis y Desarrollo de Software',
    period: 'Jul 2022 - Nov 2024',
    location: 'SENA CSET · Bucaramanga',
    description: 'Formación integral en desarrollo de software, incluyendo análisis de requerimientos, diseño de arquitectura, programación multi-lenguaje, bases de datos y metodologías ágiles.',
    icon: 'code',
    color: '#39a900'
  },
  {
    id: 'oracle-one',
    institution: 'Oracle Next Education + Alura Latam',
    degree: 'ONE G6 — Especialización Back-end',
    period: 'Ago 2023 - Jul 2024',
    location: 'Virtual',
    description: 'Programa completo de 6 formaciones y 286 horas: lógica de programación, Java orientado a objetos, Spring Boot 3, Spring Data JPA, APIs REST seguras y documentadas, más tres challenges prácticos (Conversor de Monedas, Literalura y Foro Hub).',
    icon: 'database',
    color: '#ff6b35'
  },
  {
    id: 'sena-maintenance',
    institution: 'SENA',
    degree: 'Técnico en Mantenimiento de Equipos de Cómputo',
    period: 'Feb 2012 - Nov 2013',
    location: 'Floridablanca, Santander',
    description: 'Formación técnica en diagnóstico de hardware, mantenimiento preventivo y correctivo, instalación de sistemas operativos y configuración básica de redes.',
    icon: 'cpu',
    color: '#8b5cf6'
  },
  {
    id: 'highschool',
    institution: 'Colegio Técnico Vicente Azuero',
    degree: 'Bachiller Técnico',
    period: '2007 - 2013',
    location: 'Floridablanca, Santander',
    description: 'Educación secundaria con énfasis técnico, desarrollando fundamentos en lógica, matemáticas y habilidades prácticas.',
    icon: 'graduation',
    color: '#10b981'
  }
];

/** Programas y rutas completas (cada uno agrupa varios cursos certificados). */
export const programs: Program[] = [
  {
    id: 'one-agentes',
    name: 'Ingeniería de Agentes y Automatización con IA',
    issuer: 'ONE AI for Tech · Alura + Oracle',
    date: 'Jul 2026',
    hours: 36,
    summary: '5 cursos: agentes y multiagentes con LangGraph, y automatización de flujos con n8n e IA.',
    color: '#f97316',
    icon: 'brain'
  },
  {
    id: 'one-rag',
    name: 'Inteligencia de Datos y RAG Avanzado',
    issuer: 'ONE AI for Tech · Alura + Oracle',
    date: 'Jul 2026',
    hours: 27,
    summary: '3 cursos: RAG y agentes, técnicas avanzadas de RAG y análisis de datos con agentes en LangChain.',
    color: '#8b5cf6',
    icon: 'database'
  },
  {
    id: 'one-genai',
    name: 'Desarrollo y Orquestación con IA Generativa',
    issuer: 'ONE AI for Tech · Alura + Oracle',
    date: 'Jul 2026',
    hours: 25,
    summary: '3 cursos: Python aplicado a IA y orquestación de LLMs con Gemini y LangChain.',
    color: '#00d4ff',
    icon: 'brain'
  },
  {
    id: 'one-oci',
    name: 'Oracle Cloud Infrastructure',
    issuer: 'ONE AI for Tech · Alura + Oracle',
    date: 'Jul 2026',
    hours: 16,
    summary: '2 cursos: despliegue de aplicaciones en la nube, bases de datos e infraestructura como código.',
    color: '#ef4444',
    icon: 'cloud'
  },
  {
    id: 'one-nivelacion',
    name: 'Nivelación — ONE AI for Tech',
    issuer: 'Alura + Oracle',
    date: 'Jul 2026',
    hours: 50,
    summary: '5 cursos: fundamentos de IA y Machine Learning, IA para desarrolladores, Git colaborativo y pensamiento computacional.',
    color: '#22c55e',
    icon: 'code-bracket'
  },
  {
    id: 'one-g6-backend',
    name: 'Programa ONE G6 — Back-end con Java y Spring Boot',
    issuer: 'Oracle Next Education + Alura',
    date: 'Jul 2024',
    hours: 286,
    summary: 'Certificado de finalización del programa: 6 formaciones completadas.',
    color: '#ff6b35',
    icon: 'database'
  }
];

const ALURA = 'Alura Latam';
const ONE = 'Alura + Oracle ONE';

export const courseGroups: CourseGroup[] = [
  {
    id: 'ia-agentes',
    title: 'IA, agentes y automatización',
    description: 'LangChain, LangGraph, RAG, LLMs y n8n',
    color: '#f97316',
    courses: [
      { name: 'LangGraph: orquestación de agentes y multiagentes', issuer: ONE, date: 'Jul 2026', hours: 10 },
      { name: 'Agentes de IA con LangGraph', issuer: ONE, date: 'Jul 2026', hours: 2 },
      { name: 'LangChain: técnicas avanzadas de RAG', issuer: ONE, date: 'Jul 2026', hours: 10 },
      { name: 'LangChain: automatizando el análisis de datos con agentes', issuer: ONE, date: 'Jul 2026', hours: 12 },
      { name: 'RAG y Agentes de IA', issuer: ONE, date: 'Jul 2026', hours: 4 },
      { name: 'Gemini y Python: orquestando LLMs con LangChain', issuer: ONE, date: 'Jul 2026', hours: 8 },
      { name: 'Python: Inteligencia Artificial Aplicada', issuer: ONE, date: 'Jul 2026', hours: 16 },
      { name: 'n8n para devs: construyendo workflows inteligentes', issuer: ONE, date: 'Jul 2026', hours: 6 },
      { name: 'N8N: crea automatizaciones inteligentes', issuer: ONE, date: 'Jul 2026', hours: 8 },
      { name: 'Automatización de flujos: integrando n8n e IA', issuer: ONE, date: 'Jul 2026', hours: 8 },
      { name: 'IA para Desarrolladores: desarrollando código con ChatGPT, Grok, Claude y Gemini', issuer: ONE, date: 'Jul 2026', hours: 8 },
      { name: 'Fundamentos de IA: explorando algoritmos y enfoques de Machine Learning', issuer: ONE, date: 'Jul 2026', hours: 6 },
      { name: 'Inteligencia Artificial: preparación para el mercado', issuer: ONE, date: 'Jul 2026', hours: 8 },
      { name: 'Innovación y creatividad en emprendimientos tecnológicos: introducción a ChatGPT', issuer: 'SENA', date: 'May 2023', hours: 6 }
    ]
  },
  {
    id: 'backend-java',
    title: 'Back-end: Java y Spring Boot',
    description: 'APIs REST, persistencia, seguridad y challenges prácticos',
    color: '#ff6b35',
    courses: [
      { name: 'Spring Boot 3: desarrollar una API REST en Java', issuer: ONE, date: 'Jul 2024', hours: 10 },
      { name: 'Spring Boot 3: aplique las mejores prácticas y proteja una API REST', issuer: ONE, date: 'Jul 2024', hours: 12 },
      { name: 'Spring Boot 3: documentar, probar y preparar una API para su implementación', issuer: ONE, date: 'Jul 2024', hours: 12 },
      { name: 'Practicando Spring Framework: Challenge Foro Hub', issuer: ONE, date: 'Jul 2024', hours: 20 },
      { name: 'Practicando Spring Boot: Challenge Literalura', issuer: ONE, date: 'Jul 2024', hours: 15 },
      { name: 'Java: persistencia de datos y consultas con Spring Data JPA', issuer: ONE, date: 'Jul 2024', hours: 12 },
      { name: 'Java: creando tu primera API y conectándola al Front End', issuer: ONE, date: 'Jul 2024', hours: 10 },
      { name: 'Java: trabajando con lambdas, streams y Spring Framework', issuer: ONE, date: 'Jun 2024', hours: 12 },
      { name: 'Java: consumir API, escribir archivos y manejar errores', issuer: ONE, date: 'Jun 2024', hours: 8 },
      { name: 'Practicando con Java: Challenge Conversor de Monedas', issuer: ONE, date: 'Jun 2024', hours: 10 },
      { name: 'Java: trabajar con listas y colecciones de datos', issuer: ONE, date: 'Jun 2024', hours: 8 },
      { name: 'Java: aplicando la Orientación a Objetos', issuer: ONE, date: 'Jun 2024', hours: 10 },
      { name: 'Java: creando tu primera aplicación', issuer: ONE, date: 'May 2024', hours: 8 }
    ]
  },
  {
    id: 'cloud-seguridad-datos',
    title: 'Cloud, ciberseguridad y datos',
    description: 'Oracle Cloud, AWS, Cisco, SENA y Power BI',
    color: '#06b6d4',
    courses: [
      { name: 'Oracle Cloud Infrastructure: implementación de una aplicación en la nube', issuer: ONE, date: 'Jul 2026', hours: 8 },
      { name: 'Oracle Cloud Infrastructure: base de datos e infraestructura como código', issuer: ONE, date: 'Jul 2026', hours: 8 },
      { name: 'Visualización de datos usando Power BI', issuer: 'SENA', date: 'Sep 2024', hours: 48 },
      { name: 'AWS Cloud 101', issuer: 'AWS Educate', date: 'Oct 2023' },
      { name: 'Introduction to Cybersecurity', issuer: 'Cisco', date: 'Nov 2023' },
      { name: 'Introduction to Data Science', issuer: 'Cisco', date: 'Nov 2023' },
      { name: 'Cybersecurity Fundamentals', issuer: 'Cisco', date: 'Mar 2023' },
      { name: 'Implementación de tecnologías aplicadas a la ciberseguridad', issuer: 'SENA', date: 'Mar 2023', hours: 48 },
      { name: 'Apropiación de conceptos en ciberseguridad', issuer: 'SENA', date: 'Dic 2022', hours: 48 },
      { name: 'Bootcamp de Ciberseguridad', issuer: 'SENA', date: 'Dic 2022', hours: 20 }
    ]
  },
  {
    id: 'fundamentos',
    title: 'Fundamentos de desarrollo',
    description: 'Lógica, Git, HTML5, CSS3 y JavaScript',
    color: '#22c55e',
    courses: [
      { name: 'Git y GitHub: compartiendo y colaborando en proyectos', issuer: ONE, date: 'Jun 2026', hours: 8 },
      { name: 'Pensamiento Computacional: fundamentos de la computación y lógica de programación', issuer: ONE, date: 'Jun 2026', hours: 10 },
      { name: 'Software Development Bootcamp', issuer: 'SOFTIC', date: 'Dic 2023' },
      { name: 'Git y GitHub: repositorio, commit y versiones', issuer: ONE, date: 'Feb 2024', hours: 6 },
      { name: 'HTML5 y CSS3 parte 4: avanzando en CSS', issuer: ONE, date: 'Feb 2024', hours: 10 },
      { name: 'HTML5 y CSS3 parte 2: posicionamiento, listas y navegación', issuer: ONE, date: 'Feb 2024', hours: 8 },
      { name: 'HTML5 y CSS3 parte 1: mi primera página web', issuer: ONE, date: 'Feb 2024', hours: 8 },
      { name: 'Lógica de programación: explorar funciones y listas', issuer: ONE, date: 'Ene 2024', hours: 8 },
      { name: 'Lógica de programación: sumérgete en la programación con JavaScript', issuer: ONE, date: 'Ene 2024', hours: 8 }
    ]
  },
  {
    id: 'agilidad-negocio',
    title: 'Agilidad, producto y emprendimiento',
    description: 'Metodologías ágiles, negocio y habilidades digitales',
    color: '#ec4899',
    courses: [
      { name: 'Fundamentos de Agilidad: primeros pasos para la transformación ágil', issuer: ALURA, date: 'May 2024', hours: 6 },
      { name: 'Emprendimiento: de la idea al plan de negocios', issuer: ALURA, date: 'May 2024', hours: 6 },
      { name: 'Emprendimiento Digital', issuer: 'SENA', date: 'Mar 2024', hours: 48 },
      { name: 'Habilidades digitales para la gestión de la información', issuer: 'SENA', date: 'Oct 2022', hours: 48 },
      { name: 'Habilidades digitales para la construcción de contenido digital', issuer: 'SENA', date: 'Oct 2022', hours: 48 },
      { name: 'Habilidades digitales para la comunicación y colaboración en línea', issuer: 'SENA', date: 'Oct 2022', hours: 48 },
      { name: 'Habilidades digitales para experiencias seguras en línea', issuer: 'SENA', date: 'Oct 2022', hours: 48 }
    ]
  },
  {
    id: 'carrera',
    title: 'Desarrollo profesional',
    description: 'Productividad, carrera y habilidades blandas',
    color: '#a78bfa',
    courses: [
      { name: 'Transición de carrera: una guía al campo de tecnología', issuer: ALURA, date: 'Abr 2024', hours: 6 },
      { name: 'Propósito profesional: ser el protagonista de tu carrera', issuer: ALURA, date: 'Abr 2024', hours: 6 },
      { name: 'Desarrollo de carrera: cómo llegar a la posición deseada', issuer: ALURA, date: 'Abr 2024', hours: 6 },
      { name: 'Desarrollo de carrera: demanda del mercado', issuer: ALURA, date: 'Abr 2024', hours: 6 },
      { name: 'Foco: enfocarse trae más resultados para el día a día', issuer: ALURA, date: 'Feb 2024', hours: 8 },
      { name: 'Hábitos: ser productivo para cumplir sus metas personales', issuer: ALURA, date: 'Feb 2024', hours: 8 },
      { name: 'LinkedIn: cómo hacer que tu perfil trabaje por ti', issuer: ALURA, date: 'Feb 2024', hours: 6 },
      { name: 'Aprender a aprender: técnicas para tu autodesarrollo', issuer: ALURA, date: 'Ene 2024', hours: 8 },
      { name: 'Inducción al proyecto Vigías Ambientales y de Seguridad y Salud en el Trabajo', issuer: 'SENA', date: 'Dic 2022', hours: 4 },
      { name: 'Básico operativo: trabajo seguro en alturas', issuer: 'SENA', date: 'May 2016', hours: 8 },
      { name: 'Taller de crecimiento y formación humana', issuer: 'SENA', date: 'Sep 2012', hours: 5 }
    ]
  }
];

export const totalCourses = courseGroups.reduce((n, g) => n + g.courses.length, 0);
export const totalHours = courseGroups.reduce(
  (n, g) => n + g.courses.reduce((h, c) => h + (c.hours ?? 0), 0),
  0
);
