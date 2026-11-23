import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Github, Search, X, ExternalLink } from 'lucide-react';
import { navigation } from '@/state/navigation';
import { motionPrefs } from '@/state/world';
import {
  PROJECTS,
  PROJECT_CATEGORY_LABELS,
  type Project,
  type ProjectCategory,
} from '@/data/projects';
import { SKILLS } from '@/data/skills';
import { ProjectMoons } from './ProjectMoons';
import { MagneticButton } from '@/components/UI/MagneticButton';

const FILTERS: Array<{ id: ProjectCategory | 'all'; label: string }> = [
  { id: 'all', label: 'ALL' },
  { id: 'web', label: 'WEB' },
  { id: 'aiml', label: 'AI / ML' },
  { id: 'fullstack', label: 'FULL STACK' },
  { id: 'data', label: 'DATA' },
];

export function ProjectsWorld() {
  const [category, setCategory] = useState<ProjectCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Project | null>(null);

  const visibleProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catOk = category === 'all' || p.categories.includes(category);
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [category, query]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[#020207]/68" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 108%, rgba(124,58,237,0.16), transparent 60%), radial-gradient(ellipse 45% 30% at 8% -5%, rgba(14,165,233,0.09), transparent 60%)',
        }}
      />

      {/* 3D moon laboratory behind the UI */}
      <ProjectMoons
        visibleProjects={visibleProjects}
        selectedId={selected?.id ?? null}
        onSelect={setSelected}
      />

      {/* UI layer */}
      <div className="absolute inset-0 overflow-y-auto overscroll-contain">
        <div className="mx-auto max-w-3xl px-6 pb-24 pt-16 md:pt-20">
          <motion.p
            initial={motionPrefs.reduced ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="font-mono text-[0.6rem] tracking-[0.45em] text-sky-300/80"
          >
            PLANET · PROJECTS
          </motion.p>
          <motion.h2
            initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 text-3xl font-bold tracking-[0.18em] text-white md:text-5xl"
            style={{ textShadow: '0 0 34px rgba(124,58,237,0.5)' }}
          >
            SELECTED PROJECTS
          </motion.h2>
          <motion.p
            initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-md text-sm leading-relaxed text-white/70"
          >
            Things I've built with code, AI and creativity.
          </motion.p>

          {/* filters + search */}
          <motion.div
            initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setCategory(f.id)}
                aria-pressed={category === f.id}
                className={`rounded-full border px-4 py-2 font-mono text-[0.55rem] tracking-[0.25em] transition-all duration-300 ${
                  category === f.id
                    ? 'border-violet-400/70 bg-violet-400/10 text-violet-200 shadow-[0_0_16px_rgba(139,92,246,0.25)]'
                    : 'border-white/12 bg-white/[0.03] text-white/55 hover:border-white/25 hover:text-white/80'
                }`}
              >
                {f.label}
              </button>
            ))}
            <div className="relative ml-auto">
              <Search size={12} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="SEARCH PROJECTS"
                aria-label="Search projects"
                className="w-44 rounded-full border border-white/12 bg-white/[0.04] py-2 pl-8 pr-3 font-mono text-[0.55rem] tracking-[0.2em] text-white/80 placeholder:text-white/30 focus:border-sky-400/50 focus:outline-none"
              />
            </div>
          </motion.div>

          {/* project list (moons are in 3D above; this list is the accessible selector) */}
          <div className="mt-8 grid gap-3">
            {visibleProjects.map((p, i) => (
              <motion.button
                key={p.id}
                initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                onClick={() => setSelected(p)}
                className="group flex w-full items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left backdrop-blur-sm transition-all hover:border-violet-400/40 hover:bg-white/[0.05]"
                aria-label={`Open project ${p.title}`}
              >
                <span className="font-mono text-[0.55rem] text-white/30">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1">
                  <span className="flex items-center gap-2">
                    <span className="text-sm font-semibold tracking-[0.08em] text-white/90">
                      {p.title.toUpperCase()}
                    </span>
                    {p.featured && (
                      <span className="rounded-full border border-amber-300/40 px-2 py-0.5 font-mono text-[0.45rem] tracking-[0.25em] text-amber-200">
                        FEATURED
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block text-xs text-white/50">
                    {p.technologies.slice(0, 4).join(' · ')}
                  </span>
                </span>
                <ArrowRight size={14} className="text-white/30 transition-all group-hover:translate-x-1 group-hover:text-sky-300" />
              </motion.button>
            ))}
            {visibleProjects.length === 0 && (
              <p className="py-10 text-center font-mono text-[0.6rem] tracking-[0.3em] text-white/40">
                NO PROJECTS MATCH YOUR SEARCH
              </p>
            )}
          </div>
        </div>
      </div>

      {/* project detail overlay */}
      <AnimatePresence>
        {selected && (
          <ProjectDetail project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const relatedSkills = useMemo(
    () =>
      SKILLS.filter((s) =>
        project.technologies.some((t) => t.toLowerCase().includes(s.name.toLowerCase()) || s.name.toLowerCase().includes(t.toLowerCase()))
      ).slice(0, 4),
    [project]
  );

  const openExternal = (url: string, kind: 'github' | 'live') => {
    if (!url || url === '#') {
      const msg =
        kind === 'github' ? 'GitHub link will be added soon.' : 'Live demo will be added soon.';
      alert(msg);
      return;
    }
    window.open(url, '_blank', 'noreferrer');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35 } }}
      transition={{ duration: 0.5 }}
      className="absolute inset-0 z-30 flex items-center justify-center bg-[#020207]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-label={`${project.title} details`}
    >
      <motion.div
        initial={motionPrefs.reduced ? undefined : { y: 40, scale: 0.96, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 24, opacity: 0, transition: { duration: 0.3 } }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="holo-card max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border p-7 md:p-9"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[0.52rem] tracking-[0.4em] text-sky-300/70">
              {project.categories.map((c) => PROJECT_CATEGORY_LABELS[c]).join(' · ')}
              {project.featured ? ' · FEATURED' : ''}
            </p>
            <h3 className="mt-2.5 text-xl font-bold leading-snug tracking-[0.1em] text-white md:text-2xl">
              {project.title.toUpperCase()}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Back to projects"
            className="rounded-full border border-white/15 p-2 text-white/50 transition-colors hover:border-white/40 hover:text-white"
          >
            <X size={14} />
          </button>
        </div>

        {/* themed visual placeholder */}
        <div
          className="relative mt-6 flex h-36 items-center justify-center overflow-hidden rounded-xl border md:h-44"
          style={{
            borderColor: 'rgba(124,58,237,0.35)',
            background:
              'radial-gradient(ellipse at 30% 30%, rgba(124,58,237,0.22), transparent 60%), radial-gradient(ellipse at 75% 70%, rgba(14,165,233,0.14), transparent 60%), #06060f',
          }}
        >
          <span
            className="holo-ring absolute h-24 w-24 rounded-full border"
            style={{ borderColor: 'rgba(103,232,249,0.3)' }}
          />
          <span className="relative font-mono text-[0.6rem] tracking-[0.4em] text-white/60">
            {project.shortTitle}
          </span>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-white/75">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((t, i) => (
            <motion.span
              key={t}
              initial={motionPrefs.reduced ? undefined : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.25 + i * 0.07 }}
              className="rounded-full border border-white/14 bg-white/[0.04] px-3 py-1.5 font-mono text-[0.55rem] tracking-[0.18em] text-sky-200/90 transition-all hover:border-sky-400/50 hover:shadow-[0_0_10px_rgba(56,189,248,0.25)]"
            >
              {t}
            </motion.span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <button
            onClick={() => openExternal(project.github, 'github')}
            className="flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 font-mono text-[0.58rem] tracking-[0.28em] text-white/85 transition-all hover:border-violet-400/60 hover:text-violet-200"
          >
            <Github size={13} /> VIEW GITHUB
          </button>
          <button
            onClick={() => openExternal(project.live, 'live')}
            className="flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 font-mono text-[0.58rem] tracking-[0.28em] text-white/85 transition-all hover:border-sky-400/60 hover:text-sky-200"
          >
            <ExternalLink size={13} /> LIVE DEMO
          </button>
          <MagneticButton
            onClick={() => {
              onClose();
              navigation.select('SKILLS');
            }}
            variant="ghost"
            ariaLabel="Explore the skills used in this project"
          >
            EXPLORE THESE SKILLS <ArrowRight size={12} />
          </MagneticButton>
        </div>

        {relatedSkills.length > 0 && (
          <p className="mt-5 font-mono text-[0.52rem] tracking-[0.3em] text-white/35">
            RELATED NODES: {relatedSkills.map((s) => s.name).join(' · ')}
          </p>
        )}

        <div className="mt-7 border-t border-white/10 pt-5">
          <button
            onClick={onClose}
            className="group flex items-center gap-2 font-mono text-[0.58rem] tracking-[0.3em] text-white/60 transition-colors hover:text-sky-300"
          >
            <ArrowLeft size={12} className="transition-transform group-hover:-translate-x-1" />
            BACK TO PROJECTS
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
