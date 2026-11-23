import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { mulberry32 } from '@/utils/noise';
import { DISTANT_PLANETS } from '@/data/planets';

interface StarsProps {
  count?: number;
  reveal?: number;
}

export function Stars({ count = 6000, reveal = 1 }: StarsProps) {
  const nearRef = useRef<THREE.Points>(null);
  const farRef = useRef<THREE.Points>(null);

  const layers = useMemo(() => {
    const rand = mulberry32(42);
    const nearCount = Math.floor(count * 0.35);
    const farCount = count - nearCount;

    const near = new Float32Array(nearCount * 3);
    const nearColors = new Float32Array(nearCount * 3);
    const far = new Float32Array(farCount * 3);
    const farColors = new Float32Array(farCount * 3);

    const c1 = new THREE.Color('#ffffff');
    const c2 = new THREE.Color('#a5b4fc');
    const c3 = new THREE.Color('#67e8f9');

    for (let i = 0; i < nearCount; i++) {
      const r = 200 + rand() * 500;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      near[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      near[i * 3 + 1] = r * Math.cos(phi);
      near[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      const col = rand() < 0.6 ? c1 : rand() < 0.5 ? c2 : c3;
      const b = 0.7 + rand() * 0.3;
      nearColors[i * 3] = col.r * b;
      nearColors[i * 3 + 1] = col.g * b;
      nearColors[i * 3 + 2] = col.b * b;
    }
    for (let i = 0; i < farCount; i++) {
      const r = 800 + rand() * 1400;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      far[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      far[i * 3 + 1] = r * Math.cos(phi);
      far[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      const col = rand() < 0.7 ? c1 : c2;
      const b = 0.4 + rand() * 0.5;
      farColors[i * 3] = col.r * b;
      farColors[i * 3 + 1] = col.g * b;
      farColors[i * 3 + 2] = col.b * b;
    }
    return { near, nearColors, far, farColors, nearCount, farCount };
  }, [count]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (nearRef.current) nearRef.current.rotation.y = t * 0.004;
    if (farRef.current) farRef.current.rotation.y = t * 0.001;
  });

  return (
    <group visible={reveal > 0.01}>
      <points ref={farRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[layers.far, 3]} />
          <bufferAttribute attach="attributes-color" args={[layers.farColors, 3]} />
        </bufferGeometry>
        <pointsMaterial size={1.4} vertexColors transparent opacity={0.55 * reveal} sizeAttenuation depthWrite={false} />
      </points>
      <points ref={nearRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[layers.near, 3]} />
          <bufferAttribute attach="attributes-color" args={[layers.nearColors, 3]} />
        </bufferGeometry>
        <pointsMaterial size={2.4} vertexColors transparent opacity={0.85 * reveal} sizeAttenuation depthWrite={false} />
      </points>
    </group>
  );
}

export function CosmicParticles({ count = 900, reveal = 1 }: StarsProps) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const rand = mulberry32(77);
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 60 + rand() * 400;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi) * 0.5;
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.008;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.05;
    }
  });

  return (
    <points ref={ref} visible={reveal > 0.01}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={1.1} color="#818cf8" transparent opacity={0.35 * reveal} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

export function DistantPlanets({ reveal = 1 }: { reveal?: number }) {
  return (
    <group visible={reveal > 0.2}>
      {DISTANT_PLANETS.map((p, i) => (
        <mesh key={i} position={p.position} scale={[p.size, p.size, p.size]}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color={p.color} emissive={p.emissive} emissiveIntensity={0.25} roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}
