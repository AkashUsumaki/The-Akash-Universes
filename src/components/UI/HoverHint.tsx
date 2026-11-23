import { motion, AnimatePresence } from 'framer-motion';
import { useNavState } from '@/state/navigation';

export function HoverHint() {
  const hovered = useNavState((s) => s.hovered);
  const phase = useNavState((s) => s.introPhase);
  const ready = phase === 'ready';

  return (
    <AnimatePresence>
      {ready && hovered === null && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.45 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="pointer-events-none fixed bottom-8 left-1/2 z-30 -translate-x-1/2 font-mono text-[0.6rem] tracking-[0.4em] text-white/60"
        >
          HOVER A PLANET — CLICK TO EXPLORE
        </motion.p>
      )}
    </AnimatePresence>
  );
}
