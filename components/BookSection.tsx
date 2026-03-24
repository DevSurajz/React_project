"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function BookSection() {
  return (
    <section id="shop" className="section-padding border-t border-[#222222]">
      <h2 className="section-title mb-8">Latest Release</h2>
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Image
            src="/images/book-cover.svg"
            alt="The Digital Mirage book cover"
            width={420}
            height={560}
            className="w-full rounded-2xl object-cover shadow-lg shadow-black/10"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <span className="inline-flex rounded-full bg-green-900/40 px-3 py-1 text-xs font-semibold text-green-300">
            Launched
          </span>
          <h3 className="mt-4 text-2xl font-bold text-white">The Digital Mirage</h3>
          <p className="mt-3 leading-relaxed text-[#aaaaaa]">
            A focused read on online identity, design decisions, and how creators can build with more
            intent in a noisy digital world.
          </p>
          <a
            href="https://www.amazon.com"
            target="_blank"
            rel="noreferrer"
            className="glass-button mt-5 inline-flex px-5 py-3 text-sm font-medium"
          >
            Buy on Amazon
          </a>
        </motion.div>
      </div>
    </section>
  );
}
