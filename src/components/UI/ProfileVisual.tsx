import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motionPrefs } from '@/state/world';
import { useResponsiveQuality } from '@/hooks/useSolarSystem';

/** Futuristic holographic developer silhouette — abstract, not a realistic face. */
export function ProfileVisual() {
  const { quality } = useResponsiveQuality();
  return (
    <div className="aspect-square w-full" aria-hidden="true">
      <Canvas camera={{ fov: 45, position: [0, 0, 7] }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.25} />
        <pointLight position={[4, 3, 5]} intensity={40} color="#7c3aed" distance={30} />
        <pointLight position={[-4, -2, 3]} intensity={30} color="#0ea5e9" distance={30} />
        <Hologram quality={quality} />
      </Canvas>
    </div>
  );
}

function Hologram({ quality }: { quality: 'high' | 'low' }) {
  const group = useRef<THREE.Group>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const scanRef = useRef<THREE.Mesh>(null);

  const particles = useMemo(() => {
    const count = quality === 'high' ? 120 : 50;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.6 + Math.random() * 1.2;
      const theta = Math.random() * Math.PI * 2;
      arr[i * 3] = r * Math.cos(theta);
      arr[i * 3 + 1] = (Math.random() - 0.5) * 4;
      arr[i * 3 + 2] = r * Math.sin(theta);
    }
    return arr;
  }, [quality]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const d = Math.min(delta, 1 / 20);
    if (group.current && !motionPrefs.reduced) {
      group.current.rotation.y += d * 0.15;
      group.current.position.y = Math.sin(t * 0.6) * 0.12;
    }
    if (ring1.current) ring1.current.rotation.z = t * 0.25;
    if (ring2.current) ring2.current.rotation.z = -t * 0.18;
    if (scanRef.current && !motionPrefs.reduced) {
      scanRef.current.position.y = Math.sin(t * 0.7) * 1.4;
    }
  });

  return (
    <group ref={group}>
      {/* abstract head silhouette */}
      <mesh position={[0, 0.7, 0]}>
        <sphereGeometry args={[0.85, quality === 'high' ? 32 : 16, quality === 'high' ? 32 : 16]} />
        <meshStandardMaterial color="#0b0b1e" roughness={0.35} metalness={0.7} />
      </mesh>
      {/* shoulders */}
      <mesh position={[0, -1.1, 0]}>
        <cylinderGeometry args={[1.15, 1.4, 1.2, quality === 'high' ? 32 : 16, 1, false]} />
        <meshStandardMaterial color="#0b0b1e" roughness={0.4} metalness={0.6} />
      </mesh>
      {/* holographic wireframe overlay on head */}
      <mesh position={[0, 0.7, 0]} scale={1.03}>
        <sphereGeometry args={[0.85, 20, 20]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.18} />
      </mesh>
      {/* rim-lit glow shell */}
      <mesh position={[0, 0.7, 0]} scale={1.14}>
        <sphereGeometry args={[0.85, 24, 24]} />
        <meshBasicMaterial color="#7c3aed" transparent opacity={0.08} side={THREE.BackSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      {/* rotating rings */}
      <mesh ref={ring1} rotation={[Math.PI / 2.3, 0, 0]}>
        <torusGeometry args={[1.7, 0.015, 8, 64]} />
        <meshBasicMaterial color="#7c3aed" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 1.8, 0.4, 0]}>
        <torusGeometry args={[2.0, 0.012, 8, 64]} />
        <meshBasicMaterial color="#0ea5e9" transparent opacity={0.4} />
      </mesh>
      {/* holo scan line */}
      <mesh ref={scanRef} rotation={[0, 0, 0]}>
        <torusGeometry args={[1.32, 0.006, 8, 48]} />
        <meshBasicMaterial color="#67e8f9" transparent opacity={0.5} />
      </mesh>
      {/* particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.045} color="#818cf8" transparent opacity={0.6} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
    </group>
  );
}
