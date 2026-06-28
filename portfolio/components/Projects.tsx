"use client";

import { motion, Variants } from "framer-motion";

const projects = [
  {
    title: "AutoDeployX",
    description:
      "Designed an automated CI/CD pipeline using GitHub Actions and Docker to streamline application deployment and reduce manual intervention.",
    stack: ["GitHub Actions", "Docker", "Node.js"],
    github: "https://github.com/ShivamV1212/AutoDeployX",
  },
  {
    title: "NearServe",
    description:
      "A location-based platform focused on connecting users with nearby services through an intuitive and scalable interface.",
    stack: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/ShivamV1212/NearServe",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-8"
        >
          Featured Projects
        </motion.h2>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              whileHover={{
                y: -8,
                borderColor: "rgba(99,102,241,0.6)",
                boxShadow: "0 20px 50px -15px rgba(99,102,241,0.4)",
              }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8"
            >
              <h3 className="text-2xl font-bold mb-4">{project.title}</h3>

              <p className="text-gray-400 mb-6">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.stack.map((tech, i) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.3 }}
                    whileHover={{ scale: 1.08 }}
                    className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-sm"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>

              <motion.a
                href={project.github}
                target="_blank"
                className="inline-flex items-center gap-1 text-indigo-400 group"
                whileHover="hover"
              >
                View Repository
                <motion.span
                  variants={{ hover: { x: 4 } }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  →
                </motion.span>
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}