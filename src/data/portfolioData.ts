import {
  ApiEndpoint,
  CertificationItem,
  DomainContext,
  ExperienceItem,
  ProjectItem,
  SkillCategory,
} from '../types';

export const PERSONAL_INFO = {
  name: 'Tushar Suresh Dewalkar',
  shortName: 'TSD',
  brandName: 'TSD · ARCH',
  title: 'Analyst Trainee at Cognizant · Full-Stack & Backend Engineer',
  headlineTag: 'FULL-STACK & BACKEND ENGINEER · MCA ’26',
  tagline:
    'Engineering reliable web platforms, RESTful backend systems & automated media pipelines.',
  bioSummary:
    'Software Engineer (MCA ’26) currently working as an Analyst Trainee in Cognizant’s ADM unit in Pune, with hands-on engineering depth across Java, Spring Boot, TypeScript, Next.js, PostgreSQL, and FFmpeg automation.',
  mcaHighlight:
    'Focused on defensive architecture, resilient background queues, and production-grade user experiences.',
  email: 'tushardewalkar1234@gmail.com',
  location: 'Pune, Maharashtra, India',
  remoteAvailability: 'Pune, India · Open to Software Engineering Roles',
  degree: 'Master of Computer Applications (MCA ’26)',
  github: 'https://github.com/Tushar-Dewalkar',
  linkedin: 'https://www.linkedin.com/in/tushar-dewalkar/',
  featuredApp: 'https://faceless-shorts-studio-rose.vercel.app',
};

export const FOCUS_AREAS = [
  {
    icon: 'dns',
    title: 'Full-Stack & Backend Systems',
    description:
      'Building end-to-end web platforms across Java/Spring Boot and TypeScript/Next.js with clean modular boundaries.',
  },
  {
    icon: 'api',
    title: 'Resilient Queues & REST APIs',
    description:
      'Designing atomic PostgreSQL job queues (SKIP LOCKED), idempotent REST endpoints, and SSRF-safe integrations.',
  },
  {
    icon: 'database',
    title: 'Relational Persistence',
    description:
      'Modeling normalized schemas, transactions, and query optimization with PostgreSQL, MySQL, JPA/Hibernate, and Supabase.',
  },
  {
    icon: 'code_blocks',
    title: 'Automated Media & AI Pipelines',
    description:
      'Orchestrating local TTS/STT workers, headless Chrome 2D/3D rendering, and automated FFmpeg loudness & frame QA.',
  },
  {
    icon: 'security',
    title: 'Defensive Engineering',
    description:
      'Applying constant-time auth, RBAC/JWT security, IP filtering, redirect re-validation, and strict input boundaries.',
  },
  {
    icon: 'account_tree',
    title: 'Cloud Foundations (Azure & AWS)',
    description:
      'Actively building foundational cloud deployment, storage, and serverless hosting workflows across Azure, AWS, and Vercel.',
  },
];

export const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Scope & Threat Model',
    description: 'Map data flow, edge cases, and security boundaries before writing endpoints.',
  },
  {
    step: '02',
    title: 'Schema & Contract',
    description: 'Design relational tables, atomic state transitions, and typed API contracts.',
  },
  {
    step: '03',
    title: 'Build & Instrument',
    description: 'Implement modular services with per-stage telemetry, retries, and clean UI.',
  },
  {
    step: '04',
    title: 'Gate & Verify',
    description: 'Validate outputs with automated tests, typechecks, and objective quality gates.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Full-Stack & Web Platforms',
    description: 'Type-safe modern web apps paired with clean interactive UIs and SSR.',
    icon: 'code_blocks',
    skills: [
      'TypeScript',
      'Next.js 16',
      'React 19',
      'JavaScript',
      'Tailwind CSS',
      'HTML5 & CSS3',
      'Node.js',
    ],
    span: 'col-8',
  },
  {
    title: 'Core Languages',
    icon: 'memory',
    skills: ['Java', 'TypeScript', 'SQL', 'Python', 'JavaScript'],
    span: 'col-4',
  },
  {
    title: 'Backend, Queues & Data',
    description: 'REST APIs, relational persistence, and crash-resilient async execution.',
    icon: 'dns',
    skills: [
      'Spring Boot',
      'Spring MVC',
      'Hibernate / JPA',
      'Spring Security & JWT',
      'PostgreSQL (SKIP LOCKED)',
      'MySQL',
      'Supabase Storage',
      'RESTful APIs',
    ],
    span: 'col-6',
  },
  {
    title: 'Cloud, Media & Tooling',
    description: 'Production deployment, media verification, and cloud fundamentals.',
    icon: 'database',
    skills: [
      'FFmpeg & Audio/Video QA',
      'Vercel',
      'Git & GitHub',
      'Microsoft Azure (Foundations)',
      'AWS (Foundations)',
      'Maven',
      'Postman',
    ],
    span: 'col-6',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'cognizant-adm',
    role: 'Analyst Trainee',
    organization: 'Cognizant (ADM Unit)',
    location: 'Pune, Maharashtra, India · On-site',
    period: 'Sep 2026 – Present',
    type: 'work',
    points: [
      'Part of Cognizant’s Application Development & Maintenance (ADM) unit, focused on enterprise application stability, issue analysis, and resolution.',
      'Driving structured troubleshooting, documentation, and cross-team coordination to maintain reliable production workflows and SLA compliance.',
    ],
    tags: ['ADM Operations', 'Troubleshooting', 'Production Stability', 'Enterprise Workflows'],
  },
  {
    id: 'cyber-success-intern',
    role: 'Java Developer Intern',
    organization: 'Cyber Success — Technology Training',
    location: 'Pune, Maharashtra, India · On-site',
    period: 'Jan 2026 – Jun 2026',
    type: 'work',
    points: [
      'Designed and developed backend web modules using Java, Spring Boot, Spring MVC, Hibernate, and relational databases (MySQL / PostgreSQL).',
      'Built ShopKart, a full-stack e-commerce platform supporting authentication, product catalog, cart workflows, and order management with React.js and REST APIs.',
      'Practiced Maven builds, OOP design patterns, and clean layered MVC architecture across code reviews.',
    ],
    tags: ['Java', 'Spring Boot', 'Spring MVC', 'Hibernate', 'React.js', 'PostgreSQL'],
  },
  {
    id: 'internpe-intern',
    role: 'Web Development Intern',
    organization: 'InternPe',
    location: 'Nagpur · Remote',
    period: 'Aug 2023 – Sep 2023',
    type: 'work',
    points: [
      'Completed hands-on frontend engineering tasks using HTML5, CSS3, and JavaScript, focusing on responsive layouts and interactive UI components.',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 'technohacks-intern',
    role: 'Cybersecurity Intern',
    organization: 'TechnoHacks EduTech',
    location: 'India · Remote',
    period: 'Jul 2023 – Aug 2023',
    type: 'work',
    points: [
      'Completed introductory security labs covering Kali Linux setup, passive reconnaissance (Maltego), and HTTP packet inspection with Wireshark.',
    ],
    tags: ['Kali Linux', 'Wireshark', 'Security Fundamentals'],
  },
  {
    id: 'mca-degree',
    role: 'Master of Computer Applications (MCA)',
    organization: 'Maharashtra Institute of Technology (MIT), Aurangabad',
    location: 'Aurangabad, India',
    period: 'Sep 2024 – May 2026',
    type: 'education',
    grade: 'Grade A',
    description:
      'Postgraduate degree in Computer Applications covering software architecture, cloud computing, database systems, and full-stack development.',
  },
  {
    id: 'bca-degree',
    role: 'Bachelor of Computer Applications (BCA)',
    organization: 'Rashtrasant Tukadoji Maharaj Nagpur University (RTMNU)',
    location: 'Nagpur, India',
    period: '2021 – 2024',
    type: 'education',
    grade: 'Grade A',
    description:
      'Undergraduate foundation in C, C++, Java, relational databases, and web application development.',
  },
];

export const HERO_SPECIALTIES = [
  'RESTful Java & Spring Boot Systems',
  'Next.js 16 & TypeScript Platforms',
  'PostgreSQL SKIP LOCKED Queues',
  'Automated FFmpeg & AI Media Pipelines',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'faceless-shorts-studio',
    category: 'fullstack',
    badge: 'FLAGSHIP · 2026',
    stackSummary: 'NEXT.JS 16 · POSTGRESQL · FFMPEG QA',
    title: 'Faceless Shorts Studio',
    subtitle: 'Autonomous URL-to-Video Engine ($0 API Cost)',
    description:
      'End-to-end platform that converts articles, changelogs, docs, or topics into narrated, word-synced 1080×1920 vertical videos with automated FFmpeg quality verification.',
    highlights: [
      'Public showcase + client-side URL-to-Script Beat Previewer',
      'SSRF-guarded URL extractor (DNS IP filtering, redirect checks, timeouts)',
      'PostgreSQL FOR UPDATE SKIP LOCKED atomic queue, 3× retry & cancel',
      'Automated FFmpeg QA Gate (LUFS, peak, silence, black/freeze frames + 4×2 sheet)',
    ],
    tags: ['Next.js 16', 'TypeScript', 'PostgreSQL', 'Supabase', 'Kokoro + Whisper', 'FFmpeg'],
    featured: true,
    liveUrl: 'https://faceless-shorts-studio-rose.vercel.app',
    githubUrl: 'https://github.com/Tushar-Dewalkar/faceless-shorts',
    imageUrl: '/images/faceless-shorts.png',
    imageAlt: 'Faceless Shorts Studio live showcase and telemetry dashboard',
    displayHost: 'faceless-shorts-studio-rose.vercel.app',
  },
  {
    id: 'lumina-crm',
    category: 'fullstack',
    badge: 'FEATURED · 2026',
    stackSummary: 'TYPESCRIPT · GEMINI API · VERCEL',
    title: 'Lumina CRM',
    subtitle: 'Smart CRM & AI Proposal Generator for Freelancers',
    description:
      'Modern freelance client workspace featuring structured pipeline tracking, client databases, and automated proposal document generation powered by the Gemini API.',
    highlights: [
      'Interactive deal pipeline and revenue forecasting dashboard',
      'Automated AI-assisted proposal drafting via Gemini API',
      'Type-safe TypeScript architecture with sandbox demo login',
    ],
    tags: ['TypeScript', 'React', 'Gemini API', 'CRM Pipeline', 'Vercel'],
    featured: true,
    liveUrl: 'https://lumina-crm-nine.vercel.app',
    githubUrl: 'https://github.com/Tushar-Dewalkar/lumina-crm',
    imageUrl: '/images/lumina-crm.png',
    imageAlt: 'Lumina CRM live pipeline analytics and proposal workspace',
    displayHost: 'lumina-crm-nine.vercel.app',
  },
  {
    id: 'shopkart',
    category: 'backend',
    badge: 'BACKEND CASE STUDY · 2026',
    stackSummary: 'JAVA · SPRING BOOT · REACT · POSTGRESQL',
    title: 'ShopKart',
    subtitle: 'Full-Stack E-Commerce & Service Booking Architecture',
    description:
      'Layered e-commerce platform enabling product discovery, cart workflows, offer calculation, and order processing with Spring Security and relational persistence.',
    highlights: [
      'RESTful Spring Boot controllers & layered service architecture',
      'JWT-secured authentication & role-based access control',
      'Relational MySQL / PostgreSQL schema with JPA & Hibernate',
      'Interactive API simulator & architecture blueprint included',
    ],
    tags: ['Java', 'Spring Boot', 'Hibernate', 'React.js', 'PostgreSQL', 'REST API'],
    caseStudySection: 'shopkart-study',
    githubUrl: 'https://github.com/Tushar-Dewalkar',
    imageUrl: '/images/shopkart.png',
    imageAlt: 'ShopKart multi-tier Spring Boot and React architecture blueprint',
    displayHost: 'shopkart.local / case-study',
  },
  {
    id: 'ecommerce-web',
    category: 'frontend',
    badge: 'FULL-STACK · 2026',
    stackSummary: 'NEXT.JS 16 · TYPESCRIPT · FULL-STACK',
    title: 'Beats E-Commerce Storefront',
    subtitle: 'Full-Stack Audio Storefront with Cart, Auth & Admin Console',
    description:
      'Production-ready Next.js 16 storefront featuring multi-category audio gear, persistent shopping bag, promo discount engine, customer checkout & order tracking, and a role-gated admin inventory console.',
    highlights: [
      'Dynamic product catalog with category filtering, search, sorting & finish swatches',
      'Client authentication (`scrypt` + HMAC session cookies) & live order tracking',
      'Role-gated `/admin` portal with product CRUD and live order status updates',
    ],
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Admin CRM'],
    liveUrl: 'https://beats-audio-store.vercel.app',
    caseStudySection: 'ecommerce-study',
    githubUrl: 'https://github.com/Tushar-Dewalkar/Beats-Headphones-Webpage',
    imageUrl: '/images/beats-headphones.png',
    imageAlt: 'Beats Audio full-stack dark storefront',
    displayHost: 'beats-audio-store.vercel.app',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-ai-tools',
    title: 'AI Tools Workshop',
    issuer: 'Be10x',
    issued: 'Aug 2026',
    description:
      'Practical application of AI productivity, workplace automation, and workflow optimization across engineering tasks.',
    tags: ['AI Workflows', 'Automation'],
    status: 'VERIFIED',
    credentialUrl: 'https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd09971679073',
    icon: 'memory',
    span: 'col-6',
  },
  {
    id: 'cert-java',
    title: 'Introduction to Java',
    issuer: 'Sololearn',
    issued: 'Nov 2024',
    description:
      'Core Java syntax, Object-Oriented Programming (OOP), exception handling, and structured application design.',
    tags: ['Java', 'OOP'],
    status: 'VERIFIED',
    icon: 'code_blocks',
    span: 'col-6',
  },
  {
    id: 'cert-ts',
    title: 'Introduction to TypeScript',
    issuer: 'EC-Council',
    issued: 'Aug 2023',
    description:
      'Static typing, interfaces, generics, and type-safe frontend/backend application patterns.',
    tags: ['TypeScript', 'Type Safety'],
    credentialUrl:
      'https://codered.eccouncil.org/certificate/fb3ab226-7ca8-4771-9dc0-606cbcc38ef5',
    icon: 'code_blocks',
    span: 'col-4',
  },
  {
    id: 'cert-powerbi',
    title: '30 Days Power BI Micro Course',
    issuer: 'SkillCourse',
    issued: 'Jul 2026',
    description:
      'Transforming operational datasets into structured reports and visual dashboards using Power Query.',
    tags: ['Power BI', 'Data Visualization'],
    icon: 'bar_chart',
    span: 'col-4',
  },
  {
    id: 'cert-ds',
    title: 'Data Science Foundations',
    issuer: 'Great Learning',
    issued: 'Jun 2023',
    description:
      'Foundational data management, exploratory analysis, and analytical problem-solving workflows.',
    tags: ['Data Management', 'Analytics'],
    credentialUrl: 'https://olympus.mygreatlearning.com/courses/13680/certificate',
    icon: 'terminal',
    span: 'col-4',
  },
];

export const SHOPKART_DATA = {
  title: 'ShopKart',
  subtitle: 'Full-Stack E-Commerce & Service Booking Platform',
  tagline:
    'Multi-module commerce and booking system built with Spring Boot, Hibernate/JPA, React.js, and relational database persistence.',
  domainContexts: [
    {
      title: 'User Management',
      description: 'Profile handling, role-based access control, and customer preference tracking.',
      icon: 'manage_accounts',
    },
    {
      title: 'Shop Management',
      description: 'Vendor onboarding, service catalog management, and availability scheduling.',
      icon: 'storefront',
    },
    {
      title: 'Category System',
      description: 'Hierarchical taxonomy for product and service classification.',
      icon: 'category',
    },
    {
      title: 'Offer Engine',
      description: 'Dynamic pricing, discount rules, and promotional campaign validation.',
      icon: 'local_offer',
    },
    {
      title: 'Cart & Order',
      description: 'Transactional checkout flow and lifecycle state transitions.',
      icon: 'shopping_cart',
    },
    {
      title: 'Authentication',
      description: 'Stateless JWT session management and password hashing.',
      icon: 'security',
    },
  ] as DomainContext[],
  apiEndpoints: [
    {
      method: 'GET',
      path: '/api/v1/shops',
      description: 'Retrieve paginated list of active service provider shops with filtering.',
      sampleResponse: JSON.stringify(
        {
          status: 200,
          data: [
            { id: 'shp_101', name: 'AutoCare Express', category: 'Automotive', status: 'OPEN' },
            { id: 'shp_102', name: 'TechCare Studio', category: 'Electronics', status: 'OPEN' },
          ],
        },
        null,
        2,
      ),
    },
    {
      method: 'POST',
      path: '/api/v1/orders/checkout',
      description: 'Process transactional order reservation with validation and total calculation.',
      sampleResponse: JSON.stringify(
        {
          statusCode: 201,
          message: 'Order reserved successfully',
          orderId: 'ORD_2026_8849',
          orderStatus: 'CONFIRMED',
        },
        null,
        2,
      ),
    },
    {
      method: 'GET',
      path: '/api/v1/categories/{id}/services',
      description: 'Fetch catalog offerings attached to a specific category root.',
      sampleResponse: JSON.stringify(
        {
          categoryId: 'cat_09',
          categoryName: 'Electronics Repair',
          services: [
            { serviceId: 'srv_301', title: 'Diagnostics & Hardware Check', basePrice: 499 },
            { serviceId: 'srv_302', title: 'Audio Driver Calibration', basePrice: 349 },
          ],
        },
        null,
        2,
      ),
    },
  ] as ApiEndpoint[],
  contributions: [
    'Implemented RESTful backend modules using Java, Spring Boot, and Spring MVC with clear controller/service/repository boundaries.',
    'Structured relational tables and JPA/Hibernate mappings across users, products, carts, and orders.',
    'Integrated authentication workflows and React.js storefront views for end-to-end order placement.',
  ],
  architectureLayers: [
    {
      name: 'Client / React Storefront',
      desc: 'Responsive storefront views consuming typed JSON REST endpoints',
    },
    {
      name: 'Controller Layer',
      desc: 'UserController, ProductController, CartController, OrderController',
    },
    {
      name: 'Service / Business Logic',
      desc: 'UserService, CatalogService, OrderService, OfferEngine',
    },
    {
      name: 'Repository & JPA / Hibernate',
      desc: 'Spring Data JPA repositories managing object-relational persistence',
    },
    {
      name: 'MySQL / PostgreSQL Database',
      desc: 'Normalized relational schema with foreign-key constraints and indexes',
    },
  ],
};

export const ECOMMERCE_DATA = {
  title: 'Beats E-Commerce Storefront',
  subtitle: 'Full-Stack Audio Storefront with Auth, Checkout & Admin',
  tagline:
    'A full-stack Next.js 16 e-commerce flagship with live category filtering, persistent bag, promo codes, customer accounts, order tracking, and admin catalog management.',
  tags: ['Next.js 16', 'TypeScript', 'Full-Stack'],
  liveUrl: 'https://beats-audio-store.vercel.app',
  githubUrl: 'https://github.com/Tushar-Dewalkar/Beats-Headphones-Webpage',
  overview:
    'Rebuilt from a static landing page into a full-stack storefront with server-backed API routes, HMAC-signed session cookies, atomic stock decrementing during checkout, and a dedicated `/admin` portal.',
  features: [
    'Multi-category product showcase with live search, sorting, color swatches & specs modal',
    'Persistent bag drawer with promo code evaluation (`BEATS10`, `BOAT15`, `VIP20`)',
    'Client order history & role-gated `/admin` catalog CRUD + order fulfillment dashboard',
  ],
  cssSnippet: `.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  padding: 2rem 0;
}`,
  jsSnippet: `const updateCart = (productId, quantity) => {
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.quantity += quantity;
    if (item.quantity <= 0) {
      cart = cart.filter(i => i.id !== productId);
    }
  } else if (quantity > 0) {
    cart.push({ id: productId, quantity });
  }
  renderCartUI();
};`,
};
