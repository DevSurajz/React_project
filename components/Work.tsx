"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const experiences = [
  {
    company: "SkyySkill Labs",
    role: "Senior CAD Designer",
    duration: "2025 - Present",
    description: "Leading concept-to-production CAD workflows for consumer hardware and learning tools.",
    logo: "/images/placeholder.svg",
    url: "https://learn.skyyskill.com"
  },
  {
    company: "Global Pinnacle",
    role: "Design Consultant",
    duration: "2023 - 2025",
    description: "Delivered practical and scalable design systems for cross-functional engineering teams.",
    logo: "/images/placeholder.svg",
    url: "https://example.com"
  },
  {
    company: "AutoCraft Studio",
    role: "Automotive CAD Specialist",
    duration: "2021 - 2023",
    description: "Built precision-driven 3D part designs and custom modification plans for enthusiast builds.",
    logo: "/images/placeholder.svg",
    url: "https://example.com"
  },
  {
    company: "Freelance",
    role: "Independent Designer",
    duration: "2019 - 2021",
    description: "Worked with startups and makers to transform rough sketches into production-ready models.",
    logo: "/images/placeholder.svg",
    url: "https://example.com"
  }
];

const sectionMotion = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" as const },
  viewport: { once: true, amount: 0.2 }
};

export default function Work() {
  return (
    <motion.section id="projects" className="section-padding border-t border-[#222222]" {...sectionMotion}>
      <h2 className="section-title mb-8">Work</h2>
      <motion.div
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          show: {
            transition: { delayChildren: 0.1, staggerChildren: 0.1 }
          }
        }}
      >
        {experiences.map((item) => (
          <motion.a
            key={item.company + item.duration}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="card-dark p-4 transition duration-300 hover:scale-[1.02] hover:bg-[#202020] hover:shadow-lg hover:shadow-black/20"
            variants={{
              hidden: { opacity: 0, y: 32 },
              show: { opacity: 1, y: 0, transition: { duration: 0.45 } }
            }}
          >
            <div className="mb-3 flex items-center gap-3">
              <Image src={item.logo} alt={`${item.company} logo`} width={48} height={48} className="rounded-lg" />
              <div>
                <h3 className="font-bold text-white">{item.company}</h3>
                <p className="text-sm text-[#aaaaaa]">{item.role}</p>
              </div>
            </div>
            <p className="mb-2 text-sm text-[#aaaaaa]">({item.duration})</p>
            <p className="text-sm leading-relaxed text-[#aaaaaa]">{item.description}</p>
          </motion.a>
        ))}
      </motion.div>
    </motion.section>
  );
}
