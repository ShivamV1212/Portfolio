"use client";

import { motion, Variants } from "framer-motion";

const certifications = [
  "Programming Using Java",
  "Oracle Cloud Infrastructure",
  "Database Management System",
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export default function Certifications() {
  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-8"
        >
          Certifications
        </motion.h2>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="grid md:grid-cols-3 gap-6"
        >
          {certifications.map((cert) => (
            <motion.div
              key={cert}
              variants={cardVariants}
              whileHover={{
                y: -6,
                borderColor: "rgba(129,140,248,0.5)",
                boxShadow: "0 12px 35px -10px rgba(99,102,241,0.35)",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8"
            >
              <h3 className="font-semibold">{cert}</h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}