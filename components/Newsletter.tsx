"use client";

import { motion } from "framer-motion";

const socialLinks = [
  { name: "GitHub", icon: "GH", url: "https://github.com" },
  { name: "LinkedIn", icon: "IN", url: "https://linkedin.com" },
  { name: "X (Twitter)", icon: "X", url: "https://x.com" },
  { name: "Instagram", icon: "IG", url: "https://instagram.com" },
  { name: "YouTube", icon: "YT", url: "https://youtube.com" },
  { name: "Discord", icon: "DS", url: "https://discord.com" },
  { name: "Pinterest", icon: "PI", url: "https://pinterest.com" },
  { name: "Spotify", icon: "SP", url: "https://spotify.com" },
  { name: "Dribbble", icon: "DB", url: "https://dribbble.com" }
];

export default function Newsletter() {
  return (
    <motion.section
      id="contact"
      className="section-padding border-t border-[#222222]"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="mb-3">
        <span className="inline-flex rounded-full border border-[#2b2b2b] bg-[#161616] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#cfcfcf]">
          Connect
        </span>
      </div>
      <h2 className="section-title mb-3">
        Let&apos;s <span className="text-white">Connect</span>
      </h2>
      <p className="mb-8 max-w-[52ch] text-[#aaaaaa]">
        Follow me on social media to stay updated with my latest work and projects.
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {socialLinks.map((item, index) => (
          <motion.a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            viewport={{ once: true, amount: 0.2 }}
            className="group flex items-center justify-between rounded-2xl border border-[#2a2a2a] bg-[#171717]/90 px-4 py-4 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:border-[#3a3a3a] hover:bg-[#1d1d1d] hover:shadow-[0_10px_24px_rgba(0,0,0,0.35)]"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2f2f2f] bg-[#1f1f1f] text-xs font-semibold text-[#d7d7d7]">
                {item.icon}
              </div>
              <span className="text-sm font-medium text-white">{item.name}</span>
            </div>
            <span className="text-[#8d8d8d] transition duration-300 group-hover:text-white">↗</span>
          </motion.a>
        ))}
      </div>
    </motion.section>
  );
}
