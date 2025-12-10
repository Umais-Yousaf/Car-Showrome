"use client";

import { motion } from "framer-motion";

export default function FooterSection() {
  return (
    <section
      id="footer"
      className="relative md:ml-64 py-12 px-6 bg-gradient-to-r from-[#0c1c2f] via-[#11234b] to-[#0b1a2f]"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-4xl mx-auto text-center"
      >
        <p className="text-gray-400 text-sm md:text-base leading-relaxed">
          &copy; {new Date().getFullYear()} NextGen Web Works. All rights reserved.  
          We respect your privacy and are committed to protecting your personal information. 
          By using this website, you agree to our Privacy Policy and Terms of Service.
        </p>
      </motion.div>
    </section>
  );
}