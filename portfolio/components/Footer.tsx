"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative py-8">
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        whileHover={{ y: -4, borderColor: "rgba(129,140,248,0.6)" }}
        whileTap={{ scale: 0.92 }}
        transition={{ duration: 0.4 }}
        aria-label="Back to top"
        className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-black border border-white/15 flex items-center justify-center text-indigo-400"
      >
        ↑
      </motion.button>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-6 text-center text-gray-500"
      >
        <p>© 2026 Shivam Vishwakarma. All rights reserved.</p>
      </motion.div>
    </footer>
  );
}