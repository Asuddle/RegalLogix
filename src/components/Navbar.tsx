import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { sections, site } from "../site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll when the full-screen mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-300 ${
        scrolled
          ? "bg-canvas/70 backdrop-blur-xl border-b"
          : "bg-transparent border-b border-transparent"
      }`}
      style={scrolled ? { borderColor: "rgb(var(--fg) / 0.06)" } : undefined}
    >
      <div className="container-x flex items-center justify-between py-5">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-3"
          data-cursor="hover"
        >
          <span className="relative grid h-9 w-9 place-items-center rounded-lg border bg-fg/[0.03]"
                style={{ borderColor: "rgb(var(--fg) / 0.15)" }}>
            <span className="font-display text-lg leading-none text-fg">R</span>
            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-gold-500 shadow-[0_0_10px_rgba(212,168,87,0.9)]" />
          </span>
          <div className="leading-tight">
            <div className="font-display text-[18px] tracking-tight text-fg">
              RegalLogix
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg/70">
              Engineering Studio
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {sections.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              data-cursor="hover"
              className="rounded-full px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg/80 transition-colors hover:text-fg"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noreferrer"
            data-cursor="hover"
            className="inline-flex min-h-[44px] items-center rounded-full bg-fg px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-canvas transition-colors duration-300 hover:bg-gold-500 hover:text-ink-950"
          >
            WhatsApp
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((s) => !s)}
            data-cursor="hover"
            className="grid h-11 w-11 place-items-center rounded-full border border-fg/20"
          >
            <div className="flex flex-col gap-1.5">
              <span
                className={`h-px w-5 bg-fg transition-transform duration-300 ${open ? "translate-y-[3px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-5 bg-fg transition-transform duration-300 ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
              />
            </div>
          </button>
        </div>
      </div>

    </header>

      {/* Mobile overlay — full-screen, large nav + CTA */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-canvas lg:hidden"
          >
            <div className="container-x flex flex-1 flex-col justify-between gap-8 pb-10 pt-28">
              <nav className="flex flex-col gap-1">
                {sections.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-display text-4xl text-fg"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>

              <a
                href={site.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="btn-primary justify-center"
                style={{ minHeight: 52 }}
              >
                Message on WhatsApp
                <span aria-hidden className="arrow">→</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
