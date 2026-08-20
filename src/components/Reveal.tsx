"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";

const FALLBACK_MS = 2400;

/**
 * One reveal grammar for the whole page: rise and fade, once, on entry.
 *
 * The element ships visible; the hidden state exists only under `.js`, which
 * the root layout sets before paint. Three ways out of the hidden state, so
 * content can never be stranded invisible: it is already in the first
 * viewport, it intersects later, or a timer gives up waiting.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Render as the element the parent list actually allows. */
  as?: "div" | "li";
}) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const show = () => {
      element.dataset.reveal = "in";
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      show();
      return;
    }

    // Above the fold at mount: reveal on the next frame rather than waiting
    // for an observer that has nothing left to observe.
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      const frame = requestAnimationFrame(show);
      return () => cancelAnimationFrame(frame);
    }

    const timer = window.setTimeout(show, FALLBACK_MS);

    if (typeof IntersectionObserver === "undefined") {
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show();
            observer.disconnect();
            window.clearTimeout(timer);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  // A tab restored in the background never fires the observer; catch up when
  // it becomes visible again.
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible") {
        const element = ref.current;
        if (element && element.dataset.reveal === "out") {
          const rect = element.getBoundingClientRect();
          if (rect.top < window.innerHeight) element.dataset.reveal = "in";
        }
      }
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, []);

  const Tag = as;
  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement & HTMLLIElement>}
      data-reveal="out"
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={className}
    >
      {children}
    </Tag>
  );
}
