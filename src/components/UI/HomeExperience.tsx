import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Download, Github, Linkedin, Instagram, Mail, GraduationCap, Briefcase, Award, ArrowRight } from 'lucide-react';
import { profile } from '@/data/profile';
import { navigation } from '@/state/navigation';
import { motionPrefs } from '@/state/world';
import { MagneticButton } from './MagneticButton';

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function HomeExperience() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: scrollRef });
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="relative z-10 flex h-full">
      {/* scroll progress rail */}
      <div className="pointer-events-none fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 md:block">
        <div className="relative h-44 w-px bg-white/10">
          <motion.div
            className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-sky-400"
            style={{ top: useTransform(progressScale, (v) => `${v * 100}%`), boxShadow: '0 0 12px rgba(56,189,248,0.9)' }}
          />
        </div>
      </div>

      <div ref={scrollRef} className="h-full w-full overflow-y-auto overscroll-contain px-6 md:px-14">
        <div className="mx-auto max-w-5xl pb-24 pt-20 md:pt-28">
          <Hero />
          <AboutSection />
          <PreviewsSection />
          <ResumeSection />
          <ContactPreview />
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="grid items-center gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-6">
      <div>
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.15}
          className="text-5xl font-bold leading-tight tracking-[0.08em] text-white md:text-7xl"
          style={{ textShadow: '0 0 40px rgba(124,58,237,0.45), 0 0 90px rgba(14,165,233,0.25)' }}
        >
          {profile.name}
        </motion.h1>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.35}
          className="mt-4 font-mono text-xs tracking-[0.45em] text-sky-300 md:text-sm"
        >
          {profile.role}
        </motion.p>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.5}
          className="mt-2 font-mono text-[0.65rem] tracking-[0.35em] text-violet-300/90 md:text-xs"
        >
          {profile.subtitle}
        </motion.p>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.65}
          className="mt-7 max-w-md text-sm leading-relaxed text-white/75 md:text-base"
        >
          {profile.intro}
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.8}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <MagneticButton
            onClick={() => navigation.select('PROJECTS')}
            variant="primary"
            aria-label="View my work — navigate to Projects planet"
          >
            VIEW MY WORK
          </MagneticButton>
          <MagneticButton
            onClick={() => window.open(profile.resume, '_blank')}
            variant="ghost"
            ariaLabel="Download resume"
          >
            <Download size={13} />
            DOWNLOAD RESUME
          </MagneticButton>
          <MagneticButton
            onClick={() => navigation.select('CONTACT')}
            variant="ghost"
            aria-label="Contact me — navigate to Contact planet"
          >
            CONTACT ME
          </MagneticButton>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.95}
          className="mt-9 flex items-center gap-3"
        >
          <SocialIcons />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto w-full max-w-[300px] md:max-w-[360px]"
      >
        <div className="relative mx-auto h-[360px] w-full sm:h-[420px]">
          <img
            src="/images/93536-removebg-preview.png"
            alt="Akash K wearing a suit"
            className="absolute inset-0 h-full w-full object-contain object-bottom drop-shadow-[0_0_28px_rgba(56,189,248,0.22)]"
          />
        </div>
      </motion.div>
    </section>
  );
}

function SocialIcons() {
  const items = [
    { key: 'github', icon: Github, href: profile.social.github, label: 'GitHub profile' },
    { key: 'linkedin', icon: Linkedin, href: profile.social.linkedin, label: 'LinkedIn profile' },
    { key: 'instagram', icon: Instagram, href: profile.social.instagram, label: 'Instagram profile' },
    { key: 'email', icon: Mail, href: profile.social.email, label: 'Send an email' },
  ];
  return (
    <>
      {items.map(({ key, icon: Icon, href, label }) => (
        <a
          key={key}
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noreferrer' : undefined}
          aria-label={label}
          className="social-icon flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-white/60"
        >
          <Icon size={15} />
        </a>
      ))}
    </>
  );
}

function AboutSection() {
  return (
    <section className="mt-28 grid items-center gap-10 md:grid-cols-2">
      <motion.div
        initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-mono text-[0.6rem] tracking-[0.45em] text-sky-300/80">01 — IDENTITY</p>
        <h2 className="mt-3 text-2xl font-bold tracking-[0.2em] text-white md:text-3xl">ABOUT ME</h2>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-white/75 md:text-base">{profile.about}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {profile.focus.map((f) => (
            <span key={f} className="rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[0.58rem] tracking-[0.14em] text-white/70">
              {f.toUpperCase()}
            </span>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-2 gap-3"
      >
        <DataCard label="FIELD" value="Information Technology" />
        <DataCard label="FOCUS" value="Full Stack Development" />
        <DataCard label="INTERESTS" value="AI / ML" />
        <DataCard label="EDUCATION" value="B.Tech IT" />
        <DataCard label="CGPA" value={profile.education.cgpa} accent />
      </motion.div>
    </section>
  );
}

function DataCard({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div
      className="holo-card rounded-xl border p-4"
      style={accent ? { borderColor: 'rgba(56,189,248,0.4)' } : undefined}
    >
      <p className="font-mono text-[0.52rem] tracking-[0.35em] text-sky-300/70">{label}</p>
      <p className="mt-2 text-sm font-medium text-white/90">{value}</p>
    </div>
  );
}

function PreviewsSection() {
  return (
    <section className="mt-28">
      <motion.p
        initial={motionPrefs.reduced ? undefined : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="font-mono text-[0.6rem] tracking-[0.45em] text-sky-300/80"
      >
        02 — JOURNEY
      </motion.p>
      <motion.h2
        initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="mt-3 text-2xl font-bold tracking-[0.2em] text-white md:text-3xl"
      >
        HIGHLIGHTS
      </motion.h2>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <PreviewCard
          icon={GraduationCap}
          overline="EDUCATION"
          title={profile.education.degree}
          lines={[profile.education.college, `CGPA: ${profile.education.cgpa}`]}
          cta="EXPLORE EDUCATION"
          target="EDUCATION"
        />
        <PreviewCard
          icon={Briefcase}
          overline="EXPERIENCE"
          title={profile.experience.role}
          lines={[profile.experience.company, profile.experience.duration]}
          cta="EXPLORE EXPERIENCE"
          target="EXPERIENCE"
        />
        <PreviewCard
          icon={Award}
          overline="CERTIFICATION"
          title={profile.certification.title}
          lines={['Intern Certificate']}
          cta="VIEW CERTIFICATION"
          target="CERTIFICATIONS"
        />
      </div>
    </section>
  );
}

function PreviewCard({
  icon: Icon,
  overline,
  title,
  lines,
  cta,
  target,
}: {
  icon: React.ComponentType<{ size?: number | string; className?: string }>;
  overline: string;
  title: string;
  lines: string[];
  cta: string;
  target: 'PROJECTS' | 'EDUCATION' | 'EXPERIENCE' | 'CERTIFICATIONS' | 'CONTACT';
}) {
  return (
    <motion.div
      initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="holo-card group rounded-xl border p-6"
    >
      <Icon size={18} className="text-sky-300/80" />
      <p className="mt-4 font-mono text-[0.52rem] tracking-[0.4em] text-sky-300/70">{overline}</p>
      <h3 className="mt-2.5 text-sm font-semibold leading-snug text-white/95">{title}</h3>
      {lines.map((line) => (
        <p key={line} className="mt-1.5 text-xs leading-relaxed text-white/55">{line}</p>
      ))}
      <button
        onClick={() => navigation.select(target)}
        className="mt-5 flex items-center gap-2 font-mono text-[0.58rem] tracking-[0.28em] text-sky-300 transition-colors hover:text-sky-200"
        aria-label={`${cta} — travel to ${target} planet`}
      >
        {cta}
        <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
      </button>
    </motion.div>
  );
}

function ResumeSection() {
  return (
    <motion.section
      initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="holo-card mt-28 rounded-2xl border p-8 md:p-10"
    >
      <p className="font-mono text-[0.6rem] tracking-[0.45em] text-sky-300/80">03 — RESUME</p>
      <h2 className="mt-3 text-2xl font-bold tracking-[0.2em] text-white md:text-3xl">MY RESUME</h2>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
        Explore my education, skills, projects and experience.
      </p>
      <div className="mt-7">
        <MagneticButton
          onClick={() => window.open(profile.resume, '_blank')}
          variant="primary"
          ariaLabel="Download resume PDF"
        >
          <Download size={13} />
          DOWNLOAD RESUME
        </MagneticButton>
      </div>
    </motion.section>
  );
}

function ContactPreview() {
  return (
    <motion.section
      initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="mt-28 text-center"
    >
      <p className="font-mono text-[0.6rem] tracking-[0.45em] text-sky-300/80">04 — TRANSMISSION</p>
      <h2 className="mt-4 text-3xl font-bold leading-tight tracking-[0.12em] text-white md:text-5xl">
        LET'S BUILD
        <br />
        SOMETHING
        <br />
        TOGETHER.
      </h2>
      <div className="mt-8 flex justify-center">
        <MagneticButton
          onClick={() => navigation.select('CONTACT')}
          variant="primary"
          aria-label="Contact me — navigate to Contact planet"
        >
          CONTACT ME →
        </MagneticButton>
      </div>
      <div className="mt-9 flex justify-center">
        <SocialIcons />
      </div>
    </motion.section>
  );
}
