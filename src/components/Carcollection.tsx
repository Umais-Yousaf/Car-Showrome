"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Car = {
  brand: string;
  model: string;
  image: string;
  price: string;
  description: string;
};

const cars: Car[] = [
  {
    brand: "Audi",
    model: "R8 Spyder",
    image: "/images/i (11).webp",
    price: "$180,000",
    description: "A perfect blend of luxury and performance, Audi R8 is engineered for thrill.",
  },
  {
    brand: "Mercedes",
    model: "AMG GT",
    image: "/images/i (12).webp",
    price: "$160,000",
    description: "Experience precision engineering and high-speed elegance with AMG GT.",
  },
  {
    brand: "Lamborghini",
    model: "Huracan EVO",
    image: "/images/i (13).webp",
    price: "$250,000",
    description: "The Huracan EVO offers explosive power and avant-garde design.",
  },
  {
    brand: "Ferrari",
    model: "488 Spider",
    image: "/images/i (14).webp",
    price: "$300,000",
    description: "Iconic Ferrari engineering delivering unrivaled speed and style.",
  },
  {
    brand: "BMW",
    model: "i8 Roadster",
    image: "/images/i (15).webp",
    price: "$150,000",
    description: "Futuristic hybrid technology with BMW's hallmark elegance.",
  },
  {
    brand: "Lexus",
    model: "LC 500",
    image: "/images/i (16).webp",
    price: "$100,000",
    description: "Luxury coupe designed for comfort, precision, and style.",
  },
  {
    brand: "Porsche",
    model: "911 Turbo S",
    image: "/images/i (17).webp",
    price: "$200,000",
    description: "Legendary Porsche performance and design combined in one machine.",
  },
  {
    brand: "Maserati",
    model: "GranTurismo",
    image: "/images/i (18).webp",
    price: "$130,000",
    description: "Italian craftsmanship and thrilling performance meet luxury.",
  },
];

export default function CarCollection() {
  const [currentInfo, setCurrentInfo] = useState(0);

  // Auto switch car info every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentInfo((prev) => (prev + 1) % cars.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="cars"
      className="relative md:ml-64 py-24 px-6 bg-gradient-to-r from-[#0a1a2e] via-[#0f2745] to-[#0b1b2f]"
    >
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-3xl mx-auto text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-lg">
          Our Car Collection
        </h2>
        <p className="text-gray-300 text-lg md:text-xl leading-relaxed drop-shadow-md">
          Explore our exclusive fleet of luxury and high-performance cars. Each vehicle is hand-selected for performance, design, and innovation.
        </p>
      </motion.div>

      {/* Car Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {cars.map((car, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="bg-gradient-to-tr from-[#112c54] via-[#0d1e3b] to-[#0a162c] rounded-3xl overflow-hidden shadow-2xl cursor-pointer relative"
          >
            {/* Car Image */}
            <div className="relative w-full h-64 md:h-56 lg:h-64 overflow-hidden">
              <motion.img
                src={car.image}
                alt={car.model}
                className="w-full h-full object-cover"
                initial={{ scale: 1.1 }}
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.5 }}
              />

              {/* Info overlay automatically switched */}
              <AnimatePresence>
                {currentInfo === i && (
                  <motion.div
                    key={car.model}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-4"
                  >
                    <h3 className="text-white font-bold text-xl">{car.brand}</h3>
                    <p className="text-gray-200 mt-1">{car.model}</p>
                    <p className="text-purple-400 font-semibold mt-2">{car.price}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Car Description */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: currentInfo === i ? 1 : 0.3 }}
              transition={{ duration: 0.5 }}
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4"
            >
              <p className="text-gray-200 text-sm">{car.description}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
