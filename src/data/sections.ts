import type { SectionId } from '@/data/planets';

export interface SectionContent {
  overline: string;
  title: string;
  tagline: string;
  points: string[];
}

export const SECTION_CONTENT: Record<SectionId, SectionContent> = {
  ABOUT: {
    overline: 'PLANET · ABOUT',
    title: 'ABOUT',
    tagline: 'The person behind the code.',
    points: ['Background & story', 'Values & approach', 'Beyond the screen'],
  },
  SKILLS: {
    overline: 'PLANET · SKILLS',
    title: 'SKILLS',
    tagline: 'Tech stack, tools and craft.',
    points: ['Frontend engineering', 'Backend & APIs', 'AI / ML tooling'],
  },
  PROJECTS: {
    overline: 'PLANET · PROJECTS',
    title: 'PROJECTS',
    tagline: 'Selected work and builds.',
    points: ['Web applications', 'AI-powered tools', 'Open source'],
  },
  EDUCATION: {
    overline: 'PLANET · EDUCATION',
    title: 'EDUCATION',
    tagline: 'The academic journey.',
    points: ['Degrees', 'Coursework', 'Achievements'],
  },
  CERTIFICATIONS: {
    overline: 'PLANET · CERTIFICATIONS',
    title: 'CERTIFICATIONS',
    tagline: 'Credentials and milestones.',
    points: ['Industry certifications', 'Specialized courses', 'Specializations'],
  },
  EXPERIENCE: {
    overline: 'PLANET · EXPERIENCE',
    title: 'EXPERIENCE',
    tagline: 'The professional timeline.',
    points: ['Roles', 'Impact', 'Teams'],
  },
  CONTACT: {
    overline: 'PLANET · CONTACT',
    title: 'CONTACT',
    tagline: 'Open a communication channel.',
    points: ['Email', 'Socials', 'Availability'],
  },
};
