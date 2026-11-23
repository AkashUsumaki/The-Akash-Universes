import { motion } from 'framer-motion';
import { SunMedium } from 'lucide-react';
import { PLANETS } from '@/data/planets';
import { navigation, useNavState, type NavTarget } from '@/state/navigation';

const destinations: Array<{ label: string; target: NavTarget }> = [
  { label: 'AKASH', target: 'SUN' },
  ...PLANETS.map((planet) => ({ label: planet.label, target: planet.id })),
];

export function TopNav() {
  const introPhase = useNavState((state) => state.introPhase);
  const active = useNavState((state) => state.active);
  const selected = useNavState((state) => state.selected);
  const isTransitioning = useNavState((state) => state.isTransitioning);

  if (introPhase !== 'ready') return null;

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5"
    >
      <div className="pointer-events-auto mx-auto flex max-w-7xl items-center gap-3 rounded-2xl border border-white/15 bg-[#070914]/60 px-3 py-2 shadow-[0_10px_50px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:gap-5 sm:px-4">
        <button
          type="button"
          onClick={() => navigation.select('SUN')}
          disabled={isTransitioning || active === 'SUN'}
          className="group flex shrink-0 items-center gap-2 rounded-xl px-2 py-2 text-left transition-colors hover:bg-white/[0.06] disabled:cursor-default"
          aria-label="Go to AKASH home and the Sun"
          aria-current={active === 'SUN' ? 'page' : undefined}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-300/30 bg-amber-300/10 text-amber-200 shadow-[0_0_18px_rgba(251,191,36,0.18)] transition-transform group-hover:rotate-12">
            <SunMedium size={16} />
          </span>
          <span className="hidden font-mono text-[0.62rem] font-semibold tracking-[0.28em] text-white/90 sm:block">AKASH K</span>
        </button>

        <div className="h-7 w-px shrink-0 bg-white/10" />

        <nav aria-label="Portfolio destinations" className="min-w-0 flex-1 overflow-x-auto">
          <div className="flex min-w-max items-center gap-1">
            {destinations.slice(1).map(({ label, target }) => {
              const isActive = active === target;
              const isQueued = selected === target && isTransitioning;
              return (
                <button
                  key={target}
                  type="button"
                  onClick={() => navigation.select(target)}
                  disabled={isTransitioning || isActive}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-xl px-3 py-2.5 font-mono text-[0.53rem] tracking-[0.18em] transition-all sm:px-3.5 sm:text-[0.58rem] ${
                    isActive
                      ? 'bg-sky-400/15 text-sky-200 shadow-[inset_0_0_18px_rgba(56,189,248,0.12)]'
                      : isQueued
                        ? 'bg-white/10 text-white'
                        : 'text-white/55 hover:bg-white/[0.06] hover:text-white/90'
                  } disabled:cursor-default`}
                >
                  {label}
                  {isActive && <span className="absolute inset-x-3 -bottom-px h-px bg-sky-300 shadow-[0_0_10px_rgba(125,211,252,0.9)]" />}
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </motion.header>
  );
}
