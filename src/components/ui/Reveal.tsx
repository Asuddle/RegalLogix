import { createElement, useEffect, useRef, useState, type ReactNode, type ElementType } from "react";

type Props = {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
  /** Override the base rootMargin trigger */
  rootMargin?: string;
};

/**
 * Scroll-in reveal with design-constrained defaults:
 *   - starts at opacity 0.4 (not near-invisible)
 *   - 600ms ease-out
 *   - triggers at -10% of viewport (earlier than default)
 *   - honors prefers-reduced-motion (instant show)
 */
export default function Reveal({
  children,
  as = "div",
  delay = 0,
  className = "",
  rootMargin = "0px 0px -10% 0px",
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            io.disconnect();
            break;
          }
        }
      },
      { rootMargin, threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return createElement(
    as,
    {
      ref,
      style: { transitionDelay: `${delay}ms` },
      className: `reveal-up ${visible ? "in" : ""} ${className}`,
    },
    children
  );
}
