import React from "react";
import { motion } from "framer-motion";
import { motionEasing, duration } from "../utils/motion.js";

function CoachCardBase({ name, role, image, alt }) {
  return (
    <motion.div whileHover={{ y: -6, scale: 1.01 }} transition={{ duration: duration.base, ease: motionEasing }} className="glass gradient-border p-4 hover-glow">
      <div className="aspect-square w-full overflow-hidden rounded-2xl mb-3 image-pop">
        <img loading="lazy" src={image} alt={alt} className="w-full h-full object-cover will-change-transform" />
      </div>
      <h4 className="text-lg font-semibold">{name}</h4>
      <p className="text-sm text-[var(--muted)]">{role}</p>
    </motion.div>
  );
}

export default React.memo(CoachCardBase);

