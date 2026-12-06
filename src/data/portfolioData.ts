export type Language = 'es' | 'en';
export type ProjectCategory = 'all' | 'fullstack' | 'backend' | 'frontend';

export interface ExperienceItem {
  id: string;
  kind: 'work' | 'hackathon' | 'education';
  title: { es: string; en: string };
  organization: string;
  period: { es: string; en: string };
  badge?: { es: string; en: string };
  highlights: {
    label: { es: string; en: string };
    text: { es: string; en: string };
  }[];
  tools?: string[];
}

export interface StackCategory {
  id: string;
  title: { es: string; en: string };
  subtitle: { es: string; en: string };
  items: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: { es: string; en: string };
  category: Exclude<ProjectCategory, 'all'>;
  role: { es: string; en: string };
  award?: { es: string; en: string };
  shortDescription: { es: string; en: string };
  tags: string[];
  featuredWide?: boolean;
  summary: { es: string; en: string };
  problem?: { es: string; en: string };
  features: { es: string[]; en: string[] };
  technicalDecisions: { es: string[]; en: string[] };
  limitation?: { es: string; en: string };
  myContribution?: { es: string; en: string };
  team?: string;
  stack: string[];
  githubUrl: string;
}

export const PROFILE = {
  name: 'Laura García Ángel',
  shortBrand: 'Laura García',
  email: 'laugarciangel@gmail.com',
  phoneDisplay: '+57 300 739 0088',
  whatsappUrl: 'https://wa.me/573007390088',
  linkedinUrl: 'https://www.linkedin.com/in/laura-garc%C3%ADa-%C3%A1ngel-a82b1034a',
  githubUrl: 'https://github.com/LauraGarciaAngel',
  cvPdfUrl: './assets/aistudio/CV_Laura_Garc_a__ngel_-2026_d74c2bd4.pdf',
  portraitUrl: './assets/aistudio/Gemini_Generated_Image_3m723k3m723k3m72_8ebc11ce.jpg',
};

export const UI_COPY = {
  es: {
    nav: {
      about: 'Sobre mí',
      experience: 'Experiencia',
      stack: 'Stack',
      projects: 'Proyectos',
      contact: 'Contacto',
      downloadCv: 'Descargar CV',
    },
    controls: {
      themeLight: 'Claro',
      themeDark: 'Oscuro',
      switchToLight: 'Cambiar a modo claro',
      switchToDark: 'Cambiar a modo oscuro',
      languageLabel: 'Idioma',
    },
    hero: {
      kicker: 'Disponible para nuevas oportunidades',
      role: 'Desarrolladora Fullstack',
      subtitle: 'con base en Soporte TI e Infraestructura',
      location: 'Bello / Medellín · Remoto',
      traits: 'Resolutiva · Resiliente · Eficiente',
      description:
        'Construyo aplicaciones web de la base de datos a la interfaz, con la mirada de quien primero aprendió a diagnosticar y resolver problemas en soporte.',
      primaryCta: 'Descargar CV (PDF)',
      secondaryCta: 'Ver LinkedIn',
      highlights: [
        {
          value: '1.er lugar',
          label: 'Hackathon Java · Domi · Generation Colombia',
        },
        {
          value: '3.er lugar',
          label: 'Hackathon Frontend · Rovent · Cohorte 15',
        },
        {
          value: 'Fullstack',
          label: 'Disruptive · APIs REST, PostgreSQL & UI',
        },
        {
          value: 'Soporte TI',
          label: 'Navitrans · Diagnóstico, redes & SLA',
        },
      ],
    },
    about: {
      index: '01. Sobre mí',
      title: 'Del soporte a la construcción de soluciones.',
      paragraphs: [
        'Soy Laura García Ángel, desarrolladora Fullstack y tecnóloga en Análisis y Desarrollo de Software (SENA), con base en Soporte TI e infraestructura. Antes de escribir código me tocó resolver los problemas de otros: diagnosticar, llegar a la causa raíz y dejar todo funcionando. Esa mirada es la que hoy llevo a cada aplicación: pensar en quien la va a usar y en qué puede fallar.',
        'He trabajado en el frontend con HTML, CSS, JavaScript y React, y en el backend con Java y Spring Boot, Node.js y Python, siempre con bases de datos relacionales como PostgreSQL. En 2026 trabajé como desarrolladora de software en Disruptive, y actualmente curso el bootcamp Fullstack Java de Generation Colombia, donde mis equipos obtuvieron el 1.er lugar con Domi y el 3.er lugar con Rovent.',
        'Busco una oportunidad para seguir aprendiendo y aportar con criterio, resiliencia y trabajo en equipo, bajo metodologías ágiles.',
      ],
      quote:
        'Desarrolladora Fullstack que viene del soporte TI. Me interesa entender la causa raíz de los problemas y convertirla en aplicaciones claras, estables y útiles.',
      trajectoryLabel: 'Formación y recorrido',
      trajectorySteps: ['CESDE (2023)', 'Navitrans', 'SENA ADSO (2026)', 'Disruptive', 'Generation Colombia'],
    },
    experience: {
      index: '02. Experiencia y formación',
      title: 'Donde aprendí a construir y a resolver.',
      filters: {
        all: 'Todo',
        work: 'Experiencia',
        hackathon: 'Hackathones',
        education: 'Formación',
      },
    },
    stack: {
      index: '03. Habilidades técnicas',
      title: 'Herramientas para construir, entender y resolver.',
    },
    projects: {
      index: '04. Proyectos destacados',
      title: 'Ideas convertidas en aplicaciones, capa a capa.',
      subtitle: 'Selecciona una tarjeta para explorar su arquitectura, decisiones técnicas y equipo.',
      filters: {
        all: 'Todos',
        fullstack: 'Fullstack',
        backend: 'Backend',
        frontend: 'Frontend',
      },
      viewDetail: 'Ver arquitectura',
      moreOnGithub: 'Más proyectos en GitHub',
      modal: {
        summary: 'Resumen',
        problem: 'El problema',
        whatItDoes: 'Qué hace',
        technicalDecisions: 'Decisiones técnicas',
        limitation: 'Limitación consciente',
        contribution: 'Mi aporte',
        team: 'Equipo',
        stack: 'Stack técnico',
        viewGithub: 'Explorar repositorios en GitHub',
        close: 'Cerrar detalle',
      },
    },
    contact: {
      index: '05. Contacto',
      title: '¿Hablamos de tu próximo proyecto o de una oportunidad?',
      subtitle:
        'Estoy abierta a oportunidades como desarrolladora Fullstack, en modalidad remota o presencial en Bello/Medellín. Escríbeme y te respondo pronto.',
      emailAction: 'Copiar correo',
      emailCopied: 'Correo copiado',
      sendEmail: 'Enviar correo',
      linkedinLabel: 'Perfil profesional',
      githubLabel: 'Repositorios y código',
      whatsappLabel: 'Mensaje directo',
    },
    footer: {
      location: 'Bello / Medellín, Colombia',
      rights: 'Portafolio de ingeniería de software',
    },
  },
  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      stack: 'Stack',
      projects: 'Projects',
      contact: 'Contact',
      downloadCv: 'Download CV',
    },
    controls: {
      themeLight: 'Light',
      themeDark: 'Dark',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      languageLabel: 'Language',
    },
    hero: {
      kicker: 'Available for new opportunities',
      role: 'Fullstack Developer',
      subtitle: 'grounded in IT Support & Infrastructure',
      location: 'Bello / Medellín · Remote',
      traits: 'Resourceful · Resilient · Efficient',
      description:
        'I build web applications from the database to the interface, with the perspective of someone who first learned to diagnose and solve real issues in IT support.',
      primaryCta: 'Download CV (PDF)',
      secondaryCta: 'View LinkedIn',
      highlights: [
        {
          value: '1st Place',
          label: 'Java Hackathon · Domi · Generation Colombia',
        },
        {
          value: '3rd Place',
          label: 'Frontend Hackathon · Rovent · Cohort 15',
        },
        {
          value: 'Fullstack',
          label: 'Disruptive · REST APIs, PostgreSQL & UI',
        },
        {
          value: 'IT Support',
          label: 'Navitrans · Diagnostics, networks & SLA',
        },
      ],
    },
    about: {
      index: '01. About me',
      title: 'From IT support to building resilient solutions.',
      paragraphs: [
        'I am Laura García Ángel, a Fullstack Developer and Software Analysis & Development technologist (SENA) with a foundation in IT Support and infrastructure. Before writing software, I spent my days solving other people’s technical problems: diagnosing failures, finding root causes, and keeping systems running. I bring that same mindset to every application—thinking about who will use it and what could break.',
        'I have built frontends with HTML, CSS, JavaScript, and React, and backends with Java and Spring Boot, Node.js, and Python backed by relational databases like PostgreSQL. In 2026 I worked as a Software Developer at Disruptive, and I am currently completing Generation Colombia’s Fullstack Java bootcamp, where my teams earned 1st place with Domi and 3rd place with Rovent.',
        'I am looking for a role where I can keep growing while contributing sound judgment, resilience, and collaborative execution under agile methodologies.',
      ],
      quote:
        'Fullstack developer coming from IT support. I care about uncovering the root cause of problems and turning them into clear, stable, and genuinely useful applications.',
      trajectoryLabel: 'Education & path',
      trajectorySteps: ['CESDE (2023)', 'Navitrans', 'Disruptive', 'SENA ADSO (2026)', 'Generation Colombia'],
    },
    experience: {
      index: '02. Experience & Education',
      title: 'Where I learned to build and troubleshoot.',
      filters: {
        all: 'All',
        work: 'Experience',
        hackathon: 'Hackathons',
        education: 'Education',
      },
    },
    stack: {
      index: '03. Technical Stack',
      title: 'Tools to build, understand, and resolve.',
    },
    projects: {
      index: '04. Featured Projects',
      title: 'Ideas turned into applications, layer by layer.',
      subtitle: 'Select any project card to explore its architecture, technical decisions, and team.',
      filters: {
        all: 'All',
        fullstack: 'Fullstack',
        backend: 'Backend',
        frontend: 'Frontend',
      },
      viewDetail: 'View architecture',
      moreOnGithub: 'More projects on GitHub',
      modal: {
        summary: 'Summary',
        problem: 'The problem',
        whatItDoes: 'What it does',
        technicalDecisions: 'Technical decisions',
        limitation: 'Deliberate trade-off',
        contribution: 'My contribution',
        team: 'Team',
        stack: 'Tech stack',
        viewGithub: 'Explore repositories on GitHub',
        close: 'Close details',
      },
    },
    contact: {
      index: '05. Contact',
      title: 'Shall we talk about your next project or an opportunity?',
      subtitle:
        'I am open to Fullstack Developer roles, remote or on-site in Bello/Medellín. Reach out and I will get back to you promptly.',
      emailAction: 'Copy email',
      emailCopied: 'Email copied',
      sendEmail: 'Send email',
      linkedinLabel: 'Professional profile',
      githubLabel: 'Repositories & code',
      whatsappLabel: 'Direct message',
    },
    footer: {
      location: 'Bello / Medellín, Colombia',
      rights: 'Software engineering portfolio',
    },
  },
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'disruptive',
    kind: 'work',
    title: {
      es: 'Desarrolladora de Software',
      en: 'Software Developer',
    },
    organization: 'Disruptive',
    period: {
      es: 'Febrero 2026 – Agosto 2026',
      en: 'February 2026 – August 2026',
    },
    highlights: [
      {
        label: { es: 'Frontend', en: 'Frontend' },
        text: {
          es: 'Diseñé e implementé componentes modulares y responsivos con HTML5, CSS3 y JavaScript, pensados para una navegación fluida y centrada en el usuario.',
          en: 'Designed and built modular, responsive components with HTML5, CSS3, and JavaScript focused on smooth, user-centered navigation.',
        },
      },
      {
        label: { es: 'Backend', en: 'Backend' },
        text: {
          es: 'Desarrollé endpoints RESTful y gestioné la persistencia de datos con consultas optimizadas en PostgreSQL y SQL. Refactoricé la lógica del servidor para reducir la latencia de respuesta.',
          en: 'Built RESTful endpoints and managed data persistence with optimized PostgreSQL and SQL queries, refactoring server logic to reduce response latency.',
        },
      },
      {
        label: { es: 'Depuración en producción', en: 'Production debugging' },
        text: {
          es: 'Analicé y resolví incidencias críticas mediante pruebas técnicas, cuidando la continuidad del flujo transaccional y la estabilidad del sistema.',
          en: 'Investigated and resolved critical production incidents through targeted technical testing, protecting transactional continuity and system stability.',
        },
      },
    ],
    tools: ['Java', 'Spring Boot', 'SQL', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript', 'Git', 'Linux', 'Scrum'],
  },
  {
    id: 'navitrans',
    kind: 'work',
    title: {
      es: 'Auxiliar de Soporte de TI',
      en: 'IT Support Specialist',
    },
    organization: 'Navitrans',
    period: {
      es: 'Noviembre 2022 – Julio 2023',
      en: 'November 2022 – July 2023',
    },
    highlights: [
      {
        label: { es: 'Gestión de incidencias', en: 'Incident management' },
        text: {
          es: 'Diagnostiqué y resolví requerimientos de hardware, conectividad y software empresarial, cumpliendo los Acuerdos de Nivel de Servicio (SLA).',
          en: 'Diagnosed and resolved hardware, connectivity, and enterprise software incidents in strict compliance with Service Level Agreements (SLAs).',
        },
      },
      {
        label: { es: 'Mantenimiento', en: 'Preventive maintenance' },
        text: {
          es: 'Realicé mantenimiento correctivo y preventivo, configuración de sistemas operativos e inducción técnica a usuarios finales para reducir fallas recurrentes.',
          en: 'Performed corrective and preventive maintenance, OS configuration, and end-user technical onboarding to reduce recurring failures.',
        },
      },
    ],
    tools: ['OTRS / SIGE', 'Windows Server', 'Redes LAN/WiFi', 'Linux', 'Diagnóstico de hardware'],
  },
  {
    id: 'hackathon-domi',
    kind: 'hackathon',
    title: {
      es: 'Hackathon Java · Domi',
      en: 'Java Hackathon · Domi',
    },
    organization: 'Generation Colombia · Cohorte 15',
    period: { es: '2026', en: '2026' },
    badge: { es: '1.er lugar', en: '1st Place' },
    highlights: [
      {
        label: { es: 'Logro en equipo', en: 'Team achievement' },
        text: {
          es: 'Aplicación de consola en Java puro para cotización y asignación automática de domicilios en Bogotá, desarrollada en equipo de 4 personas.',
          en: 'Pure Java console application for automated delivery quoting and courier assignment in Bogotá, built by a 4-person team.',
        },
      },
    ],
    tools: ['Java 21', 'POO', 'HashMap / HashSet / ArrayList'],
  },
  {
    id: 'hackathon-rovent',
    kind: 'hackathon',
    title: {
      es: 'Hackathon #1 Frontend · Rovent',
      en: 'Frontend Hackathon #1 · Rovent',
    },
    organization: 'Generation Colombia · Cohorte 15 (Grupo 10)',
    period: { es: '2026', en: '2026' },
    badge: { es: '3.er lugar', en: '3rd Place' },
    highlights: [
      {
        label: { es: 'Logro en equipo', en: 'Team achievement' },
        text: {
          es: 'Tienda deportiva online responsiva con carrito persistente en cliente (offcanvas), desarrollada en equipo de 4 personas.',
          en: 'Responsive online sports store with persistent client-side offcanvas cart, built by a 4-person team.',
        },
      },
    ],
    tools: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Bootstrap 5', 'localStorage'],
  },
  {
    id: 'edu-generation',
    kind: 'education',
    title: {
      es: 'Bootcamp Desarrollador Fullstack Java',
      en: 'Fullstack Java Developer Bootcamp',
    },
    organization: 'Generation Colombia',
    period: { es: 'En curso', en: 'In progress' },
    highlights: [
      {
        label: { es: 'Enfoque', en: 'Focus' },
        text: {
          es: 'Desarrollo ágil de aplicaciones web con Java, Spring Boot, bases de datos relacionales, frontend moderno y prácticas colaborativas.',
          en: 'Agile web application engineering with Java, Spring Boot, relational databases, modern frontend, and collaborative practices.',
        },
      },
    ],
  },
  {
    id: 'edu-sena',
    kind: 'education',
    title: {
      es: 'Tecnología en Análisis y Desarrollo de Software (ADSO)',
      en: 'Technology Degree in Software Analysis & Development (ADSO)',
    },
    organization: 'SENA, Medellín',
    period: { es: 'Septiembre 2026', en: 'September 2026' },
    highlights: [
      {
        label: { es: 'Formación', en: 'Core curriculum' },
        text: {
          es: 'Levantamiento de requerimientos, arquitectura de software, modelado relacional, desarrollo fullstack y aseguramiento de calidad.',
          en: 'Requirements analysis, software architecture, relational modeling, fullstack development, and quality assurance.',
        },
      },
    ],
  },
  {
    id: 'edu-cesde',
    kind: 'education',
    title: {
      es: 'Técnico en Soporte de Sistemas Informáticos',
      en: 'IT Systems Support Technician',
    },
    organization: 'CESDE, Medellín',
    period: { es: 'Agosto 2023', en: 'August 2023' },
    highlights: [
      {
        label: { es: 'Base técnica', en: 'Foundation' },
        text: {
          es: 'Infraestructura, mantenimiento de equipos, redes LAN/WiFi, sistemas operativos Linux y Windows Server.',
          en: 'Infrastructure, hardware maintenance, LAN/WiFi networking, Linux and Windows Server operating systems.',
        },
      },
    ],
  },
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: 'backend',
    title: { es: 'Backend y datos', en: 'Backend & Data' },
    subtitle: {
      es: 'Lógica de negocio, APIs RESTful y persistencia relacional.',
      en: 'Business logic, RESTful APIs, and relational persistence.',
    },
    items: ['Java', 'Spring Boot', 'Node.js', 'Python', 'Django', 'PostgreSQL', 'SQL', 'SQLite', 'APIs RESTful'],
  },
  {
    id: 'frontend',
    title: { es: 'Frontend', en: 'Frontend' },
    subtitle: {
      es: 'Interfaces reactivas, accesibles y enfocadas en claridad.',
      en: 'Responsive, accessible interfaces built for clarity.',
    },
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Bootstrap'],
  },
  {
    id: 'infra',
    title: { es: 'Soporte e infraestructura', en: 'Support & Infrastructure' },
    subtitle: {
      es: 'Diagnóstico en producción, redes y sistemas operativos.',
      en: 'Production diagnostics, networking, and operating systems.',
    },
    items: ['Linux', 'Windows Server', 'Git', 'Docker (básico)', 'Redes LAN/WiFi', 'OTRS / SIGE'],
  },
  {
    id: 'soft',
    title: { es: 'Criterio y metodologías', en: 'Mindset & Methodologies' },
    subtitle: {
      es: 'Trabajo colaborativo y enfoque metódico bajo presión.',
      en: 'Collaborative delivery and methodical thinking under pressure.',
    },
    items: ['Análisis de causa raíz', 'Resiliencia', 'Trabajo en equipo', 'Scrum', 'Kanban'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tcnocenter',
    name: 'Tcnocenter',
    subtitle: {
      es: 'E-commerce de tecnología',
      en: 'Technology E-commerce Platform',
    },
    category: 'fullstack',
    role: {
      es: 'Desarrollo fullstack',
      en: 'Fullstack development',
    },
    shortDescription: {
      es: 'E-commerce especializado en smartphones: del catálogo por variantes a la gestión de pedidos y panel administrativo.',
      en: 'Smartphone e-commerce platform: from variant-level catalog filtering to order management and admin controls.',
    },
    tags: ['Java', 'Spring Boot', 'PostgreSQL'],
    featuredWide: true,
    summary: {
      es: 'Tienda en línea especializada en smartphones, con una experiencia de compra clara y un panel de administración. Se compone de un frontend modular y una API REST independiente.',
      en: 'Online smartphone store featuring a clean shopping experience and an administrative console, built with a modular frontend and an independent REST API.',
    },
    features: {
      es: [
        'Catálogo con consulta paginada, filtros y detalle por variantes combinadas (almacenamiento, RAM y color).',
        'Carrito operativo tanto para usuarios registrados como invitados.',
        'Registro de pedidos con control de stock e historial completo.',
        'Reseñas y calificaciones de productos junto a buzón de contacto.',
        'Panel de administración para gestionar productos, variantes y pedidos.',
      ],
      en: [
        'Paginated catalog with filtering and combined variant details (storage, RAM, and color).',
        'Shopping cart supporting both authenticated customers and guest sessions.',
        'Order checkout flow with inventory stock control and purchase history.',
        'Product ratings/reviews and visitor contact submission.',
        'Admin dashboard for managing products, variants, and customer orders.',
      ],
    },
    technicalDecisions: {
      es: [
        'Backend en capas (controller, service, repository) con DTOs y mappers para desacoplar el contrato de la API de las entidades de base de datos.',
        'Manejo centralizado de errores y documentación interactiva con Swagger UI.',
        'Autenticación con JWT y migraciones de base de datos versionadas.',
        'Frontend con componentes reutilizables y despliegue automático en GitHub Pages mediante GitHub Actions.',
      ],
      en: [
        'Layered backend architecture (controller, service, repository) with DTOs and mappers to decouple API contracts from database entities.',
        'Centralized exception handling and interactive API documentation via Swagger UI.',
        'JWT authentication and versioned database schema migrations.',
        'Reusable frontend components with automated GitHub Pages deployment via GitHub Actions.',
      ],
    },
    team: '5 personas / 5-person team',
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    githubUrl: 'https://github.com/LauraGarciaAngel',
  },
  {
    id: 'gmsf',
    name: 'GMSF',
    subtitle: {
      es: 'Gym Management Software',
      en: 'Gym Management Software',
    },
    category: 'fullstack',
    role: {
      es: 'Desarrollo fullstack',
      en: 'Fullstack development',
    },
    shortDescription: {
      es: 'Sistema web para que un gimnasio gestione membresías, reservas de servicios, control de asistencia y métricas en tiempo real.',
      en: 'Web platform enabling gyms to manage memberships, class reservations, attendance tracking, and live operational metrics.',
    },
    tags: ['React', 'Node.js', 'PostgreSQL'],
    summary: {
      es: 'Sistema web integral para centralizar membresías, servicios y clientes de un gimnasio desde un solo lugar, con métricas accionables para tomar decisiones.',
      en: 'Comprehensive web platform centralizing gym memberships, classes, and client workflows with real-time operational analytics.',
    },
    problem: {
      es: 'Muchos gimnasios llevan membresías, reservas y asistencia en hojas de cálculo o procesos manuales, lo que genera errores, renovaciones olvidadas y poca visibilidad del negocio.',
      en: 'Many gyms track memberships, bookings, and attendance across scattered spreadsheets, causing double bookings, missed renewals, and poor business visibility.',
    },
    features: {
      es: [
        'Control de roles y permisos para que cada perfil acceda solo a lo que le corresponde.',
        'Administración de usuarios y recuperación de contraseña por correo.',
        'Creación, renovación y seguimiento del estado de cada plan de membresía.',
        'Reserva de clases, asignación de cupos y entrenadores, control de asistencia y horarios.',
        'Dashboard con informes estadísticos y métricas de desempeño en tiempo real.',
      ],
      en: [
        'Role-based access control ensuring every user accesses only authorized modules.',
        'User management and email-based password recovery workflow.',
        'Membership plan creation, renewal tracking, and status monitoring.',
        'Class booking, capacity & trainer assignment, attendance logs, and scheduling.',
        'Analytics dashboard with real-time operational KPIs and reports.',
      ],
    },
    technicalDecisions: {
      es: [
        'Autenticación con JWT y refresh token junto a envío de correos por SMTP para recuperación de acceso.',
        'Manejo de concurrencia en las reservas y asignación de cupos para evitar sobrecupos.',
        'Interfaz construida con React + Vite, Tailwind CSS y shadcn/ui para consistencia visual.',
      ],
      en: [
        'JWT + refresh token authentication paired with SMTP email delivery for password recovery.',
        'Concurrency control on class reservations and slot allocation to prevent overbooking.',
        'Consistent component interface built with React + Vite, Tailwind CSS, and shadcn/ui.',
      ],
    },
    stack: ['React', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Node.js', 'PostgreSQL'],
    githubUrl: 'https://github.com/LauraGarciaAngel',
  },
  {
    id: 'domi',
    name: 'Domi',
    subtitle: {
      es: 'Logística y asignación automática de domicilios',
      en: 'Automated Delivery Quoting & Dispatch',
    },
    category: 'backend',
    role: {
      es: 'Desarrollo backend (equipo)',
      en: 'Backend development (team)',
    },
    award: {
      es: '1.er lugar · Hackathon Java',
      en: '1st Place · Java Hackathon',
    },
    shortDescription: {
      es: 'Aplicación en Java puro para cotizar y asignar automáticamente al repartidor óptimo en Bogotá según distancia, tamaño y clima.',
      en: 'Pure Java application that quotes and automatically dispatches the optimal courier in Bogotá based on distance, volume, and weather.',
    },
    tags: ['Java', 'POO', 'Estructuras de datos'],
    summary: {
      es: 'Aplicación de consola en Java puro para gestionar clientes, repartidores y pedidos de domicilios en Bogotá. Desarrollada en el Hackathon Java de Generation Colombia (Cohorte 15).',
      en: 'Pure Java console system for managing clients, couriers, and delivery orders in Bogotá. Built during the Generation Colombia Java Hackathon (Cohort 15).',
    },
    features: {
      es: [
        'Cálculo automático de costo y tiempo según distancia del barrio del cliente, tamaño del pedido, disponibilidad y clima.',
        'Modo lluvia: restringe vehículos vulnerables como bicicleta o dron y aplica un recargo del 20 %.',
        'Sistema de calificación de repartidores con historial de notas y reporte de cierre del día.',
      ],
      en: [
        'Automated cost and ETA calculation derived from neighborhood distance, package size, availability, and weather.',
        'Rain Mode: restricts vulnerable vehicles like bicycles and drones while applying a 20% weather surcharge.',
        'Courier rating system with score history and an end-of-day operational summary report.',
      ],
    },
    technicalDecisions: {
      es: [
        'Polimorfismo: el servicio consulta las mismas interfaces a cualquier vehículo; agregar un dron solo implicó crear una nueva clase sin modificar el motor de cotización.',
        'Colecciones con propósito: HashMap para clientes por cédula (búsqueda directa sin duplicados), HashSet para barrios cubiertos y ArrayList para iterar repartidores.',
        'Separación de responsabilidades: el estado climático vive en el servicio y las restricciones físicas en cada clase vehículo.',
      ],
      en: [
        'Polymorphism: the dispatch service queries a unified contract across all vehicle types, allowing a drone type to be added without altering quoting logic.',
        'Purposeful collections: HashMap for deduplicated O(1) client lookup, HashSet for coverage zones, and ArrayList for courier traversal.',
        'Clean domain boundaries: weather state lives in the service layer while vehicle-specific constraints live inside each vehicle class.',
      ],
    },
    limitation: {
      es: 'Los datos residen en memoria durante la sesión; para escalar a múltiples sedes se integraría una base de datos central compartida.',
      en: 'Data lives in-memory during execution; scaling to multiple hubs would introduce a shared relational database.',
    },
    myContribution: {
      es: 'Diseño e implementación de la interfaz de consola (Main y Menu), captura y validación de entradas con Scanner, manejo de excepciones y el reporte de cierre del día.',
      en: 'Console flow architecture (Main and Menu), input capture and validation via Scanner, exception handling, and the end-of-day summary report.',
    },
    team: 'Laura García Ángel, Michalle Daniela Muñoz Ortegón, Guido Fernando Majín Ibarra y Jensen Quintero',
    stack: ['Java 21', 'POO', 'Colecciones (HashMap, HashSet, ArrayList)'],
    githubUrl: 'https://github.com/LauraGarciaAngel',
  },
  {
    id: 'rovent',
    name: 'Rovent',
    subtitle: {
      es: 'Tienda deportiva online',
      en: 'Online Sportswear Store',
    },
    category: 'frontend',
    role: {
      es: 'Desarrollo frontend (equipo)',
      en: 'Frontend development (team)',
    },
    award: {
      es: '3.er lugar · Hackathon #1',
      en: '3rd Place · Hackathon #1',
    },
    shortDescription: {
      es: 'E-commerce deportivo responsivo con catálogo dinámico y carrito lateral persistente entre sesiones.',
      en: 'Responsive sportswear storefront featuring a dynamic catalog and persistent slide-over shopping cart.',
    },
    tags: ['HTML', 'JavaScript', 'Bootstrap'],
    summary: {
      es: 'Tienda deportiva online con interfaz responsiva y carrito persistente en el navegador, desarrollada en el Hackathon #1 (Grupo 10) de Generation Colombia, Cohorte 15.',
      en: 'Responsive online sports store with browser-persisted cart state, built during Generation Colombia Hackathon #1 (Group 10, Cohort 15).',
    },
    features: {
      es: [
        'Catálogo dinámico de equipamiento deportivo adaptable a dispositivos móviles y escritorio.',
        'Carrito en panel lateral (offcanvas) con ajuste de cantidades y cálculo de totales en tiempo real.',
        'Persistencia automática del carrito mediante localStorage al recargar o cerrar el navegador.',
      ],
      en: [
        'Dynamic sports gear catalog adapting seamlessly across mobile and desktop viewports.',
        'Offcanvas side-drawer cart with quantity updates and real-time subtotal calculation.',
        'Automatic cart persistence via localStorage across page reloads and browser restarts.',
      ],
    },
    technicalDecisions: {
      es: [
        'Arquitectura 100 % client-side apoyada en Web Storage API para garantizar estado persistente sin servidor y despliegue directo en GitHub Pages.',
        'Maquetación responsiva combinando el sistema de grillas de Bootstrap 5.3.3 con hojas de estilo personalizadas.',
      ],
      en: [
        'Zero-backend architecture leveraging the Web Storage API for durable cart state and effortless GitHub Pages hosting.',
        'Responsive grid composition blending Bootstrap 5.3.3 layout primitives with custom stylesheets.',
      ],
    },
    team: 'Leidy Gonzalez, Laura García Ángel, Nicolas Peñuela y Leoneider Gonzalez',
    stack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Bootstrap 5.3.3', 'localStorage', 'GitHub Pages'],
    githubUrl: 'https://github.com/LauraGarciaAngel',
  },
  {
    id: 'lazu',
    name: 'Lazu',
    subtitle: {
      es: 'Planificador personal de tareas',
      en: 'Personal Task Planner',
    },
    category: 'frontend',
    role: {
      es: 'Autora de punta a punta',
      en: 'End-to-end author',
    },
    shortDescription: {
      es: 'Aplicación web modular para organizar tareas diarias, planificada en Trello, diseñada en Figma y validada con suite de pruebas.',
      en: 'Modular web planner for organizing daily tasks, planned in Trello, designed in Figma, and verified with browser tests.',
    },
    tags: ['HTML', 'JavaScript', 'Bootstrap'],
    summary: {
      es: 'Aplicación web para organizar las tareas del día a día, creada durante el Sprint 1 del bootcamp. Proyecto personal concebido desde la planificación en Trello y diseño en Figma hasta su implementación modular.',
      en: 'Personal task-management web app built during Sprint 1 of the bootcamp, spanning Trello planning, Figma wireframing, modular implementation, and deployment.',
    },
    features: {
      es: [
        'Estructura responsiva con encabezado, formulario validado y lista de tareas en tarjetas.',
        'Validación de entradas en JavaScript acompañada de retroalimentación visual clara.',
        'Suite de verificación dedicada (tests.html) para comprobar el comportamiento de la lógica.',
      ],
      en: [
        'Responsive structure featuring header navigation, validated task form, and card-based task list.',
        'Client-side JavaScript form validation paired with clear user alerts.',
        'Dedicated browser test runner (tests.html) validating core task-management logic.',
      ],
    },
    technicalDecisions: {
      es: [
        'JavaScript vanilla desacoplado en módulos independientes (app.js, taskManager.js y ui.js) para separar la lógica de negocio de la manipulación del DOM.',
        'Despliegue continuo estático en GitHub Pages.',
      ],
      en: [
        'Vanilla JavaScript decoupled into focused modules (app.js, taskManager.js, and ui.js) separating state logic from DOM rendering.',
        'Static production deployment on GitHub Pages.',
      ],
    },
    myContribution: {
      es: 'Autora integral del proyecto: planificación de alcance, prototipado en Figma, arquitectura modular en JavaScript, pruebas y despliegue.',
      en: 'End-to-end ownership: scope planning, Figma UI design, modular JavaScript architecture, test verification, and deployment.',
    },
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5', 'Figma', 'Trello'],
    githubUrl: 'https://github.com/LauraGarciaAngel',
  },
];
