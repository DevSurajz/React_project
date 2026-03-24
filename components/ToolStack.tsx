import Image from "next/image";

const tools = [
  { name: "SolidWorks", icon: "/images/placeholder.svg" },
  { name: "Ansys", icon: "/images/placeholder.svg" },
  { name: "After Effects", icon: "/images/placeholder.svg" },
  { name: "Framer", icon: "/images/placeholder.svg" },
  { name: "ChatGPT", icon: "/images/placeholder.svg" },
  { name: "Wix", icon: "/images/placeholder.svg" }
];

export default function ToolStack() {
  return (
    <section id="toolstack" className="section-padding border-t border-[#222222]">
      <h2 className="section-title mb-8">Tool Stack</h2>
      <div className="flex flex-wrap gap-3">
        {tools.map((tool) => (
          <div
            key={tool.name}
            className="flex items-center gap-2 rounded-full border border-[#222222] bg-[#1a1a1a]/85 px-[14px] py-2 backdrop-blur-sm transition duration-300 hover:bg-[#2a2a2a]"
          >
            <Image src={tool.icon} alt={`${tool.name} logo`} width={32} height={32} className="rounded-full" />
            <span className="text-[13px] text-[#aaaaaa]">{tool.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
