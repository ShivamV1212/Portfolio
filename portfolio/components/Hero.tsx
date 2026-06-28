"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";

const headlineWords = ["BUILDING", "SCALABLE", "SOFTWARE", "SYSTEMS"];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden text-white pt-20">
      {/* Background Glow */}
      <motion.div
        animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-0 w-96 h-96 bg-indigo-600/20 blur-3xl rounded-full"
      />
      <motion.div
        animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.1, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-20 right-0 w-96 h-96 bg-purple-600/20 blur-3xl rounded-full"
      />

      <div className="relative max-w-7xl mx-auto px-6 min-h-[calc(100vh-4rem)] flex items-center">
        <div className="grid lg:grid-cols-2 gap-10 items-center w-full">
          {/* Left Side */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.p
              variants={fadeUp}
              className="text-indigo-400 uppercase tracking-[0.4em] mb-6 text-sm"
            >
              Software Developer
            </motion.p>

            <div>
              {headlineWords.map((word, i) => (
                <motion.h1
                  key={word}
                  variants={wordVariants}
                  className={`text-5xl md:text-7xl xl:text-8xl font-bold leading-none ${
                    i === 1
                      ? "text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400"
                      : ""
                  }`}
                >
                  {word}
                </motion.h1>
              ))}
            </div>

            <motion.div variants={fadeUp} className="mt-10">
              <h2 className="text-3xl font-semibold">Shivam Vishwakarma</h2>
              <p className="text-gray-400 mt-3 text-lg">
                Full Stack Developer • DevOps Enthusiast
              </p>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mt-8 text-lg text-gray-400 max-w-xl leading-relaxed"
            >
              Building scalable web applications, cloud-native infrastructure,
              and automated deployment pipelines with modern technologies.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mt-10">
              <motion.a
                href="/resume.pdf"
                target="_blank"
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(99,102,241,0.5)" }}
                whileTap={{ scale: 0.97 }}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 transition px-6 py-3 rounded-xl font-medium"
              >
                Resume
              </motion.a>

              <motion.a
                href="https://github.com/ShivamV1212"
                target="_blank"
                whileHover={{ scale: 1.05, borderColor: "rgb(129 140 248)" }}
                whileTap={{ scale: 0.97 }}
                className="border border-white/20 transition px-6 py-3 rounded-xl"
              >
                GitHub
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/in/shivamvishwakarma2026"
                target="_blank"
                whileHover={{ scale: 1.05, borderColor: "rgb(129 140 248)" }}
                whileTap={{ scale: 0.97 }}
                className="border border-white/20 transition px-6 py-3 rounded-xl"
              >
                LinkedIn
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <motion.div
                animate={{ opacity: [0.5, 0.9, 0.5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-indigo-500/20 blur-3xl rounded-[40px]"
              />

              <Image
                src="/profile.jpg"
                alt="Shivam Vishwakarma"
                width={520}
                height={520}
                priority
                className="relative rounded-[40px] border-4 border-indigo-500 object-cover shadow-[0_0_80px_rgba(99,102,241,0.35)]"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-gray-600 flex items-start justify-center p-1"
        >
          <div className="w-1 h-1.5 rounded-full bg-indigo-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}