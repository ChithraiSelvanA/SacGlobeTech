import { NavItem, EdDeskFeature, ServiceItem, WhyUsItem } from '../types';

export const COMPANY_INFO = {
  name: 'SAC GLOBE TECH',
  website: 'https://tech.sacglobe.com',
  email: 'sacglobetech@gmail.com',
  primaryProduct: {
    name: 'EdDesk',
    url: 'https://eddesk.in',
    tagline: 'The modern school communication and management platform.',
    description: 'EdDesk is our complete school communication and management platform designed to connect schools, teachers and parents through a simple, modern and efficient digital experience.',
    services: {
      website: 'https://website.eddesk.in',
      communication: 'https://whatsapp.eddesk.in',
      console: 'https://console.eddesk.in'
    }
  },
  tagline: 'Creators of EdDesk. Building Modern Software for Education & Businesses.',
  subheading: 'We create modern web applications, mobile apps and business software focused on simplicity, performance and long-term scalability.',
  about: {
    title: 'About SAC GLOBE TECH',
    paragraph1: 'SAC GLOBE TECH is a software development company focused on building reliable digital products and custom business solutions.',
    paragraph2: 'We believe great software should be simple, scalable and built to last.',
  }
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'EdDesk', href: '#eddesk' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const EDDESK_FEATURES: EdDeskFeature[] = [
  {
    id: 'eddesk-website',
    title: 'EdDesk Website',
    description: 'A portfolio website for your school with a simple admin panel to update your own website content anytime.',
    iconName: 'Globe',
    badge: 'School Portfolio',
    url: 'https://website.eddesk.in'
  },
  {
    id: 'eddesk-communication',
    title: 'EdDesk Communication',
    description: 'Direct communication module enabling schools to send report cards, notices, and updates via WhatsApp.',
    iconName: 'MessageSquare',
    badge: 'WhatsApp Integration',
    url: 'https://whatsapp.eddesk.in'
  },
  {
    id: 'eddesk-console',
    title: 'EdDesk Console',
    description: 'Centralized admin portal for managing student records, class rosters, and school operations effortlessly.',
    iconName: 'Building2',
    badge: 'Admin Panel',
    url: 'https://console.eddesk.in'
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    shortDescription: 'Bespoke software tailored precisely to your operational requirements and business logic.',
    detailedDescription: 'We architect and build tailored software systems from scratch. Designed for performance, maximum security, and seamless integration with existing tools.',
    iconName: 'Code2',
    deliverables: ['Custom Backend & APIs', 'Database Architecture', 'Scalable Microservices', 'Third-party Integrations'],
    techStack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'GraphQL']
  },
  {
    id: 'web-applications',
    title: 'Web Applications',
    shortDescription: 'High-performance, ultra-responsive web applications built with modern frameworks.',
    detailedDescription: 'Single-page web applications and enterprise portals built for speed, accessibility, and high availability across all browser devices.',
    iconName: 'Globe',
    deliverables: ['Single Page Apps (SPAs)', 'SaaS Platforms', 'Admin Dashboards', 'PWAs'],
    techStack: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'REST APIs']
  },
  {
    id: 'mobile-applications',
    title: 'Mobile Applications',
    shortDescription: 'Native-feel iOS and Android applications with intuitive user experiences.',
    detailedDescription: 'Cross-platform and native mobile apps designed for smooth 60fps performance, offline capabilities, and instant push notification delivery.',
    iconName: 'Smartphone',
    deliverables: ['iOS & Android Apps', 'Offline Data Sync', 'Push Notifications', 'App Store Deployment'],
    techStack: ['React Native', 'Flutter', 'Firebase', 'Mobile UI/UX']
  },
  {
    id: 'business-automation',
    title: 'Business Automation',
    shortDescription: 'Streamline repetitive workflows, reduce manual errors, and accelerate growth.',
    detailedDescription: 'Automate manual processes, data pipelines, document workflows, and system syncs so your operational team can focus on high-value tasks.',
    iconName: 'Zap',
    deliverables: ['Workflow Engines', 'Automated Reporting', 'Data Pipelines', 'API Connectors'],
    techStack: ['Python', 'Webhooks', 'Queue Systems', 'Serverless']
  },
  {
    id: 'cloud-solutions',
    title: 'Cloud Solutions',
    shortDescription: 'Secure, resilient cloud infrastructure and deployment architectures.',
    detailedDescription: 'Deploy, monitor, and optimize your cloud infrastructure for zero-downtime reliability, automated backups, and cost optimization.',
    iconName: 'Cloud',
    deliverables: ['Cloud Architecture', 'CI/CD Pipelines', 'Server Monitoring', 'Auto-scaling Setup'],
    techStack: ['Google Cloud', 'AWS', 'Docker', 'Kubernetes', 'Terraform']
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    shortDescription: 'Human-centered interface designs that look timeless and feel effortless.',
    detailedDescription: 'Thoughtfully constructed user interfaces and interaction systems. We prioritize clarity, mathematical spacing, and effortless usability.',
    iconName: 'Palette',
    deliverables: ['Wireframing & Prototypes', 'Design Systems', 'Interactive Mockups', 'Usability Audits'],
    techStack: ['Figma', 'Design Tokens', 'Tailwind', 'Accessibility (WCAG)']
  }
];

export const WHY_US_ITEMS: WhyUsItem[] = [
  {
    id: 'modern-technology',
    title: 'Modern Technology',
    description: 'We leverage current, industry-standard tech stacks that guarantee speed, maintainability, and security.',
    iconName: 'Cpu'
  },
  {
    id: 'clean-architecture',
    title: 'Clean Architecture',
    description: 'Structured, modular codebases designed to be easily audited, maintained, and expanded by engineering teams.',
    iconName: 'Layers'
  },
  {
    id: 'scalable-solutions',
    title: 'Scalable Solutions',
    description: 'Systems designed to handle growing user bases, database expansion, and feature evolutions effortlessly.',
    iconName: 'TrendingUp'
  },
  {
    id: 'reliable-support',
    title: 'Reliable Support',
    description: 'Dedicated post-deployment monitoring, ongoing optimizations, and dependable technical assistance.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'user-centered-design',
    title: 'User-Centered Design',
    description: 'Interfaces crafted with purposeful clarity, reducing cognitive load and maximizing operational efficiency.',
    iconName: 'Compass'
  },
  {
    id: 'long-term-partnership',
    title: 'Long-Term Partnership',
    description: 'We act as long-term technology partners committed to the lasting success of your software ecosystem.',
    iconName: 'Handshake'
  }
];
