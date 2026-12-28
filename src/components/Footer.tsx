import { Link } from "react-router-dom";
import { sections, site } from "../site";

const linkClass = "inline-flex min-h-[44px] items-center text-fg/80 transition-colors hover:text-fg";

export default function Footer() {
  return (
    <footer className="border-t border-fg/10 bg-canvas">
      <div className="container-x py-14">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8">
            {sections.map((s) => (
              <Link key={s.to} to={s.to} className={linkClass}>{s.label}</Link>
            ))}
          </nav>
          <div className="flex flex-wrap gap-x-8">
            <a href={`mailto:${site.email}`} className={linkClass}>{site.email}</a>
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className={linkClass}>WhatsApp</a>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-fg/10 pt-8 text-sm text-fg/75 md:flex-row md:justify-between">
          <span suppressHydrationWarning>© {new Date().getFullYear()} {site.name}</span>
          <span>{site.location}</span>
        </div>
      </div>
    </footer>
  );
}
