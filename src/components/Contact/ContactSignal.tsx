import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motionPrefs } from '@/state/world';
import { useResponsiveQuality } from '@/hooks/useSolarSystem';

/** Communication hub: glowing core with expanding signal wave rings. */
export function ContactSignal({ isActive }: { isActive: boolean }) {
  const { quality } = useResponsiveQuality();
  return (
    <div className="h-[320px] w-full md:h-[380px]" aria-hidden="true">
      <Canvas camera={{ fov: 50, position: [0, 3, 8.5] }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.5} />
        <pointLight position={[6, 6, 8]} intensity={70} color="#22d3ee" distance={45} />
        <pointLight position={[-6, -3, 5]} intensity={45} color="#7c3aed" distance={45} />
        <SignalBody active={isActive} quality={quality} />
      </Canvas>
    </div>
  );
}

function SignalBody({ active, quality }: { active: boolean; quality: 'high' | 'low' }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    const d = Math.min(delta, 1 / 20);
    if (group.current && !motionPrefs.reduced) group.current.rotation.y += d * 0.06;
  });

  return (
    <group ref={group}>
      {/* signal core */}
      <mesh>
        <icosahedronGeometry args={[1.15, quality === 'high' ? 1 : 0]} />
        <meshStandardMaterial
          color="#0d1b3a"
          roughness={0.3}
          metalness={0.7}
          emissive={active ? '#22d3ee' : '#0ea5e9'}
          emissiveIntensity={active ? 0.8 : 0.5}
          flatShading
        />
      </mesh>
      <sprite scale={[7, 7, 1]}>
        <spriteMaterial color="#0ea5e9" transparent opacity={active ? 0.2 : 0.13} blending={THREE.AdditiveBlending} depthWrite={false} />
      </sprite>
      {/* expanding signal waves */}
      {[2.4, 3.4, 4.4, 5.4].map((r, i) => (
        <SignalRing key={r} radius={r} offset={i * 1.2} active={active} />
      ))}
      {/* orbital ring */}
      <mesh rotation={[Math.PI / 2.3, 0, 0]}>
        <torusGeometry args={[4.9, 0.006, 6, 96]} />
        <meshBasicMaterial color="#7c3aed" transparent opacity={0.2} />
      </mesh>
    </group>
  );
}

function SignalRing({ radius, offset, active }: { radius: number; offset: number; active: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current || motionPrefs.reduced) return;
    const t = state.clock.elapsedTime;
    const cycle = ((t * 0.5 + offset) % 4.8) / 4.8; // 0..1
    const s = radius * (0.6 + cycle * 0.9);
    ref.current.scale.setScalar(s);
    const mat = ref.current.material as THREE.MeshBasicMaterial;
    mat.opacity = (active ? 0.5 : 0.3) * (1 - cycle) * (cycle > 0.05 ? 1 : 0);
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[1, 0.012, 6, 80]} />
      <meshBasicMaterial color="#22d3ee" transparent opacity={0.3} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  );
}
