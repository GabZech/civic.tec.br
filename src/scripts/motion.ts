// Gradual changes between what the page shows. For visitors who asked for less motion, things only fade: nothing moves or scrolls.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';

let running: Animation[] = [];
let scene = 0;

/** Leaves the page as it will be at the end. A scene that has not changed the page yet never does. */
export function stopMotion() {
  scene += 1;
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

/** Words are compared by their letters, because they can take fewer lines afterwards. */
const sizeOf = (element: Element) => element.textContent!.trim() ? parseFloat(getComputedStyle(element).fontSize) : element.getBoundingClientRect().width;

interface Scene {
  /** Fades out before the change. */
  leaving: Element[];
  /**
   * On the page before and after, and travels from one place and size to the other. The page scrolls at once and these
   * hide it: scrolling step by step stutters on phones, because it does not run together with the other animations.
   */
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
  target?.scrollIntoView();
  if (!calm.matches) {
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
  }
  reveal(arriving(), { delay: move * 0.8, step });
}
