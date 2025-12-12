import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { fadeUp, stagger } from "../utils/motion.js";
import TournamentCard from "../components/TournamentCard.jsx";
import { sportsData } from "../data/sports.js";

const past = [
  {
    title: "Monsoon Football League Finals",
    date: "September 28, 2024",
    mode: "7-a-side • Knockout",
    summary: "Champions: Elite U16 Reds (4–2 on aggregate)",
    image:
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zm9vdGJhbGx8ZW58MHx8MHx8fDA%3D?auto=format&fit=crop&w=1920&q=80",
    alt: "Football team celebrating a goal",
  },
  {
    title: "City Hoops Showdown",
    date: "July 14, 2024",
    mode: "5v5 • Full Court",
    summary: "Champions: Elite Ballers (68–61 in the final)",
    image:
      "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1920&q=80",
    alt: "Basketball players in an intense match",
  },
  {
    title: "Rookie Rackets Championship",
    date: "April 02, 2024",
    mode: "Tennis & Badminton Singles",
    summary: "Over 120 matches played across two days",
    image:
      "https://images.unsplash.com/photo-1545151414-8a948e1ea54f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dGVubmlzfGVufDB8fDB8fHww?auto=format&fit=crop&w=1920&q=80",
    alt: "Junior tennis player hitting a forehand",
  },
];

const hallOfFame = [
  {
    name: "Aarav Shah",
    title: "U16 Football Golden Boot",
    sport: "Football",
    icon: "⚽",
  },
  {
    name: "Maya Iyer",
    title: "City Hoops MVP",
    sport: "Basketball",
    icon: "🏀",
  },
  {
    name: "Zayd Khan",
    title: "Multi-Sport All-Rounder",
    sport: "Cricket • Athletics • Chess",
    icon: "🏏",
  },
  {
    name: "Riya Deshmukh",
    title: "Junior Chess Champion",
    sport: "Chess",
    icon: "♟️",
  },
];

export default function Tournaments() {
  const tournamentsBySport = useMemo(() => {
    return sportsData.reduce((acc, sport) => {
      if (!sport.tournaments) return acc;
      acc.push({
        sport: sport.title,
        slug: sport.slug,
        events: sport.tournaments,
      });
      return acc;
    }, []);
  }, []);

  const allEvents = useMemo(() => {
    return tournamentsBySport.flatMap(({ sport, slug, events }) =>
      events.map((event) => ({ ...event, sport, slug }))
    );
  }, [tournamentsBySport]);

  return (
    <div className="pt-24 pb-12 relative">
      {/* Floating sport icons */}
      <motion.span
        animate={{ y: [0, -18, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        className="hidden md:block absolute left-4 top-4 text-[72px] opacity-20"
      >
        ⚽
      </motion.span>
      <motion.span
        animate={{ y: [0, 18, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        className="hidden md:block absolute right-8 bottom-6 text-[80px] opacity-20"
      >
        🏆
      </motion.span>

      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[rgb(var(--gradient-1))] to-[rgb(var(--gradient-2))]">
          Academy Tournaments
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-base md:text-lg text-[var(--muted)]">
          Compete in professionally organized leagues and cups across football,
          basketball, cricket, racquet sports, and more. Sharpen your game under
          real match pressure.
        </p>
      </motion.div>

      {/* Upcoming Tournaments */}
      <section className="max-w-6xl mx-auto mb-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-[var(--text)]">
            Upcoming Events
          </h2>
          <p className="text-[var(--muted)] max-w-3xl mx-auto">
            Reserve your spot in our next competitive cycle. Every event
            includes certified officials, performance stats, and post-tournament
            feedback from our coaching team.
          </p>
        </div>

        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-3 gap-6 items-stretch"
        >
          {allEvents.slice(0, 6).map((event, i) => (
            <motion.div
              key={`${event.title}-${i}`}
              variants={fadeUp}
              transition={{ delay: i * 0.05 }}
            >
              <TournamentCard
                title={event.title}
                sport={`${event.sport} • ${event.level}`}
                image={event.image}
                alt={event.alt}
                description={event.description}
                tags={[
                  { text: event.location, icon: "📍" },
                  {
                    text: event.date,
                    icon: "📅",
                    className:
                      "px-3 py-1 rounded-full bg-white/5 border border-white/10 inline-flex items-center gap-2",
                  },
                  event.price
                    ? {
                        text: event.price,
                        icon: "₹",
                        className:
                          "px-3 py-1 rounded-full bg-white/5 border border-emerald-400/40 inline-flex items-center gap-2",
                      }
                    : null,
                ].filter(Boolean)}
                stats={[
                  event.ageRange ? { text: event.ageRange, icon: "👦" } : null,
                  event.size
                    ? { text: `Teams: ${event.size}`, icon: "👥" }
                    : null,
                ].filter(Boolean)}
              />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Sport-specific groups */}
      <section className="max-w-6xl mx-auto mb-16 space-y-12">
        {tournamentsBySport.map(({ sport, events, slug }) => (
          <div key={slug} className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-[var(--muted)]">
                  {sport} Events
                </p>
                <h3 className="text-2xl md:text-3xl font-bold text-[var(--text)]">
                  Upcoming & Flagship Events
                </h3>
              </div>
              <Link to={`/sports/${slug}`} className="btn-ghost">
                View {sport} Program
              </Link>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {events.map((event) => (
                <TournamentCard
                  key={`${slug}-${event.title}`}
                  title={event.title}
                  sport={`${sport} • ${event.level}`}
                  image={event.image}
                  alt={event.alt}
                  description={event.description}
                  tags={[
                    { text: event.location, icon: "📍" },
                    {
                      text: event.date,
                      icon: "📅",
                      className:
                        "px-3 py-1 rounded-full bg-white/5 border border-white/10 inline-flex items-center gap-2",
                    },
                    event.price
                      ? {
                          text: event.price,
                          icon: "₹",
                          className:
                            "px-3 py-1 rounded-full bg-white/5 border border-emerald-400/40 inline-flex items-center gap-2",
                        }
                      : null,
                  ].filter(Boolean)}
                  stats={[
                    event.ageRange
                      ? { text: event.ageRange, icon: "👦" }
                      : null,
                    event.size
                      ? { text: `Teams: ${event.size}`, icon: "👥" }
                      : null,
                  ].filter(Boolean)}
                />
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Past Tournaments */}
      <section className="max-w-6xl mx-auto mb-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-[var(--text)]">
            Recent Highlights
          </h2>
          <p className="text-[var(--muted)] max-w-3xl mx-auto">
            Relive clutch finishes, comeback wins, and breakout performances
            from our latest academy tournaments.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {past.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              className="glass gradient-border overflow-hidden hover-glow flex flex-col"
            >
              <div className="h-52 w-full overflow-hidden">
                <img
                  src={event.image}
                  alt={event.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="p-5 space-y-3 flex-1 flex flex-col">
                <h3 className="text-xl font-bold">{event.title}</h3>
                <div className="flex items-center justify-between text-xs text-[var(--muted)]">
                  <span>📅 {event.date}</span>
                  <span>⏱️ {event.mode}</span>
                </div>
                <p className="text-sm text-[var(--muted)]">{event.summary}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Hall of Fame */}
      <section className="max-w-6xl mx-auto mb-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-3 text-[var(--text)]">
          Hall of Fame
        </h2>
        <p className="text-[var(--muted)] mb-8">
          Celebrating athletes who raised the bar at Elite Sports Academy
          tournaments.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {hallOfFame.map((w, i) => (
            <motion.div
              key={w.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="glass gradient-border p-6 hover-glow flex flex-col items-center text-center"
            >
              <div className="text-4xl mb-2" aria-hidden="true">
                {w.icon}
              </div>
              <h4 className="mt-1 font-bold text-lg">{w.name}</h4>
              <p className="text-sm text-[var(--muted)]">{w.title}</p>
              <p className="text-xs mt-1 text-[var(--muted)]/80">{w.sport}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto mb-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="glass gradient-border text-center py-10 px-6 md:px-10 hover-glow"
        >
          <h3 className="text-3xl font-bold mb-3">
            Ready to Compete Like a Pro?
          </h3>
          <p className="text-[var(--muted)] max-w-2xl mx-auto mb-6">
            Secure your tournament pass to unlock focused prep sessions, match
            simulation days, and detailed performance reports from Elite Sports
            Academy coaches.
          </p>
          <Link to="/contact" className="btn inline-flex">
            Get Tournament Pass
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
