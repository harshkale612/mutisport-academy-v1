import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import HeroSection from "../components/HeroSection.jsx";
import SportCard from "../components/SportCard.jsx";
import TestimonialCard from "../components/TestimonialCard.jsx";
import AchievementCard from "../components/AchievementCard.jsx";
import { upcomingTournaments } from "../data/tournaments.js";
import { sportsData } from "../data/sports.js";
import { stagger, fadeUp } from "../utils/motion.js";

const sports = sportsData.map(({ slug, title, meta, image, alt, description }) => ({
  slug,
  title,
  meta,
  image,
  alt,
  description,
}));

const achievements = [
  {
    title: "50+ Trophies",
    detail: "Inter-academy and city-level titles",
    icon: "🏆",
  },
  { title: "1k+ Athletes", detail: "Trained across ages 6–18", icon: "👟" },
  {
    title: "Elite Coaches",
    detail: "Former pros and certified experts",
    icon: "🎓",
  },
];

const container = stagger(0.08);
const item = fadeUp;

export default function Home() {
  return (
    <div className="pt-4 pb-8 md:pt-6 md:pb-12">
      <HeroSection />

      <section className="mt-10 md:mt-14">
        <div className="flex items-end justify-between mb-4">
          <h2>Multi-Sport Programs</h2>
          <p className="text-sm">
            Structured training across eight disciplines
          </p>
        </div>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {sports.map((s) => (
            <motion.div key={s.title} variants={item}>
              <SportCard {...s} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="mt-16 md:mt-20">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-2">
            Academy Achievements
          </h2>
          <p className="text-[var(--muted)] max-w-2xl mx-auto text-sm md:text-base">
            Real results from years of focused training, competitive
            tournaments, and committed coaching.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {achievements.map((a) => (
            <AchievementCard
              key={a.title}
              title={a.title}
              detail={a.detail}
              icon={a.icon}
            />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex items-end justify-between mb-4">
          <h2>Upcoming Academy Tournaments</h2>
          <p className="text-sm">Compete, learn, and celebrate progress</p>
        </div>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-3 gap-6 items-stretch"
        >
          {upcomingTournaments.map((t) => (
            <motion.div
              key={t.title}
              variants={item}
              className="glass gradient-border overflow-hidden hover-glow flex flex-col h-full"
            >
              <div className="h-56 w-full overflow-hidden">
                <img
                  src={t.image}
                  alt={t.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="p-5 space-y-4 flex-1 flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-2xl" aria-hidden="true">
                    🏅
                  </span>
                  <h3 className="text-xl font-bold">{t.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2 text-xs mt-1">
                  <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10 inline-flex items-center gap-2">
                    <span aria-hidden="true">🏟️</span> {t.sport}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-emerald-400/40 inline-flex items-center gap-2">
                    <span aria-hidden="true">₹</span> {t.price}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-sky-400/40 inline-flex items-center gap-2">
                    <span aria-hidden="true">👦</span> {t.ageRange}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm text-[var(--muted)]">
                  <div className="flex items-center gap-2">
                    <span aria-hidden="true">👥</span>
                    <span>Teams: {t.size}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span aria-hidden="true">📍</span>
                    <span>{t.location}</span>
                  </div>
                </div>

                <div className="pt-2 mt-auto">
                  <Link to="/contact" className="btn w-full justify-center">
                    View Slots & Register
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="mt-16 md:mt-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-1">
              What Athletes Say
            </h2>
            <p className="text-[var(--muted)] text-sm md:text-base max-w-xl">
              Stories from players and parents who have trained, competed, and
              grown with Elite Sports Academy.
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          <TestimonialCard
            name="Aarav"
            text="The coaches pushed me while keeping it fun. I improved my speed and confidence."
            image="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80"
            alt="Smiling young athlete giving a testimonial"
          />
          <TestimonialCard
            name="Maya"
            text="I loved the structured training and personalized tips. The facilities are top-notch."
            image="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80"
            alt="Happy teenage athlete testimonial portrait"
          />
          <TestimonialCard
            name="Zayd"
            text="Great community and amazing tournaments. I learned how to compete smart."
            image="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80"
            alt="Teen athlete sharing positive feedback"
          />
        </div>
      </section>

      <section className="mt-14 mb-4 text-center">
        <motion.h3
          initial={{ scale: 0.96, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="text-3xl md:text-4xl font-bold mb-4"
        >
          Ready to Train Like a Champion?
        </motion.h3>
        <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
          <Link to="/contact" className="btn inline-flex">
            Join the Academy
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
