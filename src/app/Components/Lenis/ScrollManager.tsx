import Lenis from "@studio-freight/lenis";

let lenis: Lenis | null = null;
let animationFrame: number | null = null;

export function initLenis() {
  if (!lenis) {
    lenis = new Lenis({
      duration: 2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    const raf = (time: number) => {
      lenis?.raf(time);
      animationFrame = requestAnimationFrame(raf);
    };

    animationFrame = requestAnimationFrame(raf);
  }

  return lenis;
}

export function destroyLenis() {
  if (animationFrame) cancelAnimationFrame(animationFrame);
  lenis?.destroy();
  lenis = null;
}

export function getLenis() {
  return lenis;
}