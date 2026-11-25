import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { useRef } from "react";
import PageShell from "../components/ui/PageShell";
import HeroBackdrop from "../components/HeroBackdrop";
import Marquee from "../components/ui/Marquee";
import MagneticButton from "../components/ui/MagneticButton";
import Reveal from "../components/ui/Reveal";
import { currentBookingQuarter } from "../lib/availability";

const services = [
  {
    n: "01",
    slug: "web",
    title: "Web Engineering",
    body: "Production-grade React, Next.js and Remix systems engineered for scale, speed and longevity. From marketing surfaces to data-heavy dashboards.",
    keys: ["Next.js", "TypeScript", "Edge", "Design systems"],
  },
  {
    n: "02",
    slug: "ai",
    title: "AI Agents",
    body: "Custom agents, RAG pipelines and LLM-native workflows that ship outcomes — not demos. We design the eval harness alongside the product.",
    keys: ["LLM orchestration", "RAG", "Evals", "Tool use"],
  },
  {
    n: "03",
    slug: "mobile",
    title: "Mobile Engineering",
    body: "Native-feel iOS and Android products with React Native and Swift/Kotlin escape hatches. Polished interactions, offline-first, App Store ready.",
    keys: ["React Native", "Swift", "Kotlin", "OTA"],
  },
  {
    n: "04",
    slug: "web3",
    title: "Web3 & Blockchain",
    body: "On-chain products that don't feel on-chain. EVM and Solana smart contracts, indexing, account abstraction and wallets your grandmother could use.",
    keys: ["Solidity", "Rust", "EVM", "Account abstraction"],
  },
  {
    n: "05",
    slug: "devops",
    title: "DevOps & Infrastructure",
    body: "Calm-operations specialists. Kubernetes, Terraform, GitHub Actions, observability — we treat your platform as a product with its own users (your engineers).",
    keys: ["Kubernetes", "Terraform", "GitOps", "Observability"],
  },
  {
    n: "06",
    slug: "data",
    title: "Data & Platform",
    body: "The substrate underneath the product. Postgres, event streams, lakehouses, internal SDKs and the developer experience that lets your team move fast.",
    keys: ["Postgres", "Kafka", "dbt", "Internal SDKs"],
  },
];

const process = [
  {
    step: "I.",
    title: "Discover",
    body: "We start by interrogating the problem, not the brief. Stakeholder interviews, jobs-to-be-done mapping, technical reconnaissance.",
  },
  {
    step: "II.",
    title: "Architect",
    body: "Lean specs, decision logs, prototypes you can click. We pick boring technology by default and exotic technology only when it earns it.",
  },
  {
    step: "III.",
    title: "Build",
    body: "Two-week visible cadences. You see something running every Friday. CI from day one. We deploy small and often.",
  },
  {
    step: "IV.",
    title: "Iterate",
    body: "Telemetry-driven post-launch loops. We instrument before we ship and treat the first 90 days post-launch as part of the engagement.",
  },
];

type Work = {
  slug: string;
  tag: string;
  industry: string;
  title: string;
  year: string;
  metric: string;
  metricLabel: string;
  tone: "dashboard" | "agent" | "wallet" | "mobile";
};

const work: Work[] = [
  {
    slug: "helios-markets",
    tag: "01",
    industry: "Fintech",
    title: "Real-time risk console",
    year: "2025",
    metric: "−42%",
    metricLabel: "review time",
    tone: "dashboard",
  },
  {
    slug: "arcadia-health",
    tag: "02",
    industry: "Health · AI",
    title: "Care navigator agent",
    year: "2025",
    metric: "62%",
    metricLabel: "messages auto-drafted",
    tone: "agent",
  },
  {
    slug: "saffron-goods",
    tag: "03",
    industry: "Retail",
    title: "Headless commerce rebuild",
    year: "2024",
    metric: "+38%",
    metricLabel: "conversion lift",
    tone: "mobile",
  },
  {
    slug: "glyph-systems",
    tag: "04",
    industry: "AI · Enterprise",
    title: "Document intelligence suite",
    year: "2024",
    metric: "98.4%",
    metricLabel: "field extraction F1",
    tone: "wallet",
  },
];

export default function Landing() {
  const heroRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [0, -60]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.7], reducedMotion ? [1, 1] : [1, 0]);

  const booking = currentBookingQuarter();

  return (
    <PageShell>
      {/* HERO */}
      <section
        ref={heroRef}
        className="relative isolate min-h-[100svh] overflow-hidden"
      >
        {/* Refined backdrop: dot matrix + cursor-following gold light + hairline system diagram */}
        <div className="absolute inset-0 -z-10">
          <HeroBackdrop />
        </div>

        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="container-x relative flex min-h-[100svh] flex-col justify-between pb-12 pt-32 md:pt-36"
        >
          {/* Top row: availability + location (real, not fake GPS) */}
          <div className="flex items-center justify-between">
            <span className="chip" style={{ letterSpacing: "0.12em" }}>
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
              {booking}
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-fg/70 md:inline">
              Lahore · San Francisco · Remote
            </span>
          </div>

          {/* Wordmark — fluid, left-aligned, never clips */}
          <div className="mt-auto">
            <h1
              className="display display-balance"
              style={{
                fontSize: "clamp(3.5rem, 15vw, 14rem)",
                lineHeight: 0.9,
                letterSpacing: "-0.045em",
              }}
            >
              <span className="block">Regal</span>
              <span className="block">
                <span className="text-stroke">Logix</span>
                <em className="ml-2 font-display not-italic text-gold-500">.</em>
              </span>
            </h1>

            <div className="mt-10 grid items-end gap-8 md:grid-cols-12">
              <p
                className="md:col-span-6 max-w-xl text-fg/85"
                style={{ fontSize: "clamp(1rem, 1.2vw, 1.15rem)", lineHeight: 1.6 }}
              >
                An engineering studio designing and building{" "}
                <span className="text-fg">
                  web, mobile, AI agents, Web3 and the DevOps under it
                </span>{" "}
                — for category-defining teams.
              </p>
              <div className="md:col-span-6 md:col-start-7 flex flex-wrap items-center gap-3 md:justify-end">
                <MagneticButton>
                  <Link to="/contact" className="btn-primary">
                    Start a project
                    <span aria-hidden className="arrow">→</span>
                  </Link>
                </MagneticButton>
                <MagneticButton>
                  <Link to="/portfolio" className="btn-ghost">
                    See our work
                    <span aria-hidden className="arrow">→</span>
                  </Link>
                </MagneticButton>
              </div>
            </div>

            {/* Credibility row — 3 stats at the bottom of the hero */}
            <div className="mt-14 grid grid-cols-3 gap-6 border-t hairline pt-8 md:gap-10">
              {[
                { k: "60+", v: "products shipped" },
                { k: "18", v: "senior engineers" },
                { k: "8 yrs", v: "compounding craft" },
              ].map((s) => (
                <div key={s.k}>
                  <div className="font-display text-2xl text-fg md:text-4xl">
                    {s.k}
                  </div>
                  <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-fg/70">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <div className="section-rule" />

      {/* MARQUEE */}
      <section className="relative py-8">
        <Marquee className="font-display text-5xl md:text-7xl">
          {[
            "Web ⟶",
            <em key="ai" className="text-gold-500/90">
              AI Agents
            </em>,
            "Mobile ⟶",
            <span key="web3" className="text-stroke">
              Web3
            </span>,
            "Blockchain ⟶",
            <em key="devops" className="text-violet-400">
              DevOps
            </em>,
            "Platform ⟶",
            <span key="design" className="text-stroke">
              Design Systems
            </span>,
            "Data ⟶",
            <em key="logix" className="text-gold-500/90">
              Logix
            </em>,
            "DX ⟶",
          ].map((c, i) => (
            <span key={i} className="text-fg/90">
              {c}
            </span>
          ))}
        </Marquee>
      </section>

      <div className="section-rule" />

      {/* SERVICES */}
      <section className="section bg-surface">
        <div className="container-x">
          <div className="grid items-end gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="eyebrow">What we do</p>
              <h2
                className="display display-balance mt-6"
                style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", lineHeight: 0.98 }}
              >
                Six disciplines.{" "}
                <span className="text-stroke">One studio.</span>
              </h2>
            </div>
            <p className="md:col-span-4 md:col-start-9 text-fg/80">
              We work end-to-end across product, design and engineering — so the
              system that ships looks and behaves like one thing, not four.
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border hairline bg-fg/[0.02] md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal
                key={s.n}
                as="article"
                delay={i * 60}
                className="group relative isolate flex min-h-[320px] flex-col bg-canvas p-8 transition-colors duration-300 hover:bg-fg/[0.02] md:min-h-[360px] md:p-10"
              >
                <div
                  className="flex items-start justify-between"
                  data-cursor="hover"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg/70">
                    {s.n} · Service
                  </span>
                  <span
                    aria-hidden
                    className="grid h-10 w-10 place-items-center rounded-full border border-fg/20 text-fg/70 transition-all duration-300 group-hover:border-fg group-hover:text-fg"
                  >
                    ↗
                  </span>
                </div>

                {/* Title — fluid, never clips, balanced wrapping */}
                <h3
                  className="display display-balance mt-10"
                  style={{
                    fontSize: "clamp(1.75rem, 2.6vw, 2.75rem)",
                    lineHeight: 1.0,
                    letterSpacing: "-0.035em",
                  }}
                >
                  {s.title}
                </h3>

                <p className="mt-5 max-w-md text-fg/80">{s.body}</p>

                {/* Tags pinned to card bottom for aligned baseline */}
                <div className="mt-auto flex flex-wrap gap-2 pt-10">
                  {s.keys.map((k) => (
                    <span key={k} className="chip">
                      {k}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-rule" />

      {/* STATS */}
      <section className="section">
        <div className="container-x">
          <div className="grid items-end gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="eyebrow">By the numbers</p>
              <h2
                className="display display-balance mt-6"
                style={{ fontSize: "clamp(2.25rem, 5vw, 4.5rem)", lineHeight: 0.98 }}
              >
                A small studio with{" "}
                <em className="text-gradient not-italic">disproportionate</em>{" "}
                output.
              </h2>
            </div>
            <p className="md:col-span-4 md:col-start-9 text-fg/80">
              We staff lean teams of senior engineers and product designers.
              No middlemen, no hand-offs, no theatre.
            </p>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden rounded-3xl border hairline bg-fg/[0.02] md:grid-cols-4">
            {[
              { k: "8+", v: "years compounding craft" },
              { k: "60+", v: "products shipped to production" },
              { k: "11", v: "countries on the team" },
              { k: "0", v: "outsourced engineering hours" },
            ].map((s, i) => (
              <Reveal key={i} delay={i * 80} className="bg-canvas p-10">
                <div
                  className="display text-gradient"
                  style={{ fontSize: "clamp(2.5rem, 4.5vw, 4rem)", lineHeight: 1 }}
                >
                  {s.k}
                </div>
                <div className="mt-3 max-w-[20ch] text-sm text-fg/75">
                  {s.v}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-rule" />

      {/* PROCESS */}
      <section className="section relative overflow-hidden bg-surface accent-band">
        <div className="container-x">
          <div className="grid items-end gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="eyebrow">How we work</p>
              <h2
                className="display display-balance mt-6"
                style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", lineHeight: 0.98 }}
              >
                Process,{" "}
                <em className="text-gradient not-italic">not theatre.</em>
              </h2>
            </div>
            <p className="md:col-span-4 md:col-start-9 text-fg/80">
              Four phases. Two-week visible cadences. Decisions tracked in
              writing, not lost in stand-up.
            </p>
          </div>

          <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border hairline bg-fg/[0.02] md:grid-cols-4">
            {process.map((p, i) => (
              <Reveal
                key={p.step}
                as="li"
                delay={i * 80}
                className="relative bg-canvas p-10"
              >
                <div className="font-display text-3xl text-gold-500">
                  {p.step}
                </div>
                <h3
                  className="display display-balance mt-6"
                  style={{ fontSize: "clamp(1.5rem, 2vw, 2rem)", lineHeight: 1.0 }}
                >
                  {p.title}
                </h3>
                <p className="mt-4 text-sm text-fg/75">{p.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <div className="section-rule" />

      {/* SELECTED WORK — large cards with mockups */}
      <section className="section">
        <div className="container-x">
          <div className="flex items-end justify-between">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2
                className="display display-balance mt-6"
                style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", lineHeight: 0.98 }}
              >
                Recent.
              </h2>
            </div>
            <Link
              to="/portfolio"
              data-cursor="hover"
              className="hidden md:inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-fg/80 transition-colors hover:text-fg"
            >
              All projects <span>→</span>
            </Link>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 md:gap-10">
            {work.map((w, i) => (
              <Reveal key={w.slug} delay={i * 80}>
                <Link
                  to={`/work/${w.slug}`}
                  data-cursor="hover"
                  className="group block"
                >
                  {/* TODO: replace WorkMock with a real 16:10 product screenshot
                      e.g. /public/work/${w.slug}.webp — keep the border + radius. */}
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] border bg-canvas transition-colors duration-300 group-hover:border-fg/20"
                       style={{ borderColor: "rgb(var(--fg) / 0.08)" }}>
                    <div className="absolute inset-0 transition-transform duration-[350ms] ease-out group-hover:scale-[1.025]">
                      <WorkMock tone={w.tone} />
                    </div>
                    <div className="pointer-events-none absolute inset-0 noise" />
                  </div>

                  <div className="mt-6 flex items-start justify-between gap-6">
                    <div className="min-w-0">
                      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-fg/70">
                        <span>/{w.tag}</span>
                        <span className="h-px w-5 bg-fg/30" />
                        <span>{w.industry}</span>
                        <span className="h-px w-5 bg-fg/30" />
                        <span>{w.year}</span>
                      </div>
                      <h3
                        className="display display-balance mt-3"
                        style={{
                          fontSize: "clamp(1.5rem, 2.4vw, 2.25rem)",
                          lineHeight: 1.0,
                        }}
                      >
                        {w.title}
                      </h3>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-display text-xl text-gold-500 md:text-2xl">
                        {w.metric}
                      </div>
                      <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-fg/70">
                        {w.metricLabel}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-fg/70 transition-colors group-hover:text-fg">
                    <span>View case study</span>
                    <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-rule" />

      {/* CTA */}
      <section className="section relative overflow-hidden bg-surface-2">
        <div className="pointer-events-none absolute inset-0 opacity-50 mask-radial">
          <div className="absolute inset-0" style={{
            background:
              "radial-gradient(60% 50% at 30% 40%, rgba(212,168,87,0.10), transparent 70%)",
          }} />
        </div>
        <div className="container-x relative">
          <div className="relative overflow-hidden rounded-[28px] border hairline bg-canvas p-8 md:p-14">
            <div className="grid items-center gap-10 md:grid-cols-12">
              <div className="md:col-span-8">
                <p className="eyebrow">Next step</p>
                <h2
                  className="display display-balance mt-6"
                  style={{ fontSize: "clamp(2.25rem, 5vw, 4.5rem)", lineHeight: 0.98 }}
                >
                  Have an{" "}
                  <em className="text-gradient not-italic">unreasonable</em>{" "}
                  product ambition?
                </h2>
                <p className="mt-6 max-w-xl text-fg/80">
                  Tell us what you're building. We'll respond within one
                  business day with thoughts, questions and — if it's a fit —
                  a calendar link.
                </p>
              </div>
              <div className="md:col-span-4 flex md:justify-end">
                <MagneticButton strength={36}>
                  <Link
                    to="/contact"
                    className="grid h-40 w-40 place-items-center rounded-full bg-fg text-center font-mono text-[11px] uppercase tracking-[0.18em] text-canvas transition-colors duration-300 hover:bg-gold-500 hover:text-ink-950 md:h-52 md:w-52"
                  >
                    <span>
                      Start
                      <br />a project
                      <span className="mt-2 block text-base">→</span>
                    </span>
                  </Link>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

/* --- Lightweight CSS mockups for selected-work cards.
   TODO: replace each with a real product screenshot (16:10, .webp) once brand assets land. --- */
function WorkMock({ tone }: { tone: Work["tone"] }) {
  const base =
    "absolute inset-0 grid-lines opacity-40 before:absolute before:inset-0";
  return (
    <div className="absolute inset-0 bg-ink-950">
      <div className={base} />
      <div
        className="absolute inset-0"
        style={{
          background:
            tone === "dashboard"
              ? "radial-gradient(60% 45% at 30% 40%, rgba(212,168,87,0.22), transparent 70%)"
              : tone === "agent"
              ? "radial-gradient(60% 45% at 70% 35%, rgba(124,93,184,0.22), transparent 70%)"
              : tone === "wallet"
              ? "radial-gradient(55% 40% at 45% 55%, rgba(14,116,144,0.22), transparent 70%)"
              : "radial-gradient(60% 45% at 60% 35%, rgba(212,168,87,0.18), transparent 70%)",
        }}
      />
      <div className="absolute inset-6 rounded-xl border border-fg/10 bg-fg/[0.02] p-5 md:inset-8 md:p-7">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-fg/70">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
          Live
        </div>
        <div className="mt-6 space-y-2">
          <div className="h-2 w-40 rounded bg-fg/20" />
          <div className="h-2 w-28 rounded bg-fg/15" />
        </div>
        {tone === "dashboard" && (
          <svg viewBox="0 0 320 90" className="mt-6 h-16 w-full">
            <polyline
              fill="none"
              stroke="#d4a857"
              strokeWidth="1.4"
              points="0,60 30,50 60,55 90,34 120,42 150,22 180,30 210,15 240,24 270,10 300,16 320,8"
            />
            <polyline
              fill="none"
              stroke="rgba(245,239,226,0.45)"
              strokeWidth="1"
              points="0,72 30,66 60,70 90,54 120,60 150,44 180,52 210,36 240,44 270,30 300,36 320,28"
            />
          </svg>
        )}
        {tone === "agent" && (
          <div className="mt-5 space-y-2 text-[11px]">
            <div className="rounded-lg bg-fg/[0.06] p-2 text-fg/80">
              "Hi doctor, my chest hurt last night…"
            </div>
            <div className="ml-6 rounded-lg border border-gold-500/40 bg-gold-500/10 p-2 text-fg/90">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-gold-500">
                Draft · agent
              </span>
              <p className="mt-1">Based on your last echo (03/24), come in this week…</p>
            </div>
          </div>
        )}
        {tone === "wallet" && (
          <div className="mt-6 space-y-2">
            <div className="font-display text-3xl text-gold-500">$14,238.02</div>
            <div className="font-mono text-[10px] text-fg/70">0xA1b…7F · arbitrum</div>
            <div className="mt-4 flex gap-2">
              <div className="flex-1 rounded-full bg-fg/90 py-1.5 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-canvas">Send</div>
              <div className="flex-1 rounded-full border border-fg/30 py-1.5 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-fg">Swap</div>
            </div>
          </div>
        )}
        {tone === "mobile" && (
          <div className="mt-4 flex items-end justify-center gap-4">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-28 w-16 rounded-xl border border-fg/15 bg-fg/[0.04] p-2"
                style={{ transform: `rotate(${(i - 1) * 4}deg)` }}
              >
                <div className="mx-auto mt-1 h-0.5 w-5 rounded-full bg-fg/40" />
                <div className="mt-3 h-1 w-10 rounded bg-fg/30" />
                <div className="mt-1 h-1 w-7 rounded bg-fg/20" />
                <div className="mt-2 aspect-square w-full rounded bg-gradient-to-br from-gold-500/40 to-violet-500/30" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
