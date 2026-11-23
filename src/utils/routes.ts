import type { SectionId } from '@/data/planets';

export type NavTarget = SectionId | 'SUN';

const HASH_TO_SECTION: Record<string, SectionId> = {
  about: 'ABOUT',
  skills: 'SKILLS',
  projects: 'PROJECTS',
  education: 'EDUCATION',
  certifications: 'CERTIFICATIONS',
  experience: 'EXPERIENCE',
  contact: 'CONTACT',
};

export function targetFromHash(): NavTarget | null {
  const h = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (h === 'home') return 'SUN';
  return HASH_TO_SECTION[h] ?? null;
}

export function setHash(target: NavTarget | null) {
  const path = target ? (target === 'SUN' ? '#/home' : `#/${target.toLowerCase()}`) : '#/';
  history.replaceState(null, '', path);
}
