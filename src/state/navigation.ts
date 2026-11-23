import { useSyncExternalStore } from 'react';
import type { SectionId } from '@/data/planets';

export type NavTarget = SectionId | 'SUN';
export type PlanetUIState = 'IDLE' | 'HOVER' | 'SELECTED' | 'TRAVELLING' | 'ACTIVE' | 'RETURNING';

interface NavState {
  introPhase: 'loading' | 'intro' | 'ready';
  hovered: NavTarget | null;
  /** Click-initiated travel target; cleared on return. */
  selected: NavTarget | null;
  /** Set once the camera arrives — drives the section UI overlay. */
  active: NavTarget | null;
  isTransitioning: boolean;
  soundEnabled: boolean;
}

let state: NavState = {
  introPhase: 'loading',
  hovered: null,
  selected: null,
  active: null,
  isTransitioning: false,
  soundEnabled: false,
};

const listeners = new Set<() => void>();

function set(partial: Partial<NavState>) {
  state = { ...state, ...partial };
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useNavState<T>(selector: (s: NavState) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => selector(state),
    () => selector(state)
  );
}

export const navigation = {
  get: () => state,
  setIntroPhase: (introPhase: NavState['introPhase']) => set({ introPhase }),
  setHovered: (hovered: NavState['hovered']) => {
    if (state.isTransitioning) return;
    set({ hovered });
  },
  /** Click (or keyboard/tap) navigation. Ignored while travelling. */
  select: (target: NavTarget) => {
    if (state.isTransitioning || state.selected === target) return;
    set({ selected: target, active: null, isTransitioning: true, hovered: null });
    window.dispatchEvent(new CustomEvent('nav:depart', { detail: target }));
  },
  returnToOrbit: () => {
    if (state.isTransitioning || !state.active) return;
    set({ selected: null, isTransitioning: true, hovered: null });
    window.dispatchEvent(new CustomEvent('nav:return'));
  },
  setActive: (active: NavState['active']) => set({ active }),
  setTransitioning: (isTransitioning: boolean) => set({ isTransitioning }),
  toggleSound: () => set({ soundEnabled: !state.soundEnabled }),
};

export function planetUIState(id: NavTarget): PlanetUIState {
  const s = state;
  if (s.active === id) return 'ACTIVE';
  if (s.selected === id && s.isTransitioning) return 'TRAVELLING';
  if (s.selected === id) return 'SELECTED';
  if (s.isTransitioning || s.active) return s.active ? 'RETURNING' : 'IDLE';
  if (s.hovered === id) return 'HOVER';
  return 'IDLE';
}

export function planetUIStateFor(id: SectionId): PlanetUIState {
  return planetUIState(id);
}
