export type SectionId =
  | 'ABOUT'
  | 'SKILLS'
  | 'PROJECTS'
  | 'EDUCATION'
  | 'CERTIFICATIONS'
  | 'EXPERIENCE'
  | 'CONTACT';

export interface PlanetConfig {
  id: SectionId;
  label: string;
  size: number;
  orbitRadius: number;
  /** radians per second */
  orbitSpeed: number;
  /** radians per second, self-rotation */
  rotationSpeed: number;
  /** orbital plane tilt in radians */
  inclination: number;
  /** starting angle in radians */
  phase: number;
  color: string;
  colorAccent: string;
  atmosphereColor: string;
  emissiveIntensity: number;
  /** kind of procedural body to render */
  variant:
    | 'earth'
    | 'tech'
    | 'rocky'
    | 'ice'
    | 'metal'
    | 'dark'
    | 'ocean';
  hasRing?: boolean;
  ringColor?: string;
  moons?: number;
  timelineColor?: string;
}

export const SUN_CONFIG = {
  size: 7,
  color: '#ffb347',
  glowColor: '#ff8c2b',
  name: 'AKASH K',
  role: 'FULL STACK DEVELOPER',
  subtitle: 'AI / ML ENTHUSIAST',
};

export const PLANETS: PlanetConfig[] = [
  {
    id: 'ABOUT',
    label: 'ABOUT',
    size: 2.4,
    orbitRadius: 16,
    orbitSpeed: 0.14,
    rotationSpeed: 0.35,
    inclination: 0.05,
    phase: 0.4,
    color: '#1a5fb4',
    colorAccent: '#4fa3ff',
    atmosphereColor: '#3b82f6',
    emissiveIntensity: 0.06,
    variant: 'earth',
  },
  {
    id: 'SKILLS',
    label: 'SKILLS',
    size: 1.9,
    orbitRadius: 22,
    orbitSpeed: 0.1,
    rotationSpeed: 0.28,
    inclination: 0.12,
    phase: 2.2,
    color: '#0e7490',
    colorAccent: '#22d3ee',
    atmosphereColor: '#22d3ee',
    emissiveIntensity: 0.12,
    variant: 'tech',
    hasRing: true,
    ringColor: '#22d3ee',
  },
  {
    id: 'PROJECTS',
    label: 'PROJECTS',
    size: 2.2,
    orbitRadius: 28,
    orbitSpeed: 0.08,
    rotationSpeed: 0.32,
    inclination: -0.08,
    phase: 4.0,
    color: '#92613a',
    colorAccent: '#c98a5a',
    atmosphereColor: '#c98a5a',
    emissiveIntensity: 0.04,
    variant: 'rocky',
    moons: 3,
  },
  {
    id: 'EDUCATION',
    label: 'EDUCATION',
    size: 2.0,
    orbitRadius: 34,
    orbitSpeed: 0.065,
    rotationSpeed: 0.26,
    inclination: 0.1,
    phase: 5.3,
    color: '#93c5fd',
    colorAccent: '#e0f2fe',
    atmosphereColor: '#bfdbfe',
    emissiveIntensity: 0.1,
    variant: 'ice',
    hasRing: true,
    ringColor: '#e0f2fe',
  },
  {
    id: 'CERTIFICATIONS',
    label: 'CERTIFICATIONS',
    size: 1.8,
    orbitRadius: 40,
    orbitSpeed: 0.05,
    rotationSpeed: 0.3,
    inclination: -0.14,
    phase: 1.1,
    color: '#a8a29e',
    colorAccent: '#e7e5e4',
    atmosphereColor: '#d6d3d1',
    emissiveIntensity: 0.18,
    variant: 'metal',
  },
  {
    id: 'EXPERIENCE',
    label: 'EXPERIENCE',
    size: 2.3,
    orbitRadius: 47,
    orbitSpeed: 0.04,
    rotationSpeed: 0.22,
    inclination: 0.16,
    phase: 3.4,
    color: '#44403c',
    colorAccent: '#a78bfa',
    atmosphereColor: '#a78bfa',
    emissiveIntensity: 0.08,
    variant: 'dark',
    hasRing: true,
    ringColor: '#a78bfa',
    timelineColor: '#a78bfa',
  },
  {
    id: 'CONTACT',
    label: 'CONTACT',
    size: 1.9,
    orbitRadius: 54,
    orbitSpeed: 0.032,
    rotationSpeed: 0.3,
    inclination: -0.06,
    phase: 0.2,
    color: '#1d4ed8',
    colorAccent: '#60a5fa',
    atmosphereColor: '#60a5fa',
    emissiveIntensity: 0.1,
    variant: 'ocean',
  },
];

export interface MoonConfig {
  distance: number;
  size: number;
  speed: number;
  tilt: number;
  phase: number;
}

export const MOON_CONFIGS: MoonConfig[] = [
  { distance: 4.2, size: 0.28, speed: 1.4, tilt: 0.3, phase: 0 },
  { distance: 5.4, size: 0.2, speed: -1.0, tilt: -0.5, phase: 2.1 },
  { distance: 6.4, size: 0.34, speed: 0.7, tilt: 0.8, phase: 4.2 },
];

export interface DistantPlanet {
  position: [number, number, number];
  size: number;
  color: string;
  emissive: string;
}

export const DISTANT_PLANETS: DistantPlanet[] = [
  { position: [-420, 90, -520], size: 26, color: '#4c1d95', emissive: '#7c3aed' },
  { position: [500, -60, -640], size: 34, color: '#0c4a6e', emissive: '#0ea5e9' },
  { position: [180, 140, -780], size: 20, color: '#1e1b4b', emissive: '#6366f1' },
];

export interface WormholeConfig {
  position: [number, number, number];
  scale: number;
  rotation: [number, number, number];
  speed: number;
}

export const WORMHOLES: WormholeConfig[] = [
  { position: [-700, 120, -950], scale: 90, rotation: [0.4, 0.2, 0.6], speed: 0.06 },
  { position: [760, -100, -900], scale: 70, rotation: [-0.3, 0.5, -0.4], speed: 0.045 },
  { position: [60, 260, -1050], scale: 55, rotation: [0.6, -0.3, 0.2], speed: 0.05 },
];

export interface BlackHoleConfig {
  position: [number, number, number];
  scale: number;
  diskColor: string;
  speed: number;
}

export const BLACK_HOLES: BlackHoleConfig[] = [
  { position: [-850, -160, -1100], scale: 110, diskColor: '#7c3aed', speed: 0.12 },
  { position: [900, 200, -1150], scale: 90, diskColor: '#0ea5e9', speed: 0.09 },
];
