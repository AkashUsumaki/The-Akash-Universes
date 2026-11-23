import { useEffect, useState, useCallback } from 'react';
import { navigation } from '@/state/navigation';

export function useMouseParallax(enabled = true) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;
    const handle = (e: PointerEvent) => {
      setPointer({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      });
    };
    window.addEventListener('pointermove', handle, { passive: true });
    return () => window.removeEventListener('pointermove', handle);
  }, [enabled]);

  return pointer;
}

export function useResponsiveQuality() {
  const [quality] = useState<'high' | 'low'>(() => {
    if (typeof window === 'undefined') return 'high';
    const isMobile =
      window.innerWidth < 768 ||
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    const lowCores = (navigator.hardwareConcurrency ?? 8) <= 4;
    return isMobile || lowCores ? 'low' : 'high';
  });

  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return { quality, isMobile };
}

export function useSound() {
  const play = useCallback((type: 'hover' | 'click') => {
    // Reusable hook — later prompts add real audio via a shared AudioContext here.
    if (!navigation?.get().soundEnabled) return;
    void type;
  }, []);
  return play;
}
