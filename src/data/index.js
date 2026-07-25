// Central portfolio content. Review dates, links, and credential details here as they change.
export const profile = {
  name: 'Zwivhuya Davhana',
  initials: 'ZD',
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

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const highlights = [
  { value: '2', label: 'Professional disciplines', detail: 'Development + testing' },
  { value: '4', label: 'Career chapters', detail: 'Learning to delivery' },
  { value: '4', label: 'Featured projects', detail: 'Products + QA work' },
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
  },
  {
    role: 'Systems Development Learner',
    company: 'Dynamic DNA',
    period: 'Dates to review',
    summary: 'Developed practical software development and testing skills across programming, databases, and web technologies.',
    points: ['Built a foundation in systems development.', 'Practised programming, databases, web technologies, and testing.'],
  },
  {
    role: 'Full-Stack Web Development Learner',
    company: 'Sci-Bono Discovery Centre',
    period: 'Dates to review',
    summary: 'Built practical projects while learning the technologies behind modern full-stack web applications.',
    points: ['Worked with PHP, JavaScript, Python, MySQL, HTML, CSS, React, and Node.js.', 'Built practical web-development projects.'],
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
  },
  {
    number: '02',
    title: 'TjoVtjo Sports',
    type: 'E-commerce application',
    status: 'Built project',
    description: 'A PHP and MySQL online store with customer accounts, catalogue browsing, cart and wishlist flows, checkout, reviews, delivery tracking, and admin management.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'E-commerce'],
  },
  {
    number: '03',
    title: 'HiredByInspired',
    type: 'Quality assurance contribution',
    status: 'Tested product',
    description: 'Contributed testing and quality assurance to an online candidate-assessment platform with testing and proctoring capabilities, while respecting confidential product details.',
    tags: ['Manual Testing', 'Test Cases', 'Quality Assurance'],
  },
  {
    number: '04',
    title: 'Mothokwa Cleaning Services',
    type: 'Business website',
    status: 'Recent work',
    description: 'A modern, approachable web presence designed to help a cleaning-services business communicate its offer and make customer enquiries easier.',
    tags: ['Web Design', 'Responsive UI', 'JavaScript'],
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
