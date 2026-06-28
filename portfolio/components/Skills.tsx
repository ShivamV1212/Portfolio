"use client";

import { motion, Variants } from "framer-motion";

const skills = [
  {
    title: "Frontend",
    items: ["React", "Tailwind", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "Java", "REST APIs"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS", "Docker", "CI/CD", "GitHub Actions"],
  },
  {
    title: "Database",
    items: ["MySQL", "MongoDB"],
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-8"
        >
          Skills
        </motion.h2>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.title}
              variants={cardVariants}
              whileHover={{
                y: -8,
                borderColor: "rgba(129,140,248,0.5)",
                boxShadow: "0 12px 40px -10px rgba(99,102,241,0.35)",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6"
            >
              <h3 className="font-bold text-xl mb-4">{skill.title}</h3>

              <div className="space-y-2 text-gray-400">
                {skill.items.map((item) => (
                  <motion.p
                    key={item}
                    whileHover={{ x: 4, color: "#a5b4fc" }}
                    transition={{ duration: 0.2 }}
                  >
                    {item}
                  </motion.p>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}