import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

export type ViewTransitionDirection = 'forward' | 'back' | 'neutral';

interface ViewTransitionLike {
  finished: Promise<void>;
  ready: Promise<void>;
  updateCallbackDone: Promise<void>;
  skipTransition: () => void;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void | Promise<void>) => ViewTransitionLike;
};

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

let activeTransitionToken = 0;

function getReducedMotionSnapshot(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

/**
 * Tracks the user's `prefers-reduced-motion: reduce` setting reactively.
 */
export function usePrefersReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState<boolean>(getReducedMotionSnapshot);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReduced(event.matches);
    };

    setPrefersReduced(mediaQuery.matches);

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  return prefersReduced;
}

/**
 * Returns document scroll progress in [0, 1], throttled to animation frames.
 * Automatically recalculates on resize, route hash change, and dynamic height shifts.
 */
export function useScrollProgress(): number {
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let rafId = 0;

    const computeProgress = () => {
      rafId = 0;
      const docEl = document.documentElement;
      const maxScroll = docEl.scrollHeight - window.innerHeight;
      const next = maxScroll <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / maxScroll));

      setProgress((prev) => {
        if (next === 0 || next === 1) {
          return prev === next ? prev : next;
        }
        return Math.abs(next - prev) > 0.0005 ? next : prev;
      });
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(computeProgress);
    };

    scheduleUpdate();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('hashchange', scheduleUpdate, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleUpdate);
      resizeObserver.observe(document.documentElement);
    }

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', scheduleUpdate);
      resizeObserver?.disconnect();
    };
  }, []);

  return progress;
}

/**
 * Runs a DOM/state update inside the native View Transitions API when supported
 * and motion is permitted, falling back cleanly to an immediate update otherwise.
 */
export function runViewTransition(
  fn: () => void,
  direction: ViewTransitionDirection = 'neutral'
): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    fn();
    return;
  }

  if (getReducedMotionSnapshot() || document.visibilityState === 'hidden') {
    fn();
    return;
  }

  const doc = document as DocumentWithViewTransition;
  if (typeof doc.startViewTransition !== 'function') {
    fn();
    return;
  }

  const root = document.documentElement;
  const token = ++activeTransitionToken;

  if (direction !== 'neutral') {
    root.dataset.vtDir = direction;
  } else {
    delete root.dataset.vtDir;
  }

  try {
    const transition = doc.startViewTransition(() => {
      flushSync(fn);
    });

    transition.ready.catch(() => {});
    transition.finished
      .catch(() => {})
      .finally(() => {
        if (activeTransitionToken === token) {
          delete root.dataset.vtDir;
        }
      });
  } catch {
    if (activeTransitionToken === token) {
      delete root.dataset.vtDir;
    }
    fn();
  }
}
