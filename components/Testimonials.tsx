"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Suraj brought sharp engineering thinking and creative direction together in a way that made delivery effortless.",
    name: "Aditi Mehra",
    avatar: "/images/placeholder.svg"
  },
  {
    quote:
      "Every design handoff was clear, practical, and production-ready. A reliable collaborator from day one.",
    name: "Rohan Kapoor",
    avatar: "/images/placeholder.svg"
  },
  {
    quote:
      "He translates complex requirements into elegant CAD outcomes without compromising on details.",
    name: "Sanya Verma",
    avatar: "/images/placeholder.svg"
  }
];

export default function Testimonials() {
  return (
    <motion.section
      id="songs"
      className="section-padding border-t border-[#222222]"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className="section-title mb-8">Social Validation</h2>
      <motion.div
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
        drag="x"
        dragConstraints={{ left: -300, right: 0 }}
      >
        {testimonials.map((item) => (
          <article
            key={item.name}
            className="min-w-[88%] snap-start rounded-xl border border-[#222222] bg-[#1a1a1a]/85 p-5 backdrop-blur-md transition duration-300 hover:bg-[#202020] sm:min-w-[48%] lg:min-w-[31%]"
          >
            <p className="text-[15px] italic leading-relaxed text-[#aaaaaa]">&quot;{item.quote}&quot;</p>
            <div className="mt-4 flex items-center gap-3">
              <Image src={item.avatar} alt={`${item.name} avatar`} width={40} height={40} className="rounded-full" />
              <p className="text-sm font-bold text-white">{item.name}</p>
            </div>
          </article>
        ))}
      </motion.div>
    </motion.section>
  );
}
