export interface SkillCategory {
  id: 'languages' | 'web' | 'tools' | 'databases';
  category: string;
  items: string[];
  placeholderHint: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  period: string;
  problemSolved: string;
  role: string;
  techUsed: string[];
  githubUrl: string;
  demoUrl: string;
  screenshot?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  major: string;
  year: string;
  location: string;
  details?: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  highlights: string[];
}

export interface CertificateItem {
  id: string;
  name: string;
  issuer?: string;
  date?: string;
  credentialUrl?: string;
}

export interface ReferenceItem {
  name: string;
  role: string;
  phone: string;
  email: string;
}

export interface ContactLinks {
  email: string;
  phone: string;
  website: string;
  github: string;
  linkedin: string;
  telegram: string;
}

export interface PortfolioData {
  /**
   * When true, missing fields or links display a clearly marked placeholder.
   * Set to false to hide empty sections or unconfigured placeholders.
   */
  showMissingPlaceholders: boolean;
  personal: {
    name: string;
    role: string;
    location: string;
    university: string;
    universityShort: string;
    major: string;
    year: string;
    gpa: string;
    careerGoal: string;
    valueStatement: string;
    photo: string;
    cvFile: string;
    cvFileName: string;
  };
  about: {
    bio: string;
    spokenLanguages: { name: string; level: string }[];
    interests: string[];
  };
  skills: SkillCategory[];
  projects: ProjectItem[];
  education: EducationItem[];
  experience: ExperienceItem[];
  certificates: CertificateItem[];
  contact: ContactLinks;
  reference: ReferenceItem | null;
}

export const portfolioData: PortfolioData = {
  showMissingPlaceholders: true,

  personal: {
    name: 'San Bunsak',
    role: 'IT Support',
    location: 'Dangkor, Phnom Penh',
    university: 'Royal University of Phnom Penh',
    universityShort: 'RUPP',
    major: 'Information Technology',
    year: 'Year 3',
    gpa: '3.8 / 4.0',
    careerGoal: 'IT Field Experience',
    valueStatement:
      'Motivated year 3 Information Technology student seeking opportunities to improve programming, networking, and problem-solving skills while gaining practical experience in the IT field.',
    photo:
      '/assets/aistudio/telegram-peer-photo-size-5-6129911663298285394-1-0-0_23ec9deb.jpg',
    cvFile: '/assets/aistudio/CV_san_bonsak_710083a3.pdf',
    cvFileName: 'CV_san_bonsak.pdf',
  },

  about: {
    bio: 'Motivated year 3 Information Technology student seeking opportunities to improve programming, networking, and problem-solving skills while gaining practical experience in the IT field. Passionate about learning new technologies and contributing to team projects.',
    spokenLanguages: [
      { name: 'Khmer', level: 'Native' },
      { name: 'English', level: 'Intermediate' },
    ],
    interests: [
      'Coding',
      'Web development',
      'Robotics',
      'Reading technology blogs',
      'Reading book',
    ],
  },

  skills: [
    {
      id: 'languages',
      category: 'Programming Languages',
      items: ['Python', 'C / C++', 'Java'],
      placeholderHint: 'Add programming languages in src/data/portfolio.ts',
    },
    {
      id: 'web',
      category: 'Web Technologies',
      items: ['HTML', 'CSS'],
      placeholderHint: 'Add web technologies and frameworks in src/data/portfolio.ts',
    },
    {
      id: 'tools',
      category: 'Software & Tools',
      items: ['Microsoft Word / PowerPoint', 'Visual Studio Code'],
      placeholderHint: 'Add developer tools in src/data/portfolio.ts',
    },
    {
      id: 'databases',
      category: 'Databases',
      items: ['MySQL', 'Database'],
      placeholderHint: 'Add database technologies in src/data/portfolio.ts',
    },
  ],

  projects: [
    {
      id: 'bookstore',
      name: 'BookStore',
      period: '2025–2026',
      problemSolved: '',
      role: '',
      techUsed: [],
      githubUrl: '',
      demoUrl: '',
      screenshot: '',
    },
    {
      id: 'rc-car-robotic',
      name: 'RC car robotic',
      period: '2025–2026',
      problemSolved: '',
      role: '',
      techUsed: [],
      githubUrl: '',
      demoUrl: '',
      screenshot: '',
    },
    {
      id: 'student-management',
      name: 'Student management',
      period: '2025–2026',
      problemSolved: '',
      role: '',
      techUsed: [],
      githubUrl: '',
      demoUrl: '',
      screenshot: '',
    },
  ],

  education: [
    {
      id: 'rupp-it',
      institution: 'Royal University of Phnom Penh',
      major: 'Information Technology, Year 2',
      year: 'September 2024 – Present',
      location: 'Phnom Penh, Cambodia',
      details: 'GPA: 3.8 / 4.0',
    },
    {
      id: 'hun-sen-slaku',
      institution: 'Hun Sen Slaku High School',
      major: 'BacII · Science',
      year: '2023 – 2024',
      location: 'Cambodia',
      details: 'Grade: B',
    },
  ],

  experience: [
    {
      id: 'computer-lab-assistant',
      title: 'Computer Lab Assistant',
      organization: 'University Computer Center',
      period: '2024 – 2025',
      highlights: [
        'Assisted students with computer and software issues',
        'Helped maintain computer equipment in the lab',
        'Supported staff during training sessions',
      ],
    },
  ],

  certificates: [
    {
      id: 'english-level-1-2',
      name: 'English Language Course Certificate – Level 1-2',
    },
    {
      id: 'basic-computer-skills',
      name: 'Basic Computer Skills (Word, Power Point, Excel) Certificate',
    },
    {
      id: 'networking-fundamentals',
      name: 'Networking Fundamentals Certificate',
    },
  ],

  contact: {
    email: 'sanbonsak06@gmail.com',
    phone: '+885 9025530',
    website: 'https://www.sanbonsak07.com',
    github: '',
    linkedin: '',
    telegram: '',
  },

  reference: {
    name: 'Souerng Brsouer',
    role: 'Student, Faculty of Information Technology',
    phone: '+885 862420',
    email: 'brsouer6@gmail.com',
  },
};
