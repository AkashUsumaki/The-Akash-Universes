import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import {
  OVERVIEW_POS,
  OVERVIEW_TARGET,
  UP,
  cameraState,
  getTargetPosition,
  activeOffsetDistance,
  quadBezier,
} from '@/state/camera';
import { pointer, motionPrefs } from '@/state/world';
import { navigation, useNavState, type NavTarget } from '@/state/navigation';
import { setHash } from '@/utils/routes';

export type CameraMode = 'ORBIT_OVERVIEW' | 'CINEMATIC_TRAVEL' | 'ACTIVE_SECTION' | 'RETURNING';

const tmpTarget = new THREE.Vector3();
const tmpPos = new THREE.Vector3();
const tmpLook = new THREE.Vector3();
const tmpDir = new THREE.Vector3();
const tmpRight = new THREE.Vector3();

let activeTween: gsap.core.Tween | null = null;

export function CameraController({ introProgress }: { introProgress: number }) {
  const { camera } = useThree();
  const modeRef = useRef<CameraMode>('ORBIT_OVERVIEW');
  const smooth = useRef({ x: 0, y: 0 });
  const selected = useNavState((s) => s.selected);

  useEffect(() => {
    if (selected) travelTo(selected, modeRef, camera);
  }, [selected, camera]);

  useEffect(() => {
    const onReturn = () => returnToOverview(modeRef, camera);
    window.addEventListener('nav:return', onReturn);
    return () => window.removeEventListener('nav:return', onReturn);
  }, [camera]);

  useFrame((state, delta) => {
    const d = Math.min(delta, 1 / 20);
    cameraState.driftAge += d;
    const mode = modeRef.current;

    if (mode === 'ORBIT_OVERVIEW') {
      const reduced = motionPrefs.reduced;
      smooth.current.x = THREE.MathUtils.damp(smooth.current.x, reduced ? 0 : pointer.x, 2.2, d);
      smooth.current.y = THREE.MathUtils.damp(smooth.current.y, reduced ? 0 : pointer.y, 2.2, d);
      const pullBack = THREE.MathUtils.lerp(28, 1, introProgress);
      const lift = THREE.MathUtils.lerp(6, OVERVIEW_POS.y, introProgress);
      const t = state.clock.elapsedTime;
      tmpPos.set(
        OVERVIEW_POS.x + smooth.current.x * 14 + Math.sin(t * 0.04) * 2,
        lift + smooth.current.y * 8,
        OVERVIEW_POS.z * pullBack + Math.sin(t * 0.05) * 4
      );
      camera.position.lerp(tmpPos, 1 - Math.exp(-6 * d));
      camera.lookAt(OVERVIEW_TARGET);
      cameraState.lastLookAt.copy(OVERVIEW_TARGET);
    } else if (mode === 'CINEMATIC_TRAVEL') {
      const id = cameraState.activeTargetId;
      if (id) {
        getTargetPosition(id, tmpTarget);
        const dist = activeOffsetDistance(id);
        // End point rides with the planet's live orbital position.
        tmpDir.copy(cameraState.travelStart).sub(tmpTarget);
        if (tmpDir.lengthSq() < 1e-6) tmpDir.set(0, 0.35, 1);
        tmpDir.normalize();
        tmpPos.copy(tmpTarget).addScaledVector(tmpDir, dist);
        tmpPos.y += dist * 0.22;
        tmpRight.crossVectors(UP, tmpDir).normalize();
        tmpPos.addScaledVector(tmpRight, dist * 0.25);
        cameraState.activeOffset.copy(tmpPos).sub(tmpTarget);

        quadBezier(tmpPos, cameraState.travelStart, cameraState.travelCtrl, tmpPos, Math.max(0, cameraState.travelT));
        camera.position.copy(tmpPos);
        tmpLook.lerpVectors(cameraState.travelStartLook, tmpTarget, Math.min(1, cameraState.travelT * 1.15));
        camera.lookAt(tmpLook);
        cameraState.lastLookAt.copy(tmpLook);
      }
    } else if (mode === 'ACTIVE_SECTION') {
      const id = cameraState.activeTargetId;
      if (id) {
        getTargetPosition(id, tmpTarget);
        tmpPos.copy(tmpTarget).add(cameraState.activeOffset);
        if (!motionPrefs.reduced) {
          tmpPos.applyAxisAngle(UP, Math.sin(cameraState.driftAge * 0.08) * 0.02);
        }
        camera.position.lerp(tmpPos, 1 - Math.exp(-8 * d));
        camera.lookAt(tmpTarget);
        cameraState.lastLookAt.copy(tmpTarget);
      }
    } else if (mode === 'RETURNING') {
      quadBezier(tmpPos, cameraState.returnStart, cameraState.returnCtrl, OVERVIEW_POS, Math.max(0, cameraState.returnT));
      camera.position.copy(tmpPos);
      tmpLook.lerpVectors(cameraState.returnStartLook, OVERVIEW_TARGET, cameraState.returnT);
      camera.lookAt(tmpLook);
      cameraState.lastLookAt.copy(tmpLook);
    }
  });

  return null;
}

function travelTo(id: string, modeRef: React.MutableRefObject<CameraMode>, camera: THREE.Camera) {
  activeTween?.kill();
  navigation.setTransitioning(true);
  cameraState.activeTargetId = id;
  cameraState.travelStart.copy(camera.position);
  cameraState.travelStartLook.copy(cameraState.lastLookAt);

  getTargetPosition(id, tmpTarget);
  cameraState.travelCtrl
    .lerpVectors(cameraState.travelStart, tmpTarget, 0.4)
    .add(tmpDir.set(0, 14, 0))
    .addScaledVector(tmpRight.copy(cameraState.travelStart).sub(tmpTarget).normalize(), -10);

  cameraState.travelT = 0;
  modeRef.current = 'CINEMATIC_TRAVEL';

  const duration = motionPrefs.reduced ? 0.6 : 3.2;
  activeTween = gsap.to(cameraState, {
    travelT: 1,
    duration,
    ease: 'power2.inOut',
    onComplete: () => {
      modeRef.current = 'ACTIVE_SECTION';
      cameraState.driftAge = 0;
      navigation.setTransitioning(false);
      navigation.setActive(id as NavTarget);
      setHash(id as NavTarget);
      window.dispatchEvent(new CustomEvent('nav:arrived', { detail: id }));
    },
  });
}

export function returnToOverview(
  modeRef: React.MutableRefObject<CameraMode>,
  camera: THREE.Camera
) {
  activeTween?.kill();
  navigation.setTransitioning(true);
  cameraState.returnStart.copy(camera.position);
  cameraState.returnStartLook.copy(cameraState.lastLookAt);
  cameraState.returnT = 0;
  modeRef.current = 'RETURNING';
  navigation.setActive(null);
  setHash(null);

  cameraState.returnCtrl
    .lerpVectors(cameraState.returnStart, OVERVIEW_POS, 0.45)
    .add(tmpDir.set(0, 26, 0));

  const duration = motionPrefs.reduced ? 0.6 : 2.8;
  activeTween = gsap.to(cameraState, {
    returnT: 1,
    duration,
    ease: 'power2.inOut',
    onComplete: () => {
      modeRef.current = 'ORBIT_OVERVIEW';
      cameraState.activeTargetId = null;
      navigation.setTransitioning(false);
      window.dispatchEvent(new CustomEvent('nav:overview'));
    },
  });
}
