import type { ReactNode } from "react";
import HeroBackdrop from "../components/HeroBackdrop";
import DemoVideo from "../components/DemoVideo";
import ContactForm from "../components/ContactForm";
import { site } from "../site";

const demos = [
  {
    id: "pitchworks",
    title: "Pitchworks",
    intro: "A 3D kit builder for a factory that makes custom team kits.",
    buyer: [
      "Pick a template and colours, and see the kit change in 3D",
      "Add a crest, sponsor, name and number",
      "Paste in the team list and see the total",
      "Share the design with a link",
    ],
    business: [
      "A request with the design, sizes and quantities already chosen",
      "A price the buyer has seen before getting in touch",
      "Fewer messages back and forth about mock-ups",
    ],
    note: "The brand and prices are examples. The order step is a demo: nothing is charged or sent.",
    href: site.kitBuilder,
    cta: "Try the kit builder",
    video: "/demos/pitchworks.mp4",
    poster: "/demos/pitchworks.jpg",
    videoLabel: "Screen recording: changing the template, colours, name and number on a 3D football kit",
  },
  {
    id: "layali-creek",
    title: "Layali Creek",
    intro: "An interactive sales site for a residential tower, in English and Arabic.",
    buyer: [
      "Move through the tower in 3D, from the lobby to the penthouses",
      "Open each home type as a floor plan or in 3D",
      "See sizes, starting prices and the payment plan",
      "Register interest or message on WhatsApp",
    ],
    business: [
      "Enquiries that say which home type the buyer wants",
      "Whether the buyer is an investor or will live there",
      "One link for the sales team to send",
    ],
    note: "The tower, developer and prices are fictional.",
    href: site.layali,
    cta: "Open Layali Creek",
    video: "/demos/layali-creek.mp4",
    poster: "/demos/layali-creek.jpg",
    videoLabel: "Screen recording: moving around a 3D tower, then viewing floor plans and the payment plan",
  },
];

const steps = [
  {
    title: "Send us your products",
    body: "Photos, drawings, 3D files or samples, plus the options and prices your buyers choose from.",
  },
  {
    title: "We build your version",
    body: "Your products, your brand and your options. You try it and tell us what to change.",
  },
  {
    title: "You go live",
    body: "We put it on your domain, and orders or enquiries come to you.",
  },
];

// TODO: confirm this list matches what you will deliver for the price.
const included = [
  "3D models of the products or homes we agree on",
  "The options your buyers can change, such as colours, sizes and layouts",
  "An order or enquiry form that sends to your email",
  "A WhatsApp button",
  "A design in your brand that works on phones and computers",
  "Setup on your own domain",
];

export default function Landing() {
  return (
    <>
      {/* No entrance animation here: the headline and buttons must be readable at first paint. */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <HeroBackdrop />
        </div>
        <div className="container-x flex min-h-[88svh] flex-col justify-center pb-16 pt-32">
          <h1
            className="display max-w-[16ch]"
            style={{ fontSize: "clamp(2.75rem, 7.6vw, 7rem)", lineHeight: 0.98, letterSpacing: "-0.04em" }}
          >
            Let buyers design it, see it and <span className="text-gold-600 dark:text-gold-500">order it online.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-fg md:text-xl" style={{ lineHeight: 1.6 }}>
            We build 3D product builders and interactive sales sites for manufacturers and property developers.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={site.kitBuilder} target="_blank" rel="noreferrer" className="btn-primary justify-center">
              Try the kit builder <span aria-hidden className="arrow">→</span>
            </a>
            <WhatsAppButton />
          </div>
        </div>
      </section>

      <section id="demos" className="section bg-surface">
        <div className="container-x">
          <Heading>Two demos you can try.</Heading>
          <p className="mt-6 max-w-2xl text-lg text-fg/85">
            Both are concept projects we made to show what we build. They are not client work.
          </p>
          <div className="mt-16 space-y-24 md:mt-20 md:space-y-32">
            {demos.map((d) => (
              <article key={d.id} aria-labelledby={d.id}>
                <DemoVideo src={d.video} poster={d.poster} label={d.videoLabel} />
                <div className="mt-10 grid gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <span className="chip">Concept project</span>
                    <h3 id={d.id} className="display mt-5 text-4xl md:text-5xl">{d.title}</h3>
                    <p className="mt-5 max-w-md text-lg text-fg/85">{d.intro}</p>
                    <a href={d.href} target="_blank" rel="noreferrer" className="btn-primary mt-8">
                      {d.cta} <span aria-hidden className="arrow">→</span>
                    </a>
                    <p className="mt-6 max-w-md text-sm text-fg/75">{d.note}</p>
                  </div>
                  <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7">
                    <Points title="What the buyer can do" items={d.buyer} />
                    <Points title="What the business gets" items={d.business} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="section">
        <div className="container-x">
          <Heading>How it works.</Heading>
          <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t border-fg/20 pt-6">
                <span className="font-display text-3xl text-gold-600 dark:text-gold-500">{i + 1}</span>
                <h3 className="display mt-5 text-3xl">{s.title}</h3>
                <p className="mt-4 max-w-sm text-fg/85">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="included" className="section bg-surface">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Heading>What is included.</Heading>
            <p className="display mt-10 text-5xl text-gold-600 dark:text-gold-500 md:text-6xl">{site.price}</p>
            <p className="mt-5 max-w-sm text-lg text-fg/85">{site.priceNote}</p>
          </div>
          <ul className="lg:col-span-7">
            {included.map((item) => (
              <li key={item} className="border-t border-fg/15 py-5 text-lg text-fg/90 last:border-b">{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container-x grid items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            {site.photo ? (
              <img
                src={site.photo}
                alt={site.owner}
                width={800}
                height={1000}
                loading="lazy"
                className="aspect-[4/5] w-full rounded-3xl object-cover"
              />
            ) : (
              <div className="grid aspect-[4/5] w-full place-items-center rounded-3xl border border-dashed border-fg/40 p-8 text-center font-mono text-sm text-fg/80">
                TODO: add a photo of {site.owner}
              </div>
            )}
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <Heading>{site.owner}</Heading>
            <p className="mt-5 text-fg/80">{site.location}</p>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-fg/90">
              I am an independent developer, and RegalLogix is my studio. When you write, you talk to me directly.
              The two demos on this page are concept projects, not client work. I built them so you can judge what I
              make by using it.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="section bg-surface">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Heading>Tell us what you make.</Heading>
            <p className="mt-6 text-lg text-fg/85">Send the form, or write to me directly.</p>
            <div className="mt-8 flex flex-col items-start gap-5">
              <WhatsAppButton />
              <a href={`mailto:${site.email}`} className="inline-flex min-h-[44px] items-center text-lg underline underline-offset-4 hover:text-gold-600 dark:hover:text-gold-500">
                {site.email}
              </a>
            </div>
          </div>
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="display" style={{ fontSize: "clamp(2.25rem, 5vw, 4.5rem)", lineHeight: 1 }}>
      {children}
    </h2>
  );
}

function WhatsAppButton() {
  return (
    <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn-ghost justify-center">
      Message on WhatsApp <span aria-hidden className="arrow">→</span>
    </a>
  );
}

function Points({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-display text-xl text-fg">{title}</h4>
      <ul className="mt-4">
        {items.map((i) => (
          <li key={i} className="border-t border-fg/15 py-3 text-fg/85">{i}</li>
        ))}
      </ul>
    </div>
  );
}
