import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, ExternalLink, Download } from 'lucide-react';
import { navigation } from '@/state/navigation';
import { motionPrefs } from '@/state/world';
import { certifications, hasAsset, hasCredentialUrl, type Certification } from '@/data/certifications';
import { CertificationVault } from './CertificationVault';
import { MagneticButton } from '../UI/MagneticButton';

export function CertificationsWorld() {
  const [selected, setSelected] = useState<Certification | null>(null);
  const multiple = certifications.length > 1;

  return (
    <div className="absolute inset-0 overflow-y-auto overscroll-contain">
      <div className="pointer-events-none absolute inset-0 bg-[#020207]/70" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 40% at 50% 0%, rgba(124,58,237,0.14), transparent 60%), radial-gradient(ellipse 45% 30% at 95% 100%, rgba(14,165,233,0.09), transparent 60%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 pb-28 pt-20 md:pt-24">
        <motion.p
          initial={motionPrefs.reduced ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="font-mono text-[0.6rem] tracking-[0.45em] text-sky-300/80"
        >
          PLANET · CERTIFICATIONS
        </motion.p>
        <motion.h2
          initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 text-3xl font-bold tracking-[0.18em] text-white md:text-5xl"
          style={{ textShadow: '0 0 34px rgba(124,58,237,0.5)' }}
        >
          CERTIFICATIONS
        </motion.h2>
        <motion.p
          initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-md text-sm leading-relaxed text-white/70 md:text-base"
        >
          Credentials and learning milestones.
        </motion.p>

        {/* 3D vault */}
        <motion.div
          initial={motionPrefs.reduced ? undefined : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-4"
        >
          <CertificationVault selectedId={selected?.id ?? null} onSelect={setSelected} />
          <p className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 font-mono text-[0.52rem] tracking-[0.3em] text-white/30">
            {multiple ? 'HOVER A CERTIFICATE — CLICK TO VIEW' : 'CLICK THE CERTIFICATE TO VIEW'}
          </p>
        </motion.div>

        {/* certificate cards (accessible list) */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {certifications.map((cert, i) => (
            <motion.button
              key={cert.id}
              initial={motionPrefs.reduced ? undefined : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelected(cert)}
              className="holo-card group rounded-xl border border-white/10 p-6 text-left transition-all hover:border-cyan-400/40"
              aria-label={`View ${cert.title}`}
            >
              <p className="font-mono text-[0.52rem] tracking-[0.4em] text-cyan-300/70">
                DIGITAL CREDENTIAL
              </p>
              <h3 className="mt-2.5 text-sm font-semibold leading-snug text-white/95">
                {cert.title}
              </h3>
              {cert.issuer && <p className="mt-2 text-xs text-white/55">{cert.issuer}</p>}
              {cert.date && <p className="mt-1 font-mono text-[0.55rem] tracking-[0.2em] text-white/40">{cert.date}</p>}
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
          <p className="font-mono text-[0.6rem] tracking-[0.4em] text-white/50">NEXT</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton
              onClick={() => navigation.select('EXPERIENCE')}
              variant="primary"
              ariaLabel="Explore experience — travel to Experience planet"
            >
              EXPLORE EXPERIENCE <ArrowRight size={12} />
            </MagneticButton>
            <MagneticButton
              onClick={() => navigation.select('EDUCATION')}
              variant="ghost"
              ariaLabel="Explore education — travel to Education planet"
            >
              EXPLORE EDUCATION <ArrowRight size={12} />
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      {/* certificate detail */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            className="absolute inset-0 z-30 flex items-center justify-center bg-[#020207]/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-label={`${selected.title} details`}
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
                  <p className="font-mono text-[0.52rem] tracking-[0.4em] text-cyan-300/70">
                    CREDENTIAL ARCHIVE
                  </p>
                  <h3 className="mt-2.5 text-lg font-bold leading-snug tracking-[0.08em] text-white md:text-xl">
                    {selected.title.toUpperCase()}
                  </h3>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Close certificate details"
                  className="rounded-full border border-white/15 p-2 text-white/50 transition-colors hover:border-white/40 hover:text-white"
                >
                  <X size={14} />
                </button>
              </div>

              {/* credential preview / graceful placeholder */}
              {hasAsset(selected) ? (
                <img
                  src={selected.asset}
                  alt={`${selected.title} certificate`}
                  loading="lazy"
                  className="mt-6 w-full rounded-xl border border-violet-400/30"
                />
              ) : (
                <div
                  className="mt-6 flex h-36 items-center justify-center rounded-xl border md:h-44"
                  style={{
                    borderColor: 'rgba(124,58,237,0.3)',
                    background:
                      'radial-gradient(ellipse at 30% 30%, rgba(124,58,237,0.18), transparent 60%), radial-gradient(ellipse at 75% 70%, rgba(14,165,233,0.12), transparent 60%), #06060f',
                  }}
                >
                  <span className="font-mono text-[0.55rem] tracking-[0.3em] text-white/40">
                    CERTIFICATE PREVIEW WILL BE ADDED SOON
                  </span>
                </div>
              )}

              {selected.description && (
                <p className="mt-5 text-sm leading-relaxed text-white/75">{selected.description}</p>
              )}
              {selected.skills.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {selected.skills.map((s) => (
                    <span key={s} className="rounded-full border border-white/14 bg-white/[0.04] px-3 py-1.5 font-mono text-[0.55rem] tracking-[0.18em] text-sky-200/90">
                      {s}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                {hasCredentialUrl(selected) && (
                  <a
                    href={selected.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 font-mono text-[0.58rem] tracking-[0.28em] text-white/85 transition-all hover:border-sky-400/60 hover:text-sky-200"
                  >
                    <ExternalLink size={13} /> VERIFY CREDENTIAL
                  </a>
                )}
                {hasAsset(selected) && (
                  <a
                    href={selected.asset}
                    download
                    className="flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 font-mono text-[0.58rem] tracking-[0.28em] text-white/85 transition-all hover:border-violet-400/60 hover:text-violet-200"
                  >
                    <Download size={13} /> DOWNLOAD CERTIFICATE
                  </a>
                )}
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <button
                  onClick={() => setSelected(null)}
                  className="font-mono text-[0.58rem] tracking-[0.3em] text-white/60 transition-colors hover:text-sky-300"
                >
                  ← BACK TO CERTIFICATIONS
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
