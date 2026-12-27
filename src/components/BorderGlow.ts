import type { PointerEvent } from 'react';
import './BorderGlow.css';

// Adapted from React Bits BorderGlow. Keep the original card element and semantics.
function followEdge(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse' || !window.matchMedia(
    '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
  ).matches) return;

  const card = event.currentTarget;
  const { left, top, width, height } = card.getBoundingClientRect();
  const dx = event.clientX - left - width / 2;
  const dy = event.clientY - top - height / 2;
  const distance = Math.min(width / 2 - Math.abs(dx), height / 2 - Math.abs(dy));
  const strength = Math.max(0, Math.min(1, 1 - distance / 30));
  card.style.setProperty('--edge-strength', String(strength));
  if (strength > 0) {
    card.style.setProperty('--edge-angle', (Math.atan2(dy, dx) + Math.PI / 2) + 'rad');
  }
}

function resetEdge(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--edge-strength');
}

export const borderGlow = {
  'data-border-glow': '',
  onPointerMove: followEdge,
  onPointerLeave: resetEdge,
  onPointerCancel: resetEdge,
};
