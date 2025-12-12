import React from "react";
import { motion } from "framer-motion";
import { motionEasing, duration } from "../utils/motion.js";

function AchievementCardBase({ title, detail, icon }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -6 }}
      transition={{ duration: duration.base, ease: motionEasing }}
      className="glass gradient-border hover-glow rounded-2xl p-6 md:p-7 h-full"
    >
      <div className="flex items-center md:items-start gap-4">
        <div className="text-3xl md:text-4xl">
          {icon}
        </div>
        <div className="text-left">
          <p className="font-semibold text-base md:text-lg text-[var(--text)]">{title}</p>
          <p className="text-sm md:text-base text-[var(--muted)] mt-1">{detail}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default React.memo(AchievementCardBase);

