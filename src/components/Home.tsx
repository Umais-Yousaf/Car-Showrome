"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    image: "/images/i (8).webp",
    title: "Experience the Thrill",
    description: "Discover our premium collection of sports and luxury cars.",
  },
  {
    image: "/images/i (5).webp",
    title: "Luxury Redefined",
    description: "High-performance vehicles designed for style and comfort.",
  },
  {
    image: "/images/i.webp",
    title: "Innovation on Wheels",
    description: "Cutting-edge automotive technology for the modern driver.",
  },
];

export default function HomeSection() {
  const [current, setCurrent] = useState(0);

  // Auto slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative md:ml-64 w-full h-[80vh] sm:h-[85vh] md:h-screen overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {slides.map(
          (slide, index) =>
            index === current && (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 w-full h-full flex items-center justify-center"
              >
                {/* Background Image */}
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  style={{ imageRendering: "auto" }}
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/60" />

                {/* Content */}
                <div className="relative z-10 max-w-3xl px-4 sm:px-8 md:px-16 text-white flex flex-col justify-center h-full">
                  <motion.h1
                    initial={{ x: -60, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="text-3xl sm:text-4xl md:text-6xl font-extrabold drop-shadow-lg leading-tight"
                  >
                    {slide.title}
                  </motion.h1>
                  <motion.p
                    initial={{ x: -60, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl drop-shadow-md"
                  >
                    {slide.description}
                  </motion.p>
                </div>

                {/* Optional Scroll Indicator */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-20 sm:w-32 h-1 bg-white/30 rounded-full overflow-hidden">
                  <motion.div
                    key={current}
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 3, ease: "linear" }}
                    className="h-full bg-purple-500 rounded-full"
                  />
                </div>
              </motion.div>
            )
        )}
      </AnimatePresence>
    </section>
  );
}