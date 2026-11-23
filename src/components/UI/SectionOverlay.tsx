import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { navigation, useNavState, type NavTarget } from '@/state/navigation';
import { SECTION_CONTENT } from '@/data/sections';
import { PLANETS } from '@/data/planets';
import { HomeExperience } from './HomeExperience';
import { CursorGlow } from './CursorGlow';
import { SkillsWorld } from '@/components/Skills/SkillsWorld';
import { ProjectsWorld } from '@/components/Projects/ProjectsWorld';
import { EducationWorld } from '@/components/Education/EducationWorld';
import { CertificationsWorld } from '@/components/Certifications/CertificationsWorld';
import { ExperienceWorld } from '@/components/Experience/ExperienceWorld';
import { ContactWorld } from '@/components/Contact/ContactWorld';

const arriveDuration = 1.1;

export function SectionOverlay() {
  const active = useNavState((s) => s.active);
  const isTransitioning = useNavState((s) => s.isTransitioning);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (active) {
      const id = window.setTimeout(() => setVisible(true), arriveDuration * 1000 * 0.55);
      return () => window.clearTimeout(id);
    }
    setVisible(false);
  }, [active]);

  const show = Boolean(active) && visible && !isTransitioning;
  const isHome = active === 'SUN';

  return (
    <>
      <CursorGlow />
      <AnimatePresence>
        {show && active && (
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-20"
          >
            {isHome ? (
              <div className="absolute inset-0">
                <div className="pointer-events-none absolute inset-0 bg-[#020207]/72" />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse 70% 45% at 50% -10%, rgba(124,58,237,0.16), transparent 60%), radial-gradient(ellipse 55% 40% at 85% 110%, rgba(14,165,233,0.10), transparent 60%)',
                  }}
                />
                <HomeExperience />
                <div className="absolute bottom-6 left-1/2 z-30 -translate-x-1/2">
                  <ReturnControl />
                </div>
              </div>
            ) : active === 'SKILLS' ? (
              <WorldShell>
                <SkillsWorld />
              </WorldShell>
            ) : active === 'PROJECTS' ? (
              <WorldShell>
                <ProjectsWorld />
              </WorldShell>
            ) : active === 'EDUCATION' ? (
              <WorldShell>
                <EducationWorld />
              </WorldShell>
            ) : active === 'CERTIFICATIONS' ? (
              <WorldShell>
                <CertificationsWorld />
              </WorldShell>
            ) : active === 'EXPERIENCE' ? (
              <WorldShell>
                <ExperienceWorld />
              </WorldShell>
            ) : active === 'CONTACT' ? (
              <WorldShell>
                <ContactWorld />
              </WorldShell>
            ) : (
              /* PLANET SECTIONS: centered card */
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="pointer-events-auto absolute inset-0 bg-[#020207]/55" />
                <motion.div
                  initial={{ y: 42, scale: 0.97 }}
                  animate={{ y: 0, scale: 1 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 mx-6 w-full max-w-xl"
                >
                  <PlanetContent target={active as Exclude<NavTarget, 'SUN'>} />
                  <ReturnControl />
                </motion.div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function WorldShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-0">
      {children}
      <div className="absolute bottom-6 left-1/2 z-30 -translate-x-1/2">
        <ReturnControl />
      </div>
    </div>
  );
}

function PlanetContent({ target }: { target: Exclude<NavTarget, 'SUN'> }) {
  const content = SECTION_CONTENT[target];
  const config = PLANETS.find((p) => p.id === target);
  return (
    <div className="rounded-2xl border border-white/10 bg-[#06060f]/70 p-8 shadow-[0_0_80px_rgba(124,58,237,0.15)] md:p-10">
      <p className="font-mono text-[0.6rem] tracking-[0.45em] text-sky-300/80">
        {content.overline}
      </p>
      <h2 className="mt-3 font-sans text-3xl font-bold tracking-[0.18em] text-white md:text-4xl"
        style={{ textShadow: '0 0 30px rgba(124,58,237,0.5)' }}>
        {content.title}
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-white/70 md:text-base">
        {content.tagline}
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {content.points.map((point) => (
          <span
            key={point}
            className="rounded-full border px-3.5 py-1.5 font-mono text-[0.6rem] tracking-[0.15em]"
            style={{
              borderColor: `${config?.colorAccent ?? '#7c3aed'}44`,
              color: `${config?.colorAccent ?? '#a5b4fc'}`,
              background: 'rgba(255,255,255,0.03)',
            }}
          >
            {point}
          </span>
        ))}
      </div>
      <p className="mt-6 font-mono text-[0.55rem] tracking-[0.3em] text-white/30">
        FULL SECTION CONTENT — COMING IN NEXT PHASE
      </p>
    </div>
  );
}

function ReturnControl() {
  return (
    <button
      onClick={() => navigation.returnToOrbit()}
      className="group flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 font-mono text-[0.62rem] tracking-[0.32em] text-white/70 backdrop-blur-md transition-all hover:border-sky-400/60 hover:text-sky-300"
      aria-label="Return to the solar system overview"
    >
      <ArrowLeft size={13} className="transition-transform group-hover:-translate-x-1" />
      RETURN TO ORBIT
    </button>
  );
}
