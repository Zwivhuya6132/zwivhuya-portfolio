// Public portfolio content. Keep dates and project links in sync with the CV.
export const profile = {
  name: 'Zwivhuya Davhana',
  image: 'images/zwivhuya-davhana.png',
  title: 'Software Developer & Test Engineer',
  location: 'Roodepoort, South Africa',
  availability: 'Open to opportunities',
  introduction: 'I build web and mobile apps for local businesses and test software for online stores and the gaming industry.',
  cv: 'Zwivhuya-Davhana-CV.pdf',
}

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Certifications', href: '/certifications' },
]

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/Zwivhuya6132', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/zwivhuya-davhana-474210161/', icon: 'linkedin' },
]

export const skillGroups = [
  {
    title: 'Testing & automation',
    skills: ['Functional testing', 'Regression testing', 'API testing', 'Selenium', 'TestNG', 'Postman', 'Cypress', 'JUnit', 'Jest', 'Test design', 'Defect reporting'],
  },
  {
    title: 'Web & mobile development',
    skills: ['PHP', 'Java', 'C++', 'C#', 'Python', 'Spring Boot', 'JavaScript', 'React', 'Node.js', 'HTML', 'CSS', 'Flutter', 'Dart'],
  },
  {
    title: 'Data & tools',
    skills: ['SQL', 'PostgreSQL', 'MongoDB', 'Jira', 'MySQL', 'MariaDB', 'Supabase', 'Git', 'GitHub', 'Maven', 'IntelliJ IDEA', 'VS Code'],
  },
]

export const experience = [
  {
    role: 'Test Engineer I',
    company: 'Gaming Laboratories International',
    period: 'Apr 2025 – Present',
    summary: 'I test iGaming software and land-based gaming systems against technical and regulatory requirements.',
    points: [
      'Run functional, regression and compliance tests, including equipment checks in casinos.',
      'Investigate defects and record the steps, evidence and results for compliance reviews.',
    ],
    technologies: ['iGaming', 'Manual testing', 'Compliance', 'Test reporting'],
  },
  {
    role: 'Automation Tester',
    company: 'Inspired Testing',
    period: 'Sep 2021 – Mar 2025',
    summary: 'I developed and ran automated tests for the GIT SQA and C&R projects during my placement at Telesure Holdings.',
    points: [
      'Wrote and ran functional test cases and automated browser checks with Java and Selenium.',
      'Helped develop and test candidate assessment features and worked with developers to reproduce issues.',
    ],
    technologies: ['Java', 'Selenium', 'Node.js', 'Git'],
  },
  {
    role: 'Systems Development Learner',
    company: 'Dynamic DNA',
    period: 'Sep 2023 – Aug 2024',
    summary: 'I worked through the software development cycle, from writing application logic to testing how it handled stored data.',
    technologies: ['Programming', 'Databases', 'Software testing'],
  },
  {
    role: 'Full-Stack Web Development Learner',
    company: 'Sci-Bono Discovery Centre',
    period: 'Feb 2021 – Jun 2022',
    summary: 'I built web applications that connected browser interfaces to server-side code and relational databases.',
    technologies: ['PHP', 'JavaScript', 'React', 'MySQL'],
  },
]

export const projects = [
  {
    id: 'marketplace',
    screens: [
      { file: 'marketplace.webp', label: 'Storefront', alt: 'Homepage with featured South African brands and shopping categories.' },
      { file: 'catalogue.webp', label: 'Product catalogue', alt: 'Clothing and accessories with category, brand and price filters.' },
      { file: 'mobile-store.webp', label: 'Mobile storefront', alt: 'Shopping navigation, product search and the storefront on a phone.' },
    ],
    title: 'TheeLocalGuy',
    type: 'Multi-vendor marketplace',
    role: 'Full-stack development',
    description: 'A shared storefront where South African brands manage their own products and customers can shop across labels.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
    categories: ['Web'],
    featured: true,
    contribution: 'I built the vendor and shopper workflows, from product listings and reviews to checkout, stock reservations and orders. Each vendor has a separate space to manage their catalogue.',
    check: 'If a payment is left pending, I check what the customer sees in their order history and whether the store releases reserved stock when the order closes.',
    link: { label: 'Visit TheeLocalGuy', href: 'https://theelocalguy.com/' },
  },
  {
    id: 'stayease',
    screenshotNote: 'App preview with sample listings',
    screens: [
      { file: 'welcome.png', label: 'Welcome', alt: 'Light and dark versions of the rental app welcome screen.' },
      { file: 'student-housing.png', label: 'Student housing', alt: 'Search, filters and student accommodation listings in both themes.' },
      { file: 'property-details.png', label: 'Property details', alt: 'Property photos, rental costs, amenities and the save action.' },
      { file: 'landlord.png', label: 'Landlord dashboard', alt: 'Published listings, drafts and asking rent for sample properties.' },
    ],
    title: 'StayEase',
    type: 'Rental app',
    role: 'Mobile development',
    description: 'A mobile app for comparing student accommodation and private rentals, with separate tools for landlords.',
    tags: ['Flutter', 'Dart', 'Supabase'],
    categories: ['Mobile'],
    featured: true,
    contribution: 'I built a mobile preview where renters can browse homes, save favourites and try the viewing request flow. Landlords can draft a listing with photos, rent and amenities.',
    check: 'I walk through a listing from both sides. The rent, photos and amenities a landlord adds should be the same details the renter sees when comparing properties.',
  },
  {
    id: 'inventory',
    screenshotNote: 'App preview with sample orders',
    screens: [
      { file: 'today.png', label: 'Daily dashboard', alt: 'Today’s deliveries, pending production and print tasks for sample orders.' },
      { file: 'inventory.png', label: 'Stock by size', alt: 'Available and reserved garments grouped by product, colour and size.' },
      { file: 'bulk-stock.png', label: 'Bulk entry', alt: 'Adding multiple garment sizes and quantities in one form.' },
      { file: 'production.png', label: 'Production & delivery', alt: 'Print, embroidery and delivery status for each garment in a sample order.' },
    ],
    title: 'The Word Inventory',
    type: 'Stock & order management',
    role: 'Full-stack development',
    description: 'A private stock system that tracks apparel from plain garments through embroidery, printing, payment and delivery.',
    tags: ['PHP', 'MySQL', 'JavaScript'],
    categories: ['Web'],
    featured: true,
    contribution: 'I built batch entry for sizes and colours, individual stock reservations and order tracking. Staff can record print and embroidery work before they assign an item to a customer.',
    check: 'Two identical shirts can be at different stages of production. Updating one shirt or allocating it to a customer should leave the other one available and unchanged.',
  },
  {
    id: 'hiring',
    screenshotNote: 'Archived project screen',
    screens: [
      { file: 'hiring.png', label: 'Candidate registration', alt: 'The Inspired Testing registration form before any candidate details are entered.' },
    ],
    title: 'HiredByInspired',
    type: 'Candidate assessment',
    role: 'Testing & development',
    description: 'Quality assurance and feature work on a recruitment platform for online assessments.',
    tags: ['Functional testing', 'Test design', 'Node.js'],
    categories: ['Testing', 'Web'],
    contribution: 'I helped develop assessment features, designed test cases and checked the candidate experience. I documented the steps to reproduce defects so the team could investigate them.',
    check: 'An assessment involves several steps. I look at what happens between them, especially when a candidate goes back or tries to submit an incomplete assessment.',
  },
  {
    id: 'sports',
    screenshotNote: 'Archived project screen',
    screens: [
      { file: 'sports.webp', label: 'Sports storefront', alt: 'TjoVtjo Sports home screen with football boots and featured products.' },
    ],
    title: 'TjoVtjo Sports',
    type: 'E-commerce store',
    role: 'Full-stack development',
    description: 'A sports store with customer accounts, a wishlist, product reviews, delivery options and order tracking.',
    tags: ['PHP', 'MariaDB', 'JavaScript', 'Bootstrap'],
    categories: ['Web'],
    contribution: 'I connected the customer catalogue, basket and checkout to an admin area for managing inventory, products and reviews. Shoppers can revisit orders and check delivery progress.',
    check: 'I follow the same order through the basket, checkout and order history to check that the quantities, delivery choice and total stay consistent.',
  },
  {
    id: 'cleaning',
    screenshotNote: 'Development preview',
    screens: [
      { file: 'mothokwa.webp', label: 'Homepage', alt: 'Mothokwa cleaning services introduction with quote and service buttons.' },
    ],
    title: 'Mothokwa Cleaning & Projects',
    type: 'Business website',
    role: 'Web design & development',
    description: 'A responsive service directory that helps potential customers find the right cleaning service and make an enquiry.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    categories: ['Web'],
    contribution: 'I organised the business’s services around customer needs and made the contact options easy to reach from a phone.',
    check: 'I check whether someone arriving on a small screen can choose a service, read the details and reach the enquiry option without zooming in.',
  },
]

export const education = [
  { institution: 'IIE Rosebank College', qualification: 'Diploma in Information Technology – Software Development', period: 'Feb 2026 – Present' },
  { institution: 'University of Johannesburg', qualification: 'Advanced Diploma in Business Management', period: '2023 – 2024' },
  { institution: 'University of Johannesburg', qualification: 'Diploma in Small Business Management', period: '2018 – 2022' },
]

export const certifications = [
  { issuer: 'SASTQB', title: 'ISTQB Certified Tester Foundation Level', date: 'April 2024' },
  { issuer: 'Microsoft', title: 'Azure Data Fundamentals (DP-900)', date: 'May 2024' },
  { issuer: 'Microsoft', title: 'Azure Fundamentals (AZ-900)', date: 'May 2024' },
  { issuer: 'Microsoft', title: 'Power Platform Fundamentals (PL-900)', date: 'November 2023' },
  { issuer: 'Dynamic DNA and MICT SETA', title: 'Systems Development (NQF Level 4)', date: 'Sep 2023 – Aug 2024' },
]

export const faqs = [
  { question: 'What roles are you open to?', answer: 'I’m interested in software development, test engineering, QA and automation roles, especially on teams where developers and testers work closely together.' },
  { question: 'Do you take on freelance work?', answer: 'Yes. I’m open to building web applications, improving existing products and testing key workflows. Send me a brief description of the project and your timeline on LinkedIn.' },
  { question: 'Where are you based?', answer: 'I’m in Roodepoort, Gauteng, South Africa (UTC+2). I’m open to discussing on-site, hybrid and remote opportunities.' },
]
