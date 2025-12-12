import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaChessKing,
  FaUsers,
  FaAward,
  FaChalkboardTeacher,
} from "react-icons/fa";

const features = [
  {
    icon: <FaChessKing />,
    title: "Expert Coaches",
    text: "Guidance from national & international trainers.",
  },
  {
    icon: <FaUsers />,
    title: "Personal Attention",
    text: "Small-batch training with focused mentorship.",
  },
  {
    icon: <FaAward />,
    title: "Proven Success",
    text: "Students ranked in national & state tournaments.",
  },
  {
    icon: <FaChalkboardTeacher />,
    title: "Modern Curriculum",
    text: "Structured lessons, analytics, and strategy training.",
  },
];

const coaches = [
  {
    img: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=1200&q=80",
    name: "GM Aryan Bhatt",
    role: "Grandmaster & Head Coach",
    desc: "Former national champion with 18+ years of elite coaching. Leads Olympiad squads and mentors top 200 FIDE talents.",
    specialties: ["Opening Prep", "Tournament Strategy", "Endgame Mastery"],
  },
  {
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
    name: "IM Riya Sethi",
    role: "International Master",
    desc: "Specialises in building disciplined calculation, resilience, and creative attacking play for rising prodigies.",
    specialties: ["Dynamic Attacks", "Game Analysis", "Mindset Coaching"],
  },
  {
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
    name: "Coach Rahul Mehra",
    role: "National Certified Trainer",
    desc: "Certified mentor designing structured journeys for scholastic teams and competitive youth achievers.",
    specialties: ["Curriculum Design", "Youth Development", "Strategy Labs"],
  },
];

export default function About() {
  return (
    <div className="pt-24 pb-16">
      {/* HERO */}
      <section className="text-center py-16 px-5">
        <motion.h1
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[rgb(var(--gradient-1))] to-[rgb(var(--gradient-2))]"
        >
          About Elite Sports Academy
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-[var(--muted)]"
        >
          We are a high-performance, multi-sport academy helping young athletes grow in football,
          basketball, racket sports, swimming, athletics, and chess with structured, holistic training
          programs.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-10 flex justify-center"
        >
          <div className="glass gradient-border max-w-xl w-full overflow-hidden rounded-3xl hover-glow">
            <img
              src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=2070&auto=format&fit=crop"
              alt="Grandmaster teaching chess"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </section>

      {/* MISSION */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 py-16 px-5 items-center">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-4 text-[var(--text)]">Our Mission</h2>
          <p className="leading-relaxed text-lg text-[var(--muted)]">
            Shaping complete athletes by building skill, game IQ, resilience, and decision-making
            across multiple sports. Tactical sports like chess train the mind, while field and court
            sports build physical strength, teamwork, and confidence.
          </p>
        </motion.div>
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="glass gradient-border rounded-2xl overflow-hidden hover-glow"
        >
          <img
            src="https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2070&auto=format&fit=crop"
            alt="Students learning chess with coach guidance"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </section>

      {/* FEATURES */}
      <section className="max-w-6xl mx-auto py-16 px-5 text-center">
        <h2 className="text-4xl font-bold mb-10 text-[var(--text)]">Why Choose Us?</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="glass gradient-border rounded-xl shadow-xl p-6 hover-glow flex flex-col items-center"
            >
              <div className="text-4xl text-[var(--accent)] mb-3 flex justify-center">
                {f.icon}
              </div>
              <h3 className="font-bold text-lg text-[var(--text)] mb-2">{f.title}</h3>
              <p className="text-sm text-[var(--muted)]">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* COACHES */}
      <section className="py-16 px-5">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center mb-4 text-[var(--text)]"
          >
            Meet Our Coaches
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="max-w-3xl mx-auto mb-10 text-center text-[var(--muted)]"
          >
            A world-class coaching team blending championship experience in field, court, and mind
            sports with compassionate mentorship. Every coach crafts a path that sparks confidence,
            discipline, and creative play.
          </motion.p>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {coaches.map((coach, index) => (
              <motion.div
                key={coach.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ delay: index * 0.12, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="glass gradient-border p-6 flex flex-col items-center text-center hover-glow"
              >
                <div className="w-28 h-28 rounded-full overflow-hidden mb-4 border border-[var(--border)]">
                  <img src={coach.img} alt={coach.name} className="w-full h-full object-cover" />
                </div>

                <h3 className="text-lg font-semibold text-[var(--text)]">{coach.name}</h3>
                <span className="text-xs uppercase tracking-wide text-[var(--accent)] mt-1">
                  {coach.role}
                </span>
                <p className="mt-3 text-sm text-[var(--muted)]">{coach.desc}</p>

                <div className="mt-4 flex flex-wrap gap-2 justify-center">
                  {coach.specialties.map((item) => (
                    <span
                      key={`${coach.name}-${item}`}
                      className="text-xs px-3 py-1 rounded-full border border-[var(--border)] text-[var(--muted)] bg-black/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-20 px-5">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="glass gradient-border py-10 px-6 md:px-10 rounded-3xl hover-glow"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[var(--text)]">
            Ready to Train Like a Champion?
          </h2>
          <p className="mb-6 text-lg md:text-xl text-[var(--muted)]">
            Start learning from the best and unlock your full potential.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/contact"
              className="btn inline-flex items-center gap-2 rounded-full"
            >
              <FaChessKing />
              <span>Join Now</span>
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}

