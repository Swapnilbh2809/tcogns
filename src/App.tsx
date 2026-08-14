import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  Code2,
  Globe2,
  Layers3,
  Mail,
  Menu,
  Monitor,
  Network,
  ShoppingCart,
  Sparkles,
  X,
} from "lucide-react";
import Velaris from "@/components/ui/velaris";

const services = [
  { title: "Web & app development", text: "Fast, secure products built on modern stacks, designed to hold up under real traffic.", icon: Monitor },
  { title: "Custom software", text: "Internal tools and systems shaped around how your team actually works.", icon: Layers3 },
  { title: "E-commerce systems", text: "Stores built to convert, with inventory, payments, and checkout that do not break at scale.", icon: ShoppingCart },
  { title: "Growth & marketing", text: "SEO, ads, and funnels aimed at customers who actually buy, not just traffic.", icon: BarChart3 },
  { title: "Brand & product design", text: "Interfaces people trust on first look and can actually navigate.", icon: Sparkles },
  { title: "Scaling & optimization", text: "Performance audits and infrastructure work for products already live and growing.", icon: Network },
];

const steps = [
  ["01", "Discovery", "We map your goals, market, and constraints before writing a line of code."],
  ["02", "Planning", "Architecture and scope get locked so nothing shifts mid-build."],
  ["03", "Design", "Interfaces users understand instantly, in your brand's voice."],
  ["04", "Development", "Built on a stack chosen for your scale, not ours."],
  ["05", "Testing", "Every flow checked across devices before it reaches you."],
  ["06", "Launch", "Deployed, monitored, and handed off with a growth plan."],
];

const faqs = [
  ["What do you actually offer?", "Web and app development, e-commerce builds, custom software, and the marketing to launch them, one team from start to finish."],
  ["How long does a build take?", "Most projects ship a working version in 3–6 weeks, depending on scope. You'll get a firm timeline after discovery."],
  ["Do you work with clients outside India?", "Yes. We work with clients across US, UK, MENA, and other international markets."],
  ["What happens after launch?", "We stay on for monitoring, fixes, and growth. SEO and marketing support are available on request."],
  ["How do we get started?", "Book a call or submit the form below. You'll hear back within one business day with next steps."],
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [sent, setSent] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#080909] text-[#f4f3ef] selection:bg-emerald-400 selection:text-black">
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#080909]/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#home" className="flex items-center gap-3 font-semibold tracking-tight" onClick={closeMenu}>
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-emerald-400/70 text-sm text-emerald-300">T</span>
            <span>TCONGS INFOTECH</span>
          </a>
          <div className="hidden items-center gap-8 md:flex">
            {["Services", "Process", "FAQ", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-white/55 transition hover:text-white">{item}</a>
            ))}
            <a href="#contact" className="rounded-lg bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-emerald-300">Book a call <ArrowRight className="ml-1 inline h-4 w-4" /></a>
          </div>
          <button aria-label="Toggle navigation" className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </nav>
        {menuOpen && (
          <div className="border-t border-white/[0.07] px-6 py-4 md:hidden">
            {['Services', 'Process', 'FAQ', 'Contact'].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu} className="block py-3 text-white/70">{item}</a>)}
          </div>
        )}
      </header>

      <section id="home" className="relative isolate overflow-hidden border-b border-white/[0.06]">
        <Velaris height="min(780px, calc(100vh - 73px))" bg="#07110b" colors={["#064e3b", "#059669", "#10b981", "#001a10"]} speed={1.35} grain={0.22}>
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/45 to-[#080909]" />
          <div className="relative mx-auto flex h-full max-w-7xl items-center px-6 py-24 lg:px-8">
            <div className="max-w-4xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-black/20 px-3.5 py-1.5 font-mono text-xs text-emerald-200/90 backdrop-blur"> <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Based in Mumbai · Building worldwide</div>
              <h1 className="max-w-5xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-white sm:text-6xl lg:text-8xl">We build the digital systems that <span className="text-emerald-300">run your business.</span></h1>
              <p className="mt-7 max-w-2xl text-base leading-7 text-white/65 sm:text-lg">Custom software, e-commerce systems, and digital growth for founders who need something that actually works.</p>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <a href="#contact" className="rounded-lg bg-emerald-400 px-5 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-emerald-300">Start a project <ArrowRight className="ml-1 inline h-4 w-4" /></a>
                <a href="#process" className="text-sm font-medium text-white/80 underline decoration-white/20 underline-offset-8 hover:decoration-white/70">See how we work</a>
              </div>
              <div className="mt-14 grid max-w-xl grid-cols-3 gap-5 border-t border-white/15 pt-6">
                {[["50+", "PROJECTS SHIPPED"], ["8 YRS", "IN PRODUCTION"], ["24H", "RESPONSE TIME"]].map(([num, label]) => <div key={label}><div className="text-2xl font-semibold tracking-tight">{num}</div><div className="mt-1 font-mono text-[10px] tracking-widest text-white/35">{label}</div></div>)}
              </div>
            </div>
          </div>
        </Velaris>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
        <div className="mb-12 max-w-2xl"><p className="font-mono text-xs uppercase tracking-[0.16em] text-emerald-300">What we build</p><h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">One team, the full stack.</h2></div>
        <div className="grid border-l border-t border-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, text, icon: Icon }, i) => <article key={title} className="border-b border-r border-white/[0.08] p-7 transition hover:bg-white/[0.025]"><span className="font-mono text-xs text-white/25">0{i + 1}</span><Icon className="my-7 h-6 w-6 text-emerald-300" strokeWidth={1.5} /><h3 className="text-lg font-medium">{title}</h3><p className="mt-2 text-sm leading-6 text-white/45">{text}</p></article>)}
        </div>
      </section>

      <section id="process" className="border-y border-white/[0.06] bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-8"><div className="mb-14 max-w-2xl"><p className="font-mono text-xs uppercase tracking-[0.16em] text-emerald-300">How a project runs</p><h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Six stages. One straight line.</h2></div>
          <div className="grid gap-8 md:grid-cols-3 lg:grid-cols-6">{steps.map(([n, title, text]) => <div key={n}><div className="mb-5 grid h-10 w-10 place-items-center rounded-full border border-emerald-400/50 font-mono text-xs text-emerald-300">{n}</div><h3 className="font-medium">{title}</h3><p className="mt-2 text-sm leading-6 text-white/40">{text}</p></div>)}</div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8"><div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-emerald-400 p-8 text-black sm:p-12"><div className="relative z-10 flex flex-col justify-between gap-8 sm:flex-row sm:items-center"><h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">Your next release could ship <span className="underline decoration-black/20">this quarter</span>, not next year.</h2><div><p className="mb-4 text-sm text-black/60">Avg. time to first working build: 3 weeks</p><a href="#contact" className="inline-flex rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white">Start your project <ArrowRight className="ml-1 h-4 w-4" /></a></div></div></div></section>

      <section id="faq" className="mx-auto max-w-7xl px-6 py-28 lg:px-8"><div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr]"><div><p className="font-mono text-xs uppercase tracking-[0.16em] text-emerald-300">FAQ</p><h2 className="mt-3 text-4xl font-semibold tracking-tight">Before you ask.</h2><p className="mt-4 max-w-sm text-sm leading-6 text-white/45">Can't find what you need? Get a straight answer in one call.</p><a href="#contact" className="mt-7 inline-flex rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium hover:border-white/25">Book a free call</a></div><div className="border-t border-white/[0.08]">{faqs.map(([q, a], i) => <div key={q} className="border-b border-white/[0.08]"><button className="flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-medium" onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>{q}<ChevronDown className={`h-4 w-4 shrink-0 text-white/40 transition ${openFaq === i ? 'rotate-180 text-emerald-300' : ''}`} /></button><div className={`grid transition-all ${openFaq === i ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]'}`}><div className="overflow-hidden text-sm leading-6 text-white/45">{a}</div></div></div>)}</div></div></section>

      <section id="contact" className="border-t border-white/[0.06]"><div className="mx-auto grid max-w-7xl gap-14 px-6 py-28 lg:grid-cols-[0.8fr_1.2fr] lg:px-8"><div><p className="font-mono text-xs uppercase tracking-[0.16em] text-emerald-300">Get in touch</p><h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Tell us what you're building.</h2><p className="mt-5 max-w-md text-sm leading-6 text-white/45">Share the basics. We'll come back with a clear proposal, timeline, and price within one business day.</p><div className="mt-8 space-y-4 text-sm text-white/55"><p><Mail className="mr-3 inline h-4 w-4 text-emerald-300" />info@tcongsinfotech.com</p><p><Globe2 className="mr-3 inline h-4 w-4 text-emerald-300" />Mumbai, India · serving clients worldwide</p></div></div>
        <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); setSent(true); }}><div className="grid gap-5 sm:grid-cols-2"><label className="text-xs text-white/35">FULL NAME<input required className="mt-2 w-full rounded-lg border border-white/10 bg-white/[0.025] px-4 py-3 text-sm text-white outline-none focus:border-emerald-400/60" placeholder="Jordan Lee" /></label><label className="text-xs text-white/35">EMAIL<input required type="email" className="mt-2 w-full rounded-lg border border-white/10 bg-white/[0.025] px-4 py-3 text-sm text-white outline-none focus:border-emerald-400/60" placeholder="jordan@company.com" /></label></div><label className="block text-xs text-white/35">PHONE<input type="tel" className="mt-2 w-full rounded-lg border border-white/10 bg-white/[0.025] px-4 py-3 text-sm text-white outline-none focus:border-emerald-400/60" placeholder="+91 00000 00000" /></label><label className="block text-xs text-white/35">PROJECT DETAILS<textarea className="mt-2 min-h-32 w-full resize-y rounded-lg border border-white/10 bg-white/[0.025] px-4 py-3 text-sm text-white outline-none focus:border-emerald-400/60" placeholder="What are you looking to build?" /></label><label className="flex items-center gap-2 text-xs text-white/45"><input required type="checkbox" className="accent-emerald-400" />I agree to be contacted about this inquiry.</label><button className="w-full rounded-lg bg-emerald-400 px-5 py-3 text-sm font-semibold text-black transition hover:bg-emerald-300" type="submit">{sent ? <><Check className="mr-2 inline h-4 w-4" />Sent</> : "Submit inquiry"}</button></form>
      </div></section>

      <footer className="border-t border-white/[0.06]"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 text-xs text-white/30 sm:flex-row sm:items-center sm:justify-between lg:px-8"><div className="flex items-center gap-3 font-semibold tracking-tight text-white/70"><span className="grid h-7 w-7 place-items-center rounded-md border border-emerald-400/50 text-emerald-300">T</span>TCONGS INFOTECH</div><div>© 2026 Tcongs Infotech. All rights reserved.</div><div>Mumbai, India</div></div></footer>
    </main>
  );
}
