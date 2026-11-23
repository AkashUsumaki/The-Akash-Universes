import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { SUN_CONFIG } from '@/data/planets';
import { useNavState } from '@/state/navigation';

export function SunIdentity({ reveal }: { reveal: number }) {
  const hovered = useNavState((s) => s.hovered) === 'SUN';
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime;
      ref.current.position.y = SUN_CONFIG.size + 7 + Math.sin(t * 0.5) * 0.4;
    }
  });

  const opacity = reveal * (hovered ? 1 : 0.92);

  return (
    <group ref={ref} position={[0, SUN_CONFIG.size + 7, 0]}>
      <Html center distanceFactor={80} zIndexRange={[60, 0]}>
        <div
          className="pointer-events-none select-none text-center"
          style={{ opacity }}
        >
          <h1
            className="font-sans text-4xl font-bold tracking-[0.3em] text-white md:text-5xl"
            style={{
              textShadow: '0 0 24px rgba(124,58,237,0.9), 0 0 60px rgba(14,165,233,0.5)',
            }}
          >
            {SUN_CONFIG.name}
          </h1>
          <p className="mt-3 font-mono text-[0.7rem] tracking-[0.45em] text-sky-300/90 md:text-xs">
            {SUN_CONFIG.role}
          </p>
          <p className="mt-1.5 font-mono text-[0.55rem] tracking-[0.35em] text-violet-300/70 md:text-[0.65rem]">
            {SUN_CONFIG.subtitle}
          </p>
          {hovered && (
            <p
              className="mt-4 animate-pulse font-mono text-[0.6rem] tracking-[0.4em] text-amber-200"
              style={{ textShadow: '0 0 16px rgba(251,191,36,0.8)' }}
            >
              ENTER MY WORLD
            </p>
          )}
        </div>
      </Html>
    </group>
  );
}

export function useIntroTimeline(duration: number, onDone: () => void) {
  const progressRef = useRef(0);
  const startRef = useRef<number | null>(null);
  const doneRef = useRef(false);
  const frames = useMemo(() => ({ onDone }), [onDone]);

  useFrame((state) => {
    if (doneRef.current) return;
    if (startRef.current === null) startRef.current = state.clock.elapsedTime;
    const elapsed = state.clock.elapsedTime - startRef.current;
    progressRef.current = THREE.MathUtils.clamp(elapsed / duration, 0, 1);
    if (progressRef.current >= 1) {
      doneRef.current = true;
      frames.onDone();
    }
  });

  return progressRef;
}
