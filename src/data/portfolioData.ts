import profileImage from '../assets/profile_image.jpg';
import planncoImg from '../assets/plannco.png';
import movieImg from '../assets/movie.png';
import hospitalImg from '../assets/hospital.png';
import hotelImg from '../assets/hotel/hotel3.jpeg';
import posImg from '../assets/pos/img4.png';
import schoolImg from '../assets/teacher/img1.png';
import wedayImg from '../assets/weday/1.png';

import lvl4Cert from '../assets/certificate/lvl4.jpeg';
import lvl5Cert from '../assets/certificate/lvl5.jpeg';
import lvl6Cert from '../assets/certificate/lvl6.jpeg';
import reactCert from '../assets/certificate/react.jpeg';

import type {
  PersonalInfo,
  AboutInfo,
  SkillCategory,
  SoftSkill,
  ProjectItem,
  ExperienceItem,
  EducationItem,
  CertificationItem,
  SocialLink,
} from '../types/portfolio';

export const personalInfo: PersonalInfo = {
  fullName: 'Sa Shine Htet Nyein',
  shortName: 'Shine Htet Nyein',
  role: 'Frontend Developer',
  headline: 'Building Digital Experiences Through Code & Creativity.',
  supportingText:
    "I'm a Computing graduate and developer focused on building modern, responsive, and user-friendly web applications. I enjoy transforming ideas into functional digital experiences through clean code, thoughtful design, and continuous learning.",
  email: 'shinehtetnyein05@gmail.com',
  phone: '09-978 868 561',
  location: 'Ahlone, Yangon, Myanmar',
  profileImage,
  availabilityNote: 'Open to Frontend Developer roles & collaborative web projects',
  emailJs: {
    serviceId: 'service_lw3z6st',
    templateId: 'template_biara5i',
    publicKey: 'AxXacYexN3iEwZ-2h',
  },
};

export const aboutInfo: AboutInfo = {
  heading: 'More Than Just Writing Code.',
  paragraphs: [
    "I'm a Computing graduate passionate about frontend development and building meaningful digital products.",
    'I enjoy working with modern web technologies, creating responsive interfaces, integrating APIs, and turning complex requirements into simple user experiences.',
    "Through personal, academic, and practical development projects, I've gained experience working across frontend and backend technologies.",
    "I'm continuously improving my skills and looking for opportunities to grow as a Frontend Developer while contributing to real-world products.",
  ],
  highlights: [
    {
      label: 'Education',
      title: 'B.Sc. in Computing (First Class Honours)',
      detail: 'University of Greenwich, following NCC Level 4 & 5 Diplomas at MST College.',
    },
    {
      label: 'Development Interests',
      title: 'Interactive UI & Frontend Architecture',
      detail: 'Component systems, responsive layouts, accessibility, and fluid motion design.',
    },
    {
      label: 'Technical Focus',
      title: 'React, TypeScript & API-Driven Apps',
      detail: 'Connecting clean frontend interfaces with Laravel, Node.js, and MySQL backends.',
    },
    {
      label: 'Professional Goal',
      title: 'Frontend Developer Role',
      detail: 'Collaborating with product teams to ship reliable, user-focused web software.',
    },
  ],
};

export const skills: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    summary: 'Building accessible, responsive user interfaces and modular single-page applications.',
    items: [
      {
        id: 'html5',
        name: 'HTML5',
        logoId: 'html5',
        brandColor: '#E34F26',
        category: 'frontend',
        context: 'Semantic markup & accessibility',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
      },
      {
        id: 'css3',
        name: 'CSS3',
        logoId: 'css3',
        brandColor: '#1572B6',
        category: 'frontend',
        context: 'Modern Grid, Flexbox & animations',
        url: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        logoId: 'javascript',
        brandColor: '#F7DF1E',
        category: 'frontend',
        context: 'ES6+ interactive application logic',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
      },
      {
        id: 'typescript',
        name: 'TypeScript',
        logoId: 'typescript',
        brandColor: '#3178C6',
        category: 'frontend',
        context: 'Typed components & data contracts',
        url: 'https://www.typescriptlang.org/',
      },
      {
        id: 'react',
        name: 'React',
        logoId: 'react',
        brandColor: '#61DAFB',
        category: 'frontend',
        context: 'Hooks, routing & reusable UI',
        url: 'https://react.dev/',
      },
      {
        id: 'material-ui',
        name: 'Material UI',
        logoId: 'mui',
        brandColor: '#007FFF',
        category: 'frontend',
        context: 'Component theming & UI systems',
        url: 'https://mui.com/',
      },
      {
        id: 'responsive-design',
        name: 'Responsive Web Design',
        logoId: 'responsive',
        brandColor: '#38BDF8',
        category: 'frontend',
        context: 'Mobile-first multi-breakpoint layouts',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    summary: 'Designing application endpoints and connecting client workflows to server data.',
    items: [
      {
        id: 'php',
        name: 'PHP',
        logoId: 'php',
        brandColor: '#777BB4',
        category: 'backend',
        context: 'Server-side scripting & POS logic',
        url: 'https://www.php.net/',
      },
      {
        id: 'laravel',
        name: 'Laravel',
        logoId: 'laravel',
        brandColor: '#FF2D20',
        category: 'backend',
        context: 'MVC architecture, Inertia.js & APIs',
        url: 'https://laravel.com/',
      },
      {
        id: 'nodejs',
        name: 'Node.js',
        logoId: 'nodejs',
        brandColor: '#5FA04E',
        category: 'backend',
        context: 'JavaScript runtime & build tooling',
        url: 'https://nodejs.org/',
      },
      {
        id: 'rest-api',
        name: 'REST API',
        logoId: 'rest-api',
        brandColor: '#6366F1',
        category: 'backend',
        context: 'Auth flows, validation & JSON endpoints',
      },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    summary: 'Modeling relational schemas, queries, and transactional workflows.',
    items: [
      {
        id: 'mysql',
        name: 'MySQL',
        logoId: 'mysql',
        brandColor: '#4479A1',
        category: 'database',
        context: 'Relational modeling & query design',
        url: 'https://www.mysql.com/',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    summary: 'Daily workflow tools for version control, prototyping, and code authoring.',
    items: [
      {
        id: 'git',
        name: 'Git',
        logoId: 'git',
        brandColor: '#F05032',
        category: 'tools',
        context: 'Branching & commit workflows',
        url: 'https://git-scm.com/',
      },
      {
        id: 'github',
        name: 'GitHub',
        logoId: 'github',
        brandColor: '#F8FAFC',
        category: 'tools',
        context: 'Repository hosting & collaboration',
        url: 'https://github.com/',
      },
      {
        id: 'vscode',
        name: 'Visual Studio Code',
        logoId: 'vscode',
        brandColor: '#007ACC',
        category: 'tools',
        context: 'Primary development environment',
        url: 'https://code.visualstudio.com/',
      },
      {
        id: 'figma',
        name: 'Figma',
        logoId: 'figma',
        brandColor: '#A259FF',
        category: 'tools',
        context: 'UI wireframes & design handoff',
        url: 'https://www.figma.com/',
      },
    ],
  },
];

export const softSkills: SoftSkill[] = [
  {
    title: 'Team Collaboration',
    description: 'Coordinating API contracts, design reviews, and feature delivery with backend and design peers.',
  },
  {
    title: 'Clear Communication',
    description: 'Explaining technical concepts simply through student instruction and stakeholder updates.',
  },
  {
    title: 'Analytical Problem Solving',
    description: 'Breaking multi-role operational requirements into structured UI flows and reliable code.',
  },
  {
    title: 'Continuous Learning',
    description: 'Steadily expanding from core HTML/CSS and PHP into TypeScript, React, and interactive 3D web.',
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'gym-nfc-pos',
    indexLabel: '01',
    title: 'Gym NFC & POS Management System',
    role: 'Full-Stack & Frontend Developer',
    status: 'In Development',
    featured: true,
    category: 'Full-Stack',
    description:
      'A gym management ecosystem designed to streamline membership operations, NFC-based attendance, point-of-sale transactions, and administrative workflows.',
    technologies: ['C#', 'Laravel', 'React', 'MySQL', 'REST API'],
    highlights: [
      'Member management',
      'NFC attendance tracking',
      'POS checkout operations',
      'Product & inventory management',
      'REST API integration',
      'Administrative dashboard',
    ],
    previewType: 'gym-nfc',
  },
  {
    id: 'school-management',
    indexLabel: '02',
    title: 'School Management System',
    role: 'Frontend & API Integration',
    status: 'Completed',
    featured: true,
    category: 'Full-Stack',
    description:
      'A modular school management platform designed to support academic administration, student management, teachers, courses, examinations, attendance, and educational workflows.',
    technologies: ['Laravel', 'React', 'Inertia.js', 'MySQL'],
    highlights: [
      'Student & teacher portals',
      'Course & timetable scheduling',
      'Examinations & grading workflows',
      'Attendance & homework tracking',
    ],
    image: schoolImg,
    detailsUrl: '/projects/school',
  },
  {
    id: 'brayton-church',
    indexLabel: '03',
    title: 'Brayton Church Application',
    role: 'Cross-Platform Application Developer',
    status: 'In Development',
    featured: true,
    category: 'Mobile',
    description:
      'A cross-platform church application designed to provide a convenient digital experience for accessing church information and resources.',
    technologies: ['Cross-Platform', 'Mobile UI', 'Digital Content'],
    highlights: [
      'Mobile application experience',
      'Cross-platform development',
      'User-friendly interface',
      'Digital content access',
    ],
    previewType: 'brayton-church',
  },
  {
    id: 'weday-admin',
    indexLabel: '04',
    title: 'We Day Social Commerce Admin Panel',
    role: 'Frontend Developer (React)',
    status: 'Completed',
    featured: false,
    category: 'Frontend',
    description:
      'Developed an admin panel for a social commerce platform with reusable React components, protected routes, token-based authentication, and product/order workflows.',
    technologies: ['React', 'JavaScript', 'REST API'],
    image: wedayImg,
    detailsUrl: '/projects/weday',
  },
  {
    id: 'hotel-booking',
    indexLabel: '05',
    title: 'Hotel Booking Management System',
    role: 'Backend & Systems Developer',
    status: 'Completed',
    featured: false,
    category: 'Full-Stack',
    description:
      'Built reservation logic with check-in/check-out validation, room availability management, and an administrative dashboard using PHP and Laravel.',
    technologies: ['PHP', 'Laravel', 'MySQL'],
    image: hotelImg,
    detailsUrl: '/projects/hotel',
  },
  {
    id: 'pos-system',
    indexLabel: '06',
    title: 'POS System',
    role: 'Full-Stack Developer',
    status: 'Completed',
    featured: false,
    category: 'Full-Stack',
    description:
      'Implemented sales billing, receipt generation, real-time inventory stock tracking, and sales reporting features using PHP and MySQL.',
    technologies: ['PHP', 'MySQL'],
    image: posImg,
    detailsUrl: '/projects/pos',
  },
  {
    id: 'movies-react',
    indexLabel: '07',
    title: 'Movies Discovery App',
    role: 'Frontend Developer',
    status: 'Completed',
    featured: false,
    category: 'Frontend',
    description:
      'Built a responsive React application with reusable functional components, Redux state management, and REST API integration for movie search and filtering.',
    technologies: ['React', 'Redux', 'JavaScript', 'REST API'],
    image: movieImg,
    githubUrl: 'https://github.com/shinehtetnyein/movie_project',
  },
  {
    id: 'plannco-home',
    indexLabel: '08',
    title: 'Plannco Home Decoration',
    role: 'Frontend Developer',
    status: 'Completed',
    featured: false,
    category: 'Frontend',
    description:
      'Designed and built a responsive home decoration showcase using semantic HTML, modern CSS, and interactive JavaScript UI sections.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    image: planncoImg,
    liveUrl: 'https://shinehtetnyein.github.io/plannco/',
  },
  {
    id: 'mention-hospital',
    indexLabel: '09',
    title: 'Mention Hospital Web Portal',
    role: 'Frontend Developer',
    status: 'Completed',
    featured: false,
    category: 'Frontend',
    description:
      'Developed a responsive healthcare landing website featuring structured navigation, service sections, and mobile-first layout behavior.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    image: hospitalImg,
    liveUrl: 'https://shinehtetnyein.github.io/hospital_pj/',
  },
  {
    id: 'hiking-app',
    indexLabel: '10',
    title: 'M-Hike Mobile App',
    role: 'Mobile Developer',
    status: 'Completed',
    featured: false,
    category: 'Mobile',
    description:
      'Built a cross-platform hiking companion using React Native and Kotlin modules with user authentication and trail activity logging.',
    technologies: ['React Native', 'Kotlin'],
    previewType: 'mobile-hike',
    githubUrl: 'https://github.com/shinehtetnyein/m_hike',
  },
  {
    id: 'homeless-ui',
    indexLabel: '11',
    title: 'Homeless Support UI Prototype',
    role: 'UI/UX Designer',
    status: 'Completed',
    featured: false,
    category: 'UI/UX',
    description:
      'Created wireframes and interactive Axure prototypes focused on user-centered navigation flows, accessibility, and iterative layout improvements.',
    technologies: ['Axure', 'UI/UX'],
    previewType: 'ux-wireframe',
    liveUrl: 'https://ig7bih.axshare.com/?g=4',
  },
];

export const experience: ExperienceItem[] = [
  {
    id: 'react-developer',
    role: 'React Developer',
    organization: 'Myday Thukywal Co.Ltd',
    period: '2025 - 2026',
    focus: 'Frontend Development',
    summary:
      'Built modular, user-centric React applications with REST API integration, state management, and client-side routing.',
    bullets: [
      'Built responsive web applications using React.js with modular component architecture.',
      'Integrated REST APIs with token-based flows, structured error handling, and loading states.',
      'Implemented client-side routing and code splitting to keep single-page views responsive.',
      'Collaborated with designers and backend teams to deliver production-ready interfaces.',
    ],
  },
  {
    id: 'programming-instructor',
    role: 'Programming Instructor & Teaching Guide',
    organization: 'Teaching & Student Mentoring',
    period: '2023 - Present',
    focus: 'Education & Fundamentals',
    summary:
      'Teaching beginner Python programming, programming fundamentals, and foundational web technologies to students.',
    bullets: [
      'Teach beginner Python programming, variables, control flow, and core problem-solving concepts.',
      'Explain programming fundamentals across HTML, CSS, JavaScript, Java, and Python.',
      'Support beginner learners through hands-on coding exercises, debugging, and IT fundamentals.',
    ],
  },
  {
    id: 'junior-designer-it',
    role: 'Junior Graphic Designer & IT Support',
    organization: 'Yangon Shwe Hpar See Convenience Store',
    period: '2023 (6 months)',
    focus: 'Design & Operations Support',
    summary:
      'Produced promotional visual materials while supporting day-to-day store computer systems and troubleshooting.',
    bullets: [
      'Created promotional flyers and banners using Adobe Photoshop and Illustrator.',
      'Troubleshot hardware and software issues to keep store operations running smoothly.',
    ],
  },
  {
    id: 'hardware-intern',
    role: 'Computer Hardware Intern',
    organization: 'Laptop For You',
    period: '2023 (3 months)',
    focus: 'Hardware & Systems',
    summary:
      'Installed operating systems and drivers, diagnosed boot/performance issues, and assisted with laptop upgrades.',
    bullets: [
      'Configured operating systems, drivers, and end-user application environments.',
      'Diagnosed and repaired laptop hardware components, peripherals, and boot failures.',
    ],
  },
];

export const education: EducationItem[] = [
  {
    id: 'bsc-computing',
    degree: 'Bachelor of Science in Computing (First Class Honours)',
    institution: 'University of Greenwich, UK',
    period: '2024 - 2025',
    description:
      'Focused on software engineering, web technologies, database systems, and system analysis.',
  },
  {
    id: 'ncc-diploma',
    degree: 'NCC Level 4 & Level 5 Diploma in Computing',
    institution: 'MST College, Myanmar',
    period: '2022 - 2024',
    description:
      'Completed foundation and advanced diploma studies covering programming fundamentals, computer systems, networking, and application development.',
  },
];

export const certifications: CertificationItem[] = [
  {
    id: 1,
    title: 'Bachelor of Science in Computing',
    issuer: 'University of Greenwich',
    date: '2026',
    image: lvl6Cert,
    description: 'First Class Honours degree in Computing from the University of Greenwich.',
  },
  {
    id: 2,
    title: 'Level 5 Diploma in Computing',
    issuer: 'NCC Education',
    date: '2025',
    image: lvl5Cert,
    description: 'Advanced diploma covering software engineering, databases, and web development.',
  },
  {
    id: 3,
    title: 'Level 4 Diploma in Computing',
    issuer: 'NCC Education',
    date: '2024',
    image: lvl4Cert,
    description: 'Diploma in Computing focused on programming concepts and system design.',
  },
  {
    id: 4,
    title: 'Professional React Course',
    issuer: 'CODE LAB',
    date: '2024',
    image: reactCert,
    description: 'Practical certification in modern React component architecture and state management.',
  },
];

export const socialLinks: SocialLink[] = [
  {
    id: 'email',
    label: 'Email',
    displayValue: 'shinehtetnyein05@gmail.com',
    href: 'mailto:shinehtetnyein05@gmail.com',
  },
  {
    id: 'github',
    label: 'GitHub',
    displayValue: 'github.com/shinehtetnyein',
    href: 'https://github.com/shinehtetnyein',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    displayValue: 'linkedin.com/in/your-profile (placeholder)',
    href: 'https://www.linkedin.com',
    isPlaceholder: true,
  },
  {
    id: 'phone',
    label: 'Phone',
    displayValue: '09-978 868 561',
    href: 'tel:09978868561',
  },
];
