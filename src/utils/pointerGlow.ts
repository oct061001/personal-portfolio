import type { PointerEvent } from 'react';

/**
 * Updates CSS `--mx` and `--my` pointer coordinates on interactive cards
 * for subtle cursor-reactive ambient lighting.
 */
export function handlePointerGlow(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return;
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 100;
  const y = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 100;
  target.style.setProperty('--mx', `${x.toFixed(1)}%`);
  target.style.setProperty('--my', `${y.toFixed(1)}%`);
}
