import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WORMHOLES, BLACK_HOLES } from '@/data/planets';

export function Wormholes({ reveal = 1 }: { reveal?: number }) {
  const refs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const cfg = WORMHOLES[i];
      mesh.rotation.z = cfg.rotation[2] + t * cfg.speed * 0.5;
      mesh.rotation.x = cfg.rotation[0] + Math.sin(t * cfg.speed) * 0.08;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = (0.28 + Math.sin(t * 0.3 + i * 2) * 0.08) * reveal;
    });
  });

  return (
    <group visible={reveal > 0.2}>
      {WORMHOLES.map((cfg, i) => (
        <mesh
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          position={cfg.position}
          rotation={[cfg.rotation[0], cfg.rotation[1], cfg.rotation[2]]}
          scale={[cfg.scale, cfg.scale, cfg.scale]}
        >
          <torusGeometry args={[1, 0.22, 2, 64]} />
          <meshBasicMaterial color={i % 2 === 0 ? '#7c3aed' : '#0ea5e9'} transparent opacity={0.25} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

export function BlackHoles({ reveal = 1 }: { reveal?: number }) {
  const diskRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    diskRefs.current.forEach((mesh, i) => {
      if (mesh) mesh.rotation.z = t * BLACK_HOLES[i].speed;
    });
  });

  return (
    <group visible={reveal > 0.2}>
      {BLACK_HOLES.map((cfg, i) => (
        <group key={i} position={cfg.position} rotation={[0.5, 0, 0.2]} scale={[cfg.scale, cfg.scale, cfg.scale]}>
          <mesh>
            <sphereGeometry args={[0.5, 24, 24]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
          <mesh
            ref={(el) => { diskRefs.current[i] = el; }}
            rotation={[Math.PI / 2.4, 0, 0]}
          >
            <torusGeometry args={[0.9, 0.18, 2, 64]} />
            <meshBasicMaterial color={cfg.diskColor} transparent opacity={0.4} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
          </mesh>
          <sprite scale={[3, 3, 1]}>
            <spriteMaterial color={cfg.diskColor} transparent opacity={0.12 * reveal} blending={THREE.AdditiveBlending} depthWrite={false} />
          </sprite>
        </group>
      ))}
    </group>
  );
}
