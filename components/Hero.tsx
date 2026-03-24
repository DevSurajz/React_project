"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } }
};

export default function Hero() {
  const dayName = new Date().toLocaleDateString("en-US", { weekday: "long" });

  return (
    <section id="home" className="section-padding" aria-labelledby="hero-title">
      <motion.div
        className="w-full space-y-5"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={itemVariants}>
          <Image
            src="/images/profile.svg"
            alt="Profile photo"
            width={72}
            height={72}
            className="h-[72px] w-[72px] rounded-full object-cover shadow-lg shadow-black/30"
            priority
          />
        </motion.div>
        <motion.h1 id="hero-title" variants={itemVariants} className="text-4xl font-bold leading-tight text-white">
          Hey, Saumya here
        </motion.h1>
        <motion.p variants={itemVariants} className="text-base text-[#aaaaaa]">
          How&apos;s your {dayName}?
        </motion.p>
        <motion.p variants={itemVariants} className="max-w-[62ch] text-[15px] leading-[1.7] text-[#aaaaaa]">
          I&apos;m a CAD designer from Delhi. With 5+ years of experience, I turn complex ideas into
          clean, functional designs. Whether working with a team or solo, I bring creativity and
          precision to every project.
        </motion.p>
        <motion.div variants={itemVariants} className="flex flex-wrap gap-3 pt-2">
          <a
            href="#contact"
            className="glass-button px-6 py-3 text-sm font-medium"
          >
            Contact
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
