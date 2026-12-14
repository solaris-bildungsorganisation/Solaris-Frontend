/**
 * Deterministic pseudo-random generator so artwork is stable between renders
 * and screenshots.
 *
 * @param {number} seed
 * @returns {() => number} function returning a number in [0, 1)
 */
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
