"use client";

import { motion } from "framer-motion";

const education = [
  {
    degree: "Master of Computer Applications",
    school: "Pranveer Singh Institute of Technology",
    period: "2024 - 2026",
    color: "indigo",
  },
  {
    degree: "Bachelor of Science",
    school: "Chhatrapati Shahu Ji Maharaj University",
    period: "2020",
    color: "purple",
  },
];

export default function Education() {
  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-8"
        >
          Education
        </motion.h2>

        <div className="space-y-8">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.55,
                delay: i * 0.15,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              whileHover={{ x: 6 }}
              className={`relative border-l-2 pl-6 ${
                edu.color === "indigo"
                  ? "border-indigo-500"
                  : "border-purple-500"
              }`}
            >
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: i * 0.15 + 0.2, type: "spring", stiffness: 300 }}
                className={`absolute -left-[7px] top-1.5 w-3 h-3 rounded-full ${
                  edu.color === "indigo" ? "bg-indigo-500" : "bg-purple-500"
                }`}
              />

              <h3 className="text-2xl font-bold">{edu.degree}</h3>
              <p className="text-gray-400">{edu.school}</p>
              <p
                className={
                  edu.color === "indigo" ? "text-indigo-400" : "text-purple-400"
                }
              >
                {edu.period}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}