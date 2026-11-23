export const pointer = { x: 0, y: 0 };

export const motionPrefs = { reduced: false };

export function initWorld() {
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const apply = () => {
    motionPrefs.reduced = mq.matches;
  };
  apply();
  mq.addEventListener?.('change', apply);
}

function onPointerMove(e: PointerEvent) {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
}
