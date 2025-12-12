import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { motionEasing, duration } from "../utils/motion.js";

const MotionDiv = motion.div;

function SportCardBase({ title, description, meta, image, alt, slug }) {
  return (
    <Link to={`/sports/${slug}`} aria-label={`Explore ${title} program`} className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white/80 focus-visible:rounded-2xl">
      <MotionDiv
        whileHover={{ y: -6, scale: 1.01 }}
        transition={{ duration: duration.base, ease: motionEasing }}
        className="glass gradient-border overflow-hidden group hover-glow"
      >
        <div className="relative">
          <img loading="lazy" src={image} alt={alt} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
        </div>
        <div className="p-4">
          <h3 className="text-xl font-bold mb-1">{title}</h3>
          <p className="text-sm text-[var(--muted)] mb-3">{description}</p>
          <div className="flex items-center justify-between">
            <span className="text-xs px-3 py-1 rounded-xl bg-white/10">{meta}</span>
            <motion.span whileHover={{ scale: 1.06 }} transition={{ duration: duration.fast, ease: motionEasing }} className="text-sm btn-ghost">
              Learn more →
            </motion.span>
          </div>
        </div>
      </MotionDiv>
    </Link>
  );
}

const SportCard = React.memo(SportCardBase);
export default SportCard;

