export type ProjectCategory = 'web' | 'aiml' | 'fullstack' | 'data';

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  web: 'WEB',
  aiml: 'AI / ML',
  fullstack: 'FULL STACK',
  data: 'DATA',
};

export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  categories: ProjectCategory[];
  description: string;
  technologies: string[];
  github: string;
  live: string;
  featured: boolean;
}

/**
 * Replace "#" for github/live once real URLs exist.
 * Set featured: true on the one project to highlight.
 */
export const PROJECTS: Project[] = [
  {
    id: 'ai-text-detector',
    title: 'AI vs Human Text Detection',
    shortTitle: 'AI TEXT DETECTOR',
    categories: ['aiml', 'fullstack'],
    description:
      'A machine learning web application that classifies text as AI-generated or human-written, served through a Flask interface.',
    technologies: ['Python', 'Machine Learning', 'Flask', 'HTML', 'CSS'],
    github: '#',
    live: '#',
    featured: true,
  },
  {
    id: 'ai-chatbot',
    title: 'AI Chatbot',
    shortTitle: 'AI CHATBOT',
    categories: ['aiml', 'web'],
    description:
      'A conversational chatbot that understands user queries and responds naturally using language models.',
    technologies: ['Python', 'NLP', 'JavaScript', 'HTML', 'CSS'],
    github: '#',
    live: '#',
    featured: false,
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce Website',
    shortTitle: 'E-COMMERCE',
    categories: ['web', 'fullstack'],
    description:
      'A full-stack e-commerce experience with product browsing, cart and checkout flows.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express.js'],
    github: '#',
    live: '#',
    featured: false,
  },
  {
    id: 'student-management',
    title: 'Student Management System',
    shortTitle: 'STUDENT MGMT',
    categories: ['fullstack', 'data'],
    description:
      'A structured system for managing student records, courses and academic data.',
    technologies: ['Java', 'MySQL', 'HTML', 'CSS'],
    github: '#',
    live: '#',
    featured: false,
  },
  {
    id: 'portfolio',
    title: 'Portfolio Website',
    shortTitle: 'PORTFOLIO',
    categories: ['web'],
    description:
      'An interactive 3D solar-system portfolio built with React, Three.js and a cinematic camera system.',
    technologies: ['React', 'TypeScript', 'Three.js', 'GSAP'],
    github: '#',
    live: '#',
    featured: false,
  },
  {
    id: 'ai-platform-performance',
    title: 'AI Platform Performance',
    shortTitle: 'AI PLATFORM',
    categories: ['data', 'aiml'],
    description:
      'A data-focused analysis of AI platform performance metrics with visual reporting.',
    technologies: ['Python', 'Machine Learning', 'Data Analysis'],
    github: '#',
    live: '#',
    featured: false,
  },
  {
    id: 'online-food-survey',
    title: 'Online Food Survey',
    shortTitle: 'FOOD SURVEY',
    categories: ['data', 'web'],
    description:
      'A survey platform collecting and visualizing online food preferences and trends.',
    technologies: ['Python', 'Data Analysis', 'HTML', 'CSS'],
    github: '#',
    live: '#',
    featured: false,
  },
];

export const projectShort = (p: Project, fallback = 'VIEW PROJECT') => p.shortTitle ?? fallback;
