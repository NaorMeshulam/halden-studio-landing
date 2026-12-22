"use client";

import { useEffect, useState } from "react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["Services", "#services"],
    ["Work", "#work"],
    ["Process", "#process"],
    ["Pricing", "#pricing"],
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-paper/85 text-ink shadow-sm backdrop-blur-md" : "text-white"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-coral text-ink">H</span>
          Halden
        </a>
        <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="opacity-80 transition hover:opacity-100">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className={`hidden rounded-full px-5 py-2.5 text-sm font-semibold transition md:inline-block ${
            scrolled ? "bg-ink text-white hover:bg-cobalt" : "bg-white text-ink hover:bg-coral"
          }`}
        >
          Start a project
        </a>
        <button
          aria-label="Open menu"
          className="md:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </nav>
      {open && (
        <div className="mx-4 mb-3 rounded-2xl bg-white p-4 text-ink shadow-lg md:hidden">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block py-2 font-medium">
              {label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="mt-2 block rounded-full bg-ink py-2.5 text-center font-semibold text-white">
            Start a project
          </a>
        </div>
      )}
    </header>
  );
}

const faqs = [
  ["How long does a website take?", "Most marketing sites take 3 to 6 weeks from kickoff to launch. A brand identity plus site usually takes 8 weeks."],
  ["Do you work with startups?", "Yes. About half of our projects are seed to Series B companies preparing a launch or a raise."],
  ["Can we edit the site ourselves?", "Every site ships with a simple CMS and a short video walkthrough, so your team can update pages without a developer."],
  ["What happens after launch?", "You get 30 days of free fixes, then an optional monthly care plan for updates, hosting and new pages."],
];

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-ink/10 rounded-3xl bg-white p-2 shadow-sm">
      {faqs.map(([q, a], i) => (
        <div key={q} className="px-5">
          <button
            className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-lg font-semibold"
            onClick={() => setOpen(open === i ? -1 : i)}
            aria-expanded={open === i}
          >
            {q}
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-paper transition-transform duration-300 ${open === i ? "rotate-45 bg-coral" : ""}`}>
              +
            </span>
          </button>
          <div className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
            <p className="overflow-hidden text-ink/70">{a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [budget, setBudget] = useState("$10k to $25k");

  if (sent) {
    return (
      <div className="rounded-3xl bg-white/10 p-10 text-center">
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-mint text-2xl text-ink">✓</div>
        <h3 className="font-display text-2xl font-semibold">Thanks, we got it.</h3>
        <p className="mt-2 text-white/70">We reply to every brief within one business day.</p>
      </div>
    );
  }

  return (
    <form
      className="grid gap-4 rounded-3xl bg-white/10 p-6 backdrop-blur sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <input required placeholder="Your name" className="rounded-xl bg-white px-4 py-3 text-ink outline-none ring-coral focus:ring-2" />
        <input required type="email" placeholder="Work email" className="rounded-xl bg-white px-4 py-3 text-ink outline-none ring-coral focus:ring-2" />
      </div>
      <div>
        <p className="mb-2 text-sm text-white/70">Budget</p>
        <div className="flex flex-wrap gap-2">
          {["Under $10k", "$10k to $25k", "$25k to $50k", "$50k+"].map((b) => (
            <button
              type="button"
              key={b}
              onClick={() => setBudget(b)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                budget === b ? "border-coral bg-coral text-ink" : "border-white/30 hover:border-white"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>
      <textarea required rows={4} placeholder="Tell us about the project" className="rounded-xl bg-white px-4 py-3 text-ink outline-none ring-coral focus:ring-2" />
      <button className="rounded-full bg-coral px-6 py-3.5 font-semibold text-ink transition hover:bg-white">
        Send brief
      </button>
    </form>
  );
}
