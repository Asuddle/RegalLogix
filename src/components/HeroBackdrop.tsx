import { useEffect, useRef } from "react";

/**
 * HeroBackdrop — refined replacement for the old 3D orb/ring/particles.
 * A quiet dot-matrix on near-black canvas, with a slow gold radial light
 * that follows the cursor at very low opacity. Honours prefers-reduced-motion.
 */
export default function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const light = lightRef.current;
    if (!el || !light) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      // Park the light softly off-centre; no cursor tracking.
      light.style.transform = `translate3d(50%, 30%, 0)`;
      light.style.opacity = "1";
      return;
    }

    const rect = () => el.getBoundingClientRect();
    const target = { x: 0.5, y: 0.35 };
    const current = { x: 0.5, y: 0.35 };
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      const r = rect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      if (x < -0.1 || x > 1.1 || y < -0.1 || y > 1.1) return;
      target.x = x;
      target.y = y;
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;
      light.style.transform = `translate3d(${current.x * 100}%, ${current.y * 100}%, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden" aria-hidden>
      {/* Dot-matrix base layer */}
      <div
        className="absolute inset-0 dot-matrix opacity-60"
        style={{
          maskImage:
            "radial-gradient(ellipse at center, black 35%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 35%, transparent 85%)",
        }}
      />

      {/* Soft gold radial that trails the cursor */}
      <div className="absolute left-0 top-0 h-[40vmax] w-[40vmax]" style={{ willChange: "transform" }}>
        <div
          ref={lightRef}
          className="absolute left-0 top-0 h-[40vmax] w-[40vmax] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(212,168,87,0.08) 0%, rgba(212,168,87,0.035) 35%, transparent 70%)",
            willChange: "transform",
            transform: "translate3d(50%, 35%, 0) translate(-50%, -50%)",
          }}
        />
      </div>

      {/* Hairline system diagram: a few quiet nodes + connecting lines */}
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-[0.35]"
      >
        <defs>
          <linearGradient id="hb-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="rgb(var(--fg))" stopOpacity="0.0" />
            <stop offset="0.5" stopColor="rgb(var(--fg))" stopOpacity="0.18" />
            <stop offset="1" stopColor="rgb(var(--fg))" stopOpacity="0.0" />
          </linearGradient>
        </defs>
        {/* Quiet connecting lines */}
        <g stroke="url(#hb-line)" strokeWidth="1" fill="none">
          <path d="M120 180 L420 260 L720 180 L1020 260" />
          <path d="M120 520 L420 440 L720 520 L1020 440" />
          <path d="M420 260 L420 440" />
          <path d="M720 180 L720 520" />
          <path d="M120 180 L120 520" />
          <path d="M1020 260 L1020 440" />
        </g>
        {/* Nodes */}
        <g>
          {[
            [120, 180],
            [420, 260],
            [720, 180],
            [1020, 260],
            [120, 520],
            [420, 440],
            [720, 520],
            [1020, 440],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="3" fill="rgb(var(--fg))" opacity="0.35" />
              <circle cx={x} cy={y} r="10" fill="none" stroke="rgb(var(--fg))" strokeOpacity="0.1" />
            </g>
          ))}
          {/* Accent node — gold */}
          <circle cx="720" cy="180" r="4.5" fill="#d4a857" opacity="0.9" />
          <circle cx="720" cy="180" r="14" fill="none" stroke="#d4a857" strokeOpacity="0.35" />
        </g>
      </svg>

      {/* Bottom fade into page canvas */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-canvas" />
    </div>
  );
}
