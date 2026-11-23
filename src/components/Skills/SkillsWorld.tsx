import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { navigation } from '@/state/navigation';
import { motionPrefs } from '@/state/world';
import { SKILLS, SKILL_CATEGORY_LABELS, type Skill, type SkillCategory } from '@/data/skills';
import { SkillConstellation } from './SkillConstellation';
import { MagneticButton } from '@/components/UI/MagneticButton';

const FILTERS: Array<{ id: SkillCategory | 'all'; label: string }> = [
  { id: 'all', label: 'ALL' },
  { id: 'languages', label: 'LANGUAGES' },
  { id: 'frontend', label: 'FRONTEND' },
  { id: 'backend', label: 'BACKEND' },
  { id: 'databases', label: 'DATABASES' },
  { id: 'aiml', label: 'AI / ML' },
  { id: 'genai', label: 'GEN AI' },
  { id: 'tools', label: 'TOOLS' },
];

export function SkillsWorld() {
  const [category, setCategory] = useState<SkillCategory | 'all'>('all');
  const [selected, setSelected] = useState<Skill | null>(null);

  return (
    <div className="absolute inset-0 overflow-y-auto overscroll-contain">
      <div className="pointer-events-none absolute inset-0 bg-[#020207]/70" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 40% at 50% 0%, rgba(124,58,237,0.14), transparent 60%), radial-gradient(ellipse 50% 35% at 90% 100%, rgba(14,165,233,0.09), transparent 60%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 pb-28 pt-20 md:pt-24">
        <motion.p
          initial={motionPrefs.reduced ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="font-mono text-[0.6rem] tracking-[0.45em] text-sky-300/80"
        >
          PLANET · SKILLS
        </motion.p>
        <motion.h2
          initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 text-3xl font-bold tracking-[0.18em] text-white md:text-5xl"
          style={{ textShadow: '0 0 34px rgba(124,58,237,0.5)' }}
        >
          MY SKILLS
        </motion.h2>
        <motion.p
          initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-md text-sm leading-relaxed text-white/70 md:text-base"
        >
          Technologies I use to build digital experiences.
        </motion.p>

        {/* category filter */}
        <motion.div
          initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22 }}
          className="mt-7 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Skill categories"
        >
          {FILTERS.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={category === f.id}
              onClick={() => setCategory(f.id)}
              className={`rounded-full border px-4 py-2 font-mono text-[0.55rem] tracking-[0.25em] transition-all duration-300 ${
                category === f.id
                  ? 'border-sky-400/70 bg-sky-400/10 text-sky-200 shadow-[0_0_16px_rgba(56,189,248,0.25)]'
                  : 'border-white/12 bg-white/[0.03] text-white/55 hover:border-white/25 hover:text-white/80'
              }`}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* 3D constellation */}
        <motion.div
          initial={motionPrefs.reduced ? undefined : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-4"
        >
          <SkillConstellation
            activeCategory={category}
            selectedId={selected?.id ?? null}
            onSelect={setSelected}
          />
          <p className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 font-mono text-[0.52rem] tracking-[0.3em] text-white/30">
            HOVER A NODE — CLICK FOR DETAILS
          </p>
        </motion.div>

        {/* category legend */}
        <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3 md:grid-cols-4">
          {(Object.keys(SKILL_CATEGORY_LABELS) as SkillCategory[]).map((cat) => {
            const list = SKILLS.filter((s) => s.category === cat);
            return (
              <div key={cat}>
                <p className="font-mono text-[0.52rem] tracking-[0.35em] text-violet-300/80">
                  {SKILL_CATEGORY_LABELS[cat]}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                  {list.map((s) => s.name).join(' · ')}
                </p>
              </div>
            );
          })}
        </div>

        {/* selected node detail */}
        <AnimatePresence>
          {selected && (
            <motion.div
              key={selected.id}
              initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, transition: { duration: 0.25 } }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="holo-card mt-8 rounded-xl border p-6 md:p-7"
              role="dialog"
              aria-label={`${selected.name} details`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.52rem] tracking-[0.35em] text-sky-300/70">
                    {SKILL_CATEGORY_LABELS[selected.category]}
                  </p>
                  <h3 className="mt-2 text-xl font-bold tracking-[0.12em] text-white">
                    {selected.name.toUpperCase()}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
                    {selected.description}
                  </p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Close skill details"
                  className="rounded-full border border-white/15 p-2 text-white/50 transition-colors hover:border-white/40 hover:text-white"
                >
                  <X size={14} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mt-16 text-center"
        >
          <p className="font-mono text-[0.6rem] tracking-[0.4em] text-white/50">
            READY TO SEE WHAT I BUILD?
          </p>
          <div className="mt-5 flex justify-center">
            <MagneticButton
              onClick={() => navigation.select('PROJECTS')}
              variant="primary"
              aria-label="Explore projects — travel to Projects planet"
            >
              EXPLORE PROJECTS <ArrowRight size={12} />
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
