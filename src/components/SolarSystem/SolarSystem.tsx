import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { Sun } from './Sun';
import { Planet } from './Planet';
import { Stars, CosmicParticles, DistantPlanets } from './Stars';
import { Wormholes, BlackHoles } from './Environment';
import { CameraController } from '@/components/Camera/CameraController';
import { SunIdentity } from '@/components/UI/SunIdentity';
import { SectionOverlay } from '@/components/UI/SectionOverlay';
import { PLANETS } from '@/data/planets';
import { navigation, useNavState } from '@/state/navigation';
import { useResponsiveQuality } from '@/hooks/useSolarSystem';
import { initWorld } from '@/state/world';

const INTRO_DURATION = 4.2;
const introClock = { progress: 0 };

function IntroRunner({ onDone }: { onDone: () => void }) {
  const startRef = useRef<number | null>(null);
  useFrame((state) => {
    if (introClock.progress >= 1) return;
    if (startRef.current === null) startRef.current = state.clock.elapsedTime;
    const elapsed = state.clock.elapsedTime - startRef.current;
    introClock.progress = THREE.MathUtils.clamp(elapsed / INTRO_DURATION, 0, 1);
    if (introClock.progress >= 1) onDone();
  });
  return null;
}

function SceneContents({
  quality,
  introProgress,
  onIntroDone,
}: {
  quality: 'high' | 'low';
  introProgress: number;
  onIntroDone: () => void;
}) {
  const eased = introProgress * introProgress * (3 - 2 * introProgress);
  const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

  return (
    <group>
      <IntroRunner onDone={onIntroDone} />
      <Stars count={quality === 'high' ? 6000 : 2200} reveal={clamp01(eased * 1.6)} />
      <CosmicParticles count={quality === 'high' ? 900 : 350} reveal={clamp01(eased * 1.4 - 0.15)} />
      <DistantPlanets reveal={clamp01(eased * 1.3 - 0.25)} />
      <Wormholes reveal={clamp01(eased * 1.2 - 0.35)} />
      <BlackHoles reveal={clamp01(eased * 1.2 - 0.35)} />
      <Sun quality={quality} />
      <SunIdentity reveal={clamp01((eased - 0.55) / 0.45)} />
      {PLANETS.map((config) => (
        <Planet
          key={config.id}
          config={config}
          quality={quality}
          introReveal={clamp01(eased * 1.4 - 0.3)}
        />
      ))}
    </group>
  );
}

function WebGLFallback() {
  return (
    <div className="fixed inset-0 z-10 flex flex-col items-center justify-center bg-[#020207] px-8 text-center">
      <div
        className="mb-10 h-24 w-24 rounded-full"
        style={{
          background: 'radial-gradient(circle, #ff9d2e 0%, rgba(124,58,237,0.4) 50%, transparent 75%)',
          filter: 'blur(2px)',
        }}
      />
      <h2 className="font-mono text-sm tracking-[0.4em] text-white/90">AKASH SYSTEM OFFLINE</h2>
      <p className="mt-6 max-w-md text-sm leading-relaxed text-white/60">
        This experience requires WebGL. Please enable hardware acceleration or open
        the portfolio in a modern browser.
      </p>
    </div>
  );
}

export function SolarSystem() {
  const { quality } = useResponsiveQuality();
  const introPhase = useNavState((s) => s.introPhase);
  const active = useNavState((s) => s.active);
  const [introProgress, setIntroProgress] = useState(0);
  const [introDone, setIntroDone] = useState(false);
  const [webglSupported] = useState(() => {
    try {
      const canvas = document.createElement('canvas');
      return Boolean(
        canvas.getContext('webgl2') || canvas.getContext('webgl')
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    initWorld();
  }, []);

  const handleIntroDone = () => {
    setIntroDone(true);
    setIntroProgress(1);
    introClock.progress = 1;
    navigation.setIntroPhase('ready');
  };

  const skipIntro = () => handleIntroDone();

  useEffect(() => {
    if (introDone) return;
    const id = window.setInterval(() => setIntroProgress(introClock.progress), 80);
    return () => window.clearInterval(id);
  }, [introDone]);

  if (!webglSupported) {
    return <WebGLFallback />;
  }

  return (
    <div className="fixed inset-0 h-full w-full">
      <Canvas
        camera={{ fov: 55, near: 0.1, far: 5000, position: [0, 6, 28] }}
        dpr={quality === 'high' ? [1, 1.75] : [0.75, 1]}
        gl={{ antialias: quality === 'high', powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.0;
        }}
      >
        <color attach="background" args={['#020207']} />
        <fog attach="fog" args={['#020207', 900, 2400]} />
        <ambientLight intensity={0.15} color="#4040a0" />

        <CameraController introProgress={introProgress} />
        <SceneContents quality={quality} introProgress={introProgress} onIntroDone={handleIntroDone} />

        {quality === 'high' && (
          <EffectComposer multisampling={0}>
            <Bloom intensity={0.9} luminanceThreshold={0.22} luminanceSmoothing={0.5} mipmapBlur radius={0.7} />
            <Vignette darkness={0.55} offset={0.25} />
          </EffectComposer>
        )}
      </Canvas>

      <SectionOverlay />

      {introPhase === 'intro' && !introDone && (
        <button
          onClick={skipIntro}
          className="absolute bottom-8 right-8 z-30 font-mono text-xs tracking-[0.3em] text-white/50 transition-colors hover:text-white"
        >
          SKIP INTRO →
        </button>
      )}

      {/* starfield motion cue while travelling */}
      <div
        className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-700"
        style={{
          opacity: 0,
          background:
            'radial-gradient(ellipse at center, transparent 55%, rgba(2,2,7,0.65) 100%)',
        }}
        ref={(el) => {
          if (el) el.style.opacity = active || introDone ? '0' : '0';
        }}
      />
    </div>
  );
}
