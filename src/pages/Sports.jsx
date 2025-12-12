import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import SportCard from "../components/SportCard.jsx";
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

export default function Sports() {
  const navigate = useNavigate();

  const handleSportSelect = (slug) => {
    if (!slug) return;
    navigate(`/sports/${slug}`);
  };

  return (
    <div className="pt-24 pb-16">
      <section className="text-center px-5 mb-12">
        <motion.h1
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[rgb(var(--gradient-1))] to-[rgb(var(--gradient-2))]"
        >
          Sports Programs
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-[var(--muted)]"
        >
          Select your sport to explore structured training plans, batches, and coaching focus areas.
        </motion.p>
        <div className="mt-8 space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--muted)]">Quick Sport Navigation</p>
          <div className="hidden md:flex flex-wrap justify-center gap-3">
            {sports.map((sport) => (
              <button
                key={sport.slug}
                type="button"
                className="px-4 py-2 rounded-2xl bg-white/5 text-sm font-medium hover:bg-white/10 transition-colors"
                onClick={() => handleSportSelect(sport.slug)}
              >
                {sport.title}
              </button>
            ))}
          </div>
          <div className="md:hidden">
            <label htmlFor="sport-select" className="text-sm text-[var(--muted)]">
              Select a sport
            </label>
            <select
              id="sport-select"
              className="mt-2 w-full glass bg-transparent px-4 py-3 rounded-2xl text-base"
              defaultValue=""
              onChange={(event) => {
                handleSportSelect(event.target.value);
                event.target.value = "";
              }}
            >
              <option value="" disabled>
                Choose a sport
              </option>
              {sports.map((sport) => (
                <option key={sport.slug} value={sport.slug}>
                  {sport.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={stagger(0.07)}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {sports.map((s) => (
          <motion.div key={s.title} variants={fadeUp}>
            <SportCard {...s} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

