import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram, Mail, Download, ArrowRight, Home, Briefcase } from 'lucide-react';
import { navigation } from '@/state/navigation';
import { motionPrefs } from '@/state/world';
import { profile } from '@/data/profile';
import { ContactSignal } from './ContactSignal';
import { useContactForm, FadeIn, type FormState } from './useContactForm';
import { MagneticButton } from '../UI/MagneticButton';

const LABELS: Record<FormState, string> = {
  IDLE: 'SEND TRANSMISSION',
  SENDING: 'TRANSMITTING...',
  SUCCESS: 'TRANSMISSION RECEIVED ✓',
  ERROR: 'TRANSMISSION FAILED',
};

export function ContactWorld() {
  const form = useContactForm();

  const handleSocial = (url: string, kind: string) => {
    if (!url || url === '#') {
      form.reset();
      alert(`${kind} link will be added soon.`);
      return;
    }
    if (url.startsWith('http')) {
      window.open(url, '_blank', 'noreferrer');
    } else {
      window.location.href = url;
    }
  };

  const socials = [
    { key: 'github', icon: Github, url: profile.social.github, label: 'GitHub', kind: 'GitHub' },
    { key: 'linkedin', icon: Linkedin, url: profile.social.linkedin, label: 'LinkedIn', kind: 'LinkedIn' },
    { key: 'instagram', icon: Instagram, url: profile.social.instagram, label: 'Instagram', kind: 'Instagram' },
    { key: 'email', icon: Mail, url: profile.social.email, label: 'Email', kind: 'Email address' },
  ];

  return (
    <div className="absolute inset-0 overflow-y-auto overscroll-contain">
      <div className="pointer-events-none absolute inset-0 bg-[#020207]/70" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(14,165,233,0.12), transparent 60%), radial-gradient(ellipse 50% 35% at 90% 100%, rgba(124,58,237,0.12), transparent 60%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl px-6 pb-28 pt-20 md:pt-24">
        <FadeIn>
          <p className="font-mono text-[0.6rem] tracking-[0.45em] text-sky-300/80">
            PLANET · CONTACT
          </p>
          <h2
            className="mt-3 text-3xl font-bold tracking-[0.14em] text-white md:text-5xl"
            style={{ textShadow: '0 0 34px rgba(14,165,233,0.5)' }}
          >
            LET'S CONNECT
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70 md:text-base">
            Have an idea, opportunity or project? Let's build something meaningful.
          </p>
        </FadeIn>

        {/* 3D signal hub */}
        <motion.div
          initial={motionPrefs.reduced ? undefined : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-4"
        >
          <ContactSignal isActive />
        </motion.div>

        {/* contact methods */}
        <FadeIn delay={0.15}>
          <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {socials.map(({ key, icon: Icon, url, label, kind }) => (
              <button
                key={key}
                onClick={() => handleSocial(url, kind)}
                className="group flex flex-col items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-5 transition-all hover:border-sky-400/50 hover:shadow-[0_0_20px_rgba(14,165,233,0.18)]"
                aria-label={label}
              >
                <Icon size={18} className="text-white/60 transition-colors group-hover:text-sky-300" />
                <span className="font-mono text-[0.5rem] tracking-[0.3em] text-white/50 transition-colors group-hover:text-white/85">
                  {label.toUpperCase()}
                </span>
              </button>
            ))}
          </div>
        </FadeIn>

        {/* transmission form */}
        <FadeIn delay={0.25}>
          <div className="holo-card mt-10 rounded-2xl border p-7 md:p-9">
            <p className="font-mono text-[0.55rem] tracking-[0.4em] text-sky-300/70">
              COMMUNICATION TERMINAL
            </p>
            <form
              className="mt-6 space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                void form.submit();
              }}
              noValidate
            >
              <div>
                <label htmlFor="contact-name" className="font-mono text-[0.52rem] tracking-[0.35em] text-white/60">
                  NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.values.name}
                  onChange={(e) => form.update('name', e.target.value)}
                  className="mt-2 min-h-[44px] w-full rounded-lg border border-white/12 bg-white/[0.04] px-4 text-sm text-white/90 placeholder:text-white/30 focus:border-sky-400/60 focus:shadow-[0_0_14px_rgba(14,165,233,0.2)] focus:outline-none"
                  placeholder="Your name"
                  aria-invalid={Boolean(form.errors.name)}
                  aria-describedby={form.errors.name ? 'contact-name-error' : undefined}
                />
                {form.errors.name && (
                  <p id="contact-name-error" className="mt-1.5 font-mono text-[0.55rem] tracking-[0.1em] text-rose-300">
                    {form.errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="font-mono text-[0.52rem] tracking-[0.35em] text-white/60">
                  EMAIL
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.values.email}
                  onChange={(e) => form.update('email', e.target.value)}
                  className="mt-2 min-h-[44px] w-full rounded-lg border border-white/12 bg-white/[0.04] px-4 text-sm text-white/90 placeholder:text-white/30 focus:border-sky-400/60 focus:shadow-[0_0_14px_rgba(14,165,233,0.2)] focus:outline-none"
                  placeholder="your@email.com"
                  aria-invalid={Boolean(form.errors.email)}
                  aria-describedby={form.errors.email ? 'contact-email-error' : undefined}
                />
                {form.errors.email && (
                  <p id="contact-email-error" className="mt-1.5 font-mono text-[0.55rem] tracking-[0.1em] text-rose-300">
                    {form.errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="font-mono text-[0.52rem] tracking-[0.35em] text-white/60">
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.values.message}
                  onChange={(e) => form.update('message', e.target.value)}
                  className="mt-2 w-full rounded-lg border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white/90 placeholder:text-white/30 focus:border-sky-400/60 focus:shadow-[0_0_14px_rgba(14,165,233,0.2)] focus:outline-none"
                  placeholder="Your transmission..."
                  aria-invalid={Boolean(form.errors.message)}
                  aria-describedby={form.errors.message ? 'contact-message-error' : undefined}
                />
                {form.errors.message && (
                  <p id="contact-message-error" className="mt-1.5 font-mono text-[0.55rem] tracking-[0.1em] text-rose-300">
                    {form.errors.message}
                  </p>
                )}
              </div>

              <div className="flex justify-center pt-1">
                <button
                  type="submit"
                  disabled={form.state === 'SENDING'}
                  className={`btn-sweep flex min-h-[44px] items-center gap-2.5 rounded-full px-8 py-3 font-mono text-[0.62rem] tracking-[0.3em] transition-all ${
                    form.state === 'SUCCESS'
                      ? 'border border-emerald-400/60 bg-emerald-400/10 text-emerald-200'
                      : form.state === 'ERROR'
                        ? 'border border-rose-400/60 bg-rose-400/10 text-rose-200'
                        : 'bg-gradient-to-r from-violet-600 to-sky-500 text-white hover:shadow-[0_0_24px_rgba(56,189,248,0.35)]'
                  } ${form.state === 'SENDING' ? 'opacity-70' : ''}`}
                >
                  {LABELS[form.state]} <ArrowRight size={12} />
                </button>
              </div>

              {form.feedback && (
                <p
                  role="status"
                  className={`text-center font-mono text-[0.58rem] leading-relaxed tracking-[0.12em] ${
                    form.state === 'SUCCESS' ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {form.feedback}
                </p>
              )}
            </form>
          </div>
        </FadeIn>

        {/* resume + navigation */}
        <FadeIn delay={0.3}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton
              onClick={() => window.open(profile.resume, '_blank')}
              variant="ghost"
              ariaLabel="Download resume"
            >
              <Download size={13} /> DOWNLOAD RESUME
            </MagneticButton>
            <MagneticButton
              onClick={() => navigation.select('PROJECTS')}
              variant="ghost"
              ariaLabel="View my work — travel to Projects planet"
            >
              <Briefcase size={13} /> VIEW MY WORK
            </MagneticButton>
            <MagneticButton
              onClick={() => navigation.select('EXPERIENCE')}
              variant="ghost"
              ariaLabel="View experience — travel to Experience planet"
            >
              VIEW EXPERIENCE
            </MagneticButton>
            <MagneticButton
              onClick={() => navigation.select('SUN')}
              variant="primary"
              ariaLabel="Back to home — travel to the central Sun"
            >
              <Home size={13} /> BACK TO HOME
            </MagneticButton>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
