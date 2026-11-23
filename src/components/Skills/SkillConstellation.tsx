import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { Html } from '@react-three/drei';
import { SKILLS, SKILL_CATEGORY_LABELS, type Skill, type SkillCategory } from '@/data/skills';
import { motionPrefs } from '@/state/world';
import { useResponsiveQuality } from '@/hooks/useSolarSystem';

/* Positions: nodes distributed on a sphere shell around the viewer's focal point. */
function nodePosition(i: number, total: number): [number, number, number] {
  const golden = Math.PI * (3 - Math.sqrt(5));
  const y = 1 - (i / (total - 1)) * 2;
  const radius = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = golden * i;
  return [Math.cos(theta) * radius * 3.4, y * 2.1, Math.sin(theta) * radius * 3.4];
}

export function SkillConstellation({
  activeCategory,
  onSelect,
  selectedId,
}: {
  activeCategory: SkillCategory | 'all';
  onSelect: (s: Skill) => void;
  selectedId: string | null;
}) {
  const { quality } = useResponsiveQuality();
  return (
    <div className="h-[420px] w-full md:h-[480px]" aria-hidden="true">
      <Canvas camera={{ fov: 50, position: [0, 0, 8.5] }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 8]} intensity={60} color="#7c3aed" distance={40} />
        <pointLight position={[-6, -4, 4]} intensity={40} color="#0ea5e9" distance={40} />
        <ConstellationBody
          activeCategory={activeCategory}
          onSelect={onSelect}
          selectedId={selectedId}
          quality={quality}
        />
      </Canvas>
    </div>
  );
}

function ConstellationBody({
  activeCategory,
  onSelect,
  selectedId,
  quality,
}: {
  activeCategory: SkillCategory | 'all';
  onSelect: (s: Skill) => void;
  selectedId: string | null;
  quality: 'high' | 'low';
}) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState<Skill | null>(null);
  const skills = SKILLS;

  const links = useMemo(() => {
    // connect each node to its 2 nearest neighbours — constellation paths
    const pts = skills.map((_, i) => new THREE.Vector3(...nodePosition(i, skills.length)));
    const pairs: [number, number][] = [];
    pts.forEach((p, i) => {
      const dists = pts
        .map((q, j) => ({ j, d: p.distanceTo(q) }))
        .filter(({ j }) => j !== i)
        .sort((a, b) => a.d - b.d);
      pairs.push([i, dists[0].j]);
      if (dists[1].d < 2.6) pairs.push([i, dists[1].j]);
    });
    return pairs;
  }, [skills]);

  useFrame((state, delta) => {
    const d = Math.min(delta, 1 / 20);
    if (group.current && !motionPrefs.reduced) {
      group.current.rotation.y += d * 0.06;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  return (
    <group ref={group}>
      {links.map(([a, b], i) => {
        const va = new THREE.Vector3(...nodePosition(a, skills.length));
        const vb = new THREE.Vector3(...nodePosition(b, skills.length));
        const sa = skills[a];
        const sb = skills[b];
        const dimA = activeCategory !== 'all' && sa.category !== activeCategory;
        const dimB = activeCategory !== 'all' && sb.category !== activeCategory;
        return (
          <line key={i}>
            <bufferGeometry
              attach="geometry"
              onUpdate={(self) => {
                self.setFromPoints([va, vb]);
              }}
            />
            <lineBasicMaterial
              color="#67e8f9"
              transparent
              opacity={(dimA || dimB ? 0.05 : 0.18) * (quality === 'high' ? 1 : 0.8)}
            />
          </line>
        );
      })}
      {skills.map((skill, i) => (
        <SkillNode
          key={skill.id}
          skill={skill}
          position={nodePosition(i, skills.length)}
          dimmed={activeCategory !== 'all' && skill.category !== activeCategory}
          hovered={hovered?.id === skill.id}
          selected={selectedId === skill.id}
          onHover={setHovered}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

function SkillNode({
  skill,
  position,
  dimmed,
  hovered,
  selected,
  onHover,
  onSelect,
}: {
  skill: Skill;
  position: [number, number, number];
  dimmed: boolean;
  hovered: boolean;
  selected: boolean;
  onHover: (s: Skill | null) => void;
  onSelect: (s: Skill) => void;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const baseScale = 0.16 * (skill.weight ?? 1);

  useFrame((state, delta) => {
    const d = Math.min(delta, 1 / 20);
    if (!mesh.current) return;
    const target = baseScale * (hovered || selected ? 1.6 : dimmed ? 0.55 : 1);
    const s = THREE.MathUtils.lerp(mesh.current.scale.x, target, 1 - Math.exp(-8 * d));
    mesh.current.scale.setScalar(s);
    if (!motionPrefs.reduced) {
      mesh.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.7 + position[0] * 2) * 0.12;
    }
  });

  const handleOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onHover(skill);
  };
  const handleOut = () => onHover(null);
  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(skill);
  };

  return (
    <mesh
      ref={mesh}
      position={position}
      onPointerOver={handleOver}
      onPointerOut={handleOut}
      onClick={handleClick}
    >
      <sphereGeometry args={[1, 20, 20]} />
      <meshBasicMaterial
        color={dimmed ? '#1e1b3a' : hovered || selected ? '#a5f3fc' : '#67e8f9'}
        toneMapped={false}
      />
      {(hovered || selected) && (
        <Html center distanceFactor={9} position={[0, 0.55, 0]} zIndexRange={[80, 0]}>
          <div className="planet-label pointer-events-none select-none whitespace-nowrap text-center" style={{ fontSize: '0.55rem' }}>
            {skill.name}
            <div className="mt-1 font-normal tracking-[0.2em] text-sky-300/80" style={{ fontSize: '0.45rem' }}>
              {SKILL_CATEGORY_LABELS[skill.category]}
            </div>
          </div>
        </Html>
      )}
    </mesh>
  );
}
