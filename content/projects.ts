export interface LiveProject {
  slug: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  image: string;
  /** Page background of the screenshot, used to fill the card around it so the whole dashboard shows uncropped. */
  imageBg?: string;
  imageAlt: string;
  /** Live site. Omit while a product has no public URL; the card then shows no link. */
  url?: string;
}

export const liveProjects: LiveProject[] = [
  {
    slug: 'amanah-pool-os',
    name: 'Amanah Pool OS',
    category: 'Islamic finance · Pool management',
    description: 'One platform for Islamic bank pools, Mudarabah and Musharakah investment pools and community savings circles, with a maker-checker release ceremony, sealed calculations and a verifiable audit trail.',
    features: ['Maker-checker', 'Shariah board review', 'Audit trail', 'Multi-tenant'],
    image: '/projects/amanah-pool-os.jpg',
    imageBg: '#0b101b',
    imageAlt: 'Amanah Pool OS landing page showing the release ceremony for period profit allocation',
    url: 'https://pool.novulabs.net/welcome',
  },
  {
    slug: 'darbar-shah-chan-chirag',
    name: 'Darbar Shah Chan Chirag',
    category: 'Community platform · Member portal',
    description: 'A member portal for a darbar community: events, donations, welfare support, volunteers, finance and langar management, with separate admin tools alongside the member dashboard.',
    features: ['Events', 'Donations', 'Welfare', 'Volunteers', 'Langar'],
    image: '/projects/darbar-shah-chan-chirag-v2.jpg',
    imageBg: '#edf2f8',
    imageAlt: 'Darbar Shah Chan Chirag member portal dashboard with upcoming events, quick actions and recent donations',
    url: 'https://darbarshahchanchirag.novulabs.net/login',
  },
  {
    slug: 'inventory-management',
    name: 'Inventory Management',
    category: 'Business software · Inventory',
    description: 'An inventory management system covering items and SKUs, sales and purchase orders, warehouse transfers and stock distribution, with order pipelines, low-stock alerts and an audit trail.',
    features: ['Sales orders', 'Purchase orders', 'Warehouses', 'Stock alerts', 'Audit trail'],
    image: '/projects/inventory-management-v2.jpg',
    imageBg: '#f7f6fb',
    imageAlt: 'Inventory management dashboard with stock valuation, order pipelines and recent audit trail',
  },
  {
    slug: 'educore',
    name: 'NovuLabs EduCore',
    category: 'EdTech · School management',
    description: 'An AI-driven platform that joins school administration and online learning, with separate portals for administrators, teachers, students and parents in one system.',
    features: ['AI Smart Exams', 'Face Attendance', 'Digital Diary', 'Next-Gen LMS', '4 role portals'],
    image: '/projects/educore-full.jpg',
    imageBg: '#eef3f7',
    imageAlt: 'NovuLabs EduCore admin dashboard showing student, assessment and faculty metrics',
    url: 'https://educore.novulabs.net/',
  },
  {
    slug: 'sentra-aml',
    name: 'Sentra AML',
    category: 'Compliance · RegTech',
    description: 'Trust infrastructure for regulated organisations: identity verification, anti-money-laundering screening and transaction monitoring in one platform.',
    features: ['Identity verification', 'AML screening', 'Transaction monitoring'],
    image: '/projects/sentra-aml-full.jpg',
    imageBg: '#141518',
    imageAlt: 'Sentra AML dashboard with applicants, transaction monitoring and case management navigation',
    url: 'https://www.sentraaml.com/',
  },
  {
    slug: 'novucommerce',
    name: 'NovuCommerce',
    category: 'E-commerce · Multi-vendor marketplace',
    description: 'An online marketplace where each product lists offers from verified sellers side by side, so buyers can compare price and delivery, and sellers can open their own branded store.',
    features: ['Verified sellers', 'Price comparison', 'Branded stores', 'Seller dashboard'],
    image: '/projects/novucommerce.jpg',
    imageBg: '#e6eedd',
    imageAlt: 'NovuCommerce marketplace homepage with product search and shopping categories',
    url: 'https://novucommerce.com/',
  },
  {
    slug: 'safristan',
    name: 'Safristan',
    category: 'Travel · Tour booking platform',
    description: 'A travel booking website for northern Pakistan, bringing private tour packages, group tours, hotels and car rental together in one place.',
    features: ['Tour packages', 'Group tours', 'Hotels', 'Rent a car'],
    image: '/projects/safristan.jpg',
    imageBg: '#121a2a',
    imageAlt: 'Safristan homepage with a northern Pakistan mountain view and tour search',
    url: 'https://safristan.com/',
  },
  {
    slug: 'employee-management-system',
    name: 'Employee Management System',
    category: 'HR software · Workforce management',
    description: 'A role-based employee management platform for HR, attendance and leave, with separate access for the CEO, HR, team leads, finance and employees, built on a microservices backend.',
    features: ['Role-based access', 'Leave management', 'Attendance alerts', 'Microservices'],
    image: '/projects/ems-dashboard.jpg',
    imageBg: '#f4f6fb',
    imageAlt: 'Novu Labs Employee Management System dashboard with attendance, leave and role-based navigation',
    url: 'https://ems.novulabs.net/',
  },
].filter((project) => !['darbar-shah-chan-chirag', 'sentra-aml'].includes(project.slug));
