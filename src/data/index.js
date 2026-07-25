// Central portfolio content. Review dates, links, and credential details here as they change.
export const profile = {
  name: 'Zwivhuya Davhana',
  initials: 'ZD',
  image: 'images/zwivhuya-davhana.png',
  title: 'Software Developer | Test Engineer',
  location: 'Johannesburg, South Africa',
  availability: 'Open to meaningful opportunities',
  currentRole: 'Test Engineer I',
  currentCompany: 'Gaming Laboratories International',
  introduction:
    'As a Software Developer and Test Engineer, I build practical software and help teams release it with confidence. My work brings development, testing, compliance, and client needs together.',
  about: [
    'I am a software developer and test engineer with hands-on experience in software development, manual testing, quality assurance, and practical web applications.',
    'I enjoy understanding the full product journey: what users need, how a solution should be built, where quality risks may hide, and what gives a team confidence to release.',
  ],
}

export const aboutPage = {
  label: 'About Me',
  heading: 'Building reliable software with development and quality in mind.',
  introduction:
    'A closer look at my professional journey, the work I do, and the principles that guide how I build and test software.',
  paragraphs: [
    'I’m a Software Developer and Test Engineer based in Johannesburg, South Africa, with a passion for building reliable software and ensuring exceptional quality. My experience spans software development, manual testing, quality assurance, and automation, allowing me to understand the complete software development lifecycle—from designing and building applications to validating that they perform as expected.',
    'Currently, I work as a Test Engineer I at Gaming Laboratories International (GLI), where I test gaming products against technical and regulatory requirements, create and execute test scenarios, document findings, and contribute to delivering high-quality, compliant software. This role has strengthened my analytical thinking, attention to detail, and ability to solve complex technical problems.',
    'Before joining GLI, I gained valuable experience through roles at Inspired Testing, Dynamic DNA, and Sci-Bono Discovery Centre, where I developed practical skills in software development, testing, and modern web technologies. These experiences helped me build a strong foundation in both programming and quality engineering.',
    'I enjoy creating practical web applications using technologies such as Java, Spring Boot, PHP, JavaScript, React, HTML, CSS, MySQL, and Node.js, while continuously expanding my knowledge in software testing and automation with tools like Selenium and TestNG.',
    'I believe great software is not only built—it is carefully tested, refined, and continuously improved. Whether I’m developing a new application or validating an existing one, my goal is always the same: to deliver software that is reliable, user-friendly, and built to a high standard.',
    'Outside of work, I enjoy learning new technologies, working on personal projects, improving my portfolio, reading technology content, and exploring ideas that help me grow professionally and personally.',
  ],
  highlights: [
    'Software Developer and Test Engineer',
    'Test Engineer I',
    'Gaming Laboratories International',
    'Inspired Testing',
    'Dynamic DNA',
    'Sci-Bono Discovery Centre',
  ],
  beliefs: [
    'Build with purpose.',
    'Test with precision.',
    'Never stop learning.',
  ],
  technologies: ['Java', 'Spring Boot', 'PHP', 'JavaScript', 'React', 'MySQL', 'Node.js', 'Selenium', 'TestNG'],
}

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Certifications', href: '/certifications' },
  { label: 'Contact', href: '/contact' },
]

export const highlights = [
  { value: 'GLI', label: 'Current role', detail: 'Test Engineer I' },
  { value: '6+', label: 'Years learning', detail: 'Technology + business' },
  { value: '4', label: 'Projects built', detail: 'Products + QA work' },
  { value: '4+', label: 'Certifications', detail: 'Testing + cloud' },
]

export const skillGroups = [
  {
    title: 'Software testing',
    description: 'Structured testing that makes quality visible and releases more dependable.',
    skills: ['Manual Testing', 'Functional Testing', 'Regression Testing', 'Test Case Design', 'Defect Reporting', 'Software QA', 'API Testing', 'Selenium', 'TestNG', 'ISTQB CTFL'],
  },
  {
    title: 'Development',
    description: 'Practical full-stack skills for creating maintainable web applications.',
    skills: ['Java', 'Spring Boot', 'PHP', 'JavaScript', 'React', 'HTML', 'CSS', 'Bootstrap', 'MySQL', 'Node.js'],
  },
  {
    title: 'Tools & workflow',
    description: 'The tools I use to build, investigate, collaborate, and deliver.',
    skills: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'Maven', 'XAMPP'],
  },
]

export const experience = [
  {
    role: 'Test Engineer I',
    company: 'Gaming Laboratories International',
    period: 'April 2025 — Present',
    current: true,
    summary: 'Testing gaming products where technical quality, regulatory compliance, and clear client communication all matter.',
    points: [
      'Test gaming products against technical and regulatory requirements.',
      'Create and execute focused test scenarios.',
      'Document findings and prepare clear test reports.',
      'Work with compliance requirements, client expectations, and internal testing processes.',
      'Support urgent and field-based testing when required.',
    ],
    technologies: ['Manual Testing', 'Compliance', 'Test Reporting', 'Quality Assurance'],
  },
  {
    role: 'Automation Intern / Software Tester',
    company: 'Inspired Testing',
    period: 'Dates to review',
    summary: 'Supported manual and automation testing while developing a stronger foundation in quality engineering.',
    points: [
      'Supported manual and automation testing activities.',
      'Created and executed test cases.',
      'Worked with Selenium, Java, and established testing processes.',
      'Contributed to assessment-platform testing.',
    ],
    technologies: ['Selenium', 'Java', 'Test Cases', 'Automation'],
  },
  {
    role: 'Systems Development Learner',
    company: 'Dynamic DNA',
    period: 'Dates to review',
    summary: 'Developed practical software development and testing skills across programming, databases, and web technologies.',
    points: ['Built a foundation in systems development.', 'Practised programming, databases, web technologies, and testing.'],
    technologies: ['Programming', 'Databases', 'Web Development', 'Testing'],
  },
  {
    role: 'Full-Stack Web Development Learner',
    company: 'Sci-Bono Discovery Centre',
    period: 'Dates to review',
    summary: 'Built practical projects while learning the technologies behind modern full-stack web applications.',
    points: ['Worked with PHP, JavaScript, Python, MySQL, HTML, CSS, React, and Node.js.', 'Built practical web-development projects.'],
    technologies: ['PHP', 'JavaScript', 'Python', 'React', 'Node.js'],
  },
]

export const projects = [
  {
    number: '01',
    title: 'TheeLocalGuy',
    type: 'Marketplace platform',
    status: 'In development',
    description: 'A marketplace designed to help local brands showcase products, reach customers, and grow through a shared digital platform.',
    tags: ['React', 'Java', 'Spring Boot', 'PHP', 'MySQL'],
    categories: ['Web', 'Java', 'React', 'PHP'],
    featured: true,
    features: ['Local brand discovery', 'Product marketplace', 'Customer connection'],
    lessons: 'Designing a platform around the needs of both sellers and customers requires clear domain boundaries and simple user journeys.',
  },
  {
    number: '02',
    title: 'TjoVtjo Sports',
    type: 'E-commerce application',
    status: 'Built project',
    description: 'A PHP and MySQL online store with customer accounts, catalogue browsing, cart and wishlist flows, checkout, reviews, delivery tracking, and admin management.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'E-commerce'],
    categories: ['Web', 'PHP'],
    featured: true,
    features: ['Accounts and catalogue', 'Cart, wishlist, and checkout', 'Reviews, delivery, and admin tools'],
    lessons: 'Full e-commerce flows sharpened my understanding of application state, relational data, and end-to-end customer journeys.',
  },
  {
    number: '03',
    title: 'HiredByInspired',
    type: 'Quality assurance contribution',
    status: 'Tested product',
    description: 'Contributed testing and quality assurance to an online candidate-assessment platform with testing and proctoring capabilities, while respecting confidential product details.',
    tags: ['Manual Testing', 'Test Cases', 'Quality Assurance'],
    categories: ['Testing'],
    featured: true,
    features: ['Candidate assessment', 'Proctoring workflows', 'Quality assurance contribution'],
    lessons: 'Testing assessment workflows reinforced the importance of privacy, edge cases, and communicating quality without exposing confidential details.',
  },
  {
    number: '04',
    title: 'Mothokwa Cleaning Services',
    type: 'Business website',
    status: 'Recent work',
    description: 'A modern, approachable web presence designed to help a cleaning-services business communicate its offer and make customer enquiries easier.',
    tags: ['Web Design', 'Responsive UI', 'JavaScript'],
    categories: ['Web'],
    featured: false,
    features: ['Service presentation', 'Responsive experience', 'Clear enquiry journey'],
    lessons: 'A focused business website succeeds when visual polish supports trust, clarity, and a direct path to contact.',
  },
]

export const education = [
  {
    institution: 'University of Johannesburg',
    qualification: 'Advanced Diploma in Business Management',
    period: 'February 2023 — December 2024',
  },
  {
    institution: 'University of Johannesburg',
    qualification: 'Diploma in Small Business Management',
    period: 'February 2018 — June 2022',
  },
]

export const certifications = [
  { issuer: 'SASTQB', title: 'ISTQB CTFL Foundation', date: 'April 2024' },
  { issuer: 'Dynamic DNA', title: 'NQF Level 4 Systems Development', date: 'Date to review' },
  { issuer: 'Microsoft', title: 'Azure Data Fundamentals (DP-900)', date: 'May 2024' },
  { issuer: 'Microsoft', title: 'Azure Fundamentals (AZ-900)', date: 'May 2024' },
]

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/Zwivhuya6132', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/zwivhuya-davhana-474210161/', icon: 'linkedin' },
]

export const contact = {
  heading: 'Have a role, project, or quality challenge in mind?',
  copy: 'The best way to reach me is through LinkedIn. You can also explore my public work and current projects on GitHub.',
}

export const values = [
  { title: 'Quality is a team habit', copy: 'I treat quality as an everyday engineering decision, not a final checkpoint.' },
  { title: 'Clarity creates momentum', copy: 'Clear requirements, useful documentation, and honest communication keep work moving.' },
  { title: 'Build for real people', copy: 'The best technical solution is the one that reliably solves a genuine user need.' },
  { title: 'Stay curious', copy: 'I learn by asking better questions, testing assumptions, and improving one iteration at a time.' },
]

export const strengths = [
  'Balances development speed with quality risk',
  'Communicates technical findings clearly',
  'Comfortable across code, testing, and business context',
  'Structured, dependable, and open to feedback',
]

export const faqs = [
  { question: 'What roles are you open to?', answer: 'Software development, test engineering, quality assurance, and hybrid roles where building and validating products overlap.' },
  { question: 'Are you available for project work?', answer: 'Yes. I am open to discussing focused web-development and quality-engineering projects with a clear scope and meaningful outcome.' },
  { question: 'Where are you based?', answer: 'I am based in Johannesburg, South Africa, and open to conversations about suitable on-site, hybrid, or remote opportunities.' },
  { question: 'What is the fastest way to reach you?', answer: 'LinkedIn is currently the best direct channel. The contact form is ready for a future email backend.' },
]
