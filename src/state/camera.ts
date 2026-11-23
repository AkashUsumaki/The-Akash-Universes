import * as THREE from 'three';
import { PLANETS, SUN_CONFIG } from '@/data/planets';

export const OVERVIEW_POS = new THREE.Vector3(0, 34, 110);
export const OVERVIEW_TARGET = new THREE.Vector3(0, 0, 0);
export const UP = new THREE.Vector3(0, 1, 0);

export const cameraState = {
  /** GSAP-driven progress along the travel / return bezier (0..1). */
  travelT: 0,
  returnT: 0,
  /** Age counter for idle drift while in ACTIVE_SECTION. */
  driftAge: 0,
  activeTargetId: null as string | null,
  travelStart: new THREE.Vector3(),
  travelCtrl: new THREE.Vector3(),
  travelStartLook: new THREE.Vector3(),
  activeOffset: new THREE.Vector3(),
  returnStart: new THREE.Vector3(),
  returnCtrl: new THREE.Vector3(),
  returnStartLook: new THREE.Vector3(),
  /** Last point the camera looked at — kept current every frame. */
  lastLookAt: new THREE.Vector3(0, 0, 0),
};

export const planetPositions = new Map<string, THREE.Vector3>();

export function getTargetPosition(id: string, out: THREE.Vector3): THREE.Vector3 {
  if (id === 'SUN') return out.set(0, 0, 0);
  const pos = planetPositions.get(id);
  return pos ? out.copy(pos) : out.set(0, 0, 0);
}

export function activeOffsetDistance(id: string): number {
  if (id === 'SUN') return SUN_CONFIG.size * 2.9;
  const planet = PLANETS.find((p) => p.id === id);
  return (planet ? planet.size : 2) * 3.4 + 3.5;
}

export function quadBezier(
  out: THREE.Vector3,
  a: THREE.Vector3,
  b: THREE.Vector3,
  c: THREE.Vector3,
  t: number
): THREE.Vector3 {
  const it = 1 - t;
  const w0 = it * it;
  const w1 = 2 * it * t;
  const w2 = t * t;
  return out.set(
    w0 * a.x + w1 * b.x + w2 * c.x,
    w0 * a.y + w1 * b.y + w2 * c.y,
    w0 * a.z + w1 * b.z + w2 * c.z
  );
}
