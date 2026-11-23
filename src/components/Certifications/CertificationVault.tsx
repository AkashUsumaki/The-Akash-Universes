import { useRef, useState } from 'react';
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { certifications, type Certification } from '@/data/certifications';
import { motionPrefs } from '@/state/world';
import { useResponsiveQuality } from '@/hooks/useSolarSystem';

/** 3D credential vault: certificates orbit a glowing vault core. */
export function CertificationVault({
  selectedId,
  onSelect,
}: {
  selectedId: string | null;
  onSelect: (c: Certification) => void;
}) {
  const { quality } = useResponsiveQuality();
  return (
    <div className="h-[380px] w-full md:h-[440px]" aria-hidden="true">
      <Canvas camera={{ fov: 50, position: [0, 3, 9] }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.45} />
        <pointLight position={[6, 6, 8]} intensity={80} color="#7c3aed" distance={45} />
        <pointLight position={[-6, -3, 5]} intensity={50} color="#0ea5e9" distance={45} />
        <VaultBody selectedId={selectedId} onSelect={onSelect} quality={quality} />
      </Canvas>
    </div>
  );
}

function VaultBody({
  selectedId,
  onSelect,
  quality,
}: {
  selectedId: string | null;
  onSelect: (c: Certification) => void;
  quality: 'high' | 'low';
}) {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const d = Math.min(delta, 1 / 20);
    if (group.current && !motionPrefs.reduced) {
      group.current.rotation.y += d * 0.07;
    }
  });

  const certs = certifications;

  return (
    <group ref={group}>
      {/* vault core */}
      <mesh>
        <icosahedronGeometry args={[1.1, quality === 'high' ? 1 : 0]} />
        <meshStandardMaterial
          color="#181040"
          roughness={0.3}
          metalness={0.75}
          emissive="#7c3aed"
          emissiveIntensity={0.5}
          flatShading
        />
      </mesh>
      <sprite scale={[6, 6, 1]}>
        <spriteMaterial color="#7c3aed" transparent opacity={0.16} blending={THREE.AdditiveBlending} depthWrite={false} />
      </sprite>
      {/* vault rings */}
      {[2.2, 3.0, 3.8].map((r, i) => (
        <mesh key={r} rotation={[Math.PI / 2 + i * 0.35, 0, i * 0.5]}>
          <torusGeometry args={[r, 0.008, 6, 96]} />
          <meshBasicMaterial color={i % 2 === 0 ? '#7c3aed' : '#0ea5e9'} transparent opacity={0.22} />
        </mesh>
      ))}
      {/* subtle orbital path back toward Education */}
      <mesh rotation={[Math.PI / 2.6, 0.4, 0]}>
        <torusGeometry args={[4.6, 0.005, 6, 96]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.12} />
      </mesh>
      {certs.map((cert, i) => (
        <CertificateObject
          key={cert.id}
          cert={cert}
          index={i}
          total={certs.length}
          selected={selectedId === cert.id}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

function CertificateObject({
  cert,
  index,
  total,
  selected,
  onSelect,
}: {
  cert: Certification;
  index: number;
  total: number;
  selected: boolean;
  onSelect: (c: Certification) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const radius = 5.2;
  const angle = (index / Math.max(1, total)) * Math.PI * 2;
  const tilt = 0.25;

  useFrame((state, delta) => {
    const d = Math.min(delta, 1 / 20);
    const t = state.clock.elapsedTime;
    const speed = motionPrefs.reduced ? 0.02 : (hovered || selected ? 0.06 : 0.16);
    const a = angle + t * speed;
    if (group.current) {
      group.current.position.set(
        Math.cos(a) * radius,
        Math.sin(a) * radius * tilt + Math.sin(t * 0.7 + index * 2) * 0.12,
        Math.sin(a) * radius
      );
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        hovered || selected ? 0 : Math.sin(t * 0.2) * 0.3,
        1 - Math.exp(-4 * d)
      );
      const s = THREE.MathUtils.lerp(group.current.scale.x, hovered || selected ? 1.25 : 1, 1 - Math.exp(-8 * d));
      group.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={group}>
      <group
        onPointerOver={(e: ThreeEvent<PointerEvent>) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
        onClick={(e: ThreeEvent<MouseEvent>) => {
          e.stopPropagation();
          onSelect(cert);
        }}
      >
        {/* holographic document */}
        <mesh>
          <boxGeometry args={[1.5, 1.0, 0.05]} />
          <meshStandardMaterial
            color="#0d0d24"
            roughness={0.35}
            metalness={0.6}
            emissive={hovered || selected ? '#67e8f9' : '#7c3aed'}
            emissiveIntensity={hovered || selected ? 0.5 : 0.2}
          />
        </mesh>
        {/* glowing frame edges */}
        <mesh>
          <boxGeometry args={[1.58, 1.08, 0.06]} />
          <meshBasicMaterial color={hovered || selected ? '#a5f3fc' : '#7c3aed'} wireframe transparent opacity={hovered || selected ? 0.7 : 0.3} />
        </mesh>
      </group>
      {(hovered || selected) && (
        <Html center distanceFactor={10} position={[0, 0.9, 0]} zIndexRange={[80, 0]}>
          <div className="planet-label pointer-events-none select-none whitespace-nowrap text-center" style={{ fontSize: '0.5rem', maxWidth: '10rem', whiteSpace: 'normal' }}>
            {cert.title}
            <div className="mt-1 font-normal tracking-[0.25em] text-white/55" style={{ fontSize: '0.42rem' }}>
              CLICK TO VIEW
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
