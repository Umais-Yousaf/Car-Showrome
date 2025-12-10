"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Car, Home, Info, Phone, DollarSign } from "lucide-react";

// NAV ITEMS ---------------------------------------------------------
const navItems = [
  { name: "Home", href: "#home", icon: <Home size={20} /> },
  { name: "About", href: "#about", icon: <Info size={20} /> },
  { name: "Cars Collection", href: "#cars", icon: <Car size={20} /> },
  { name: "Pricing", href: "#pricing", icon: <DollarSign size={20} /> },
  { name: "Contact", href: "#contact", icon: <Phone size={20} /> },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const itemAnim = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0 },
  };

  return (
    <>
      {/* DESKTOP SIDEBAR (LEFT SIDE) */}
      <aside
        className="
        hidden md:flex fixed top-0 left-0 h-full w-64 
        flex-col gap-8 py-10 px-6 
        bg-gradient-to-b from-[#0d0d1a] via-[#1a0033] to-[#000000]
        backdrop-blur-xl shadow-2xl border-r border-white/10
      "
      >
        {/* SIDEBAR HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="
            text-2xl font-extrabold tracking-wide
            bg-gradient-to-r from-blue-400 to-purple-500
            text-transparent bg-clip-text drop-shadow-lg
          "
        >
          Luxury Motors
        </motion.h2>

        {/* NAVIGATION ITEMS */}
        <motion.nav
          initial="hidden"
          animate="show"
          className="flex flex-col gap-6 mt-4"
        >
          {navItems.map((item, i) => (
            <motion.a
              key={item.name}
              variants={itemAnim}
              transition={{ delay: i * 0.1 }}
              href={item.href}
              className="
                flex items-center gap-3 
                text-gray-200 font-medium text-lg
                hover:text-white hover:translate-x-3  
                transition-all duration-300
                group
              "
            >
              <span
                className="
                  text-blue-400 group-hover:text-purple-400 
                  drop-shadow-[0_0_10px_rgba(72,61,255,0.8)]
                "
              >
                {item.icon}
              </span>
              {item.name}
            </motion.a>
          ))}
        </motion.nav>
      </aside>

      {/* MOBILE TOP NAVBAR */}
      <header
        className={`
          md:hidden fixed top-0 left-0 w-full z-50 transition-all duration-300
          ${
            scrolled
              ? "bg-gradient-to-r from-[#0d0d1a]/90 via-[#1a0033]/90 to-[#000000]/90 shadow-lg backdrop-blur-xl"
              : "bg-gradient-to-r from-[#0d0d1a]/70 via-[#1a0033]/70 to-[#000000]/70 backdrop-blur-lg"
          }
        `}
      >
        <div className="px-6 py-4 flex justify-between items-center">
          {/* Mobile heading */}
          <h2 className="text-lg font-semibold text-white/80 tracking-wide">
            Luxury Motors
          </h2>

          <button
            className="p-2 rounded-lg bg-white/10 shadow border border-white/20"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={26} color="#fff" /> : <Menu size={26} color="#fff" />}
          </button>
        </div>

        {/* MOBILE DROPDOWN MENU */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 70 }}
              className="px-6 pb-4 bg-[#0a0a1f]/90 backdrop-blur-xl shadow-xl border-t border-white/10"
            >
              <motion.nav
                initial="hidden"
                animate="show"
                className="flex flex-col gap-4 mt-2"
              >
                {navItems.map((item, i) => (
                  <motion.a
                    key={item.name}
                    variants={itemAnim}
                    transition={{ delay: i * 0.1 }}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="
                      flex items-center gap-3 text-gray-200 text-lg 
                      py-3 px-4 rounded-xl bg-gradient-to-r from-[#1a0033] to-[#0d0d1a]
                      hover:from-[#2a0055] hover:to-[#12002a] shadow-md transition
                    "
                  >
                    <span className="text-blue-400">{item.icon}</span>
                    {item.name}
                  </motion.a>
                ))}
              </motion.nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}