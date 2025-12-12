import React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../utils/motion.js";

function TestimonialCardBase({ name, text, image, alt }) {
  return (
    <motion.div
      {...{ initial: fadeUp.hidden, whileInView: fadeUp.show }}
      viewport={{ once: true, amount: 0.2 }}
      className="glass gradient-border p-6 md:p-7 rounded-2xl hover-glow h-full flex flex-col"
    >
      <div className="flex items-center gap-4 mb-4">
        <img
          loading="lazy"
          src={image}
          alt={alt}
          className="h-14 w-14 md:h-16 md:w-16 rounded-full object-cover border border-[var(--border)]"
        />
        <div>
          <p className="font-semibold text-base md:text-lg text-[var(--text)]">{name}</p>
          <p className="text-xs md:text-sm text-[var(--muted)]">Athlete</p>
        </div>
      </div>
      <p className="text-sm md:text-base text-[var(--muted)] italic leading-relaxed flex-1">
        “{text}”
      </p>
    </motion.div>
  );
}

export default React.memo(TestimonialCardBase);

