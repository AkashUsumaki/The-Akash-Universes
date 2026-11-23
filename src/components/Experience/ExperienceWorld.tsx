import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, ExternalLink } from 'lucide-react';
import { navigation } from '@/state/navigation';
import { motionPrefs } from '@/state/world';
import { experience, hasCertificate, type ExperienceEntry } from '@/data/experience';
import { ExperienceOrbit } from './ExperienceOrbit';
import { MagneticButton } from '../UI/MagneticButton';

export function ExperienceWorld() {
  const [selected, setSelected] = useState<ExperienceEntry | null>(null);

  return (
    <div className="absolute inset-0 overflow-y-auto overscroll-contain">
      <div className="pointer-events-none absolute inset-0 bg-[#020207]/70" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(167,139,250,0.13), transparent 60%), radial-gradient(ellipse 50% 35% at 95% 100%, rgba(14,165,233,0.08), transparent 60%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 pb-28 pt-20 md:pt-24">
        <motion.p
          initial={motionPrefs.reduced ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="font-mono text-[0.6rem] tracking-[0.45em] text-violet-300/80"
        >
          PLANET · EXPERIENCE
        </motion.p>
        <motion.h2
          initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 text-3xl font-bold tracking-[0.18em] text-white md:text-5xl"
          style={{ textShadow: '0 0 34px rgba(167,139,250,0.5)' }}
        >
          EXPERIENCE
        </motion.h2>
        <motion.p
          initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-md text-sm leading-relaxed text-white/70 md:text-base"
        >
          Professional experience and the projects I've contributed to.
        </motion.p>

        {/* 3D mission archive */}
        <motion.div
          initial={motionPrefs.reduced ? undefined : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-4"
        >
          <ExperienceOrbit selectedId={selected?.id ?? null} onSelect={setSelected} />
          <p className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 font-mono text-[0.52rem] tracking-[0.3em] text-white/30">
            CLICK A MISSION NODE FOR DETAILS
          </p>
        </motion.div>

        {/* mission cards — auto-expands as entries are added */}
        <div className="mt-8 grid gap-4">
          {experience.map((entry, i) => (
            <motion.button
              key={entry.id}
              initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelected(entry)}
              className="holo-card rounded-xl border border-white/10 p-6 text-left transition-all hover:border-violet-400/40 md:p-7"
              aria-label={`Open details for ${entry.role} at ${entry.company}`}
            >
              <p className="font-mono text-[0.52rem] tracking-[0.4em] text-violet-300/70">
                MISSION {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-2.5 text-base font-semibold leading-snug text-white/95 md:text-lg">
                {entry.role}
              </h3>
              <p className="mt-2 text-sm text-white/60">
                {entry.company} · {entry.duration}
              </p>
              {entry.location && <p className="mt-1 text-xs text-white/40">{entry.location}</p>}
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
          <p className="font-mono text-[0.6rem] tracking-[0.4em] text-white/50">
            READY TO EXPLORE MY WORK?
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton
              onClick={() => navigation.select('PROJECTS')}
              variant="primary"
              ariaLabel="View projects — travel to Projects planet"
            >
              VIEW PROJECTS <ArrowRight size={12} />
            </MagneticButton>
            <MagneticButton
              onClick={() => navigation.select('CONTACT')}
              variant="ghost"
              ariaLabel="Let's connect — travel to Contact planet"
            >
              LET'S CONNECT <ArrowRight size={12} />
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      {/* mission detail */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            className="absolute inset-0 z-30 flex items-center justify-center bg-[#020207]/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-label={`${selected.role} details`}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={motionPrefs.reduced ? undefined : { y: 36, scale: 0.96, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 20, opacity: 0, transition: { duration: 0.28 } }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="holo-card max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border p-7 md:p-9"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.52rem] tracking-[0.4em] text-violet-300/70">
                    PROFESSIONAL ARCHIVE
                  </p>
                  <h3 className="mt-2.5 text-lg font-bold leading-snug tracking-[0.08em] text-white md:text-xl">
                    {selected.role.toUpperCase()}
                  </h3>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Back to experience"
                  className="rounded-full border border-white/15 p-2 text-white/50 transition-colors hover:border-white/40 hover:text-white"
                >
                  <X size={14} />
                </button>
              </div>

              <p className="mt-5 text-sm text-white/80">
                {selected.company} · {selected.duration}
              </p>
              {selected.startDate && (
                <p className="mt-1 font-mono text-[0.55rem] tracking-[0.2em] text-white/40">
                  {selected.startDate} — {selected.endDate || 'Present'}
                </p>
              )}

              {selected.description ? (
                <p className="mt-5 text-sm leading-relaxed text-white/75">{selected.description}</p>
              ) : (
                <p className="mt-5 text-sm leading-relaxed text-white/45">
                  Experience details will be updated soon.
                </p>
              )}

              {selected.responsibilities.length > 0 && (
                <div className="mt-5 space-y-2.5">
                  {selected.responsibilities.map((r, i) => (
                    <p key={i} className="font-mono text-[0.62rem] tracking-[0.1em] text-white/70">
                      <span className="mr-3 text-violet-300/70">{String(i + 1).padStart(2, '0')} ─</span>
                      {r}
                    </p>
                  ))}
                </div>
              )}

              {selected.technologies.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {selected.technologies.map((t) => (
                    <span key={t} className="rounded-full border border-white/14 bg-white/[0.04] px-3 py-1.5 font-mono text-[0.55rem] tracking-[0.18em] text-violet-200/90">
                      {t}
                    </span>
                  ))}
                </div>
              )}

              {hasCertificate(selected) && (
                <a
                  href={selected.certificate}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 font-mono text-[0.58rem] tracking-[0.28em] text-white/85 transition-all hover:border-sky-400/60 hover:text-sky-200"
                >
                  <ExternalLink size={13} /> VIEW INTERNSHIP CERTIFICATE
                </a>
              )}

              <div className="mt-7 border-t border-white/10 pt-5">
                <button
                  onClick={() => setSelected(null)}
                  className="font-mono text-[0.58rem] tracking-[0.3em] text-white/60 transition-colors hover:text-violet-300"
                >
                  ← BACK TO EXPERIENCE
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
