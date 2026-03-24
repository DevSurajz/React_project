"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const projects = [
  {
    name: "Discord Community for Gamers",
    description: "A growing community for gamers to connect, learn, and collaborate.",
    icon: "/images/placeholder.svg",
    url: "https://discord.gg"
  },
  {
    name: "Honda Civic 2008 Modification",
    description: "A practical build log covering design choices and upgrade outcomes.",
    icon: "/images/placeholder.svg",
    url: "https://example.com/honda-civic-modification"
  },
  {
    name: "Self-Paced Courses Website",
    description: "An online learning hub with focused technical and creative courses.",
    icon: "/images/placeholder.svg",
    url: "https://learn.skyyskill.com"
  },
  {
    name: "Podcast Series",
    description: "Conversations around design, growth, and digital creation.",
    icon: "/images/placeholder.svg",
    url: "https://spotify.com"
  }
];

export default function SideProjects() {
  return (
    <motion.section
      id="about"
      className="section-padding border-t border-[#222222]"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className="section-title mb-8">Side Projects</h2>
      <motion.div
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
      >
        {projects.map((project) => (
          <motion.a
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noreferrer"
            variants={{ hidden: { opacity: 0, y: 25 }, show: { opacity: 1, y: 0 } }}
            className="card-dark p-5 transition duration-300 hover:-translate-y-1 hover:bg-[#202020] hover:shadow-lg hover:shadow-black/20"
          >
            <Image src={project.icon} alt={`${project.name} icon`} width={64} height={64} className="rounded-xl" />
            <h3 className="mt-4 text-base font-bold text-white">{project.name}</h3>
            <p className="mt-2 text-sm text-[#aaaaaa]">{project.description}</p>
          </motion.a>
        ))}
      </motion.div>
    </motion.section>
  );
}
