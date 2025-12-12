import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import Button from "./ui/Button.jsx";
import Badge from "./ui/Badge.jsx";
import heroBg from "../utils/Img.png";

const heroStats = [
  { value: "1k+", label: "Athletes trained" },
  { value: "8", label: "Sports disciplines" },
  { value: "120+", label: "Tournaments hosted" },
];

export default function HeroSection() {
  const [text] = useTypewriter({
    words: ["Train Across Every Sport", "Build Game-Changing Confidence", "Become an All-Round Athlete"],
    loop: true,
    delaySpeed: 2200,
  });

  return (
    <section className="relative isolate overflow-hidden rounded-[2.5rem] border border-[var(--border)] bg-[var(--card)] py-16 px-6 sm:px-10 lg:px-14">
      <div
        className="absolute inset-0 opacity-60 mix-blend-overlay"
        style={{
          backgroundImage: `linear-gradient(120deg, var(--bg), transparent), url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--bg)]/80 via-[var(--bg)]/40 to-[var(--bg)]/90" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_420px]"
      >
        <div className="space-y-8">
          <Badge variant="accent" className="w-fit">
            Elite Sports Academy · Pune
          </Badge>
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-[var(--muted)]">Multi-sport excellence</p>
            <h1 className="mt-4 text-4xl font-semibold text-[var(--text)] md:text-6xl lg:text-7xl">
              <span className="bg-gradient-to-r from-[rgb(var(--gradient-1))] to-[rgb(var(--gradient-2))] bg-clip-text text-transparent">
                {text}
              </span>
              <Cursor cursorStyle="|" />
            </h1>
            <p className="mt-6 max-w-2xl text-base text-[var(--text-muted)] md:text-xl">
              Cinematic training environments, elite coaches, recovery pods, and tournament-ready confidence for athletes aged 6–18.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button as={Link} to="/contact" size="lg" icon="↗" iconPosition="right">
              Book a Trial Session
            </Button>
            <Button as={Link} to="/sports" variant="ghost" size="lg">
              Explore Programs
            </Button>
          </div>
          <div className="flex flex-wrap gap-6 border-t border-[var(--border)] pt-6 text-[var(--text-muted)]">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-semibold text-[var(--text)]">{stat.value}</p>
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/80 via-transparent to-[var(--bg)]/20" />
          <img src={heroBg} alt="Athletes training at the academy" className="h-full w-full object-cover opacity-90" loading="lazy" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-[var(--text)]">
            <p className="text-xs uppercase tracking-[0.4em] text-[var(--muted)]">Signature drills</p>
            <p className="text-2xl font-semibold">Sunrise Grind + Recovery Labs</p>
            <p className="text-sm text-[var(--text-muted)]">Immersive sessions blending strength, strategy, and mindfulness.</p>
          </div>
        </motion.div>
      </motion.div>
      <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full blur-[120px] bg-[rgba(var(--gradient-1),0.5)]" />
      <div className="pointer-events-none absolute -left-10 bottom-0 h-56 w-56 rounded-full blur-[120px] bg-[rgba(var(--gradient-2),0.4)]" />
    </section>
  );
}

