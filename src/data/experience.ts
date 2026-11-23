export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  /** path under /public when a real certificate file exists — leave "" until then */
  certificate: string;
}

export const experience: ExperienceEntry[] = [
  {
    id: 'learnflu-full-stack-intern',
    role: 'Full Stack Web Development Intern',
    company: 'Learnflu',
    duration: '3 Months',
    location: '',
    startDate: '',
    endDate: '',
    description: '',
    responsibilities: [],
    technologies: [],
    certificate: '',
  },
];

export const hasCertificate = (e: ExperienceEntry) => Boolean(e.certificate);
