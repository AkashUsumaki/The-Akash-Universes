import { useRef, useState, useMemo } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { SUN_CONFIG } from '@/data/planets';
import { navigation, planetUIState, useNavState, type NavTarget } from '@/state/navigation';
import { motionPrefs } from '@/state/world';
import { generateSunTexture, generateGlowSprite } from '@/utils/procedural';

interface SunProps {
  quality?: 'high' | 'low';
}

export function Sun({ quality = 'high' }: SunProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const coronaRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Sprite>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const [hovered, setHovered] = useState(false);
  const uiState = useNavState(() => planetUIState('SUN' as NavTarget));
  const anyActive = useNavState((navState) => navState.active !== null || navState.isTransitioning);

  const texture = useMemo(
    () => generateSunTexture(1337, quality === 'high' ? 512 : 256),
    [quality]
  );
  const glowSprite = useMemo(
    () => generateGlowSprite(SUN_CONFIG.glowColor, quality === 'high' ? 256 : 128),
    [quality]
  );

  const particles = useMemo(() => {
    const count = quality === 'high' ? 400 : 150;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = SUN_CONFIG.size * (1.2 + Math.random() * 1.2);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.6;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return positions;
  }, [quality]);

  const isActive = uiState === 'ACTIVE';
  const isTravelling = uiState === 'TRAVELLING' || uiState === 'SELECTED';
  const dimmed = anyActive && uiState === 'IDLE';

  useFrame((state, delta) => {
    const d = Math.min(delta, 1 / 20);
    const t = state.clock.elapsedTime;
    const spin = motionPrefs.reduced ? 0.01 : 0.03;
    if (meshRef.current) {
      meshRef.current.rotation.y += d * spin;
      const target = hovered || isTravelling ? 1.12 : isActive ? 1.05 : dimmed ? 0.96 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(target, target, target), 0.08);
    }
    if (coronaRef.current) {
      coronaRef.current.rotation.y = -t * 0.015;
      coronaRef.current.rotation.x = Math.sin(t * 0.1) * 0.05;
    }
    if (glowRef.current) {
      const mat = glowRef.current.material as THREE.SpriteMaterial;
      mat.opacity = THREE.MathUtils.lerp(
        mat.opacity,
        (hovered || isTravelling || isActive ? 0.95 : 0.7) * (dimmed ? 0.5 : 1),
        0.08
      );
    }
    if (lightRef.current) {
      lightRef.current.intensity = THREE.MathUtils.lerp(
        lightRef.current.intensity,
        (hovered || isTravelling || isActive ? 280 : 220) * (dimmed ? 0.7 : 1),
        0.08
      );
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.05;
      particlesRef.current.rotation.x = Math.sin(t * 0.1) * 0.1;
    }
  });

  const interactive = uiState === 'IDLE' || uiState === 'HOVER';

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    navigation.setHovered('SUN');
  };
  const handlePointerOut = () => {
    setHovered(false);
    navigation.setHovered(null);
  };
  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (!interactive) return;
    navigation.select('SUN');
  };

  return (
    <group>
      <mesh
        ref={meshRef}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <sphereGeometry args={[SUN_CONFIG.size, quality === 'high' ? 64 : 32, quality === 'high' ? 64 : 32]} />
        <meshBasicMaterial map={texture} color="#ffd9a0" toneMapped={false} />
      </mesh>

      {/* slow solar-turbulence shell */}
      <mesh ref={coronaRef} scale={[1.04, 1.04, 1.04]}>
        <sphereGeometry args={[SUN_CONFIG.size, 32, 32]} />
        <meshBasicMaterial
          map={texture}
          color="#ff9d4d"
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <sprite ref={glowRef} scale={[SUN_CONFIG.size * 6, SUN_CONFIG.size * 6, 1]}>
        <spriteMaterial
          map={glowSprite}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>
      <pointLight ref={lightRef} intensity={220} distance={400} decay={1.6} color="#ffc880" />
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.15}
          color="#ffb347"
          transparent
          opacity={0.6}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
