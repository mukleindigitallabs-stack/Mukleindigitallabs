export type RouteKey =
  | 'home'
  | 'services'
  | 'work'
  | 'process'
  | 'about'
  | 'insights'
  | 'faqs'
  | 'contact'
  | 'privacy'
  | 'terms'
  | '404';

export interface RouteMeta {
  key: RouteKey;
  path: string;
  title: string;
  description: string;
}

export interface ContactLine {
  id: string;
  label: string;
  display: string;
  phoneHref: string;
  whatsappHref: string;
}

export const CONTACT_INFO = {
  company: 'Muklein Digital Labs Limited',
  shortName: 'Muklein Digital Labs',
  phoneDisplay: '+256 702 230 243',
  phoneHref: 'tel:+256702230243',
  whatsappHref: 'https://wa.me/256702230243',
  secondaryPhoneDisplay: '+256 732 320 190',
  secondaryPhoneHref: 'tel:+256732320190',
  secondaryWhatsappHref: 'https://wa.me/256732320190',
  whatsappLines: [
    {
      id: 'primary',
      label: 'Primary line',
      display: '+256 702 230 243',
      phoneHref: 'tel:+256702230243',
      whatsappHref: 'https://wa.me/256702230243',
    },
    {
      id: 'secondary',
      label: 'Line 2',
      display: '+256 732 320 190',
      phoneHref: 'tel:+256732320190',
      whatsappHref: 'https://wa.me/256732320190',
    },
  ] as ContactLine[],
  email: 'mukleindigitallabs@gmail.com',
  emailHref: 'mailto:mukleindigitallabs@gmail.com',
  location: 'Uganda & Beyond',
};

export const ROUTES: Record<RouteKey, RouteMeta> = {
  home: {
    key: 'home',
    path: '/',
    title: 'Muklein Digital Labs | Ideas into digital products',
    description:
      'Muklein Digital Labs Limited is a Uganda-based technology company building websites, mobile apps, custom software, business systems, and practical automation.',
  },
  services: {
    key: 'services',
    path: '/services',
    title: 'Services | Muklein Digital Labs',
    description:
      'Explore website development, mobile applications, custom business software, cloud and IT services, and AI automation from Muklein Digital Labs.',
  },
  work: {
    key: 'work',
    path: '/work',
    title: 'Our Work | Muklein Digital Labs',
    description:
      'Explore selected digital product initiatives and software work from Muklein Digital Labs Limited.',
  },
  process: {
    key: 'process',
    path: '/process',
    title: 'Our Process | Muklein Digital Labs',
    description:
      'Discover how Muklein Digital Labs plans, designs, builds, tests, deploys, and supports digital products.',
  },
  about: {
    key: 'about',
    path: '/about',
    title: 'About | Muklein Digital Labs',
    description:
      'Learn about Muklein Digital Labs Limited, a Uganda-based technology company focused on software development, IT solutions, and AI-powered automation.',
  },
  insights: {
    key: 'insights',
    path: '/insights',
    title: 'Insights | Muklein Digital Labs',
    description:
      'Practical insights on software development, digital business systems, cloud technology, and automation from Muklein Digital Labs.',
  },
  faqs: {
    key: 'faqs',
    path: '/faqs',
    title: 'FAQs | Muklein Digital Labs',
    description:
      'Answers about Muklein Digital Labs services, project scope, pricing, delivery, support, and contact.',
  },
  contact: {
    key: 'contact',
    path: '/contact',
    title: 'Contact | Muklein Digital Labs',
    description:
      'Contact Muklein Digital Labs in Uganda about websites, applications, custom software, business systems, IT services, and automation.',
  },
  privacy: {
    key: 'privacy',
    path: '/privacy',
    title: 'Privacy Policy | Muklein Digital Labs',
    description:
      'Read how the Muklein Digital Labs website handles information shared through its contact experience.',
  },
  terms: {
    key: 'terms',
    path: '/terms',
    title: 'Website Terms of Use | Muklein Digital Labs',
    description:
      'Terms governing use of the Muklein Digital Labs website and information about separate project agreements.',
  },
  '404': {
    key: '404',
    path: '/404',
    title: 'Page not found | Muklein Digital Labs',
    description:
      'The requested page could not be found on Muklein Digital Labs Limited.',
  },
};

export function resolveRouteFromPath(pathname: string): RouteKey {
  const clean = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  const aliasMap: Record<string, RouteKey> = {
    '/': 'home',
    '/index.html': 'home',
    '/services': 'services',
    '/services.html': 'services',
    '/work': 'work',
    '/work.html': 'work',
    '/process': 'process',
    '/process.html': 'process',
    '/about': 'about',
    '/about.html': 'about',
    '/insights': 'insights',
    '/insights.html': 'insights',
    '/faqs': 'faqs',
    '/faqs.html': 'faqs',
    '/contact': 'contact',
    '/contact.html': 'contact',
    '/privacy': 'privacy',
    '/privacy.html': 'privacy',
    '/terms': 'terms',
    '/terms.html': 'terms',
    '/404': '404',
    '/404.html': '404',
  };
  return aliasMap[clean] ?? '404';
}

export interface StudioStage {
  id: 'plan' | 'build' | 'launch';
  label: string;
  headline: string;
  summary: string;
  deliverables: string[];
  curvePath: string;
}

export const STUDIO_STAGES: StudioStage[] = [
  {
    id: 'plan',
    label: '01. Plan',
    headline: 'Clarify the real problem first.',
    summary:
      'We listen to your goals, map user workflows, and shape a realistic scope and mockup before engineering begins.',
    deliverables: ['Problem & user mapping', 'Interactive mockup', 'Agreed timeline & scope'],
    curvePath: 'M0 95 C40 90 75 78 120 72 S200 66 240 58 S310 52 360 44',
  },
  {
    id: 'build',
    label: '02. Build',
    headline: 'Engineer around real workflows.',
    summary:
      'Clean websites, mobile apps, business systems, and practical automation crafted with clear communication throughout.',
    deliverables: ['Web, mobile & desktop builds', 'Workflow automation', 'Usability & QA reviews'],
    curvePath: 'M0 92 C38 82 65 65 110 60 S185 45 230 34 S300 28 360 18',
  },
  {
    id: 'launch',
    label: '03. Launch',
    headline: 'Deploy with ongoing support.',
    summary:
      'We release the agreed product, configure hosting and infrastructure, and align on ongoing maintenance as you grow.',
    deliverables: ['Production deployment', 'Cloud & database setup', 'Support arrangements'],
    curvePath: 'M0 88 C32 72 52 54 90 50 S160 32 215 24 S290 16 360 8',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  homeSummary: string;
  detailSummary: string;
  capabilities: string[];
  icon: 'code' | 'grid' | 'sparkles' | 'cloud';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'software',
    number: '01',
    title: 'Custom software & apps',
    homeSummary:
      'Websites, web applications, mobile and desktop software shaped around the people who use them.',
    detailSummary:
      'Websites, web applications, mobile and desktop applications, trading tools, and custom software—scoped around the intended users and the job to be done.',
    capabilities: ['Websites & Web Apps', 'Mobile & Desktop', 'Trading Tools'],
    icon: 'code',
  },
  {
    id: 'systems',
    number: '02',
    title: 'Digital business systems',
    homeSummary:
      'Digital tools for workflows such as inventory, school management, CRM, and enterprise operations.',
    detailSummary:
      'Systems for business workflows, including inventory, school management, CRM, and enterprise operations.',
    capabilities: ['Inventory & POS', 'School Management', 'CRM & Operations'],
    icon: 'grid',
  },
  {
    id: 'automation',
    number: '03',
    title: 'AI & practical automation',
    homeSummary:
      'Practical automation such as WhatsApp replies, Telegram chatbots, and trading Expert Advisors.',
    detailSummary:
      'AI integrations and workflows such as WhatsApp auto-replies, Telegram chatbots, intelligent processes, and trading Expert Advisors.',
    capabilities: ['WhatsApp Auto-Replies', 'Telegram Chatbots', 'Expert Advisors'],
    icon: 'sparkles',
  },
  {
    id: 'cloud',
    number: '04',
    title: 'Cloud & IT infrastructure',
    homeSummary:
      'Hosting, databases, networking, technical support, and dependable system maintenance.',
    detailSummary:
      'Hosting, databases, networking, technical support, and system maintenance. We agree on the exact scope together.',
    capabilities: ['Hosting & Databases', 'Networking', 'System Maintenance'],
    icon: 'cloud',
  },
];

export interface ProjectItem {
  id: string;
  category: 'in-development' | 'deployment-prep';
  status: string;
  title: string;
  homeDescription: string;
  workDescription: string;
  screenTop: string;
  screenHeadline: string;
  previewRows: { label: string; value: string }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'muks-connect',
    category: 'in-development',
    status: 'Product Initiative · In Development',
    title: 'Muks Connect',
    homeDescription:
      'A service-platform concept designed to connect customers with electrical professionals and make service discovery and coordination easier.',
    workDescription:
      'A digital service platform being developed to connect customers with verified electricians, technicians, and electrical professionals.',
    screenTop: 'Mobile Application · Service Discovery',
    screenHeadline: 'Electrical help, more connected.',
    previewRows: [
      { label: 'Service Directory', value: 'Verified Electricians' },
      { label: 'Coordination', value: 'Direct Request Flow' },
    ],
  },
  {
    id: 'boy-child-uganda',
    category: 'in-development',
    status: 'Digital Platform · In Development',
    title: 'Boy Child Association Uganda',
    homeDescription:
      'A community platform initiative focused on mentorship, safeguarding, life skills, and access to programmes for boys and young men.',
    workDescription:
      'A web platform initiative supporting community mentorship, life skills, safeguarding information, and programme coordination.',
    screenTop: 'Web Platform · Community Programmes',
    screenHeadline: 'A platform for positive growth.',
    previewRows: [
      { label: 'Mentorship Hub', value: 'Life Skills & Guides' },
      { label: 'Safeguarding', value: 'Programme Access' },
    ],
  },
  {
    id: 'salon-management',
    category: 'deployment-prep',
    status: 'Business Software · Deployment Preparation',
    title: 'Salon Management System',
    homeDescription:
      'A business operations system concept covering service records, employee commissions, daily reporting, and workflow management.',
    workDescription:
      'A business software initiative for service records, employee commission calculations, daily performance summaries, and operational reporting.',
    screenTop: 'Business Operations · Reporting',
    screenHeadline: 'Operations, organized.',
    previewRows: [
      { label: 'Commissions', value: 'Automated Ledger' },
      { label: 'Daily Summary', value: 'Service Records' },
    ],
  },
];

export interface ProcessStep {
  num: string;
  phase: string;
  title: string;
  homeDescription: string;
  detailDescription: string;
  touchpoint: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    phase: 'Plan',
    title: 'Understand the need',
    homeDescription: 'We listen, ask questions, and clarify the problem to solve.',
    detailDescription:
      'We discuss the idea, users, constraints, and what the solution should accomplish.',
    touchpoint: 'Discovery conversation on WhatsApp, phone, or in person',
  },
  {
    num: '02',
    phase: 'Organize',
    title: 'Define the shape',
    homeDescription:
      'We map requirements and prepare a clear direction or mockup.',
    detailDescription:
      'We organize requirements, outline the solution, and prepare a mockup where useful.',
    touchpoint: 'Clear requirements outline, mockup review, and agreed timeline',
  },
  {
    num: '03',
    phase: 'Build',
    title: 'Develop and refine',
    homeDescription:
      'We develop the product, test the experience, and refine the details.',
    detailDescription:
      'We build, debug, and review the product with attention to its usability.',
    touchpoint: 'Iterative progress reviews and real-user testing',
  },
  {
    num: '04',
    phase: 'Deploy',
    title: 'Launch and support',
    homeDescription:
      'We deploy the agreed solution and discuss next steps for support.',
    detailDescription:
      'We deploy the agreed solution and discuss hosting, maintenance, and support arrangements.',
    touchpoint: 'Production rollout, hosting setup, and maintenance alignment',
  },
];

export interface FounderItem {
  id: string;
  initials: string;
  name: string;
  role: string;
  focus: string;
  bio: string;
  imageSrc: string;
  imageAlt: string;
}

export const FOUNDERS: FounderItem[] = [
  {
    id: 'kaggwa-kevin',
    initials: 'KK',
    name: 'Kaggwa Kevin',
    role: 'Founder',
    focus: 'Business Systems, Automation & Cloud',
    bio: 'Leads business systems engineering, practical AI workflow automation, and dependable cloud infrastructure delivery.',
    imageSrc: '/assets/aistudio/Professional_Passport_Portrait_23bfc09e.png',
    imageAlt: 'Portrait of Kaggwa Kevin, Founder at Muklein Digital Labs',
  },
  {
    id: 'mukula-david',
    initials: 'MD',
    name: 'Mukula David',
    role: 'Founder',
    focus: 'Software Engineering & Product Architecture',
    bio: 'Leads custom software development, web and mobile product architecture, and direct client technical planning at Muklein Digital Labs.',
    imageSrc: '/assets/aistudio/Clean_Studio_Portrait_with_Layered_Necklaces_364cd265.png',
    imageAlt: 'Portrait of Mukula David, Founder at Muklein Digital Labs',
  },
];

export const PLANNED_INSIGHTS = [
  {
    title: 'Planning custom software',
    summary: 'How to move from an early idea to a clear project plan.',
    tag: 'Planned Topic · Strategy',
  },
  {
    title: 'Practical automation',
    summary: 'Where automated replies and workflows can help everyday work.',
    tag: 'Planned Topic · Automation',
  },
  {
    title: 'Choosing a digital system',
    summary: 'Questions to consider when a team needs a business system.',
    tag: 'Planned Topic · Operations',
  },
  {
    title: 'Building for real users',
    summary: 'Why usability and clear requirements matter in software projects.',
    tag: 'Planned Topic · Product Design',
  },
];

export const FAQS = [
  {
    q: 'What does Muklein Digital Labs do?',
    a: 'We build software and digital solutions, including websites, web, mobile and desktop applications, business systems, automation, trading tools, and cloud/IT services.',
  },
  {
    q: 'Who do you work with?',
    a: 'We are based in Uganda and work with people and organizations interested in custom digital solutions. More specific client and industry information will be added as the company grows.',
  },
  {
    q: 'How does a project start?',
    a: 'It starts with an idea and a conversation. We clarify the details, organize requirements, and may prepare a mockup before agreeing on the build.',
  },
  {
    q: 'How long does a project take?',
    a: 'Some projects may take around seven days, but timing depends on scope and requirements. We agree on a project timeline before work begins.',
  },
  {
    q: 'How much does a project cost?',
    a: 'Pricing is currently discussed directly with the client. We will clarify the scope and any costs before development begins.',
  },
  {
    q: 'Do you offer hosting and support?',
    a: 'We can discuss hosting and support for your project. The exact services and whether they are included in the project cost will be agreed with you.',
  },
  {
    q: 'Can you improve an existing website or system?',
    a: 'Yes. We can discuss improvements, maintenance, or new features for an existing digital product.',
  },
  {
    q: 'How do I contact Muklein?',
    a: 'Call or WhatsApp +256 702 230 243 or +256 732 320 190, or email mukleindigitallabs@gmail.com. The team aims to respond to enquiries within 24 hours.',
  },
];

export interface StudioVideoItem {
  id: 'reveal' | 'brand-editor' | 'threejs-code' | 'desk-assembly';
  number: string;
  label: string;
  title: string;
  caption: string;
  src: string;
}

export const STUDIO_VIDEOS: StudioVideoItem[] = [
  {
    id: 'reveal',
    number: '01',
    label: 'Studio Showcase',
    title: 'Multi-Display Digital Architecture',
    caption:
      'Cinematic multi-screen studio reveal illustrating software engineering, visual interfaces, and system scale.',
    src: '/assets/aistudio/MUKLEIN_DIGITAL_LABS_website_reveal_7199cc6e_cf63dfb7.mp4',
  },
  {
    id: 'brand-editor',
    number: '02',
    label: 'Engineering Flow',
    title: 'From Brand Concept to Production Code',
    caption:
      'Transitioning seamlessly from brand vision into structured application code inside the development environment.',
    src: '/assets/aistudio/Code_editor_displaying_brand_ani__b316e77d_28956517.mp4',
  },
  {
    id: 'threejs-code',
    number: '03',
    label: 'Three.js & WebGL',
    title: 'Real-Time 3D Interactive Programming',
    caption:
      'Live Three.js WebGL development rendering interactive 3D geometry and smooth browser experiences.',
    src: '/assets/aistudio/Code_typed_in_editor_ffa7e5de_11ee1296.mp4',
  },
  {
    id: 'desk-assembly',
    number: '04',
    label: 'Product Assembly',
    title: 'Cohesive Web, Mobile & Hardware Delivery',
    caption:
      'Web applications, mobile experiences, and everyday studio tools assembling into a unified product workflow.',
    src: '/assets/aistudio/Workspace_objects_assemble_on_desk_3057740d_fbe1276c.mp4',
  },
];

