import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Sparkles, Star, Check, Phone } from "lucide-react";
import { AnimatedBackground } from "@/components/manas/AnimatedBackground";
import { ServicesCircle } from "@/components/manas/ServicesCircle";
import { Counter } from "@/components/manas/Counter";
import { services, testimonials, clients } from "@/lib/manas-data";
import heroBg from "@/assets/hero-bg.jpg";
import van from "@/assets/van.jpg";
import logoAsset from "@/assets/manas-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Manas Advertising — Your Brand Everywhere." },
      {
        name: "description",
        content:
          "Premium advertising, printing and branding. Van, canopy, umbrella, flex, vinyl, offset and in-shop branding that makes your business impossible to ignore.",
      },
      { property: "og:title", content: "Manas Advertising — Your Brand Everywhere." },
      {
        property: "og:description",
        content:
          "Premium advertising, printing and branding solutions that make your business impossible to ignore.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Wall Logo Overlay */}
      <div className="absolute inset-0 flex items-center justify-center opacity-80 pointer-events-none ml-[20%] mb-[10%]">
        <div className="flex flex-col items-center drop-shadow-[0_0_40px_rgba(0,170,255,0.6)] scale-[1.5] md:scale-[2]">
          <img src={logoAsset.url} alt="" className="h-32 w-auto drop-shadow-[0_0_20px_rgba(0,170,255,1)]" style={{ filter: 'brightness(0) invert(1) sepia(1) saturate(100) hue-rotate(180deg) brightness(1.5)' }} />
          <span className="mt-6 text-3xl font-light text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" style={{ fontFamily: 'cursive' }}>Manas Advertising</span>
        </div>
      </div>

      {/* Dark Overlay for readability */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Animated Background */}
      <AnimatedBackground />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md"
          >
            <ArrowUpRight className="h-3.5 w-3.5 text-[#00aaff]" /> Creative Advertising & Branding
            Since 2017
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="mt-6 font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.1] tracking-tight text-white"
          >
            Building Brands Through <span className="text-[#00aaff]">Creative Advertising</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="mt-6 text-lg text-gray-300 md:text-xl"
          >
            Manas Advertising delivers creative advertising, printing, vehicle branding,
            promotional, and outdoor branding solutions that help businesses stand out and connect
            with the right audience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#0077ff] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:bg-blue-600 hover:scale-[1.02]"
            >
              Consult With Us
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>

            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/10"
            >
              View Our Work
            </Link>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/5 bg-black/40 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 text-[#00aaff]"
              >
                <circle cx="12" cy="8" r="7"></circle>
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
              </svg>
              9+ Years Excellence
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 border-y border-white/5 py-4">
        <div className="flex overflow-hidden">
          <div className="animate-marquee flex shrink-0 gap-14 pr-14 whitespace-nowrap text-sm uppercase tracking-[0.3em] text-muted-foreground">
            {Array.from({ length: 2 }).map((_, k) => (
              <div key={k} className="flex gap-14">
                {clients.map((t) => (
                  <span key={t} className="flex items-center gap-14">
                    <span>{t}</span>
                    <span className="text-accent">◆</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesGrid() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-accent">
            Our Services
          </div>
          <h2 className="mt-5 font-display text-5xl font-bold sm:text-6xl">
            Every surface. <span className="text-gradient">Every city.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Seven disciplines. One relentless standard. We handle the concept, the print, and the
            install — end to end.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group relative overflow-hidden rounded-3xl glass-strong transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-glow)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  <div className="absolute left-5 top-5 grid h-11 w-11 place-items-center rounded-xl bg-primary/90 text-primary-foreground backdrop-blur">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.tagline}</p>
                  <Link
                    to="/services"
                    hash={s.slug}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition group-hover:gap-2.5"
                  >
                    Learn more <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Workflow() {
  return (
    <section className="relative overflow-hidden py-32">
      <div className="absolute inset-0 opacity-60">
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-accent">
            The Manas Method
          </div>
          <h2 className="mt-5 font-display text-5xl font-bold sm:text-6xl">
            A single loop <br /> that <span className="text-gradient">never breaks.</span>
          </h2>
          <p className="mt-5 max-w-lg text-muted-foreground">
            From the first sketch to the final install, every service connects. That's how we
            deliver campaigns that feel written by one hand — because they are.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              "In-house creative, print and install teams",
              "Colour-accurate, weatherproof materials",
              "Nationwide install network",
              "One dedicated brand manager per project",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-sm">
                <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-primary/20 text-accent">
                  <Check className="h-3 w-3" />
                </span>
                <span className="text-muted-foreground">{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <ServicesCircle />
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { n: 1200, s: "+", l: "Projects Completed" },
    { n: 480, s: "+", l: "Happy Clients" },
    { n: 15, s: "+", l: "Years Experience" },
    { n: 40, s: "+", l: "Cities Served" },
    { n: 2, s: "M sq/ft", l: "Print Capacity" },
  ];
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 rounded-3xl glass-strong p-8 sm:grid-cols-2 lg:grid-cols-5">
          {stats.map((s) => (
            <div key={s.l} className="text-center">
              <div className="font-display text-4xl font-bold text-gradient sm:text-5xl">
                <Counter to={s.n} suffix={s.s} />
              </div>
              <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-accent">
            Client Voices
          </div>
          <h2 className="mt-5 font-display text-5xl font-bold sm:text-6xl">
            Trusted by <span className="text-gradient">brands that grow.</span>
          </h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.blockquote
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-3xl glass-strong p-7"
            >
              <div className="flex gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-base leading-relaxed text-foreground/90">"{t.text}"</p>
              <footer className="mt-6 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-primary/20 font-semibold text-accent">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div
          className="relative overflow-hidden rounded-[2rem] p-12 sm:p-20 text-center"
          style={{ background: "var(--gradient-hero)" }}
        >
          <div
            className="absolute inset-0 opacity-30"
            style={{ background: "var(--gradient-primary)" }}
          />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl font-display text-5xl font-bold leading-tight sm:text-7xl">
              Let's build your <span className="text-gradient">brand.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
              Free consultation. Quote within 24 hours. National install network ready.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground shadow-[0_20px_60px_-20px_oklch(0.62_0.24_260/0.9)] transition hover:scale-[1.02]"
              >
                Request a Free Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="tel:+919999999999"
                className="inline-flex items-center gap-2 rounded-full glass-strong px-7 py-4 text-sm font-semibold transition hover:bg-white/10"
              >
                <Phone className="h-4 w-4" /> +91 99999 99999
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <Workflow />
      <Stats />
      <Testimonials />
      <CTA />
    </>
  );
}
