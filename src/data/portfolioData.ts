import { DomainContext, ApiEndpoint, CertificationItem, ExperienceItem, SkillCategory } from '../types';

export const PERSONAL_INFO = {
  name: 'Tushar Suresh Dewalkar',
  shortName: 'TSD.',
  brandName: 'JAVA_ARCH',
  title: 'Java Developer & Backend Engineer',
  tagline: 'Building reliable backend systems with Java & Spring Boot.',
  bioSummary: 'I build REST APIs, backend modules and database-driven applications with Java, Spring Boot, SQL and modern development tools.',
  mcaHighlight: 'MCA graduate with an 8.8/10 CGPA and hands-on experience developing backend functionality for the ShopKart service booking platform.',
  email: 'tushardewalkar08102002@gmail.com',
  location: 'Pune, India',
  remoteAvailability: 'Remote operations global',
  cgpa: '8.8/10',
  degree: 'Master of Computer Applications (MCA)',
  github: 'https://github.com/Tushar-Dewalkar',
  linkedin: 'https://linkedin.com/in/tushardewalkar',
  stackoverflow: 'https://stackoverflow.com',
  twitter: 'https://twitter.com',
};

export const FOCUS_AREAS = [
  {
    icon: 'dns',
    title: 'Backend Development',
    description: 'Architecting robust server-side logic and core application functionality using Java ecosystems.',
  },
  {
    icon: 'api',
    title: 'REST API Development',
    description: 'Designing and implementing scalable, stateless APIs for seamless client-server communication.',
  },
  {
    icon: 'database',
    title: 'Database-driven Applications',
    description: 'Structuring data models and managing persistent storage utilizing JPA/Hibernate and MySQL.',
  },
  {
    icon: 'code_blocks',
    title: 'OOP Principles',
    description: 'Applying Object-Oriented Programming to create modular, maintainable, and reusable codebase.',
  },
  {
    icon: 'security',
    title: 'Authentication & Security',
    description: 'Implementing secure access controls and data protection mechanisms within applications.',
  },
  {
    icon: 'account_tree',
    title: 'App Architecture',
    description: 'Structuring software systems utilizing MVC patterns for clear separation of concerns.',
  },
];

export const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Understand',
    description: 'Analyzing requirements and defining technical scope before writing code.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Architecting database schemas and API endpoints mapping to MVC.',
  },
  {
    step: '03',
    title: 'Develop',
    description: 'Implementing logic using Java and Spring Boot with JPA/Hibernate.',
  },
  {
    step: '04',
    title: 'Test & Refine',
    description: 'Ensuring API reliability, debugging, and optimizing query performance.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Java Foundations',
    description: 'Deep understanding of core JVM mechanics and object-oriented principles.',
    icon: 'memory',
    skills: ['OOP Principles', 'Collections Framework', 'Multithreading', 'Concurrency', 'JVM Tuning', 'Exception Handling', 'Streams API'],
    span: 'col-8',
  },
  {
    title: 'Languages',
    icon: 'code_blocks',
    skills: ['Java 17+', 'SQL', 'Python', 'TypeScript', 'HTML5/CSS3'],
    span: 'col-4',
  },
  {
    title: 'Backend Architecture',
    description: 'Designing resilient APIs and microservices.',
    icon: 'dns',
    skills: ['Spring Boot', 'RESTful APIs', 'JPA / Hibernate', 'Spring Security', 'MVC Pattern', 'JWT Authentication', 'Microservices'],
    span: 'col-6',
  },
  {
    title: 'Databases & Dev Tools',
    icon: 'database',
    skills: ['MySQL', 'PostgreSQL', 'Redis', 'Git & GitHub', 'Postman', 'Docker', 'Maven', 'Gradle', 'IntelliJ IDEA'],
    span: 'col-6',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'shopkart-intern',
    role: 'Java Developer Intern',
    organization: 'ShopKart E-Commerce Platform',
    period: 'Jan 2026 – Present',
    type: 'work',
    points: [
      'Engineered robust RESTful CRUD APIs to manage core e-commerce functionalities including user profiles, product catalogs, and order processing workflows.',
      'Implemented comprehensive role-based authentication and authorization mechanisms utilizing Spring Security, ensuring stringent data access controls.',
      'Architected and optimized complex database schemas using JPA/Hibernate paired with MySQL, improving query performance by 25% across high-traffic endpoints.',
    ],
    tags: ['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'REST API'],
  },
  {
    id: 'mca-degree',
    role: 'Master of Computer Applications',
    organization: 'MIT (Maharashtra Institute of Technology)',
    period: '2023 – 2025',
    type: 'education',
    cgpa: '8.8/10',
    description: 'Advanced coursework in distributed systems, advanced database management, and enterprise software architecture.',
  },
  {
    id: 'bca-degree',
    role: 'Bachelor of Computer Applications',
    organization: 'Mathuradas Mohota College of Science',
    period: '2020 – 2023',
    type: 'education',
    description: 'Foundational studies in programming paradigms, data structures, and fundamental web technologies.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-java',
    title: 'Introduction to Java',
    description: 'Comprehensive foundation in enterprise-grade Java development, emphasizing robust architectural patterns.',
    tags: ['Core Java', 'OOP', 'JDBC'],
    status: 'ACTIVE',
    icon: 'code_blocks',
    iconColor: '#89ceff',
    span: 'col-8',
  },
  {
    id: 'cert-python',
    title: 'Basics of Python',
    description: 'Scripting and automation fundamentals for diverse technical environments.',
    tags: ['Python Programming', 'Automation'],
    icon: 'terminal',
    iconColor: '#d0bcff',
    span: 'col-4',
  },
  {
    id: 'cert-ai',
    title: 'AI Tools Workshop',
    description: 'Practical application of artificial intelligence to streamline engineering workflows and enhance productivity.',
    tags: ['AI Workflow Optimization', 'Workplace Automation'],
    icon: 'memory',
    iconColor: '#0ea5e9',
    span: 'col-6',
  },
  {
    id: 'cert-powerbi',
    title: 'Power BI Micro Course',
    description: 'Transforming complex datasets into actionable visual insights for technical reporting.',
    tags: ['Data Visualization', 'Power Query', 'Data Analysis'],
    icon: 'bar_chart',
    iconColor: '#8B5CF6',
    span: 'col-6',
  },
];

export const SHOPKART_DATA = {
  title: 'ShopKart',
  subtitle: 'Service Booking Platform Architecture',
  tagline: 'Multi-tenant service booking platform with Spring Boot backend, relational persistence, and role-based access security.',
  imageHero: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCg0F8qLJQsoTnUjajSqaroxIF3mOGJcHDa0DWGFlNBNm6ZDhTkbEF87DP7U9X_wRHYjJvh6gweG58I-bjPGuXpWNrJ6i-RfeslNstAKc1cUpwdpuJHpjHmWNvG3EDUwI1fJn04N8s1ShURyfSwx8c8qHFhsrk6MDmXoGLCeM6Yy10SLyrW8wYk5KQHz5GeHbS_4pouQLKKdOGEPRGTsm6ApmM2DrMs-317s1dSibeRTC6C0rHx-w7c',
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
      description: 'Hierarchical taxonomy for service classification and discovery.',
      icon: 'category',
    },
    {
      title: 'Offer Engine',
      description: 'Dynamic pricing, discount logic, and promotional campaign execution.',
      icon: 'local_offer',
    },
    {
      title: 'Cart & Order',
      description: 'Transactional booking flow, state machine for order lifecycle.',
      icon: 'shopping_cart',
    },
    {
      title: 'Authentication',
      description: 'Secure JWT-based session management and token lifecycle.',
      icon: 'security',
    },
  ] as DomainContext[],
  apiEndpoints: [
    {
      method: 'GET',
      path: '/api/v1/shops',
      description: 'Retrieve paginated list of active verified service provider shops with filtering.',
      sampleResponse: JSON.stringify({
        status: 200,
        data: [
          { id: 'shp_101', name: 'AutoCare Express', category: 'Automotive', rating: 4.8, status: 'OPEN' },
          { id: 'shp_102', name: 'Elite Spa & Wellness', category: 'Personal Care', rating: 4.9, status: 'OPEN' }
        ]
      }, null, 2)
    },
    {
      method: 'POST',
      path: '/api/v1/orders/checkout',
      description: 'Process transactional reservation with slot validation and invoice dispatch.',
      sampleResponse: JSON.stringify({
        statusCode: 201,
        message: 'Order reserved successfully',
        orderId: 'ORD_2026_8849',
        totalAmount: 149.00,
        currency: 'USD',
        orderStatus: 'CONFIRMED'
      }, null, 2)
    },
    {
      method: 'GET',
      path: '/api/v1/categories/{id}/services',
      description: 'Fetch all verified service tiers attached to a specific taxonomy root.',
      sampleResponse: JSON.stringify({
        categoryId: 'cat_09',
        categoryName: 'Electronics Repair',
        servicesCount: 14,
        services: [
          { serviceId: 'srv_301', title: 'Laptop Motherboard Diagnostics', basePrice: 45.00 },
          { serviceId: 'srv_302', title: 'Audio Headphone Driver Recalibration', basePrice: 30.00 }
        ]
      }, null, 2)
    },
  ] as ApiEndpoint[],
  contributions: [
    'Architected and implemented the core RESTful APIs using Spring Boot, ensuring scalable and maintainable service boundaries.',
    'Designed the relational database schema in MySQL, optimizing queries for complex search operations across categories and locations.',
    'Integrated JWT-based authentication to secure endpoints and manage user sessions across the platform.',
    'Developed the Offer Engine logic, handling dynamic discount applications during the checkout process.'
  ],
  architectureLayers: [
    { name: 'Client / Frontend', desc: 'Mobile App, Responsive Web, Desktop Clients with unified JSON contract' },
    { name: 'REST API Layer', desc: 'API Gateway & Reverse Proxy, SSL Termination & Load Balancer' },
    { name: 'Controller Layer', desc: 'UserController, ProductController, OrderController, PaymentController' },
    { name: 'Service / Business Logic', desc: 'UserService, ProductService, OrderService, PaymentService, OfferEngine' },
    { name: 'Repository Layer', desc: 'UserRepository, ProductRepository, OrderRepository (Spring Data JPA)' },
    { name: 'JPA / Hibernate', desc: 'Object-Relational Mapping with connection pooling and 2nd-level caching' },
    { name: 'MySQL Database', desc: 'Primary Master DB with Read Replicas for scalable high-throughput queries' }
  ]
};

export const ECOMMERCE_DATA = {
  title: 'E-Commerce Web Application',
  subtitle: 'A responsive e-commerce platform with vanilla architecture',
  tagline: 'A responsive e-commerce website with product listings, cart and checkout functionality. Designed with a modern aesthetic to showcase seamless user interactions and robust frontend architecture.',
  tags: ['HTML5', 'CSS3', 'JavaScript'],
  githubUrl: 'https://github.com/Tushar-Dewalkar/Beats_Headphones_Webpage',
  heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFL_vY7nnzz00M0hujYnlrwpReakiwJqiNuRw1kpJnHzS90kkiYRdbS5tWRmMdxwu1jwe5mGVnErvmPsXaIkzHFcysGjDv3lB6Wi74_Eqng2jazPHz_Gdyfo4PQUpE8KC0MQZYX5s4R5P2x1BnkbDrWGXoGPCGv7Ylfqxg0KvlqfYyU82ZamwzGWFPFr65QAraLhI7EJPSx2XlM86Vb6PDbXUaoyIM572fzCldJ7ji3DFZDh5FGmJV',
  overview: 'This project served as a comprehensive exercise in building a robust, interactive frontend for an e-commerce platform. The primary goal was to construct a fluid, engaging user experience without relying on heavy frameworks, demonstrating a deep understanding of core web technologies. The architecture prioritizes performance, accessibility, and a seamless transition between product discovery and the checkout flow.',
  features: [
    'Responsive Product Grid with adaptive multi-column layouts',
    'Interactive Cart drawer with real-time total and quantity management',
    'Smooth modal transitions and product quick-view previewing',
    'Optimized asset loading and clean semantic HTML DOM tree',
    'Vanilla state dispatching separating logic from UI rendering'
  ],
  cssSnippet: `.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-gutter);
  padding: var(--spacing-section);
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
};`
};
