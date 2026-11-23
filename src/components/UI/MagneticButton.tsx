import { useRef, useState } from 'react';
import { motionPrefs } from '@/state/world';

interface Props {
  onClick: () => void;
  variant?: 'primary' | 'ghost';
  children: React.ReactNode;
  ariaLabel?: string;
  ariaLabelledBy?: string;
}

/** CTA button with a subtle magnetic cursor pull and press effect. */
export function MagneticButton({ onClick, variant = 'ghost', children, ariaLabel }: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent) => {
    if (motionPrefs.reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setOffset({ x: (e.clientX - cx) * 0.12, y: (e.clientY - cy) * 0.18 });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const base =
    variant === 'primary'
      ? 'btn-sweep rounded-full bg-gradient-to-r from-violet-600 to-sky-500 text-white border border-transparent'
      : 'btn-sweep rounded-full border border-white/20 bg-white/[0.04] text-white/85 hover:border-sky-300/60 hover:text-sky-200';

  return (
    <button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${base} flex items-center gap-2 px-7 py-3 font-mono text-[0.62rem] tracking-[0.3em] transition-[border-color,color,box-shadow] duration-300 focus-visible:outline-sky-300`}
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        transition: motionPrefs.reduced ? 'none' : 'transform 0.25s cubic-bezier(0.22,1,0.36,1), border-color 0.3s, color 0.3s',
      }}
    >
      {children}
    </button>
  );
}
