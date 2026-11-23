import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { navigation } from '@/state/navigation';
import { motionPrefs } from '@/state/world';
import { education, type EducationStage } from '@/data/education';
import { EducationOrbit } from './EducationOrbit';
import { MagneticButton } from '../UI/MagneticButton';

export function EducationWorld() {
  const [selected, setSelected] = useState<EducationStage | null>(null);

  return (
    <div className="absolute inset-0 overflow-y-auto overscroll-contain">
      <div className="pointer-events-none absolute inset-0 bg-[#020207]/70" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(124,58,237,0.12), transparent 60%), radial-gradient(ellipse 50% 35% at 100% 100%, rgba(14,165,233,0.08), transparent 60%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 pb-28 pt-20 md:pt-24">
        <motion.p
          initial={motionPrefs.reduced ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="font-mono text-[0.6rem] tracking-[0.45em] text-sky-300/80"
        >
          PLANET · EDUCATION
        </motion.p>
        <motion.h2
          initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 text-3xl font-bold tracking-[0.18em] text-white md:text-5xl"
          style={{ textShadow: '0 0 34px rgba(124,58,237,0.5)' }}
        >
          EDUCATION
        </motion.h2>
        <motion.p
          initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-md text-sm leading-relaxed text-white/70 md:text-base"
        >
          My academic journey and foundation in Information Technology.
        </motion.p>

        {/* 3D orbital timeline */}
        <motion.div
          initial={motionPrefs.reduced ? undefined : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-4"
        >
          <EducationOrbit selectedId={selected?.id ?? null} onSelect={setSelected} />
          <p className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 font-mono text-[0.52rem] tracking-[0.3em] text-white/30">
            HOVER A STAGE — CLICK FOR DETAILS
          </p>
        </motion.div>

        {/* progression indicator */}
        <motion.div
          initial={motionPrefs.reduced ? undefined : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mt-4 flex items-center justify-center gap-0"
          aria-hidden="true"
        >
          {education.map((stage, i) => (
            <div key={stage.id} className="flex items-center">
              {i > 0 && <div className="h-px w-8 bg-gradient-to-r from-violet-500/50 to-sky-400/50 md:w-14" />}
              <div className="text-center">
                <p className="font-mono text-[0.5rem] tracking-[0.3em] text-white/60">
                  {stage.level.split(' / ')[0].split(' ')[0]}
                </p>
                <p className="mt-1 font-mono text-[0.55rem] tracking-[0.15em] text-sky-300">
                  {stage.score}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* stage cards */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {education.map((stage, i) => (
            <motion.button
              key={stage.id}
              initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelected(stage)}
              className={`holo-card group rounded-xl border p-6 text-left transition-all ${
                stage.current ? 'border-violet-400/40 md:col-span-3 md:p-8' : 'hover:border-sky-400/40'
              }`}
              aria-label={`Open details for ${stage.level} at ${stage.institution}`}
            >
              {stage.current && (
                <p className="mb-3 font-mono text-[0.48rem] tracking-[0.4em] text-violet-300/80">
                  CURRENT ACADEMIC JOURNEY
                </p>
              )}
              <p className="font-mono text-[0.52rem] tracking-[0.35em] text-sky-300/70">
                {stage.level}
              </p>
              <h3 className="mt-2.5 text-sm font-semibold leading-snug text-white/95">
                {stage.institution}
              </h3>
              <p className="mt-3 font-mono text-[0.6rem] tracking-[0.2em] text-sky-300">
                {stage.scoreLabel}: <span className="text-white/90">{stage.score}</span>
              </p>
            </motion.button>
          ))}
        </div>

        {/* CTAs */}
        <motion.div
          initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mt-16 text-center"
        >
          <p className="font-mono text-[0.6rem] tracking-[0.4em] text-white/50">NEXT STOP</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton
              onClick={() => navigation.select('CERTIFICATIONS')}
              variant="primary"
              ariaLabel="Explore certifications — travel to Certifications planet"
            >
              EXPLORE CERTIFICATIONS <ArrowRight size={12} />
            </MagneticButton>
            <MagneticButton
              onClick={() => navigation.select('EXPERIENCE')}
              variant="ghost"
              ariaLabel="Explore experience — travel to Experience planet"
            >
              EXPLORE EXPERIENCE <ArrowRight size={12} />
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      {/* stage detail panel */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            className="absolute inset-0 z-30 flex items-center justify-center bg-[#020207]/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-label={`${selected.level} details`}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={motionPrefs.reduced ? undefined : { y: 36, scale: 0.96, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 20, opacity: 0, transition: { duration: 0.28 } }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="holo-card w-full max-w-md rounded-2xl border p-7 md:p-9"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.52rem] tracking-[0.4em] text-sky-300/70">
                    ACADEMIC ARCHIVE
                  </p>
                  <h3 className="mt-2.5 text-xl font-bold tracking-[0.1em] text-white">
                    {selected.level.toUpperCase()}
                  </h3>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Back to education"
                  className="rounded-full border border-white/15 p-2 text-white/50 transition-colors hover:border-white/40 hover:text-white"
                >
                  <X size={14} />
                </button>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-white/80">{selected.institution}</p>
              {selected.current && selected.type === 'college' && (
                <p className="mt-1 text-xs text-white/50">Department of Information Technology</p>
              )}
              <p className="mt-5 font-mono text-[0.65rem] tracking-[0.25em] text-sky-300">
                {selected.scoreLabel}: <span className="text-lg text-white">{selected.score}</span>
              </p>
              <div className="mt-7 border-t border-white/10 pt-5">
                <button
                  onClick={() => setSelected(null)}
                  className="font-mono text-[0.58rem] tracking-[0.3em] text-white/60 transition-colors hover:text-sky-300"
                >
                  ← BACK TO EDUCATION
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
