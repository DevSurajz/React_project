"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const spotlightItems = [
  {
    tag: "GLOBAL PINNACLE",
    title: "Design Ops at Scale",
    description: "How we streamlined handoff quality across international design teams.",
    date: "Jan 2026",
    image: "/images/placeholder.svg",
    url: "https://example.com/spotlight-1"
  },
  {
    tag: "HONDA",
    title: "Civic Mod Blueprint",
    description: "A complete technical breakdown of practical modifications and constraints.",
    date: "Dec 2025",
    image: "/images/placeholder.svg",
    url: "https://example.com/spotlight-2"
  },
  {
    tag: "Fan Book",
    title: "The Digital Mirage",
    description: "Highlights from the writing process behind a design and attention economy story.",
    date: "Nov 2025",
    image: "/images/placeholder.svg",
    url: "https://example.com/spotlight-3"
  }
];

export default function Spotlight() {
  return (
    <motion.section
      id="blogs"
      className="section-padding border-t border-[#222222]"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className="section-title mb-8">Spotlight</h2>
      <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <div className="grid min-w-[860px] grid-cols-3 gap-4 sm:min-w-0 sm:grid-cols-3">
          {spotlightItems.map((item) => (
            <a
              key={item.title}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-[#222222] bg-[#1a1a1a]/85 p-3 backdrop-blur-md transition duration-300 hover:scale-[1.02] hover:bg-[#202020] hover:shadow-lg hover:shadow-black/20"
            >
              <Image
                src={item.image}
                alt={`${item.title} thumbnail`}
                width={360}
                height={203}
                className="aspect-video w-full rounded-lg object-cover"
              />
              <p className="mt-3 text-[11px] uppercase tracking-[0.1em] text-[#888888]">{item.tag}</p>
              <h3 className="mt-1 text-[15px] font-bold text-white">{item.title}</h3>
              <p className="mt-1 text-[13px] text-[#aaaaaa]">{item.description}</p>
              <p className="mt-2 text-xs text-[#888888]">{item.date}</p>
            </a>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
