"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { staggerChildren: 0.2, duration: 0.8 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="contact"
      className="relative md:ml-64 py-24 px-6 bg-gradient-to-r from-[#0c1c2f] via-[#11234b] to-[#0b1a2f]"
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-3xl mx-auto text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow-lg mb-4">
          Get in Touch
        </h2>
        <p className="text-gray-300 text-lg md:text-xl leading-relaxed drop-shadow-md">
          Have questions or want to discuss your dream car? Send us a message and we'll get back to you promptly.
        </p>
      </motion.div>

      {/* Form with Animated Border */}
      <motion.div
        className="relative max-w-3xl mx-auto p-6 rounded-3xl overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Animated border glow */}
        <motion.div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          animate={{
            borderImageSource: [
              "linear-gradient(45deg, #6b21a8, #9333ea, #3b82f6, #6b21a8)",
              "linear-gradient(135deg, #3b82f6, #6b21a8, #9333ea, #3b82f6)"
            ],
          }}
          transition={{ duration: 4, repeat: Infinity, repeatType: "loop" }}
          style={{
            borderStyle: "solid",
            borderWidth: "3px",
            borderImageSlice: 1,
            zIndex: 0,
          }}
        />

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          className="relative grid grid-cols-1 gap-6 z-10"
        >
          <motion.input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            variants={itemVariants}
            className="w-full p-4 rounded-xl bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-600 transition"
            required
          />
          <motion.input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            variants={itemVariants}
            className="w-full p-4 rounded-xl bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-600 transition"
            required
          />
          <motion.textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            variants={itemVariants}
            className="w-full p-4 rounded-xl bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-600 transition resize-none"
            required
          />

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button
              type="submit"
              variants={itemVariants}
              whileHover={{ scale: 1.05, backgroundColor: "#6b21a8" }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 bg-purple-600 text-white font-semibold px-8 py-4 rounded-xl shadow-xl transition-all"
            >
              {submitted ? "Message Sent!" : "Send Message"}
            </motion.button>

            <motion.a
              href="https://wa.me/923350016759" // replace with your WhatsApp number
              target="_blank"
              variants={itemVariants}
              whileHover={{ scale: 1.05, backgroundColor: "#25D366" }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 flex justify-center items-center bg-green-600 text-white font-semibold px-8 py-4 rounded-xl shadow-xl transition-all"
            >
              WhatsApp
            </motion.a>
          </div>
        </motion.form>
      </motion.div>
    </section>
  );
}