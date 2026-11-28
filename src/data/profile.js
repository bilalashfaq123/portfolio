// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: 'Muhammad Bilal Ashfaq',
  shortName: 'M. Bilal',
  firstName: 'Bilal',
  role: 'Senior Software Engineer · C++',
  email: 'mbilalashfaq22@gmail.com',
  phone: '+92 316 2162334',
  phoneHref: 'tel:+923162162334',
  website: 'https://muhammadbilalashfaq.online',
  linkedin: 'https://www.linkedin.com/in/muhammadbilalashfaq/',
  github: '', // add your GitHub URL here to show GitHub links
  resume: 'Muhammad-Bilal-Ashfaq-Resume.pdf',
  location: 'Pakistan',
  availability: 'OPEN TO OPPORTUNITIES',
}

export const toolkit = [
  'C++17/20',
  'Node.js N-API',
  'TypeScript',
  'React',
  'Linux',
  'Redis Streams',
  'ISO 8583',
  'Oracle',
  'PostgreSQL',
  'Kubernetes',
  'Prometheus',
]

export const systemCategories = ['All systems', 'Payments', 'Platform', 'Reliability', 'Security & data']

export const systems = [
  {
    category: 'Platform',
    visual: 'bridge',
    title: 'C++ that JavaScript can call.',
    question: 'How do you reuse a C++ core from a Node.js API without rewriting it?',
    text: 'Wrote Node.js native addons with N-API that expose C++ code to JavaScript, so the B2B and B2C banking APIs could run on Node while the C++ core stayed in place.',
    method: 'N-API native addons · C++ / JS interop',
    tags: ['C++', 'Node.js', 'N-API', 'JavaScript'],
    org: 'TPS Worldwide · 2021',
  },
  {
    category: 'Payments',
    visual: 'stream',
    title: 'A payment pipeline that keeps up.',
    question: 'How do you process 200+ transactions a second without dropping one?',
    text: 'Architected a real-time payment system on Redis Streams, with multithreaded C++ consumers working through consumer groups so every message is acknowledged exactly when it is done.',
    method: 'Redis Streams · Multithreaded consumers',
    tags: ['C++17', 'Redis Streams', 'Multithreading', 'Linux'],
    org: 'TPS Worldwide · 2023 – 2024',
  },
  {
    category: 'Reliability',
    visual: 'bluegreen',
    title: 'Upgrades that lose nothing.',
    question: 'Why did ~1% of transactions vanish every upgrade cycle?',
    text: 'Introduced Blue-Green nodes, first in SOKIN Money and then in IRIS5, so traffic moves to the new version only when it is ready. The transactions that used to be lost during each upgrade are now captured.',
    method: 'Blue-Green deployment · Zero-loss cutover',
    tags: ['Blue-Green', 'Kubernetes', 'Microservices'],
    org: 'TPS Worldwide · 2023 – 2024',
  },
  {
    category: 'Reliability',
    visual: 'monitor',
    title: 'Seeing incidents before customers do.',
    question: 'What is the system doing when nobody is looking?',
    text: 'Integrated Prometheus monitoring and made core-dump analysis with GDB part of the routine. Production incidents dropped by 30%.',
    method: 'Observability · Post-mortem debugging',
    tags: ['Prometheus', 'Grafana', 'GDB', 'Core dumps'],
    org: 'TPS Worldwide · 2023 – 2024',
  },
  {
    category: 'Payments',
    visual: 'raast',
    title: 'Instant payments, bank to bank.',
    question: 'How do banks plug into Pakistan’s real-time payment rail?',
    text: 'Developed Central Authentication Service (CAS) APIs that let banks integrate with RAAST to process real-time payments.',
    method: 'API design · Real-time settlement',
    tags: ['C++', 'RAAST', 'ISO 20022', 'REST'],
    org: 'TPS Worldwide · 2021 – 2022',
  },
  {
    category: 'Security & data',
    visual: 'wallet',
    title: 'Databases that ask for a certificate.',
    question: 'Can we remove passwords from the database login path?',
    text: 'Hardened Oracle DB access with certificate-based authentication through Oracle Wallets, cutting down unauthorized access attempts.',
    method: 'Oracle Wallets · Certificate auth',
    tags: ['Oracle', 'PKI', 'Compliance'],
    org: 'TPS Worldwide · 2021 – 2022',
  },
  {
    category: 'Security & data',
    visual: 'pool',
    title: 'Enterprise payments on a smaller budget.',
    question: 'Can the platform run for customers who can’t afford Oracle?',
    text: 'Implemented a PostgreSQL connection manager so the platform could serve lower-cost deployments, bringing new customers to TPS.',
    method: 'Connection pooling · Database portability',
    tags: ['C++', 'PostgreSQL', 'libpq'],
    org: 'TPS Worldwide · 2021 – 2022',
  },
]

export const skills = [
  {
    icon: 'cpu',
    title: 'Core engineering',
    text: 'C++17/20 · Boost · STL · Multithreading · Socket programming · Linux system programming',
  },
  {
    icon: 'code',
    title: 'C++ ↔ JavaScript & web',
    text: 'Node.js native addons (N-API / node-addon-api) · TypeScript · React',
  },
  {
    icon: 'card',
    title: 'Fintech & payments',
    text: 'ISO 8583/87 · ISO 20022 · TSYS Online · RAAST · VISA / Mastercard compliance',
  },
  {
    icon: 'cloud',
    title: 'Cloud & observability',
    text: 'Docker · Kubernetes · Azure AD · Prometheus · Grafana · Jaeger · CI/CD',
  },
  {
    icon: 'db',
    title: 'Databases & messaging',
    text: 'Oracle Enterprise · PostgreSQL · Redis Streams · Oracle Wallets',
  },
  {
    icon: 'tool',
    title: 'Debugging & delivery',
    text: 'GDB · Valgrind · heaptrack · Core-dump analysis · Wireshark · Code review',
  },
]

export const experience = [
  {
    role: 'Programmer Analyst C/C++',
    company: 'Technomos IT',
    url: 'https://technomos.ru/',
    period: 'MAY 2024 — PRESENT',
    points: [
      'Work in the ServiceDesk team, finding the root cause of issues in financial transactions.',
      'Debug ISO 8583 messages sent over VTS / TCP / Zombie in the TSYS Online system.',
      'Resolve code-level and compliance issues raised by VISA and Mastercard for multiple banks.',
    ],
  },
  {
    role: 'Senior Software Engineer C++',
    company: 'TPS Worldwide',
    url: 'https://www.tpsworldwide.com/',
    period: 'JAN 2023 — MAY 2024',
    points: [
      'Architected a real-time payment system handling 200+ transactions/sec with Redis Streams and multithreaded C++ consumers.',
      'Reduced production incidents by 30% through Prometheus monitoring and GDB core-dump analysis.',
      'Introduced Blue-Green nodes in SOKIN Money and IRIS5, capturing the ~1% of transactions lost in every upgrade cycle.',
      'Mentored junior engineers through code reviews and interviewed engineering candidates.',
    ],
  },
  {
    role: 'Software Engineer C++',
    company: 'TPS Worldwide',
    url: 'https://www.tpsworldwide.com/',
    period: 'SEP 2021 — DEC 2022',
    points: [
      'Developed CAS (Central Authentication Service) APIs for banks to process real-time RAAST payments in Pakistan.',
      'Strengthened Oracle DB security with certificate-based authentication, reducing unauthorized access attempts.',
      'Built a PostgreSQL connection manager for lower-cost deployments, winning new customers for TPS.',
    ],
  },
  {
    role: 'Associate Software Engineer C++',
    company: 'TPS Worldwide',
    url: 'https://www.tpsworldwide.com/',
    period: 'MAR 2021 — SEP 2021',
    points: [
      'Built B2B and B2C banking APIs in Node.js and C++, using N-API native addons to call C++ from JavaScript.',
      'Built and enhanced existing product features in C++.',
      'Introduced Agile practices to deliver B2B and B2C banking transaction features.',
    ],
  },
  {
    role: 'System Analyst',
    company: 'AXGuru',
    period: 'NOV 2020 — MAR 2021',
    points: [
      'Used Azure Active Directory authentication to integrate securely with OData, SOAP and JSON services.',
      'Migrated data with Data Entities in a BYOD environment, keeping SSRS reports compatible.',
      'Developed Warehouse (WHS) mobile flows with the Warehouse Mobile Devices Portal and Process Guide.',
    ],
  },
]

export const results = [
  { value: '5', suffix: '+', label: 'Years in fintech' },
  { value: '200', suffix: '+', label: 'Transactions / sec' },
  { value: '40', suffix: '%', label: 'Fewer critical incidents' },
]

export const ventures = [
  {
    name: 'The Asset Makers',
    kind: 'Construction',
    role: 'Co-founder',
    url: 'https://theassetmakers.com',
    domain: 'theassetmakers.com',
    text: 'A construction company I co-founded and co-own.',
  },
  {
    name: 'Biya Modest Wear',
    kind: 'E-commerce',
    role: 'Co-founder',
    url: 'https://biyamodestwear.store',
    domain: 'biyamodestwear.store',
    text: 'An online abaya retail business I co-founded and co-own.',
  },
]

export const credentials = [
  {
    icon: 'grad',
    title: 'BS Computer Science',
    text: 'FAST-NUCES · 2016 – 2020',
    note: 'Final year project: Promolac, a location-based e-marketing platform. Implemented geofencing to trigger discounts when a user entered a defined area, and geotargeting to send promotions to users in selected locations.',
    url: 'https://www.nu.edu.pk/',
  },
  {
    icon: 'k8s',
    title: 'Certified Kubernetes Application Developer',
    text: 'CKAD · In progress',
  },
  {
    icon: 'award',
    title: 'IBM Data Science',
    text: 'Professional certificate · Apr 2020',
    url: 'https://www.coursera.org/account/accomplishments/specialization/certificate/9HLRRS2BCSSB',
  },
]
