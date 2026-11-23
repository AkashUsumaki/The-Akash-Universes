import { useRef, useState } from 'react';
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { experience, type ExperienceEntry } from '@/data/experience';
import { motionPrefs } from '@/state/world';
import { useResponsiveQuality } from '@/hooks/useSolarSystem';

/** 3D mission archive: entries orbit the Experience planet. */
export function ExperienceOrbit({
  selectedId,
  onSelect,
}: {
  selectedId: string | null;
  onSelect: (e: ExperienceEntry) => void;
}) {
  const { quality } = useResponsiveQuality();
  return (
    <div className="h-[340px] w-full md:h-[400px]" aria-hidden="true">
      <Canvas camera={{ fov: 50, position: [0, 3.5, 9] }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.45} />
        <pointLight position={[6, 6, 8]} intensity={70} color="#a78bfa" distance={45} />
        <pointLight position={[-6, -3, 5]} intensity={45} color="#0ea5e9" distance={45} />
        <OrbitBody selectedId={selectedId} onSelect={onSelect} quality={quality} />
      </Canvas>
    </div>
  );
}

function OrbitBody({
  selectedId,
  onSelect,
  quality,
}: {
  selectedId: string | null;
  onSelect: (e: ExperienceEntry) => void;
  quality: 'high' | 'low';
}) {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    const d = Math.min(delta, 1 / 20);
    if (group.current && !motionPrefs.reduced) group.current.rotation.y += d * 0.07;
  });
  const entries = experience;

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.2, quality === 'high' ? 1 : 0]} />
        <meshStandardMaterial
          color="#15102e"
          roughness={0.4}
          metalness={0.65}
          emissive="#a78bfa"
          emissiveIntensity={0.4}
          flatShading
        />
      </mesh>
      <sprite scale={[6.5, 6.5, 1]}>
        <spriteMaterial color="#a78bfa" transparent opacity={0.14} blending={THREE.AdditiveBlending} depthWrite={false} />
      </sprite>
      {entries.map((entry, i) => (
        <MissionNode
          key={entry.id}
          entry={entry}
          index={i}
          total={entries.length}
          selected={selectedId === entry.id}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

function MissionNode({
  entry,
  index,
  total,
  selected,
  onSelect,
}: {
  entry: ExperienceEntry;
  index: number;
  total: number;
  selected: boolean;
  onSelect: (e: ExperienceEntry) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const radius = 4.4;
  const angle = (index / Math.max(1, total)) * Math.PI * 2;

  useFrame((state, delta) => {
    const d = Math.min(delta, 1 / 20);
    const t = state.clock.elapsedTime;
    const speed = motionPrefs.reduced ? 0.02 : hovered || selected ? 0.08 : 0.2;
    const a = angle + t * speed;
    if (group.current) {
      group.current.position.set(
        Math.cos(a) * radius,
        Math.sin(a) * radius * 0.2 + Math.sin(t * 0.7 + index * 2) * 0.14,
        Math.sin(a) * radius
      );
      const s = THREE.MathUtils.lerp(group.current.scale.x, hovered || selected ? 1.35 : 1, 1 - Math.exp(-8 * d));
      group.current.scale.setScalar(s);
    }
  });

  return (
    <>
      {/* thin orbital path */}
      <mesh rotation={[Math.PI / 2 + 0.2, 0, 0]}>
        <torusGeometry args={[radius, 0.006, 6, 96]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={hovered || selected ? 0.3 : 0.1} />
      </mesh>
      <group ref={group}>
        <mesh
          onPointerOver={(e: ThreeEvent<PointerEvent>) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
          onClick={(e: ThreeEvent<MouseEvent>) => {
            e.stopPropagation();
            onSelect(entry);
          }}
        >
          <octahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial
            color="#12122a"
            roughness={0.35}
            metalness={0.7}
            emissive={hovered || selected ? '#c4b5fd' : '#a78bfa'}
            emissiveIntensity={hovered || selected ? 1.0 : 0.5}
            flatShading
          />
        </mesh>
        {(hovered || selected) && (
          <Html center distanceFactor={10} position={[0, 0.85, 0]} zIndexRange={[80, 0]}>
            <div className="planet-label pointer-events-none select-none whitespace-nowrap text-center" style={{ fontSize: '0.5rem', maxWidth: '11rem', whiteSpace: 'normal' }}>
              {entry.role}
              <div className="mt-1 font-normal tracking-[0.15em] text-sky-300/80" style={{ fontSize: '0.45rem' }}>
                {entry.company} · {entry.duration}
              </div>
            </div>
          </Html>
        )}
      </group>
    </>
  );
}
