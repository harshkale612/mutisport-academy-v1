import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { GiChessKing } from "react-icons/gi";
import Container from "./ui/Container.jsx";
import Button from "./ui/Button.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";
import { Card, CardContent } from "./ui/Card.jsx";

const linkGroups = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", to: "/" },
      { label: "Sports", to: "/sports" },
      { label: "Tournaments", to: "/tournaments" },
      { label: "Gallery", to: "/gallery" },
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "Athlete Assessments", to: "/sports" },
      { label: "Seasonal Camps", to: "/tournaments" },
      { label: "Tournaments", to: "/tournaments" },
      { label: "Facilities", to: "/gallery" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-[var(--border)] bg-[var(--bg)]/80">
      <div className="pointer-events-none absolute inset-0 opacity-50">
        <div className="absolute -top-20 -left-10 h-80 w-80 rounded-full blur-[160px] bg-[rgba(var(--gradient-1),0.4)]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full blur-[160px] bg-[rgba(var(--gradient-2),0.35)]" />
      </div>
      <Container className="relative py-16 space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="glass rounded-[2.25rem] border-[var(--border)] px-6 py-10 md:px-10 md:py-14"
        >
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <SectionHeading
              eyebrow="Elite training"
              title="Train across multi-sport programs"
              description="From football and basketball to swimming, athletics, and chess—build complete athletes with pro coaching, recovery, and tournament prep."
            />
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button as={Link} to="/contact" size="lg" icon={<GiChessKing />}>
                Book a Trial Session
              </Button>
              <Button as={Link} to="/tournaments" variant="ghost" size="lg">
                Upcoming Events
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr_1fr]">
          <div className="space-y-6">
            <Link to="/" className="inline-flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-[rgba(var(--gradient-1),0.9)] to-[rgba(var(--gradient-2),0.9)] text-2xl">
                🏆
              </span>
              <div className="leading-tight">
                <p className="text-sm uppercase tracking-[0.35em] text-[var(--muted)]">Elite</p>
                <p className="text-2xl font-semibold text-[var(--text)]">Sports Academy</p>
              </div>
            </Link>
            <p className="text-base text-[var(--text-muted)]">
              High-performance coaching across eight disciplines with data-driven training cycles, mental conditioning, and top-tier mentors.
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm text-[var(--text-muted)]">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">HQ</p>
                <p>Pune, Maharashtra, India</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Contact</p>
                <p>+91-9876543210</p>
                <p>info@youinsports.com</p>
              </div>
            </div>
          </div>

          {linkGroups.map((group) => (
            <div key={group.title} className="space-y-4">
              <h4 className="text-lg font-semibold text-[var(--text)]">{group.title}</h4>
              <ul className="space-y-2 text-sm text-[var(--text-muted)]">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link className="transition hover:text-[var(--text)]" to={link.to}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card surface="glass" className="rounded-3xl border-[var(--border)]">
            <CardContent className="md:flex md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Newsletter</p>
                <p className="text-2xl font-semibold text-[var(--text)]">Weekly insights & schedules</p>
                <p className="text-sm text-[var(--text-muted)]">Training blueprints, tournament updates, and facility drops.</p>
              </div>
              <form className="mt-4 flex w-full flex-col gap-3 md:mt-0 md:max-w-sm">
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--primary)] focus:outline-none"
                />
                <Button type="submit">Subscribe</Button>
              </form>
            </CardContent>
          </Card>

          <Card surface="glass" className="rounded-3xl border-[var(--border)]">
            <CardContent className="space-y-4">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Follow the journey</p>
              <p className="text-2xl font-semibold text-[var(--text)]">Behind-the-scenes training energy.</p>
              <Button
                as="a"
                href="https://www.instagram.com/uinsports_official?igsh=MWlyd25mdDExcTduMg%3D%3D&utm_source=qr"
                target="_blank"
                rel="noreferrer"
                variant="secondary"
                icon="↗"
                iconPosition="right"
              >
                Instagram @uinsports_official
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-4 border-t border-[var(--border)] pt-6 text-sm text-[var(--muted)] md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Elite Sports Academy. Designed for immersive, multi-sport excellence.
          </p>
          <p>
            Powered by <span className="text-[var(--text)]">youinsports</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}

