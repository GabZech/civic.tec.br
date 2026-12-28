// Gradual changes between what the page shows. For visitors who asked for less motion, things only fade: nothing moves or scrolls.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';
const easeInOut = (t: number) => t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;

let running: Animation[] = [];
let scrolling = 0;
let scene = 0;

/** Leaves the page as it will be at the end. A scene that has not changed the page yet never does. */
export function stopMotion() {
  scene += 1;
  cancelAnimationFrame(scrolling);
  for (const animation of running) animation.cancel();
  running = [];
}

function animate(element: Element, frames: Keyframe[], options: KeyframeAnimationOptions) {
  const animation = element.animate(frames, options);
  running.push(animation);
  animation.finished.then(() => { running = running.filter(other => other !== animation); }, () => {}); // rejects when cancelled
  return animation;
}

/** One after the other, from nearly nothing. */
export function reveal(elements: Element[], { delay = 0, step = 0, duration = 350 } = {}) {
  elements.forEach((element, index) => animate(element,
    calm.matches ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
    { duration, delay: calm.matches ? 0 : delay + index * step, easing: 'ease-out', fill: 'backwards' }));
}

function scrollTo(target: Element, duration: number) {
  const from = scrollY;
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop);
  const distance = Math.min(from + target.getBoundingClientRect().top - margin, document.documentElement.scrollHeight - innerHeight) - from;
  const start = performance.now();
  const step = (now: number) => {
    const progress = Math.min(1, Math.max(0, (now - start) / duration));
    window.scrollTo({ top: from + distance * easeInOut(progress), behavior: 'instant' });
    if (progress < 1) scrolling = requestAnimationFrame(step);
  };
  scrolling = requestAnimationFrame(step);
}
// A visitor who scrolls takes over.
for (const type of ['wheel', 'touchmove', 'keydown']) addEventListener(type, () => cancelAnimationFrame(scrolling), { passive: true });

/** Words are compared by their letters, because they can take fewer lines afterwards. */
const sizeOf = (element: Element) => element.textContent!.trim() ? parseFloat(getComputedStyle(element).fontSize) : element.getBoundingClientRect().width;

interface Scene {
  /** Fades out before the change. */
  leaving: Element[];
  /** On the page before and after, and travels from one place and size to the other. */
  moving: Element[];
  /** The outline that waits for what is moving. */
  frame?: Element;
  change: () => void;
  /** Asked for after the change, in the order they appear. */
  arriving: () => Element[];
  scrollTo?: Element;
  /** Milliseconds of each part. */
  leave: number;
  move: number;
  step: number;
}

export async function playScene({ leaving, moving, frame, change, arriving, scrollTo: target, leave, move, step }: Scene) {
  stopMotion();
  const current = scene;
  const fades = leaving.map(element => animate(element, [{ opacity: 1 }, { opacity: 0 }], { duration: calm.matches ? 120 : leave, easing: 'ease-in', fill: 'forwards' }));
  await Promise.allSettled(fades.map(fade => fade.finished));
  if (current !== scene) return;

  const before = moving.map(element => element.getBoundingClientRect());
  const sizes = moving.map(sizeOf);
  change();
  for (const fade of fades) fade.cancel();
  if (calm.matches) {
    target?.scrollIntoView();
  } else {
    moving.forEach((element, index) => {
      const from = before[index]!;
      const to = element.getBoundingClientRect();
      const scale = sizes[index]! / sizeOf(element);
      animate(element, [
        { transformOrigin: '0 0', transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${scale})` },
        { transformOrigin: '0 0', transform: 'none' },
      ], { duration: move, easing: EASE });
    });
    if (frame) animate(frame, [{ borderColor: 'transparent' }, {}], { duration: move, easing: 'ease-in' });
    if (target) scrollTo(target, move);
  }
  reveal(arriving(), { delay: move * 0.8, step });
}
