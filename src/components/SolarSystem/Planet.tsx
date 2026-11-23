import { useRef, useState, useMemo } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import type { PlanetConfig } from '@/data/planets';
import { MOON_CONFIGS } from '@/data/planets';
import { navigation, planetUIState, useNavState } from '@/state/navigation';
import { planetPositions } from '@/state/camera';
import { motionPrefs } from '@/state/world';
import {
  generatePlanetTexture,
  generateCloudTexture,
  generateGlowSprite,
  generateRingTexture,
} from '@/utils/procedural';

interface PlanetProps {
  config: PlanetConfig;
  quality?: 'high' | 'low';
  introReveal: number;
}

const tmpScale = new THREE.Vector3();

export function Planet({ config, quality = 'high', introReveal }: PlanetProps) {
  const groupRef = useRef<THREE.Group>(null);
  const spinRef = useRef<THREE.Mesh>(null);
  const cloudRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const moonGroupRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.Sprite>(null);
  const atmoRef = useRef<THREE.Mesh>(null);
  const shimmerRef = useRef<THREE.Points>(null);
  const [hovered, setHovered] = useState(false);
  const uiState = useNavState(() => planetUIState(config.id));
  const anyActive = useNavState((navState) => navState.active !== null || navState.isTransitioning);

  const res = quality === 'high' ? 512 : 256;
  const texture = useMemo(
    () =>
      generatePlanetTexture(
        config.variant,
        { base: config.color, accent: config.colorAccent },
        config.orbitRadius * 100
      ),
    [config.variant, config.color, config.colorAccent, config.orbitRadius, res]
  );
  const clouds = useMemo(
    () => (config.variant === 'earth' ? generateCloudTexture(42, res) : null),
    [config.variant, res]
  );
  const glowSprite = useMemo(() => generateGlowSprite(config.atmosphereColor, 128), [config.atmosphereColor]);
  const ringTex = useMemo(
    () => (config.hasRing ? generateRingTexture(config.ringColor ?? '#ffffff') : null),
    [config.hasRing, config.ringColor]
  );

  const shimmerPositions = useMemo(() => {
    if (config.variant !== 'tech') return null;
    const count = quality === 'high' ? 80 : 0;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = config.size * (1.4 + Math.random() * 0.7);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi);
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, [config.variant, config.size, quality]);

  const isActive = uiState === 'ACTIVE';
  const isTravelling = uiState === 'TRAVELLING' || uiState === 'SELECTED';
  const dimmed = anyActive && uiState === 'IDLE';

  useFrame((state, delta) => {
    const d = Math.min(delta, 1 / 20);
    const t = state.clock.elapsedTime;

    // Global time scale: selected planet keeps full speed, others slow subtly.
    const timeScale =
      motionPrefs.reduced
        ? 0.3
        : anyActive && uiState === 'IDLE'
          ? 0.35
          : isActive
            ? 0.25
            : 1;
    const angle = config.phase + t * config.orbitSpeed * timeScale;
    const x = Math.cos(angle) * config.orbitRadius;
    const z = Math.sin(angle) * config.orbitRadius;
    const y = Math.sin(angle) * config.orbitRadius * Math.sin(config.inclination) * 0.5;
    if (groupRef.current) {
      groupRef.current.position.set(x, y, z);
      let p = planetPositions.get(config.id);
      if (!p) {
        p = new THREE.Vector3();
        planetPositions.set(config.id, p);
      }
      p.set(x, y, z);
    }
    if (spinRef.current) {
      spinRef.current.rotation.y += d * config.rotationSpeed * timeScale * (hovered ? 1.6 : 1);
    }
    if (cloudRef.current) {
      cloudRef.current.rotation.y += d * config.rotationSpeed * 1.3 * timeScale;
    }
    if (moonGroupRef.current) {
      moonGroupRef.current.rotation.y = t * 0.4 * timeScale;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += d * 0.05 * timeScale;
    }
    if (shimmerRef.current) {
      shimmerRef.current.rotation.y = t * 0.3;
      const mat = shimmerRef.current.material as THREE.PointsMaterial;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, hovered || isActive ? 0.9 : 0.45, 0.08);
    }
    if (atmoRef.current) {
      const mat = atmoRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = THREE.MathUtils.lerp(
        mat.opacity,
        (hovered || isTravelling || isActive ? 0.28 : 0.12) * introReveal,
        0.08
      );
    }

    const target = hovered ? 1.15 : isTravelling ? 1.18 : isActive ? 1.1 : 1;
    const s = target * introReveal * (dimmed ? 0.94 : 1);
    if (spinRef.current) {
      tmpScale.set(s, s, s);
      spinRef.current.scale.lerp(tmpScale, 1 - Math.exp(-7 * d));
    }
    if (glowRef.current) {
      const mat = glowRef.current.material as THREE.SpriteMaterial;
      mat.opacity = THREE.MathUtils.lerp(
        mat.opacity,
        (hovered || isTravelling || isActive ? 0.7 : 0.25) * introReveal * (dimmed ? 0.4 : 1),
        0.1
      );
      const gs = config.size * (hovered || isTravelling || isActive ? 4.5 : 3.2);
      glowRef.current.scale.set(gs, gs, 1);
    }
  });

  const interactive = uiState === 'IDLE' || uiState === 'HOVER';

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    navigation.setHovered(config.id);
  };
  const handlePointerOut = () => {
    setHovered(false);
    navigation.setHovered(null);
  };
  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (!interactive) return;
    navigation.select(config.id);
  };

  const labelVisible = (hovered || isTravelling || isActive) && introReveal > 0.9;

  return (
    <>
      <group rotation={[config.inclination, 0, config.inclination * 0.6]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} visible={introReveal > 0.6}>
          <torusGeometry args={[config.orbitRadius, 0.02, 8, 128]} />
          <meshBasicMaterial
            color={hovered || isTravelling || isActive ? config.colorAccent : '#3b3b5c'}
            transparent
            opacity={(hovered || isTravelling || isActive ? 0.55 : 0.18) * (dimmed ? 0.4 : 1)}
          />
        </mesh>
      </group>

      <group ref={groupRef}>
        <mesh
          ref={spinRef}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
          visible={introReveal > 0.3}
        >
          <sphereGeometry args={[config.size, quality === 'high' ? 48 : 24, quality === 'high' ? 48 : 24]} />
          <meshStandardMaterial
            map={texture}
            roughness={0.85}
            metalness={config.variant === 'metal' ? 0.6 : 0.05}
            emissive={config.colorAccent}
            emissiveIntensity={(config.emissiveIntensity + (isTravelling || isActive ? 0.25 : hovered ? 0.12 : 0)) * (dimmed ? 0.5 : 1)}
          />
        </mesh>

        {/* atmosphere shell */}
        <mesh ref={atmoRef} scale={[1.12, 1.12, 1.12]} visible={introReveal > 0.3}>
          <sphereGeometry args={[config.size, 32, 32]} />
          <meshBasicMaterial
            color={config.atmosphereColor}
            transparent
            opacity={0.12}
            side={THREE.BackSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {clouds && (
          <mesh ref={cloudRef} scale={[1.03, 1.03, 1.03]} visible={introReveal > 0.3}>
            <sphereGeometry args={[config.size, 32, 32]} />
            <meshStandardMaterial map={clouds} transparent opacity={0.55} depthWrite={false} />
          </mesh>
        )}

        {ringTex && (
          <mesh ref={ringRef} rotation={[Math.PI / 2.2, 0, 0]} visible={introReveal > 0.3}>
            <ringGeometry args={[config.size * 1.5, config.size * 2.3, 64]} />
            <meshStandardMaterial
              map={ringTex}
              side={THREE.DoubleSide}
              transparent
              opacity={0.6}
              emissive={config.ringColor ?? '#ffffff'}
              emissiveIntensity={0.3}
            />
          </mesh>
        )}

        {config.moons && (
          <group ref={moonGroupRef}>
            {MOON_CONFIGS.slice(0, config.moons).map((moon, i) => (
              <mesh
                key={i}
                position={[
                  Math.cos(moon.phase) * moon.distance,
                  Math.sin(moon.phase) * moon.distance * Math.sin(moon.tilt),
                  Math.sin(moon.phase) * moon.distance,
                ]}
                visible={introReveal > 0.3}
              >
                <sphereGeometry args={[moon.size, 16, 16]} />
                <meshStandardMaterial color="#8a8a8a" roughness={0.95} />
              </mesh>
            ))}
          </group>
        )}

        {shimmerPositions && (
          <points ref={shimmerRef}>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[shimmerPositions, 3]} />
            </bufferGeometry>
            <pointsMaterial
              size={0.09}
              color={config.colorAccent}
              transparent
              opacity={0.45}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </points>
        )}

        {config.variant === 'metal' && quality === 'high' && <Satellites color={config.colorAccent} />}

        <sprite ref={glowRef}>
          <spriteMaterial
            map={glowSprite}
            transparent
            opacity={0.25}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>

        {labelVisible && (
          <Html center distanceFactor={60} position={[0, config.size + 1.6, 0]} zIndexRange={[50, 0]}>
            <div
              className="planet-label pointer-events-none select-none whitespace-nowrap"
              style={{ animation: 'labelIn 0.35s ease-out both' }}
            >
              {config.label}
            </div>
          </Html>
        )}
      </group>
    </>
  );
}

function Satellites({ color }: { color: string }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (groupRef.current) groupRef.current.rotation.y = state.clock.elapsedTime * 0.25;
  });
  return (
    <group ref={groupRef}>
      {[0, 2.1, 4.2].map((phase, i) => {
        const r = 3.4 + i * 0.6;
        return (
          <mesh key={i} position={[Math.cos(phase) * r, Math.sin(phase * 2) * 0.8, Math.sin(phase) * r]}>
            <boxGeometry args={[0.18, 0.1, 0.1]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} metalness={0.8} roughness={0.3} />
          </mesh>
        );
      })}
    </group>
  );
}
