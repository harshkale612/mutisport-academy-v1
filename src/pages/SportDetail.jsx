import React from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Lightbox from "../components/Lightbox.jsx";
import CoachCard from "../components/CoachCard.jsx";
import TestimonialCard from "../components/TestimonialCard.jsx";
import AchievementCard from "../components/AchievementCard.jsx";
import TournamentCard from "../components/TournamentCard.jsx";
import { sportsBySlug } from "../data/sports.js";
import { fadeUp, stagger } from "../utils/motion.js";

export default function SportDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const sport = sportsBySlug[slug];
  const [lightboxIndex, setLightboxIndex] = React.useState(null);

  const handleGoBack = React.useCallback(() => {
    if (window.history.state?.idx > 0) {
      navigate(-1);
      return;
    }
    navigate("/sports");
  }, [navigate]);

  if (!sport) {
    return <Navigate to="/sports" replace />;
  }

  const {
    title,
    heroImage,
    heroTitle,
    heroSubtitle,
    heroBadge,
    stats,
    focusAreas,
    gallery,
    coaches,
    testimonials,
    tournaments,
    achievements,
    programModules,
    meta,
  } = sport;

  return (
    <div className="py-20 space-y-16">
      <section
        className="relative isolate overflow-hidden rounded-3xl text-white"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(2,6,23,0.85), rgba(2,6,23,0.35)), url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/10" aria-hidden />
        <div className="relative z-10 px-6 py-16 md:px-12">
          <div className="mb-6">
            <button
              type="button"
              onClick={handleGoBack}
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white transition-colors"
            >
              <span aria-hidden="true">←</span>
              Go back
            </button>
          </div>
          <p className="text-xs uppercase tracking-[0.25em] text-white/70">{meta}</p>
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <span className="px-4 py-1 rounded-full bg-white/15 text-sm font-semibold">{heroBadge}</span>
            <Link to="/contact" className="btn inline-flex text-sm px-6 py-2">
              Book a Trial
            </Link>
            <Link to="/tournaments" className="btn-ghost">
              View Tournaments
            </Link>
          </div>
          <h1 className="mt-8 text-4xl md:text-6xl font-extrabold max-w-3xl leading-tight">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base md:text-lg text-white/80">{heroTitle}</p>
          <p className="mt-2 max-w-3xl text-sm md:text-base text-white/70">{heroSubtitle}</p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="glass bg-white/10 border-white/10 rounded-2xl p-4">
                <p className="text-xs uppercase tracking-wide text-white/70">{stat.label}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {programModules?.length > 0 && (
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--muted)]">Signature Blocks</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text)]">Program Modules</h2>
            </div>
            <p className="text-sm text-[var(--muted)] max-w-md">
              Tailored content unique to the {title} program covering tech, tactics, and mindset layers.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {programModules.map((module) => (
              <div key={module.title} className="glass gradient-border p-5 space-y-3 h-full">
                <span className="text-2xl" aria-hidden="true">{module.icon}</span>
                <div>
                  <h3 className="text-xl font-semibold text-[var(--text)]">{module.title}</h3>
                  <p className="text-sm text-[var(--muted)]">{module.description}</p>
                </div>
                <span className="inline-flex text-xs px-3 py-1 rounded-full bg-white/10 text-[var(--text)]/80">
                  {module.stat}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--muted)]">Training Blueprint</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text)]">Focus Areas</h2>
          </div>
          <Link to="/contact" className="btn-ghost">
            Download Batch Schedule
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {focusAreas.map((area, idx) => (
            <div key={area} className="glass gradient-border p-5 flex gap-4">
              <span className="text-2xl" aria-hidden="true">
                {idx % 2 === 0 ? "✦" : "⭑"}
              </span>
              <p className="text-[var(--text)]/90">{area}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--muted)]">Inside the sessions</p>
            <h2>Gallery</h2>
          </div>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => setLightboxIndex(0)}
            disabled={!gallery?.length}
          >
            View Slideshow
          </button>
        </div>
        <motion.div
          variants={stagger(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-3 gap-4"
        >
          {gallery.map((image, idx) => (
            <motion.button
              key={image.src}
              type="button"
              variants={fadeUp}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl group"
              onClick={() => setLightboxIndex(idx)}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition" />
            </motion.button>
          ))}
        </motion.div>
      </section>

      <section>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--muted)]">Mentors</p>
            <h2>Coaches</h2>
          </div>
          <Link to="/about" className="btn-ghost">
            Meet Coaching Team
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {coaches.map((coach) => (
            <CoachCard key={coach.name} {...coach} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--muted)]">Proof of progress</p>
            <h2>Athlete & Parent Voices</h2>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--muted)]">Compete Smart</p>
            <h2>Signature Tournaments</h2>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-5 items-stretch">
          {tournaments.map((event) => (
            <TournamentCard
              key={event.title}
              title={event.title}
              sport={`${title} • ${event.level}`}
              image={event.image}
              alt={event.alt}
              description={event.description}
              variant="medium"
              tags={[
                { text: event.location, icon: "📍" },
                { text: event.date, icon: "📅", className: "px-3 py-1 rounded-full bg-white/5 border border-white/10 inline-flex items-center gap-2" },
                event.price
                  ? { text: event.price, icon: "₹", className: "px-3 py-1 rounded-full bg-white/5 border border-emerald-400/40 inline-flex items-center gap-2" }
                  : null,
              ].filter(Boolean)}
              stats={[
                event.ageRange ? { text: event.ageRange, icon: "👦" } : null,
                event.size ? { text: `Teams: ${event.size}`, icon: "👥" } : null,
              ].filter(Boolean)}
            />
          ))}
        </div>
      </section>

      <section>
        <div className="text-center mb-8">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--muted)]">Milestones</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text)]">Program Achievements</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {achievements.map((achievement) => (
            <AchievementCard key={achievement.title} {...achievement} />
          ))}
        </div>
      </section>

      <section className="text-center space-y-4">
        <h3 className="text-3xl md:text-4xl font-bold">Ready to train with purpose?</h3>
        <p className="text-[var(--muted)] max-w-2xl mx-auto">
          Schedule a visit, sit in on a session, or talk with our coaching leads to build a plan that fits your goals.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/contact" className="btn">
            Book a Facility Tour
          </Link>
          <Link to="/sports" className="btn-ghost">
            Explore other sports
          </Link>
        </div>
      </section>

      <Lightbox images={gallery} currentIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} onNavigate={setLightboxIndex} />
    </div>
  );
}
