export type SocialProfile = {
  network: 'GitHub' | 'LinkedIn' | 'X' | 'StackOverflow';
  url: string;
};

export type WorkExperience = {
  company: string;
  role: string;
  roleEs?: string;
  range: string;
  location: string;
  logo: string;
  domain?: string;
  summary: string;
  summaryEs?: string;
  highlights: string[];
  highlightsEs?: string[];
  stack?: string[];
  metrics?: string[];
};

export type Project = {
  name: string;
  description: string;
  descriptionEs?: string;
  highlights: string[];
  tech: string[];
  github: string;
  githubRepo?: string;
  demo?: string;
  image: string;
  cover?: 'terminal-dotnet' | 'cipher-key' | 'password-stream' | 'pixel-desktop' | 'qr-grid' | 'code-pointer' | 'default';
  featured?: boolean;
  active?: boolean;
};

export type ResumeProject = {
  name: string;
  tech: string[];
  version: string;
  github: string;
  description: string;
  descriptionEs: string;
};

// Shape of a certification entry. The data lives in `certifications.json`
// (the single source of truth) so entries can be added/edited without touching
// component code — just append to that array and rebuild.
export type Certification = {
  credential: string;
  credentialEs?: string;
  school: string;
  schoolEs?: string;
  range: string;
  detail: string;
  detailEs?: string;
  focus?: string[];
  provider?: string;
  credentialUrl?: string;
};

export type ArchitectureNode = {
  tag: string;
  name: string;
  detail: string;
  detailEs: string;
};

export type ArchitectureCase = {
  id: string;
  tab: string;
  tabEs: string;
  pattern: string;
  patternEs: string;
  adr: string;
  adrEs: string;
  title: string;
  titleEs: string;
  subtitle: string;
  subtitleEs: string;
  problem: string;
  problemEs: string;
  decisions: string[];
  decisionsEs: string[];
  outcomes: string[];
  outcomesEs: string[];
  stack: string[];
  repoUrl?: string;
  repoLabel?: string;
  nodes: ArchitectureNode[];
};

export const profile = {
  githubUsername: 'stescobedo92',
  githubPrivateRepoCount: 1,
  githubTotalRepoCount: 159,
  pinnedRepos: [
    'stescobedo92/vscode-binary-coffee',
    'stescobedo92/ScheduleYourTask',
    'stescobedo92/apppass',
    'stescobedo92/OpenWeatherPlace',
    'stescobedo92/unique_ptr',
    'stescobedo92/wallpaper',
  ],
  name: 'Sergio Triana Escobedo',
  label: 'Full Stack Developer',
  labelEs: 'Desarrollador Full Stack',
  location: 'Cuernavaca/Mexico',
  email: 'stescobedo.31@gmail.com',
  website: 'https://stescobedo.com',
  image: 'https://github.com/stescobedo92.png?size=420',
  summary:
    "I'm a Full Stack developer with over 8 years of experience in software development. I specialize in modern technologies such as .NET, Rust, Node.js, Python, C/C++, and cloud-native backend platforms.",
  summaryEs:
    'Desarrollador Full Stack con más de 8 años de experiencia en ingeniería de software. Me especializo en tecnologías modernas como .NET, Rust, Node.js, Python, C/C++ y plataformas backend en la nube.',
  motto: 'I build reliable software with simple interfaces and strong engineering foundations.',
  passionItems: [
    'Distributed Systems',
    'Cloud Architecture',
    '.NET Services',
    'Rust Tooling',
    'Automation',
    'Backend Platforms',
    'Developer Experience',
  ],
  socials: [
    { network: 'GitHub', url: 'https://github.com/stescobedo92' },
    {
      network: 'LinkedIn',
      url: 'https://www.linkedin.com/in/sergio-triana-escobedo-81a452b9/',
    },
    {
      network: 'StackOverflow',
      url: 'https://stackoverflow.com/users/10401911/sergio-triana-escobedo',
    },
  ] satisfies SocialProfile[],
};

export const primarySkills = [
  { name: '.NET', icon: 'dotnet' },
  { name: 'Rust', icon: 'rust' },
  { name: 'Node.js', icon: 'nodejs' },
  { name: 'Python', icon: 'python' },
  { name: 'C/C++', icon: 'cpp' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'AWS', icon: 'aws' },
  { name: 'Docker', icon: 'docker' },
  { name: 'GitHub Actions', icon: 'githubactions' },
  { name: 'PostgreSQL', icon: 'postgres' },
  { name: 'Linux', icon: 'linux' },
  { name: 'Git', icon: 'git' },
];

export const work: WorkExperience[] = [
  {
    company: 'Apex Systems',
    role: 'Software Developer Engineer',
    roleEs: 'Ingeniero de Desarrollo de Software',
    range: 'Sep 2022 - Present',
    location: 'Remote',
    logo: '/Apex_Systems.png',
    domain: 'apexsystems.com',
    summary:
      'Builds scalable backend and cloud-facing solutions with a focus on reliability, operational clarity, and maintainable delivery.',
    summaryEs:
      'Desarrollo de soluciones backend escalables y orientadas a la nube con enfoque en confiabilidad, claridad operativa y entrega mantenible.',
    highlights: [
      'Delivered production services with clean API boundaries.',
      'Improved cloud workflows and backend automation.',
      'Worked across distributed teams and release cycles.',
    ],
    highlightsEs: [
      'Entrega de servicios en producción con contratos de API limpios y desacoplados.',
      'Mejora de flujos de trabajo en la nube y automatización backend.',
      'Colaboración en equipos distribuidos y ciclos continuos de despliegue.',
    ],
    stack: ['.NET', 'C#', 'AWS Lambda', 'Docker', 'GitHub Actions', 'PostgreSQL'],
    metrics: ['Cloud-Native Services', 'Clean API Contracts', 'Distributed CI/CD'],
  },
  {
    company: 'Peraton',
    role: 'Full-Stack .NET Developer',
    roleEs: 'Desarrollador Full-Stack .NET',
    range: 'May 2023 - Oct 2024',
    location: 'Remote',
    logo: '/Peraton.svg',
    domain: 'peraton.com',
    summary:
      'Implemented full-stack features and backend integrations with .NET, focusing on secure flows and clear service contracts.',
    summaryEs:
      'Implementación de funcionalidades full-stack e integraciones backend en .NET, priorizando flujos seguros y contratos claros entre servicios.',
    highlights: [
      'Built service features with .NET and modern frontend integrations.',
      'Supported cloud platform work and production delivery.',
      'Contributed to maintainable application architecture.',
    ],
    highlightsEs: [
      'Construcción de servicios en .NET integrados con frontends modernos.',
      'Soporte a plataformas cloud y despliegues en producción.',
      'Evolución de arquitectura modular enfocada en mantenibilidad.',
    ],
    stack: ['.NET', 'C#', 'REST APIs', 'TypeScript', 'Cloud Platform'],
    metrics: ['Secure Auth Flows', 'Full-Stack Delivery', 'Service Contracts'],
  },
  {
    company: 'Kimia Group',
    role: 'Backend Software Developer',
    roleEs: 'Desarrollador de Software Backend',
    range: 'Mar 2022 - Aug 2022',
    location: 'Remote',
    logo: '/Kimia.svg',
    domain: 'kimiagroup.com',
    summary:
      'Developed backend components and integrations for high-throughput systems with pragmatic operational guardrails.',
    summaryEs:
      'Desarrollo de componentes backend e integraciones para sistemas de alto rendimiento con controles operativos pragmáticos.',
    highlights: [
      'Implemented backend services and API integrations.',
      'Worked on data flows and service reliability.',
      'Collaborated through iterative delivery cycles.',
    ],
    highlightsEs: [
      'Implementación de servicios backend e integraciones con APIs externas.',
      'Optimización de flujos de datos y confiabilidad de servicios.',
      'Trabajo colaborativo en ciclos iterativos de entrega continua.',
    ],
    stack: ['Node.js', '.NET', 'Microservices', 'Azure', 'PostgreSQL'],
    metrics: ['High-Throughput APIs', 'Operational Guardrails', 'Data Pipelines'],
  },
  {
    company: 'GSoft Innovation',
    role: 'Software Developer Engineer',
    roleEs: 'Ingeniero de Desarrollo de Software',
    range: 'Apr 2021 - Apr 2022',
    location: 'Remote',
    logo: '/CGI.svg',
    domain: 'gsoft.com',
    summary:
      'Created business application features and backend modules with an emphasis on predictable delivery and team collaboration.',
    summaryEs:
      'Creación de funcionalidades empresariales y módulos backend priorizando entregas predecibles y colaboración técnica.',
    highlights: [
      'Developed application modules and backend workflows.',
      'Participated in code review and release preparation.',
      'Kept implementation scoped and maintainable.',
    ],
    highlightsEs: [
      'Desarrollo de módulos de aplicación y flujos de negocio en backend.',
      'Participación activa en revisiones de código y preparación de releases.',
      'Implementaciones acotadas, legibles y fáciles de mantener.',
    ],
    stack: ['.NET', 'C#', 'SQL', 'REST APIs', 'Git'],
    metrics: ['Modular Architecture', 'Release Readiness', 'Code Quality'],
  },
  {
    company: 'MC Systems',
    role: 'Full-Stack Developer',
    roleEs: 'Desarrollador Full-Stack',
    range: 'Apr 2021 - Apr 2022',
    location: 'Remote',
    logo: '/MCSystems.svg',
    domain: 'mcsystems.com',
    summary:
      'Worked across frontend and backend surfaces for enterprise systems, connecting UI needs with service-level behavior.',
    summaryEs:
      'Trabajo transversal en frontend y backend para sistemas empresariales, alineando necesidades de interfaz con servicios de negocio.',
    highlights: [
      'Built full-stack features for internal systems.',
      'Integrated APIs with user-facing workflows.',
      'Maintained clear implementation and testing habits.',
    ],
    highlightsEs: [
      'Construcción de funcionalidades full-stack para sistemas internos.',
      'Integración de APIs con flujos orientados a usuarios finales.',
      'Mantenimiento de buenas prácticas de implementación y pruebas.',
    ],
    stack: ['.NET', 'TypeScript', 'REST APIs', 'SQL'],
    metrics: ['Enterprise Workflows', 'End-to-End Integration'],
  },
  {
    company: 'NTSprint',
    role: 'Backend Software Developer',
    roleEs: 'Desarrollador de Software Backend',
    range: 'May 2020 - Mar 2021',
    location: 'Remote',
    logo: '/NTSprint.svg',
    domain: 'ntsprint.com',
    summary:
      'Delivered backend functionality and technical improvements for service-oriented applications.',
    summaryEs:
      'Entrega de funcionalidades backend y mejoras técnicas para aplicaciones orientadas a servicios.',
    highlights: [
      'Implemented backend services and data handling logic.',
      'Supported production-oriented application work.',
      'Strengthened foundations for later full-stack delivery.',
    ],
    highlightsEs: [
      'Implementación de servicios backend y lógica de manejo de datos.',
      'Soporte técnico en aplicaciones orientadas a producción.',
      'Consolidación de bases arquitectónicas para entregas full-stack.',
    ],
    stack: ['.NET', 'C#', 'Backend Services', 'SQL'],
    metrics: ['Service-Oriented Backend', 'Data Layer Design'],
  },
];

export const projects: Project[] = [
  {
    name: '.NET Version Manager',
    description:
      'Command-line tool that simplifies managing multiple .NET SDK versions on a development machine.',
    descriptionEs:
      'Herramienta de línea de comandos en Rust que simplifica la gestión y el cambio entre múltiples versiones del SDK de .NET.',
    highlights: [
      'Version discovery and switching',
      'Rust-based CLI ergonomics',
      'Developer workflow focused',
    ],
    tech: ['Rust', '.NET', 'CLI'],
    github: 'https://github.com/stescobedo92/dotnet-version-manager',
    githubRepo: 'stescobedo92/dotnet-version-manager',
    image: '/dotnet-version-manager.png',
    cover: 'terminal-dotnet',
    featured: true,
    active: true,
  },
  {
    name: 'Keep Assets Protected Securely',
    description:
      'Security-focused tool that blends cryptographic workflows with a simple command interface.',
    descriptionEs:
      'Herramienta enfocada en seguridad que combina flujos criptográficos modernos con una interfaz CLI simple y predecible.',
    highlights: [
      'Asset protection workflows',
      'Cryptography-first design',
      'Practical CLI experience',
    ],
    tech: ['Rust', 'Cryptography', 'Security'],
    github: 'https://github.com/stescobedo92/kaps',
    githubRepo: 'stescobedo92/kaps',
    image: '/kaps.png',
    cover: 'cipher-key',
    featured: true,
  },
  {
    name: 'apppass',
    description:
      'A command-line application for generating, managing, and securing passwords efficiently.',
    descriptionEs:
      'Aplicación de línea de comandos en Rust para generar, gestionar y resguardar contraseñas de forma eficiente.',
    highlights: [
      'Password generation',
      'Secure local utility',
      'Minimal command surface',
    ],
    tech: ['Rust', 'CLI', 'Security'],
    github: 'https://github.com/stescobedo92/apppass',
    githubRepo: 'stescobedo92/apppass',
    image: '/apppass.png',
    cover: 'password-stream',
    featured: true,
  },
  {
    name: 'wallpaper',
    description:
      'C++ utility for changing desktop wallpapers across Windows and Linux environments.',
    descriptionEs:
      'Utilidad nativa en C++ para cambiar fondos de escritorio de forma multiplataforma en Windows y Linux.',
    highlights: ['Cross-platform behavior', 'Small native utility'],
    tech: ['C++', 'CLI', 'Desktop'],
    github: 'https://github.com/stescobedo92/wallpaper',
    githubRepo: 'stescobedo92/wallpaper',
    image: '/wallpaper.png',
    cover: 'pixel-desktop',
  },
  {
    name: 'GUI QR Code Generator',
    description:
      'Desktop application built with Go and Fyne for generating QR codes through a clean GUI.',
    descriptionEs:
      'Aplicación de escritorio construida con Go y Fyne para generar códigos QR mediante una interfaz gráfica limpia.',
    highlights: ['Desktop GUI', 'QR generation'],
    tech: ['Go', 'Fyne', 'GUI'],
    github: 'https://github.com/stescobedo92/gui-qrcode-generator',
    githubRepo: 'stescobedo92/gui-qrcode-generator',
    image: '/qrcode-generator.png',
    cover: 'qr-grid',
  },
  {
    name: 'unique_ptr',
    description:
      'Rust library inspired by C++ unique_ptr semantics for exploring unique ownership patterns.',
    descriptionEs:
      'Librería en Rust inspirada en la semántica de unique_ptr de C++ para explorar patrones de propiedad exclusiva en memoria.',
    highlights: ['Ownership model exploration', 'Rust and C++ concepts'],
    tech: ['Rust', 'C++', 'Library'],
    github: 'https://github.com/stescobedo92/unique_ptr',
    githubRepo: 'stescobedo92/unique_ptr',
    image: '/unique_ptr_rs.png',
    cover: 'code-pointer',
  },
];

export const resumeProjects: ResumeProject[] = [
  {
    name: '.NET Version Manager',
    tech: ['Rust', '.NET', 'CLI'],
    version: 'v0.4.0',
    github: 'https://github.com/stescobedo92/dotnet-version-manager',
    description:
      'Cross-platform Rust CLI simplifying discovery and atomic switching of multiple .NET SDK versions (27+ stars).',
    descriptionEs:
      'CLI multiplataforma en Rust para descubrir e intercambiar versiones del SDK de .NET de forma atómica (27+ stars).',
  },
  {
    name: 'jwmv',
    tech: ['C#', '.NET', 'CLI'],
    version: 'v2.0.0',
    github: 'https://github.com/stescobedo92/jwmv',
    description:
      'Fast, lightweight CLI tool to install, manage, and switch between multiple JVM versions across workstations (11+ stars).',
    descriptionEs:
      'Utilidad CLI rápida y ligera para instalar, gestionar y alternar múltiples versiones de JVM (11+ stars).',
  },
  {
    name: 'apppass',
    tech: ['Rust', 'Security', 'CLI'],
    version: 'v2.1.0',
    github: 'https://github.com/stescobedo92/apppass',
    description:
      'Local-first command-line utility for generating, managing, and securing high-entropy passwords (GPL-3.0).',
    descriptionEs:
      'Herramienta CLI local-first para generar, gestionar y proteger contraseñas de alta entropía (GPL-3.0).',
  },
  {
    name: 'swagger-cpp',
    tech: ['C++23', 'OpenAPI'],
    version: 'v0.4.0',
    github: 'https://github.com/stescobedo92/swagger-cpp',
    description:
      'Modern C++23 library for reading, writing, and validating OpenAPI and Swagger specifications cleanly.',
    descriptionEs:
      'Librería moderna en C++23 para leer, escribir y validar especificaciones OpenAPI y Swagger.',
  },
  {
    name: 'vscode-wpf-xml-preview',
    tech: ['JavaScript', 'VS Code'],
    version: 'v1.1.0',
    github: 'https://github.com/stescobedo92/vscode-wpf-xml-preview',
    description:
      'VS Code extension delivering real-time XML preview with WPF-style visual rendering inside the editor.',
    descriptionEs:
      'Extensión de VS Code con previsualización XML en tiempo real y renderizado visual estilo WPF.',
  },
  {
    name: 'Keep Assets Protected Securely (kaps)',
    tech: ['Rust', 'Cryptography'],
    version: 'v0.2.0',
    github: 'https://github.com/stescobedo92/kaps',
    description:
      'Security-focused local CLI combining authenticated encryption (AEAD) workflows with ergonomic commands (GPL-3.0).',
    descriptionEs:
      'CLI local enfocada en seguridad que combina cifrado autenticado (AEAD) con comandos simples (GPL-3.0).',
  },
  {
    name: 'GenericDtoSourceGenerator',
    tech: ['C#', 'Roslyn'],
    version: 'v1.1.0',
    github: 'https://github.com/stescobedo92/GenericDtoSourceGenerator',
    description:
      'C# Roslyn source generator that automatically emits compile-time Data Transfer Objects without reflection overhead.',
    descriptionEs:
      'Generador de código fuente en C# (Roslyn) que emite DTOs en compilación sin sobrecosto de reflexión.',
  },
  {
    name: 'envsync',
    tech: ['C#', 'Cloud Security'],
    version: 'v0.1.0',
    github: 'https://github.com/stescobedo92/envsync',
    description:
      'Cross-platform CLI synchronizing secrets securely from Azure Key Vault and AWS Secrets Manager into developer workflows.',
    descriptionEs:
      'CLI multiplataforma que sincroniza secretos desde Azure Key Vault y AWS Secrets Manager hacia entornos locales.',
  },
  {
    name: 'VelaMiniCompiler',
    tech: ['C#', 'Compilers'],
    version: 'v0.7.0',
    github: 'https://github.com/stescobedo92/VelaMiniCompiler',
    description:
      'Native-first Vela language and compiler toolchain targeting GUI, REST, GraphQL, and gRPC workloads (128+ commits).',
    descriptionEs:
      'Lenguaje y compilador Vela orientado a nativo con soporte para GUI, REST, GraphQL y gRPC (128+ commits).',
  },
  {
    name: 'SqlStudio',
    tech: ['Rust', 'SQL Server'],
    version: 'v1.0.0',
    github: 'https://github.com/stescobedo92/SqlStudio',
    description:
      'Native desktop SQL query editor crafted in Rust for Microsoft SQL Server and Azure SQL databases (105+ commits).',
    descriptionEs:
      'Editor nativo de consultas SQL construido en Rust para Microsoft SQL Server y Azure SQL (105+ commits).',
  },
];

export const architectureCases: ArchitectureCase[] = [
  {
    id: 'cloud-backend',
    tab: 'Cloud Services',
    tabEs: 'Servicios Cloud',
    pattern: 'Event-Driven & Stateless Microservices',
    patternEs: 'Microservicios Stateless Orientados a Eventos',
    adr: 'Favor explicit contract boundaries and idempotent async workers over synchronous service chaining to isolate failures and unlock independent scaling.',
    adrEs: 'Priorizar contratos explícitos y workers asíncronos idempotentes sobre llamadas síncronas encadenadas para aislar fallos y escalar de forma independiente.',
    title: 'Event-Driven & Stateless Backend Platforms',
    titleEs: 'Plataformas Backend Stateless y Orientadas a Eventos',
    subtitle: 'Designing resilient .NET & cloud-native APIs with clean service boundaries and predictable delivery.',
    subtitleEs: 'Diseño de APIs resilientes en .NET y nube con fronteras limpias de servicio y despliegue predecible.',
    problem:
      'Enterprise services often accumulate tight coupling between ingestion endpoints, long-running business logic, and downstream databases—making scaling and safe deployments risky.',
    problemEs:
      'Los servicios empresariales suelen acumular acoplamiento fuerte entre endpoints de entrada, lógica de negocio pesada y bases de datos, dificultando el escalado y los despliegues seguros.',
    decisions: [
      'Enforced explicit API contracts and stateless compute boundaries (.NET / serverless workers) so compute scales horizontally without shared memory state.',
      'Decoupled asynchronous workloads via message queues with idempotent handlers and structured retry guardrails.',
      'Automated build, validation, container packaging, and environment promotion using Docker + GitHub Actions.',
    ],
    decisionsEs: [
      'Contratos de API explícitos y servicios stateless (.NET / workers serverless) para escalar horizontalmente sin estado en memoria compartida.',
      'Desacoplamiento de tareas asíncronas mediante colas de mensajes con manejadores idempotentes y políticas estructuradas de reintento.',
      'Automatización de compilación, pruebas, empaquetado Docker y promoción entre ambientes con GitHub Actions.',
    ],
    outcomes: [
      'Clear operational observability across request and worker lifecycles',
      'Safer incremental rollouts across distributed engineering teams',
      'Clean separation between API contracts, domain logic, and persistence',
    ],
    outcomesEs: [
      'Observabilidad operativa clara en todo el ciclo de vida de peticiones y workers',
      'Despliegues incrementales más seguros en equipos distribuidos',
      'Separación limpia entre contratos de API, lógica de dominio y persistencia',
    ],
    stack: ['.NET', 'AWS Lambda', 'Docker', 'PostgreSQL', 'GitHub Actions'],
    nodes: [
      { tag: '01 · EDGE', name: 'API Gateway', detail: 'Auth, validation & routing', detailEs: 'Auth, validación y ruteo' },
      { tag: '02 · CORE', name: '.NET Services', detail: 'Stateless domain contracts', detailEs: 'Contratos stateless de dominio' },
      { tag: '03 · ASYNC', name: 'Queue & Workers', detail: 'Idempotent background jobs', detailEs: 'Jobs idempotentes asíncronos' },
      { tag: '04 · DATA', name: 'PostgreSQL + Logs', detail: 'Durable state & telemetry', detailEs: 'Estado durable y telemetría' },
    ],
  },
  {
    id: 'rust-sdk-cli',
    tab: 'Rust SDK Tooling',
    tabEs: 'Tooling Rust CLI',
    pattern: 'Zero-Runtime Native CLI & Deterministic Shims',
    patternEs: 'CLI Nativo Sin Runtime y Shims Deterministas',
    adr: 'Compile to a single static Rust binary instead of shell/Node wrappers to guarantee sub-10ms invocation and identical behavior across Windows and Linux.',
    adrEs: 'Compilar a un único binario estático en Rust en lugar de scripts shell/Node para garantizar arranque inmediato y comportamiento idéntico en Windows y Linux.',
    title: 'Deterministic Cross-Platform SDK Version Manager',
    titleEs: 'Gestor Determinista Multiplataforma de SDKs en Rust',
    subtitle: 'Zero-runtime-dependency CLI ergonomics for discovering, isolating, and switching .NET SDK versions.',
    subtitleEs: 'Ergonomía CLI sin dependencias de runtime para descubrir, aislar y alternar versiones del SDK de .NET.',
    problem:
      'Developers working across legacy and modern .NET repositories constantly hit SDK mismatches across OS environments, where shell wrappers are fragile and slow.',
    problemEs:
      'Quienes trabajan con repositorios .NET heredados y modernos enfrentan conflictos constantes de SDK entre sistemas operativos donde los scripts de shell son frágiles y lentos.',
    decisions: [
      'Built as a compiled native Rust binary with strict CLI argument parsing for instantaneous startup and zero runtime prerequisites.',
      'Modeled SDK resolution as a deterministic local catalog paired with atomic switching so project toolchains stay reproducible.',
      'Shipped cross-platform release artifacts via automated GitHub Releases workflows.',
    ],
    decisionsEs: [
      'Implementado como binario nativo compilado en Rust con parseo estricto de argumentos para arranque instantáneo sin prerrequisitos.',
      'Resolución determinista del catálogo local de SDKs con cambio atómico para mantener toolchains reproducibles.',
      'Distribución multiplataforma automatizada mediante pipelines de GitHub Releases.',
    ],
    outcomes: [
      'Single native binary with instant CLI response times',
      'Predictable multi-SDK switching across developer workstations',
      '27+ GitHub stars & versioned open-source releases (v0.4.0)',
    ],
    outcomesEs: [
      'Un único binario nativo con tiempos de respuesta instantáneos',
      'Cambio predecible entre múltiples SDKs en entornos de desarrollo',
      'Más de 27 estrellas en GitHub y releases versionados (v0.4.0)',
    ],
    stack: ['Rust', '.NET SDK', 'CLI Architecture', 'GitHub Releases'],
    repoUrl: 'https://github.com/stescobedo92/dotnet-version-manager',
    repoLabel: 'stescobedo92/dotnet-version-manager',
    nodes: [
      { tag: '01 · CLI', name: 'Command Parser', detail: 'Typed subcommands & flags', detailEs: 'Subcomandos y flags tipados' },
      { tag: '02 · INDEX', name: 'SDK Discovery', detail: 'Remote & local catalog sync', detailEs: 'Catálogo local y remoto' },
      { tag: '03 · SWITCH', name: 'Atomic Resolver', detail: 'Safe path & shim switching', detailEs: 'Cambio atómico de entorno' },
      { tag: '04 · DIST', name: 'Release Binaries', detail: 'Cross-OS static artifacts', detailEs: 'Binarios estáticos multi-OS' },
    ],
  },
  {
    id: 'crypto-pipeline',
    tab: 'Security & Crypto',
    tabEs: 'Seguridad y Cripto',
    pattern: 'Local-First Authenticated Encryption (AEAD)',
    patternEs: 'Cifrado Autenticado Local-First (AEAD)',
    adr: 'Eliminate cloud vault dependencies and plaintext leakage by combining Rust memory ownership with authenticated encryption tags verified before output.',
    adrEs: 'Eliminar dependencias de bóvedas cloud y fugas en texto plano combinando ownership seguro de Rust con tags de integridad verificados antes de emitir salida.',
    title: 'Local Authenticated Cryptography & Secret Utilities',
    titleEs: 'Criptografía Local Autenticada y Utilidades de Secretos',
    subtitle: 'Memory-safe Rust pipelines for asset encryption and high-entropy password workflows without cloud lock-in.',
    subtitleEs: 'Pipelines seguros en memoria con Rust para cifrado de activos y contraseñas de alta entropía sin dependencia cloud.',
    problem:
      'Handling sensitive local assets and credentials often forces a trade-off between heavyweight cloud vaults and ad-hoc scripts that leak plaintext or skip integrity verification.',
    problemEs:
      'Proteger activos y credenciales locales suele obligar a elegir entre bóvedas cloud pesadas o scripts improvisados sin verificación de integridad.',
    decisions: [
      'Leveraged Rust ownership and strict type boundaries in kaps and apppass to minimize accidental buffer exposure in memory.',
      'Paired cryptographically secure randomness and authenticated encryption flows with a minimal, auditable command surface.',
      'Kept execution 100% local-first with zero telemetry and open-source GPL-3.0 transparency.',
    ],
    decisionsEs: [
      'Uso del modelo de ownership y tipado estricto de Rust en kaps y apppass para reducir exposición accidental de buffers en memoria.',
      'Combinación de aleatoriedad criptográficamente segura y cifrado autenticado bajo una superficie CLI mínima y auditable.',
      'Ejecución 100% local-first, sin telemetría y auditable bajo licencia open-source GPL-3.0.',
    ],
    outcomes: [
      'Auditable, compact security tooling with reproducible releases',
      'Strong confidentiality and tamper detection by default',
      'Zero external service dependencies for offline developer workflows',
    ],
    outcomesEs: [
      'Herramientas de seguridad compactas, auditables y con releases reproducibles',
      'Confidencialidad y detección de manipulación por defecto',
      'Cero dependencias externas para flujos offline de ingeniería',
    ],
    stack: ['Rust', 'Cryptography', 'CSPRNG', 'CLI Security', 'GPL-3.0'],
    repoUrl: 'https://github.com/stescobedo92/kaps',
    repoLabel: 'stescobedo92/kaps',
    nodes: [
      { tag: '01 · INPUT', name: 'Local Asset / Policy', detail: 'Files, secrets & length rules', detailEs: 'Archivos, secretos y políticas' },
      { tag: '02 · KEY', name: 'KDF & CSPRNG', detail: 'High-entropy key material', detailEs: 'Material criptográfico seguro' },
      { tag: '03 · ENGINE', name: 'AEAD Cipher Core', detail: 'Memory-safe Rust transform', detailEs: 'Transformación segura en Rust' },
      { tag: '04 · OUTPUT', name: 'Verified Artifact', detail: 'Sealed output + integrity tag', detailEs: 'Salida sellada e integridad' },
    ],
  },
  {
    id: 'cicd-containers',
    tab: 'CI/CD & DevOps',
    tabEs: 'CI/CD y DevOps',
    pattern: 'Immutable Multi-Stage Builds & Automated Releases',
    patternEs: 'Builds Inmutables Multi-Etapa y Releases Automatizados',
    adr: 'Build once into deterministic, minimal container or static artifacts so staging and production execute the exact same byte-verified image.',
    adrEs: 'Compilar una sola vez en artefactos estáticos o contenedores mínimos para garantizar que staging y producción ejecuten exactamente la misma imagen verificada.',
    title: 'Zero-Downtime Container & Multi-Target Release Pipelines',
    titleEs: 'Pipelines de Contenedores y Releases Multi-Destino sin Caídas',
    subtitle: 'Automated quality gates, reproducible Docker images, and multi-target deployments across cloud & GitHub Pages.',
    subtitleEs: 'Controles automáticos de calidad, imágenes Docker reproducibles y despliegues multi-destino en nube y GitHub Pages.',
    problem:
      'Manual deployments and drifting build environments cause silent regressions, slow release cycles, and hard-to-diagnose differences between local machines and production.',
    problemEs:
      'Los despliegues manuales y entornos inconsistentes provocan regresiones silenciosas, ciclos lentos de entrega y diferencias difíciles de depurar entre local y producción.',
    decisions: [
      'Standardized multi-stage Docker builds separating SDK/compiler layers from slim runtime containers.',
      'Automated lint, typecheck, build validation, and artifact publishing in GitHub Actions with concurrency guards and scheduled refreshes.',
      'Parameterized deployment targets cleanly via environment variables so one codebase deploys reliably to Netlify and GitHub Pages.',
    ],
    decisionsEs: [
      'Estandarización de Dockerfiles multi-etapa separando capas de compilación del runtime ligero de producción.',
      'Validación automática de tipos, compilación y publicación en GitHub Actions con control de concurrencia y builds programados.',
      'Parametrización limpia por variables de entorno para desplegar una sola base de código en Netlify y GitHub Pages.',
    ],
    outcomes: [
      'Repeatable, auditable builds triggered cleanly on every PR and push',
      'Smaller container footprint and faster cold-start provisioning',
      'Zero manual deployment steps across production environments',
    ],
    outcomesEs: [
      'Compilaciones repetibles y auditables en cada Pull Request y push',
      'Imágenes más livianas y tiempos más rápidos de arranque',
      'Cero pasos manuales de despliegue hacia entornos productivos',
    ],
    stack: ['GitHub Actions', 'Docker', 'Linux', 'CI/CD', 'Netlify'],
    nodes: [
      { tag: '01 · TRIGGER', name: 'PR / Tag / Cron', detail: 'Branch & release rules', detailEs: 'Reglas de rama y tags' },
      { tag: '02 · VERIFY', name: 'Quality Gates', detail: 'Typecheck, tests & lint', detailEs: 'Tipos, pruebas y lint' },
      { tag: '03 · PACKAGE', name: 'Multi-Stage Build', detail: 'Minimal immutable artifact', detailEs: 'Artefacto inmutable mínimo' },
      { tag: '04 · DEPLOY', name: 'Multi-Target Live', detail: 'Atomic swap & rollback', detailEs: 'Publicación atómica' },
    ],
  },
  {
    id: 'high-throughput-apis',
    tab: 'High-Throughput APIs',
    tabEs: 'APIs Alto Tráfico',
    pattern: 'Resilient Integration Gateway & Guardrail Layer',
    patternEs: 'Gateway de Integración Resiliente con Guardrails',
    adr: 'Wrap third-party and internal integrations behind typed adapters with caching, timeouts, and graceful fallbacks so upstream latency never cascades.',
    adrEs: 'Encapsular integraciones externas tras adaptadores tipados con caché, timeouts y fallbacks controlados para evitar que la latencia se propague en cascada.',
    title: 'Resilient Integration Gateways & Data Pipelines',
    titleEs: 'Gateways de Integración Resilientes y Pipelines de Datos',
    subtitle: 'Protecting high-throughput .NET & Node.js backend flows with pragmatic caching, rate-limit budgets, and fallbacks.',
    subtitleEs: 'Protección de flujos backend de alto tráfico en .NET y Node.js mediante caché pragmática, cuotas y fallbacks.',
    problem:
      'Downstream partner APIs and external rate limits can stall critical user paths or corrupt partial data when integrations lack explicit budgets and recovery paths.',
    problemEs:
      'Las APIs de terceros y límites de cuota pueden bloquear flujos críticos o producir estados parciales si las integraciones carecen de presupuestos y recuperación.',
    decisions: [
      'Isolated external providers behind typed service clients with bounded retries, strict timeouts, and deterministic fallbacks.',
      'Applied layered caching (in-memory deduplication + TTL persistence) to cut redundant upstream calls during traffic bursts.',
      'Validated payload contracts at ingestion boundaries before writing to transactional relational stores.',
    ],
    decisionsEs: [
      'Aislamiento de proveedores externos tras clientes tipados con reintentos acotados, timeouts estrictos y fallbacks deterministas.',
      'Caché por capas (deduplicación en vuelo + persistencia con TTL) para eliminar llamadas redundantes en picos de tráfico.',
      'Validación de contratos de entrada en la frontera antes de persistir en bases de datos transaccionales.',
    ],
    outcomes: [
      'Graceful degradation when upstream dependencies hit rate limits',
      'Consistent response latency under spiky concurrent load',
      'Maintainable adapter boundaries that simplify provider upgrades',
    ],
    outcomesEs: [
      'Degradación elegante cuando dependencias externas alcanzan límites de cuota',
      'Latencia consistente bajo cargas concurrentes variables',
      'Adaptadores mantenibles que simplifican cambios de proveedor',
    ],
    stack: ['.NET', 'Node.js', 'Azure', 'REST APIs', 'PostgreSQL'],
    nodes: [
      { tag: '01 · GUARD', name: 'Typed Boundary', detail: 'Schema & quota checks', detailEs: 'Validación y control de cuota' },
      { tag: '02 · CACHE', name: 'Layered Cache', detail: 'In-flight dedup + TTL', detailEs: 'Deduplicación + TTL' },
      { tag: '03 · ADAPTER', name: 'Resilient Client', detail: 'Timeouts & safe fallback', detailEs: 'Timeouts y fallback seguro' },
      { tag: '04 · STORE', name: 'Transactional DB', detail: 'Consistent data pipeline', detailEs: 'Pipeline transaccional' },
    ],
  },
  {
    id: 'native-editor-dx',
    tab: 'Native & Editor DX',
    tabEs: 'Nativo y DX',
    pattern: 'Cross-Platform OS Abstractions & IDE Tooling',
    patternEs: 'Abstracciones Multi-OS y Herramientas de Editor',
    adr: 'Encapsulate OS-specific native calls (Win32 / Linux DEs) behind thin platform traits while targeting lightweight native toolkits (C++, Go/Fyne, VS Code API).',
    adrEs: 'Encapsular llamadas nativas de sistema operativo (Win32 / Linux) tras interfaces delgadas usando toolkits livianos (C++, Go/Fyne, VS Code API).',
    title: 'Cross-Platform Native Utilities & Developer Experience Tools',
    titleEs: 'Utilidades Nativas Multiplataforma y Herramientas DX',
    subtitle: 'Building fast desktop apps, C++ utilities, and VS Code extensions tailored to everyday developer workflows.',
    subtitleEs: 'Creación de apps de escritorio rápidas, utilidades en C++ y extensiones de VS Code enfocadas en productividad diaria.',
    problem:
      'Small developer utilities frequently ship bloated Electron bundles or hardcode OS assumptions that break between Windows and Linux desktops.',
    problemEs:
      'Muchas utilidades de escritorio empaquetan runtimes pesados o asumen un único sistema operativo, rompiéndose al alternar entre Windows y Linux.',
    decisions: [
      'Abstracted Windows and Linux desktop APIs cleanly in C++ (`wallpaper`) and Go + Fyne (`gui-qrcode-generator`) for lean native executables.',
      'Packaged reusable snippets and authoring workflows directly into VS Code (`vscode-binary-coffee`) to eliminate repetitive boilerplate.',
      'Explored zero-overhead memory ownership patterns across C++ and Rust (`unique_ptr`) to strengthen low-level systems craft.',
    ],
    decisionsEs: [
      'Abstracción limpia de APIs de escritorio de Windows y Linux en C++ (`wallpaper`) y Go + Fyne (`gui-qrcode-generator`).',
      'Empaquetado de snippets y flujos de escritura directamente en VS Code (`vscode-binary-coffee`) para reducir trabajo repetitivo.',
      'Exploración de patrones de ownership en memoria sin sobrecosto entre C++ y Rust (`unique_ptr`).',
    ],
    outcomes: [
      'Lightweight native utilities with minimal memory footprint',
      'Consistent cross-OS developer ergonomics across Windows and Linux',
      'Published VS Code productivity tooling used by technical writers',
    ],
    outcomesEs: [
      'Utilidades nativas livianas con consumo mínimo de memoria',
      'Ergonomía consistente entre entornos Windows y Linux',
      'Herramientas de productividad publicadas para autores técnicos en VS Code',
    ],
    stack: ['C++', 'Go', 'Fyne', 'Rust', 'VS Code API'],
    repoUrl: 'https://github.com/stescobedo92/wallpaper',
    repoLabel: 'stescobedo92/wallpaper',
    nodes: [
      { tag: '01 · UI/CLI', name: 'Thin Interface', detail: 'CLI flags, GUI or Editor', detailEs: 'CLI, GUI o Editor' },
      { tag: '02 · CORE', name: 'Portable Logic', detail: 'OS-agnostic domain code', detailEs: 'Lógica agnóstica de OS' },
      { tag: '03 · HAL', name: 'OS Adapter Layer', detail: 'Win32 & Linux backends', detailEs: 'Backends Win32 y Linux' },
      { tag: '04 · SHIP', name: 'Native Package', detail: 'Lean binary / VSIX ext', detailEs: 'Binario ligero / VSIX' },
    ],
  },
];

// Certification data now lives in `certifications.json` (imported by the
// Certifications component) so it can be maintained independently of code.
