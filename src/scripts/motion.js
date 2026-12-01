export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Ratón de verdad (no táctil): solo ahí tienen sentido el cursor propio, el tilt y el imán
export const hasFinePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

export const canAnimatePointer = () => hasFinePointer() && !prefersReducedMotion()

export const clamp = (value, min, max) => Math.min(Math.max(value, min), max)
