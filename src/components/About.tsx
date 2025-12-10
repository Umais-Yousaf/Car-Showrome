"use client";

import { motion } from "framer-motion";

// Brand logos only
const brands = [
  { name: "Audi", logo: "/images/i__10_-removebg-preview.png" },
  { name: "Mercedes", logo: "/images/i__11_-removebg-preview.png" },
  { name: "Lamborghini", logo: "/images/lamborghini.png" },
  { name: "Ferrari", logo: "/images/ferrari.png" },
  { name: "BMW", logo: "/images/bmw.png" },
  { name: "Lexus", logo: "/images/lexsu.png" },
  { name: "Porsche", logo: "/images/porche.png" },
  { name: "Maserati", logo: "/images/ppp.png" },
];

export default function AboutSection() {
  // Framer Motion variants
  const container = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.15, duration: 0.8 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6 } },
  };

  return (
    <motion.section
      id="about"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="relative md:ml-64 py-24 px-6 
                 bg-gradient-to-r from-[#0c1a3a] via-[#0f2a5f] to-[#081a3f]
                 animate-gradient-background"
    >
      {/* Animated Intro Paragraph */}
      <motion.div
        variants={container}
        className="max-w-3xl mx-auto text-center"
      >
        <motion.h2
          variants={item}
          className="text-3xl md:text-5xl font-extrabold text-white mb-4"
        >
          About Luxury Motors
        </motion.h2>
        <motion.p
          variants={item}
          className="text-gray-300 text-lg md:text-xl leading-relaxed drop-shadow-md"
        >
          We proudly deal in the world’s most prestigious automobile brands.  
          From Audi and Ferrari to Lamborghini, BMW, and Lexus, our collection
          guarantees elegance, innovation, and high performance. Explore the
          logos below to see the elite brands we represent.
        </motion.p>
      </motion.div>

      {/* Brand Logos Grid */}
      <motion.div
        variants={container}
        className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-12 max-w-6xl mx-auto items-center justify-items-center"
      >
        {brands.map((brand) => (
          <motion.div
            key={brand.name}
            variants={item}
            className="flex flex-col items-center justify-center cursor-pointer 
                       hover:scale-110 hover:drop-shadow-2xl transition-all"
          >
            <motion.div
              className="bg-[#11285a] p-4 rounded-2xl flex items-center justify-center"
              whileHover={{ scale: 1.1, rotate: 2 }}
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="h-16 md:h-20 w-auto object-contain"
              />
            </motion.div>
            <motion.h3
              variants={item}
              className="text-white font-medium mt-2 text-lg"
            >
              {brand.name}
            </motion.h3>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}