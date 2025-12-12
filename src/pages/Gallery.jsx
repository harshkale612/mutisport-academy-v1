import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaCameraRetro, FaFutbol } from "react-icons/fa";
import Lightbox from "../components/Lightbox.jsx";
import { stagger, fadeUp } from "../utils/motion.js";

const images = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1621998014874-a6edfb5f9bc7?auto=format&fit=crop&w=1600&q=80",
    alt: "Football training session at sunset",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1600&q=80",
    alt: "Basketball scrimmage in indoor court",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=1600&q=80",
    alt: "Tennis rally practice",
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1717659487323-7783a99bcf61?auto=format&fit=crop&w=1600&q=80",
    alt: "Badminton doubles action",
  },
  {
    id: 5,
    img: "https://images.unsplash.com/photo-1624193634221-33b652971323?auto=format&fit=crop&w=1600&q=80",
    alt: "Cricket bowling practice in nets",
  },
  {
    id: 6,
    img: "https://images.unsplash.com/photo-1700914297156-c24c65c0ee71?auto=format&fit=crop&w=1600&q=80",
    alt: "Athletes sprinting on track",
  },
  {
    id: 7,
    img: "https://images.unsplash.com/photo-1560090995-01632a28895b?auto=format&fit=crop&w=1600&q=80",
    alt: "Swimmer slicing through blue water",
  },
  {
    id: 8,
    img: "https://images.unsplash.com/photo-1590062735872-79dafb43a7ea?auto=format&fit=crop&w=1600&q=80",
    alt: "Young players analysing a chess position during coaching",
  },
];

export default function Gallery() {
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  return (
    <div className="pt-24 pb-12 relative">
      {/* Floating Sport Icons */}
      <motion.span
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute left-8 top-10 text-[72px] opacity-20"
      >
        ⚽
      </motion.span>
      <motion.span
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute right-8 bottom-10 text-[80px] opacity-20"
      >
        🏊
      </motion.span>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <h1 className="flex items-center justify-center gap-3 text-5xl md:text-6xl font-extrabold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-[rgb(var(--gradient-1))] to-[rgb(var(--gradient-2))]">
          <FaCameraRetro />
          <span>Academy Moments</span>
        </h1>
        <p className="text-[var(--muted)] max-w-2xl mx-auto text-base md:text-lg">
          Explore highlights from football, basketball, racket sports, swimming,
          athletics, and chess sessions across Elite Sports Academy.
        </p>
      </motion.div>

      {/* Image Grid */}
      <motion.div
        variants={stagger(0.06)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4 md:px-0 max-w-6xl mx-auto mb-12"
      >
        {images.map((img, i) => (
          <motion.div
            key={img.id}
            variants={fadeUp}
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.25 }}
            className="relative cursor-zoom-in group overflow-hidden rounded-2xl glass gradient-border hover-glow"
            onClick={() => setSelectedImageIndex(i)}
          >
            <img
              src={img.img}
              alt={img.alt}
              className="w-full h-64 object-cover group-hover:brightness-95 transition duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
              <div className="p-3 text-xs text-white flex items-center gap-2">
                <FaFutbol className="text-[var(--accent)]" />
                <span>{img.alt}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Lightbox using shared component */}
      <Lightbox
        images={images}
        currentIndex={selectedImageIndex}
        onClose={() => setSelectedImageIndex(null)}
        onNavigate={(newIndex) => setSelectedImageIndex(newIndex)}
      />

      {/* CTA */}
      <section className="text-center py-16 px-4">
        <motion.h3
          initial={{ scale: 0.92, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="text-3xl md:text-4xl font-bold mb-4 text-[var(--text)]"
        >
          Want to be in our next highlight reel?
        </motion.h3>
        <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.96 }}>
          <Link
            to="/contact"
            className="btn inline-flex items-center gap-2 rounded-full"
          >
            <FaFutbol />
            <span>Join the Academy</span>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
