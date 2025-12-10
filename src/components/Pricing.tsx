"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// All car prices
const carsPricing = [
  { brand: "Audi R8", cashPrice: "$180,000", installment: "$3,000/mo for 60 months" },
  { brand: "Mercedes AMG GT", cashPrice: "$160,000", installment: "$2,700/mo for 60 months" },
  { brand: "Lamborghini Huracan", cashPrice: "$250,000", installment: "$4,200/mo for 60 months" },
  { brand: "Ferrari 488 Spider", cashPrice: "$300,000", installment: "$5,000/mo for 60 months" },
  { brand: "BMW i8 Roadster", cashPrice: "$150,000", installment: "$2,500/mo for 60 months" },
  { brand: "Porsche 911 Turbo S", cashPrice: "$200,000", installment: "$3,400/mo for 60 months" },
  { brand: "Maserati GranTurismo", cashPrice: "$130,000", installment: "$2,200/mo for 60 months" },
  { brand: "Lexus LC 500", cashPrice: "$100,000", installment: "$1,800/mo for 60 months" },
];

export default function PricingSection() {
  const [activeTab, setActiveTab] = useState<"cash" | "installment">("cash");

  // Card animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7 } },
    exit: { opacity: 0, y: -50, scale: 0.9, transition: { duration: 0.5 } },
  };

  return (
    <section
      id="pricing"
      className="relative md:ml-64 py-24 px-6 bg-gradient-to-r from-[#0c1c2f] via-[#11234b] to-[#0b1a2f]"
    >
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-3xl mx-auto text-center mb-12"
      >
        <h2 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow-lg mb-4">
          Pricing Plans
        </h2>
        <p className="text-gray-300 text-lg md:text-xl leading-relaxed drop-shadow-md">
          Select your preferred payment method: Cash or Installment. All car prices are included in the cards below.
        </p>
      </motion.div>

      {/* Tab Buttons */}
      <div className="flex justify-center gap-6 mb-12">
        <button
          onClick={() => setActiveTab("cash")}
          className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300
            ${activeTab === "cash"
              ? "bg-purple-600 text-white shadow-xl"
              : "bg-white/10 text-gray-300 hover:bg-purple-500 hover:text-white"}`
          }
        >
          Cash
        </button>
        <button
          onClick={() => setActiveTab("installment")}
          className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300
            ${activeTab === "installment"
              ? "bg-purple-600 text-white shadow-xl"
              : "bg-white/10 text-gray-300 hover:bg-purple-500 hover:text-white"}`
          }
        >
          Installment
        </button>
      </div>

      {/* Pricing Card */}
      <div className="max-w-4xl mx-auto relative">
        <AnimatePresence mode="wait">
          {activeTab === "cash" && (
            <motion.div
              key="cash"
              variants={cardVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className="bg-gradient-to-tr from-[#112c54] via-[#0d1e3b] to-[#0a162c] rounded-3xl shadow-2xl p-8 cursor-pointer relative overflow-hidden"
            >
              {/* Animated Border Glow */}
              <motion.div
                className="absolute inset-0 rounded-3xl border-2 border-transparent pointer-events-none"
                animate={{
                  borderImageSource: [
                    "linear-gradient(45deg, #6b21a8, #9333ea, #3b82f6, #6b21a8)",
                    "linear-gradient(135deg, #3b82f6, #6b21a8, #9333ea, #3b82f6)",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity, repeatType: "loop" }}
                style={{
                  borderImageSlice: 1,
                  borderImageWidth: "2px",
                  position: "absolute",
                  zIndex: 50,
                  pointerEvents: "none",
                }}
              />
              
              <h3 className="text-white font-bold text-2xl mb-6 drop-shadow-lg">Cash Prices</h3>

              <div className="flex flex-col gap-4">
                {carsPricing.map((car) => (
                  <motion.div
                    key={car.brand}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex justify-between bg-white/10 p-4 rounded-xl text-white font-medium hover:bg-purple-600/20 transition-colors"
                  >
                    <span>{car.brand}</span>
                    <span className="text-purple-400 font-semibold">{car.cashPrice}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "installment" && (
            <motion.div
              key="installment"
              variants={cardVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className="bg-gradient-to-tr from-[#112c54] via-[#0d1e3b] to-[#0a162c] rounded-3xl shadow-2xl p-8 cursor-pointer relative overflow-hidden"
            >
              {/* Animated Border Glow */}
              <motion.div
                className="absolute inset-0 rounded-3xl border-2 border-transparent pointer-events-none"
                animate={{
                  borderImageSource: [
                    "linear-gradient(45deg, #6b21a8, #9333ea, #3b82f6, #6b21a8)",
                    "linear-gradient(135deg, #3b82f6, #6b21a8, #9333ea, #3b82f6)",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity, repeatType: "loop" }}
                style={{
                  borderImageSlice: 1,
                  borderImageWidth: "2px",
                  position: "absolute",
                  zIndex: 50,
                  pointerEvents: "none",
                }}
              />
              
              <h3 className="text-white font-bold text-2xl mb-6 drop-shadow-lg">Installment Plans</h3>

              <div className="flex flex-col gap-4">
                {carsPricing.map((car) => (
                  <motion.div
                    key={car.brand}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex justify-between bg-white/10 p-4 rounded-xl text-white font-medium hover:bg-purple-600/20 transition-colors"
                  >
                    <span>{car.brand}</span>
                    <span className="text-purple-400 font-semibold">{car.installment}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}