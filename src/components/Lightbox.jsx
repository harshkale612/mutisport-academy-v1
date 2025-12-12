import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Lightbox({ images, currentIndex, onClose, onNavigate }) {
  if (currentIndex == null || !images || images.length === 0) return null;

  const current = images[currentIndex];
  const [zoomLevel, setZoomLevel] = useState(1);

  useEffect(() => {
    setZoomLevel(1);
  }, [currentIndex]);

  const handleBackdropClick = () => {
    setZoomLevel(1);
    if (onClose) onClose();
  };

  const stopPropagation = (e) => {
    e.stopPropagation();
  };

  const goPrev = (e) => {
    if (e) e.stopPropagation();
    if (!onNavigate) return;
    setZoomLevel(1);
    const prevIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    onNavigate(prevIndex);
  };

  const goNext = (e) => {
    if (e) e.stopPropagation();
    if (!onNavigate) return;
    setZoomLevel(1);
    const nextIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    onNavigate(nextIndex);
  };

  const zoomIn = (e) => {
    if (e) e.stopPropagation();
    setZoomLevel((z) => Math.min(2.2, Number((z + 0.2).toFixed(1))));
  };

  const zoomOut = (e) => {
    if (e) e.stopPropagation();
    setZoomLevel((z) => Math.max(1, Number((z - 0.2).toFixed(1))));
  };

  const resetZoom = (e) => {
    if (e) e.stopPropagation();
    setZoomLevel(1);
  };

  useEffect(() => {
    if (currentIndex == null) return;

    const handleKeyDown = (e) => {
      if (!images || images.length === 0) return;

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (!onNavigate) return;
        const prevIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
        onNavigate(prevIndex);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (!onNavigate) return;
        const nextIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
        onNavigate(nextIndex);
      } else if (e.key === "Escape") {
        e.preventDefault();
        setZoomLevel(1);
        if (onClose) onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentIndex, images, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {currentIndex != null && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleBackdropClick}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="relative max-w-4xl w-[90vw] md:w-auto bg-black/40 rounded-3xl p-4"
            onClick={stopPropagation}
          >
            <div className="max-h-[70vh] overflow-hidden rounded-2xl bg-black/20 flex items-center justify-center">
              <img
                src={current.img || current.src}
                alt={current.alt}
                className="w-full object-contain select-none"
                style={{
                  transform: `scale(${zoomLevel})`,
                  transition: "transform 0.2s ease",
                  transformOrigin: "center",
                  cursor: zoomLevel > 1 ? "move" : "zoom-in",
                }}
                draggable={false}
              />
            </div>
            {current.alt && (
              <p className="mt-3 text-center text-sm text-[var(--muted)]">
                {current.alt}
              </p>
            )}
            <button
              type="button"
              onClick={handleBackdropClick}
              className="absolute -top-3 -right-3 h-9 w-9 rounded-full bg-white text-black text-base font-bold shadow-md flex items-center justify-center"
            >
              ✕
            </button>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  className="px-4 py-2 rounded-full bg-white/10 border border-white/30 text-white font-semibold hover:bg-white/20 transition"
                >
                  ◀ Prev
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="px-4 py-2 rounded-full bg-[rgb(var(--gradient-1))]/80 border border-white/30 text-white font-semibold hover:bg-[rgb(var(--gradient-2))]/80 transition"
                >
                  Next ▶
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={zoomOut}
                  className="h-9 w-9 rounded-full bg-white/10 text-white text-lg flex items-center justify-center border border-white/20"
                  aria-label="Zoom out"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={resetZoom}
                  className="px-3 py-1 rounded-full bg-white/20 text-black font-semibold"
                >
                  {Math.round(zoomLevel * 100)}%
                </button>
                <button
                  type="button"
                  onClick={zoomIn}
                  className="h-9 w-9 rounded-full bg-white text-black text-lg flex items-center justify-center border border-white/40"
                  aria-label="Zoom in"
                >
                  +
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
