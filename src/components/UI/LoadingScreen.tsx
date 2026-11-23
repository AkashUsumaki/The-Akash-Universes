import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navigation, useNavState } from '@/state/navigation';

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const phase = useNavState((s) => s.introPhase);

  useEffect(() => {
    let current = 0;
    const id = window.setInterval(() => {
      current = Math.min(100, current + 2 + Math.random() * 6);
      setProgress(current);
      if (current >= 100) {
        window.clearInterval(id);
        window.setTimeout(() => navigation.setIntroPhase('intro'), 500);
      }
    }, 60);
    return () => window.clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {phase === 'loading' && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#020207]"
          exit={{ opacity: 0, transition: { duration: 0.8 } }}
        >
          <motion.div
            className="h-40 w-40 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(255,140,43,0.9) 0%, rgba(124,58,237,0.35) 45%, transparent 70%)',
              filter: 'blur(6px)',
            }}
            animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="-mt-24 h-16 w-16 rounded-full"
            style={{ background: 'radial-gradient(circle, #ffe8b0 0%, #ff9d2e 60%, transparent 100%)' }}
            animate={{ boxShadow: ['0 0 30px 8px rgba(255,157,46,0.6)', '0 0 60px 20px rgba(255,157,46,0.9)', '0 0 30px 8px rgba(255,157,46,0.6)'] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />

          <h2 className="mt-12 font-mono text-sm tracking-[0.5em] text-white/90 md:text-base">
            INITIALIZING AKASH SYSTEM
          </h2>
          <p className="mt-3 font-mono text-[0.65rem] tracking-[0.35em] text-sky-300/70">
            LOADING COSMIC ENVIRONMENT...
          </p>

          <div className="mt-8 h-px w-64 overflow-hidden bg-white/10 md:w-80">
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-sky-400 transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-3 font-mono text-[0.6rem] tracking-[0.3em] text-white/40">
            {Math.floor(progress)}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
