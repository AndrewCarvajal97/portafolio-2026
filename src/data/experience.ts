/**
 * Professional Experience & Recognitions
 *
 * Tomado de la hoja de vida vigente. Cargos, empresas y fechas deben
 * coincidir con ella: es lo que un reclutador va a contrastar.
 */

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  kind: 'work' | 'teaching';
  highlights: string[];
  stack?: string[];
  color: string;
}

export interface Recognition {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
  color: string;
}

export const experience: ExperienceItem[] = [
  {
    id: 'galatea-labs',
    role: 'Founding Developer',
    company: 'Galatea Labs',
    location: 'Remoto',
    period: 'Dic 2025 - Actualidad',
    current: true,
    kind: 'work',
    highlights: [
      'Contribuidor principal de una plataforma de compañeros de IA, desde la dirección técnica inicial hasta features de producto de punta a punta.',
      'Construí el frontend inmersivo en React y TypeScript con animaciones GSAP e interfaces 3D con Three.js.',
      'Creé la serie de contenidos técnicos “Building AI Presence” y traduje documentación de investigación de la compañía.'
    ],
    stack: ['React', 'TypeScript', 'GSAP', 'Three.js', 'IA'],
    color: '#ff00d4'
  },
  {
    id: 'aia-technology',
    role: 'Líder técnico y Desarrollador Full-Stack',
    company: 'AIA Technology Inc.',
    location: 'Remoto · Miami, EE. UU.',
    period: 'Jun 2025 - Dic 2026',
    kind: 'work',
    highlights: [
      'Lideré el desarrollo de una plataforma SaaS multi-tenant para restaurantes y catering con NestJS, TypeScript, React 19 y PostgreSQL.',
      'Diseñé pagos divididos con Stripe Connect en tres modalidades (plataforma, pool de restaurantes y sucursal directa), con embedded checkout e idempotencia de webhooks.',
      'Construí el tracking de conductores en tiempo real con Server-Sent Events, Redis y PostGIS: actualizaciones GPS de latencia sub-segundo que reemplazaron el polling.',
      'Desarrollé agentes de IA para gerentes de restaurante con APIs de OpenAI y Anthropic, streaming SSE, tool calling y gráficos.',
      'Integré DoorDash, Uber Direct, Cartwheel, Catering Rewards y pedidos de ezCater (Gmail + Google Cloud Pub/Sub) detrás de un patrón Adapter/Strategy.',
      'Diseñé AIA Rewards (motor de reglas, niveles, expiración de puntos y detección de fraude) y el sistema de cupones con generación masiva de códigos.'
    ],
    stack: ['NestJS', 'React 19', 'PostgreSQL', 'PostGIS', 'Stripe Connect', 'Redis', 'AI Agents'],
    color: '#00d4ff'
  },
  {
    id: 'texelbit',
    role: 'Desarrollador Full-Stack y Líder técnico (CTO)',
    company: 'Texelbit',
    location: 'Floridablanca, Colombia',
    period: 'Feb 2024 - Nov 2026',
    kind: 'work',
    highlights: [
      'Lideré INCConnection Plus para la Universidad INCCA de Colombia: panel administrativo académico y aplicación web y móvil (React Native + Expo) para estudiantes.',
      'Integré Google Workspace mediante Domain-Wide Delegation (Calendar, Meet, Drive), cuentas de servicio en Google Cloud y OAuth 2.0 sobre NestJS.',
      'Normalicé el esquema PostgreSQL a 3FN en 118 tablas y diseñé permisos por rol (administrador, docente, estudiante).',
      'Desarrollé Contavía 360, plataforma contable multi-empresa con documentos electrónicos DIAN (XML UBL, CUFE), asientos automáticos, conciliación bancaria y reportería fiscal.',
      'Construí TexelSync, framework NestJS de sincronización e-commerce con VTEX y Shopify (Firestore, Redis, embeddings con Pinecone).',
      'Lideré Voyagr, app de viajes multiplataforma (iOS, Android y web) con Expo y React Native: servidor MCP para itinerarios con LLMs y autenticación multi-proveedor.'
    ],
    stack: ['NestJS', 'React Native', 'Expo', 'PostgreSQL', 'Google Workspace', 'MCP'],
    color: '#22cc88'
  },
  {
    id: 's3media',
    role: 'Capacitador en Desarrollo de Software e Inteligencia Artificial',
    company: 'S3Media · Formación a grupos del SENA – CSET',
    location: 'Bucaramanga, Colombia',
    period: '2025 - Actualidad',
    current: true,
    kind: 'teaching',
    highlights: [
      'Planeo, oriento y evalúo la formación de grupos del programa ADSO del SENA, y registro juicios evaluativos en SOFIA Plus y el LMS institucional.',
      'Diseñé y dicté un curso de agentes de IA para aprendices ADSO 2026 (tool calling, ciclo ReAct, MCP) con TypeScript, Python, Java y Go.',
      'Lideré con aprendices del CSET el desarrollo de Santander Accesible, plataforma de turismo accesible en convenio con la Gobernación de Santander.'
    ],
    stack: ['Docencia', 'AI Agents', 'MCP', 'TypeScript', 'Python', 'Java', 'Go'],
    color: '#39a900'
  },
  {
    id: 'dpjd',
    role: 'Desarrollador Web — Prácticas profesionales',
    company: 'Distribuciones Pastor Julio Delgado (DPJD)',
    location: 'Bucaramanga, Colombia',
    period: '2024',
    kind: 'work',
    highlights: [
      'Etapa productiva del Tecnólogo en Análisis y Desarrollo de Software (SENA).',
      'Diseñé y desarrollé el sitio web corporativo de la empresa (dpjd.com).'
    ],
    stack: ['JavaScript', 'HTML5', 'CSS3'],
    color: '#ff8844'
  }
];

export const recognitions: Recognition[] = [
  {
    id: 'innovaetica-2026',
    title: 'Santander Accesible, reconocido en INNOVAÉTICA 2026',
    issuer: 'SENA Regional Santander',
    year: '2026',
    description: 'Reconocimiento a la plataforma de turismo accesible que lideré con aprendices del SENA CSET, en convenio con la Gobernación de Santander.',
    color: '#22aa88'
  },
  {
    id: 'colombia-5-0',
    title: 'Empresa mentora en Colombia 5.0 Santander 2026',
    issuer: 'Colombia 5.0',
    year: '2026',
    description: 'Participación como empresa mentora en representación de Texelbit.',
    color: '#f59e0b'
  }
];
