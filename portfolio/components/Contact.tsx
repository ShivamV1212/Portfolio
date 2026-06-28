"use client";

import { useState } from "react";
import { motion, Variants } from "framer-motion";

const contacts = [
  {
    icon: "📧",
    label: "iamshivamvishwakarma@gmail.com",
    href: "mailto:iamshivamvishwakarma@gmail.com",
    copyable: true,
  },
  {
    icon: "🔗",
    label: "linkedin.com/in/shivamvishwakarma2026",
    href: "https://www.linkedin.com/in/shivamvishwakarma2026",
    copyable: false,
  },
  {
    icon: "💻",
    label: "github.com/ShivamV1212",
    href: "https://github.com/ShivamV1212",
    copyable: false,
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent, text: string) => {
    e.preventDefault();
    navigator.clipboard.writeText(text.replace("mailto:", ""));
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="py-20 bg-black text-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-6"
        >
          Let&apos;s Connect
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-gray-400 mb-10"
        >
          Open to internships, collaborations and software opportunities.
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="flex flex-col items-center gap-4"
        >
          {contacts.map((c) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.copyable ? undefined : "_blank"}
              onClick={c.copyable ? (e) => handleCopy(e, c.href) : undefined}
              variants={itemVariants}
              whileHover={{
                scale: 1.04,
                backgroundColor: "rgba(99,102,241,0.1)",
              }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/10 transition-colors cursor-pointer"
            >
              <span>{c.icon}</span>
              <span>{c.label}</span>
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          initial={false}
          animate={{ opacity: copied ? 1 : 0, y: copied ? 0 : 8 }}
          className="mt-4 text-sm text-indigo-400"
        >
          Copied to clipboard ✓
        </motion.div>
      </div>
    </section>
  );
}