export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  credentialUrl: string;
  /** path under /public, e.g. /certificates/full-stack-web-development.png — leave "" until a real file exists */
  asset: string;
  description: string;
  skills: string[];
}

export const certifications: Certification[] = [
  {
    id: 'full-stack-web-development',
    title: 'Full Stack Web Development Intern Certificate',
    issuer: '',
    date: '',
    credentialId: '',
    credentialUrl: '',
    asset: '',
    description: '',
    skills: [],
  },
];

export const hasAsset = (c: Certification) => Boolean(c.asset);
export const hasCredentialUrl = (c: Certification) => Boolean(c.credentialUrl);
