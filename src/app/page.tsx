import Reveal from "@/components/Reveal";
import { ContactForm, Faq, Nav } from "@/components/Interactive";

const clients = ["Northwind", "Pebble Labs", "Arcadia", "Lumio", "Fieldnote", "Brightpath", "Corvid", "Oakline"];

const services = [
  { title: "Brand identity", text: "Naming, logo systems, type and color that hold up from a favicon to a billboard.", color: "bg-coral" },
  { title: "Websites", text: "Fast, accessible marketing sites built in Next.js with a CMS your team will enjoy.", color: "bg-mint" },
  { title: "Product design", text: "Flows, prototypes and design systems for web and mobile apps, tested with real users.", color: "bg-[#ffd166]" },
  { title: "Motion", text: "Micro-interactions and launch videos that make the product feel alive.", color: "bg-[#b8c4ff]" },
];

const work = [
  { name: "Fieldnote", tag: "Brand + website", grad: "from-[#ff9a76] via-[#ff7a59] to-[#e2552b]", shape: "rounded-full" },
  { name: "Lumio Health", tag: "Product design", grad: "from-[#9be7c4] via-[#5fcfa4] to-[#2f9e7a]", shape: "rounded-[2rem] rotate-12" },
  { name: "Oakline Bank", tag: "Design system", grad: "from-[#b8c4ff] via-[#7d8ff5] to-[#2340e0]", shape: "rounded-t-full" },
];

const steps = [
  ["Discover", "A workshop to agree on goals, audience and what success looks like."],
  ["Design", "Two creative directions, then one refined system with every page designed."],
  ["Build", "Production code, CMS setup and testing on real devices and browsers."],
  ["Launch", "Go live, measure, and improve with a clear plan for the next 90 days."],
];

const plans = [
  { name: "Launch", price: "$8k", note: "One landing page and a light brand refresh", items: ["1 page, fully responsive", "Logo refresh", "CMS setup", "2 weeks"], featured: false },
  { name: "Growth", price: "$24k", note: "A full marketing site for a growing team", items: ["Up to 8 pages", "Brand identity", "Motion design", "Analytics and SEO", "6 weeks"], featured: true },
  { name: "Partner", price: "Custom", note: "An embedded team for products and platforms", items: ["Product and web", "Design system", "Weekly releases", "Dedicated lead"], featured: false },
];

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function Home() {
  return (
    <main id="top">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden bg-cobalt text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-cobalt-deep" />
        <div className="pointer-events-none absolute right-[18%] top-32 h-24 w-24 rounded-3xl bg-coral float" />
        <div className="pointer-events-none absolute bottom-24 right-[8%] h-16 w-16 rounded-full bg-mint float-2" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-24 pt-36 md:grid-cols-[1.15fr_1fr] md:pt-44">
          <div>
            <Reveal>
              <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm">
                <span className="h-2 w-2 rounded-full bg-mint" /> Booking projects for February
              </p>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
                Brands and websites that people remember.
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-lg text-lg text-white/75">
                Halden is a small design and development studio. We help ambitious teams launch with a clear
                brand, a fast website and a product their customers love to use.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3.5 font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-white">
                  Start a project <Arrow />
                </a>
                <a href="#work" className="rounded-full border border-white/30 px-6 py-3.5 font-semibold transition hover:border-white hover:bg-white/10">
                  See our work
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={250}>
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-6 rounded-[2.5rem] border-2 border-dashed border-white/20 spin-slow" />
              <div className="relative rounded-[2rem] bg-white p-3 text-ink shadow-2xl shadow-black/30">
                <div className="flex gap-1.5 px-2 pb-3 pt-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-coral" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ffd166]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-mint" />
                </div>
                <div className="rounded-[1.4rem] bg-gradient-to-br from-[#ffd166] via-coral to-[#e2552b] p-6">
                  <p className="text-sm font-semibold text-ink/70">Fieldnote</p>
                  <p className="mt-10 font-display text-3xl font-bold leading-tight">Notes that think with you.</p>
                  <div className="mt-6 h-9 w-32 rounded-full bg-ink" />
                </div>
                <div className="grid grid-cols-3 gap-3 p-3">
                  <div className="h-16 rounded-xl bg-paper" />
                  <div className="h-16 rounded-xl bg-mint/60" />
                  <div className="h-16 rounded-xl bg-paper" />
                </div>
              </div>
              <div className="absolute -bottom-6 -left-8 rounded-2xl bg-ink px-5 py-4 text-white shadow-xl float-2">
                <p className="text-xs text-white/60">Page speed</p>
                <p className="font-display text-2xl font-bold text-mint">98 / 100</p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Client marquee */}
        <div className="relative border-t border-white/10 py-6">
          <div className="flex w-max marquee gap-16 whitespace-nowrap font-display text-xl font-semibold text-white/50">
            {[...clients, ...clients].map((c, i) => (
              <span key={i}>{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-5 py-24">
        <Reveal>
          <h2 className="max-w-2xl font-display text-4xl font-bold leading-tight sm:text-5xl">
            One studio for the brand, the site and the product.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 90}>
              <div className="group h-full rounded-3xl bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                <div className={`mb-8 h-12 w-12 rounded-2xl ${s.color} transition-transform duration-300 group-hover:rotate-12`} />
                <h3 className="font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-3 text-ink/65">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Work */}
      <section id="work" className="bg-ink py-24 text-white">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="font-display text-4xl font-bold sm:text-5xl">Selected work</h2>
              <p className="max-w-sm text-white/60">A few recent projects, from first sketch to launch day.</p>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {work.map((w, i) => (
              <Reveal key={w.name} delay={i * 120}>
                <a href="#contact" className="group block">
                  <div className={`relative grid aspect-[4/5] place-items-center overflow-hidden rounded-3xl bg-gradient-to-br ${w.grad}`}>
                    <div className={`h-32 w-32 bg-white/90 shadow-2xl transition-transform duration-500 group-hover:scale-110 ${w.shape}`} />
                    <span className="absolute bottom-5 right-5 grid h-11 w-11 place-items-center rounded-full bg-ink text-white opacity-0 transition group-hover:opacity-100">
                      <Arrow />
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <h3 className="font-display text-xl font-semibold">{w.name}</h3>
                    <span className="text-sm text-white/55">{w.tag}</span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="mx-auto max-w-6xl px-5 py-24">
        <Reveal>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">How we work</h2>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-4">
          {steps.map(([title, text], i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="relative h-full rounded-3xl border border-ink/10 p-7">
                <span className="font-display text-5xl font-bold text-cobalt/15">{i + 1}</span>
                <h3 className="mt-4 font-display text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-ink/65">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <h2 className="text-center font-display text-4xl font-bold sm:text-5xl">Simple, fixed pricing</h2>
            <p className="mx-auto mt-4 max-w-md text-center text-ink/60">Every plan has a fixed scope and price, agreed before we start.</p>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {plans.map((p, i) => (
              <Reveal key={p.name} delay={i * 100}>
                <div className={`flex h-full flex-col rounded-3xl p-8 transition duration-300 hover:-translate-y-1 ${p.featured ? "bg-cobalt text-white shadow-2xl shadow-cobalt/30" : "bg-paper"}`}>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                    {p.featured && <span className="rounded-full bg-coral px-3 py-1 text-xs font-semibold text-ink">Most chosen</span>}
                  </div>
                  <p className="mt-6 font-display text-5xl font-bold">{p.price}</p>
                  <p className={`mt-2 ${p.featured ? "text-white/70" : "text-ink/60"}`}>{p.note}</p>
                  <ul className="mt-8 grow space-y-3">
                    {p.items.map((it) => (
                      <li key={it} className="flex items-center gap-3">
                        <span className={`grid h-5 w-5 place-items-center rounded-full text-[11px] ${p.featured ? "bg-mint text-ink" : "bg-ink text-white"}`}>✓</span>
                        {it}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" className={`mt-8 rounded-full py-3 text-center font-semibold transition ${p.featured ? "bg-white text-ink hover:bg-coral" : "bg-ink text-white hover:bg-cobalt"}`}>
                    Choose {p.name}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">Questions, answered</h2>
          <p className="mt-4 text-ink/60">Something else on your mind? Send us a note below.</p>
        </Reveal>
        <Reveal delay={120}>
          <Faq />
        </Reveal>
      </section>

      {/* Contact */}
      <section id="contact" className="relative overflow-hidden bg-cobalt py-24 text-white">
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-cobalt-deep" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl">Have a project in mind?</h2>
            <p className="mt-5 max-w-md text-lg text-white/75">
              Tell us what you are building. We will reply within a day with a few questions and a rough plan.
            </p>
            <div className="mt-10 space-y-2 text-white/80">
              <p>hello@halden.studio</p>
              <p>Mon to Fri, 9:00 to 18:00</p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <footer className="bg-ink py-10 text-white/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-sm">
          <p className="font-display font-semibold text-white">Halden Studio</p>
          <p>Demo project. Halden Studio is a fictional brand.</p>
          <p>© 2026</p>
        </div>
      </footer>
    </main>
  );
}
