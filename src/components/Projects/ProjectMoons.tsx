import { useRef, useState } from 'react';
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { PROJECTS, type Project } from '@/data/projects';
import { motionPrefs } from '@/state/world';
import { useResponsiveQuality } from '@/hooks/useSolarSystem';
import { pointer } from '@/state/world';

interface MoonOrbitProps {
  project: Project;
  index: number;
  dimmed: boolean;
  selectedId: string | null;
  onSelect: (p: Project) => void;
}

const ORBITS = [
  { r: 2.6, tilt: 0.1, speed: 0.5, size: 0.42 },
  { r: 3.4, tilt: -0.3, speed: 0.36, size: 0.36 },
  { r: 4.2, tilt: 0.22, speed: 0.28, size: 0.4 },
  { r: 5.0, tilt: -0.15, speed: 0.22, size: 0.34 },
  { r: 5.8, tilt: 0.4, speed: 0.18, size: 0.38 },
  { r: 6.6, tilt: -0.26, speed: 0.15, size: 0.36 },
  { r: 7.4, tilt: 0.32, speed: 0.12, size: 0.4 },
];

const THEME_COLORS: Record<string, string> = {
  aiml: '#a78bfa',
  web: '#22d3ee',
  fullstack: '#67e8f9',
  data: '#93c5fd',
};

export function ProjectMoons({
  visibleProjects,
  selectedId,
  onSelect,
}: {
  visibleProjects: Project[];
  selectedId: string | null;
  onSelect: (p: Project) => void;
}) {
  const { quality } = useResponsiveQuality();
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <Canvas
        camera={{ fov: 50, position: [0, 3.5, 10] }}
        dpr={[1, 1.5]}
        style={{ pointerEvents: 'none' }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[6, 6, 8]} intensity={80} color="#7c3aed" distance={50} />
        <pointLight position={[-6, -3, 5]} intensity={50} color="#0ea5e9" distance={50} />
        <CenterPlanet quality={quality} />
        {visibleProjects.map((project, i) => (
          <ProjectMoon
            key={project.id}
            project={project}
            index={i}
            dimmed={false}
            selectedId={selectedId}
            onSelect={onSelect}
          />
        ))}
      </Canvas>
    </div>
  );
}

function CenterPlanet({ quality }: { quality: 'high' | 'low' }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    const d = Math.min(delta, 1 / 20);
    if (ref.current && !motionPrefs.reduced) ref.current.rotation.y += d * 0.1;
  });
  return (
    <group>
      <mesh ref={ref}>
        <sphereGeometry args={[1.5, quality === 'high' ? 48 : 24, quality === 'high' ? 48 : 24]} />
        <meshStandardMaterial color="#221643" roughness={0.7} metalness={0.3} emissive="#7c3aed" emissiveIntensity={0.25} />
      </mesh>
      <mesh scale={1.18}>
        <sphereGeometry args={[1.5, 24, 24]} />
        <meshBasicMaterial color="#7c3aed" transparent opacity={0.1} side={THREE.BackSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <sprite scale={[7, 7, 1]}>
        <spriteMaterial color="#7c3aed" transparent opacity={0.14} blending={THREE.AdditiveBlending} depthWrite={false} />
      </sprite>
    </group>
  );
}

function ProjectMoon({ project, index, dimmed, selectedId, onSelect }: MoonOrbitProps) {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const orbit = ORBITS[index % ORBITS.length];
  const phase = (index / Math.max(1, PROJECTS.length)) * Math.PI * 2;
  const color = THEME_COLORS[project.categories[0]] ?? '#67e8f9';
  const selected = selectedId === project.id;

  useFrame((state, delta) => {
    const d = Math.min(delta, 1 / 20);
    const t = state.clock.elapsedTime;
    const speed = motionPrefs.reduced ? 0.02 : orbit.speed * (hovered || selected ? 0.4 : 1);
    const angle = phase + t * speed;
    if (group.current) {
      const r = orbit.r * (hovered || selected ? 0.92 : 1);
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const y = Math.sin(angle) * r * orbit.tilt + (hovered ? pointer.y * -0.15 : 0);
      group.current.position.lerp(new THREE.Vector3(x, y, z), 1 - Math.exp(-8 * d));
    }
    if (mesh.current) {
      mesh.current.rotation.y += d * 0.4;
      const target = orbit.size * (hovered || selected ? 1.5 : dimmed ? 0.6 : 1);
      const s = THREE.MathUtils.lerp(mesh.current.scale.x, target, 1 - Math.exp(-8 * d));
      mesh.current.scale.setScalar(s);
    }
  });

  const handleOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
  };
  const handleOut = () => setHovered(false);
  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(project);
  };

  return (
    <>
      {/* faint orbit ring */}
      <mesh rotation={[Math.PI / 2 + orbit.tilt, 0, 0]}>
        <torusGeometry args={[orbit.r, 0.006, 6, 96]} />
        <meshBasicMaterial color={color} transparent opacity={hovered || selected ? 0.3 : 0.1} />
      </mesh>
      <group ref={group}>
        <mesh
          ref={mesh}
          onPointerOver={handleOver}
          onPointerOut={handleOut}
          onClick={handleClick}
          scale={orbit.size}
        >
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#141428"
            roughness={0.5}
            metalness={0.55}
            emissive={color}
            emissiveIntensity={hovered || selected ? 0.9 : 0.3}
          />
        </mesh>
        {(hovered || selected) && (
          <Html center distanceFactor={10} position={[0, 0.8, 0]} zIndexRange={[80, 0]}>
            <div className="planet-label pointer-events-none select-none whitespace-nowrap text-center" style={{ fontSize: '0.55rem' }}>
              {project.shortTitle}
              <div className="mt-1 font-normal tracking-[0.15em] text-sky-300/80" style={{ fontSize: '0.45rem' }}>
                {project.technologies.slice(0, 2).join(' · ')}
              </div>
              <div className="mt-0.5 font-normal tracking-[0.25em] text-white/50" style={{ fontSize: '0.4rem' }}>
                CLICK TO EXPLORE
              </div>
            </div>
          </Html>
        )}
      </group>
    </>
  );
}
