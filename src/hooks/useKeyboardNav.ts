import { useEffect } from 'react';
import { navigation } from '@/state/navigation';
import { PLANETS } from '@/data/planets';
import { targetFromHash } from '@/utils/routes';

export function useKeyboardNav(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'Escape') {
        navigation.returnToOrbit();
        return;
      }
      if (e.key.toLowerCase() === 'h') {
        navigation.select('SUN');
        return;
      }
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= PLANETS.length) {
        navigation.select(PLANETS[n - 1].id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enabled]);
}

/** Deep-link support: read the hash once at startup. */
export function useInitialRoute(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const target = targetFromHash();
    if (target) {
      // Delay until after intro so the camera travel runs from the overview.
      const id = window.setTimeout(() => navigation.select(target), 5600);
      return () => window.clearTimeout(id);
    }
  }, [enabled]);
}
