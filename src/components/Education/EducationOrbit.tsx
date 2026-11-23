import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { education, type EducationStage } from '@/data/education';
import { motionPrefs } from '@/state/world';
import { useResponsiveQuality } from '@/hooks/useSolarSystem';

/** 3D orbital academic archive: stages spiral inward, B.Tech at the center. */
export function EducationOrbit({
  selectedId,
  onSelect,
}: {
  selectedId: string | null;
  onSelect: (s: EducationStage) => void;
}) {
  const { quality } = useResponsiveQuality();
  return (
    <div className="h-[360px] w-full md:h-[420px]" aria-hidden="true">
      <Canvas camera={{ fov: 50, position: [0, 4.5, 9] }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.5} />
        <pointLight position={[6, 6, 8]} intensity={70} color="#7c3aed" distance={45} />
        <pointLight position={[-6, -4, 5]} intensity={45} color="#0ea5e9" distance={45} />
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
  onSelect: (s: EducationStage) => void;
  quality: 'high' | 'low';
}) {
  const group = useRef<THREE.Group>(null);
  const stages = education;

  useFrame((state, delta) => {
    const d = Math.min(delta, 1 / 20);
    if (group.current && !motionPrefs.reduced) {
      group.current.rotation.y += d * 0.08;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.04;
    }
  });

  // outer → inner: SSLC outermost, B.Tech at center
  const radii = [4.2, 3.1, 0];
  const angles = [0.4, 2.4, 0];

  return (
    <group ref={group}>
      {/* connecting spiral path */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.65, 0.006, 6, 96]} />
        <meshBasicMaterial color="#7c3aed" transparent opacity={0.18} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.55, 0.006, 6, 96]} />
        <meshBasicMaterial color="#0ea5e9" transparent opacity={0.14} />
      </mesh>

      {stages.map((stage, i) =>
        stage.type === 'college' ? (
          <CenterStructure key={stage.id} stage={stage} selected={selectedId === stage.id} onSelect={onSelect} quality={quality} />
        ) : (
          <StageNode
            key={stage.id}
            stage={stage}
            radius={radii[i] ?? 4}
            angle={angles[i] ?? i}
            selected={selectedId === stage.id}
            onSelect={onSelect}
          />
        )
      )}
    </group>
  );
}

function StageNode({
  stage,
  radius,
  angle,
  selected,
  onSelect,
}: {
  stage: EducationStage;
  radius: number;
  angle: number;
  selected: boolean;
  onSelect: (s: EducationStage) => void;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const size = stage.id === 'hsc' ? 0.34 : 0.28;

  useFrame((state, delta) => {
    const d = Math.min(delta, 1 / 20);
    if (!mesh.current) return;
    const target = size * (hovered || selected ? 1.55 : 1);
    const s = THREE.MathUtils.lerp(mesh.current.scale.x, target, 1 - Math.exp(-8 * d));
    mesh.current.scale.setScalar(s);
    if (!motionPrefs.reduced) {
      const t = state.clock.elapsedTime;
      mesh.current.position.y = Math.sin(t * 0.8 + radius) * 0.15;
    }
  });

  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;

  return (
    <mesh
      ref={mesh}
      position={[x, 0, z]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(stage);
      }}
    >
      <sphereGeometry args={[1, 24, 24]} />
      <meshStandardMaterial
        color="#12122a"
        roughness={0.4}
        metalness={0.6}
        emissive={hovered || selected ? '#67e8f9' : '#7c3aed'}
        emissiveIntensity={hovered || selected ? 1.0 : 0.45}
      />
      {(hovered || selected) && (
        <Html center distanceFactor={10} position={[0, 0.8, 0]} zIndexRange={[80, 0]}>
          <div className="planet-label pointer-events-none select-none whitespace-nowrap text-center" style={{ fontSize: '0.55rem' }}>
            {stage.level}
            <div className="mt-1 font-normal tracking-[0.15em] text-sky-300/80" style={{ fontSize: '0.45rem' }}>
              {stage.institution}
            </div>
            <div className="mt-0.5 font-normal tracking-[0.25em] text-white/60" style={{ fontSize: '0.45rem' }}>
              {stage.scoreLabel}: {stage.score}
            </div>
          </div>
        </Html>
      )}
    </mesh>
  );
}

function CenterStructure({
  stage,
  selected,
  onSelect,
  quality,
}: {
  stage: EducationStage;
  selected: boolean;
  onSelect: (s: EducationStage) => void;
  quality: 'high' | 'low';
}) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const d = Math.min(delta, 1 / 20);
    if (group.current && !motionPrefs.reduced) {
      group.current.rotation.y += d * 0.2;
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.08;
    }
  });

  return (
    <group>
      <group
        ref={group}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(stage);
        }}
      >
        <mesh>
          <icosahedronGeometry args={[1.0, quality === 'high' ? 1 : 0]} />
          <meshStandardMaterial
            color="#1a1040"
            roughness={0.35}
            metalness={0.7}
            emissive={hovered || selected ? '#a78bfa' : '#7c3aed'}
            emissiveIntensity={hovered || selected ? 0.9 : 0.4}
            flatShading
          />
        </mesh>
      </group>
      <mesh rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.45, 0.015, 8, 64]} />
        <meshBasicMaterial color="#0ea5e9" transparent opacity={hovered || selected ? 0.6 : 0.3} />
      </mesh>
      {(hovered || selected) && (
        <Html center distanceFactor={11} position={[0, 1.7, 0]} zIndexRange={[80, 0]}>
          <div className="planet-label pointer-events-none select-none whitespace-nowrap text-center" style={{ fontSize: '0.55rem' }}>
            B.TECH IT
            <div className="mt-1 font-normal tracking-[0.15em] text-sky-300/80" style={{ fontSize: '0.45rem' }}>
              CGPA: {stage.score}
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
