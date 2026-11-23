import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navigation } from '@/state/navigation';
import { PLANETS } from '@/data/planets';

/** Minimal floating orbital menu — the only "navbar-like" control, hidden by default. */
export function OrbitMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Toggle orbit menu"
        className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 font-mono text-[0.62rem] tracking-[0.32em] text-white/70 backdrop-blur-md transition-all hover:border-violet-400/60 hover:text-violet-300"
      >
        <span className="relative flex h-3 w-3 items-center justify-center">
          <span className="absolute h-3 w-3 rounded-full border border-current opacity-60" />
          <span className="h-1 w-1 rounded-full bg-current" />
        </span>
        ORBIT
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-12 z-40 w-56 -translate-x-1/2 rounded-xl border border-white/10 bg-[#06060f]/90 p-2 backdrop-blur-xl"
          >
            {PLANETS.map((planet, i) => (
              <button
                key={planet.id}
                onClick={() => {
                  setOpen(false);
                  navigation.select(planet.id);
                }}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left font-mono text-[0.58rem] tracking-[0.28em] text-white/70 transition-colors hover:bg-white/5 hover:text-white"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: planet.colorAccent, boxShadow: `0 0 8px ${planet.colorAccent}` }}
                />
                {planet.label}
                <span className="ml-auto text-[0.5rem] text-white/25">{i + 1}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
