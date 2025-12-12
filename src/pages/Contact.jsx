import React from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="pt-28 font-[Inter] text-[var(--text)]">
      {/* HERO / Intro */}
      <section className="relative text-center py-16 px-5 overflow-hidden">
        {/* Floating Sports Emojis */}
        <motion.span
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="absolute left-10 top-12 text-[70px] opacity-20 text-[var(--accent)]"
        >
          🏆
        </motion.span>
        <motion.span
          animate={{ y: [0, 20, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="absolute right-10 bottom-12 text-[80px] opacity-20 text-[var(--accent)]"
        >
          ⚽
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[rgb(var(--gradient-1))] to-[rgb(var(--gradient-2))]"
        >
          Contact Elite Sports Academy
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-[var(--muted)] max-w-2xl mx-auto text-lg md:text-xl"
        >
          {"Have questions about coaching programs, batches, or trial sessions? Reach out to our team and we'll help you find the perfect fit."}
        </motion.p>
      </section>

      {/* Contact Info */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-5 py-16 text-center">
        {[
          {
            icon: <FaMapMarkerAlt />,
            title: "Location",
            text: "123 Elite Sports Avenue, Your City, Country",
          },
          {
            icon: <FaPhoneAlt />,
            title: "Phone",
            text: "+1 (555) 000-0000",
          },
          {
            icon: <FaEnvelope />,
            title: "Email",
            text: "info@yoursportacademy.com",
          },
        ].map((info, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="glass gradient-border hover-glow rounded-xl border border-[var(--border)] shadow-xl p-8 backdrop-blur-lg"
          >
            <div className="text-4xl text-[var(--accent)] mb-3 flex justify-center">
              {info.icon}
            </div>
            <h3 className="font-semibold text-xl text-[var(--text)] mb-1">
              {info.title}
            </h3>
            <p className="text-[var(--muted)]">{info.text}</p>
          </motion.div>
        ))}
      </section>

      {/* Contact Form */}
      <section className="max-w-4xl mx-auto px-5 pb-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center mb-12 text-[var(--text)]"
        >
          Send Us a Message
        </motion.h2>

        <motion.form
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="grid gap-6"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-5 py-3 rounded-xl border border-[var(--border)] bg-white/5 focus:outline-none focus:ring-2 focus:ring-[rgb(var(--gradient-1))]"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full px-5 py-3 rounded-xl border border-[var(--border)] bg-white/5 focus:outline-none focus:ring-2 focus:ring-[rgb(var(--gradient-1))]"
          />
          <input
            type="text"
            placeholder="Preferred Sport or Batch"
            className="w-full px-5 py-3 rounded-xl border border-[var(--border)] bg-white/5 focus:outline-none focus:ring-2 focus:ring-[rgb(var(--gradient-1))]"
          />
          <textarea
            rows="6"
            placeholder="Your Message"
            className="w-full px-5 py-3 rounded-xl border border-[var(--border)] bg-white/5 focus:outline-none focus:ring-2 focus:ring-[rgb(var(--gradient-1))]"
          />
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="btn inline-flex items-center justify-center rounded-full px-10 py-3"
          >
            Send Message
          </motion.button>
        </motion.form>
      </section>

      {/* CTA */}
      <section className="cta-banner text-center py-20 px-5">
        <motion.h3
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          className="text-4xl font-bold mb-6 text-[var(--text)]"
        >
          Ready to start your training journey?
        </motion.h3>
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="btn inline-flex items-center justify-center rounded-full"
        >
          Book a Trial Session
        </motion.button>
      </section>
    </div>
  );
}
