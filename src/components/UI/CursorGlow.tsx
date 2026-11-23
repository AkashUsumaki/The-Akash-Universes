import { useEffect, useRef } from 'react';
import { motionPrefs } from '@/state/world';

/** Very subtle purple/blue light following the cursor. Desktop only. */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (motionPrefs.reduced || window.innerWidth < 768) return;
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const loop = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      if (ref.current) {
        ref.current.style.transform = `translate(${x - 160}px, ${y - 160}px)`;
      }
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[5] hidden h-[320px] w-[320px] rounded-full md:block"
      style={{
        background:
          'radial-gradient(circle, rgba(124,58,237,0.07) 0%, rgba(14,165,233,0.04) 40%, transparent 70%)',
      }}
    />
  );
}
