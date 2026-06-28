"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 bg-black text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative inline-block mb-10"
        >
          <h2 className="text-4xl font-bold">About Me</h2>
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="absolute -bottom-2 left-0 h-[3px] w-full origin-left bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-gray-400 text-lg leading-8 max-w-4xl"
        >
          I am a Full Stack Developer with expertise in modern web
          technologies, cloud infrastructure, and DevOps automation. My
          experience includes building end-to-end applications using
          React.js, Node.js, Java, AWS, Docker, and CI/CD pipelines. I focus
          on creating scalable, maintainable, and production-ready solutions
          while continuously exploring emerging technologies and software
          architecture.
        </motion.p>
      </div>
    </section>
  );
}