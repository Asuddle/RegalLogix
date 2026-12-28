import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  useEffect(() => {
    const title = document.title;
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.append(robots);
    document.title = "Page not found | RegalLogix";
    return () => {
      robots.remove();
      document.title = title;
    };
  }, []);

  return (
    <section className="container-x flex min-h-[80svh] flex-col items-start justify-center py-32">
      <h1 className="display text-5xl md:text-7xl">Page not found.</h1>
      <p className="mt-6 text-lg text-fg/85">This page does not exist or has moved.</p>
      <Link to="/" className="btn-primary mt-10">Go to the home page</Link>
    </section>
  );
}
