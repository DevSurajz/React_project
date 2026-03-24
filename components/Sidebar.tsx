"use client";

import { useState } from "react";

const navItems = [
  { icon: "🏠", label: "Home", href: "#home" },
  { icon: "👤", label: "About", href: "#about" },
  { icon: "📋", label: "Projects", href: "#projects", active: true },
  { icon: "🔧", label: "Toolstack", href: "#toolstack" },
  { icon: "📝", label: "Blogs", href: "#blogs" },
  { icon: "✉️", label: "Contact", href: "#contact" }
];

function SidebarItems({ compact = false }: { compact?: boolean }) {
  return (
    <nav aria-label="Main navigation" className={compact ? "space-y-2" : "space-y-1"}>
      {navItems.map((item) => (
        <a
          key={item.label}
          href={item.href}
          className={`group relative flex cursor-pointer items-center rounded-[10px] transition duration-300 ${
            compact
              ? `h-10 w-10 justify-center ${
                  item.active ? "bg-[#252525] text-white" : "text-[#8a8a8a] hover:bg-[#242424] hover:text-white"
                }`
              : `gap-[10px] px-3 py-2.5 text-sm text-[#888888] hover:bg-[#2a2a2a] hover:text-white ${
                  item.active ? "bg-[#252525] text-white" : ""
                }`
          }`}
        >
          <span
            aria-hidden="true"
            className={`transition duration-300 ${compact ? "text-sm group-hover:scale-110" : ""}`}
          >
            {item.icon}
          </span>
          {!compact && <span>{item.label}</span>}
          {compact && (
            <span className="pointer-events-none absolute left-12 top-1/2 -translate-y-1/2 rounded-lg border border-[#2a2a2a] bg-[#1a1a1a]/95 px-2.5 py-1 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
              {item.label}
            </span>
          )}
        </a>
      ))}
    </nav>
  );
}

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <aside className="fixed left-7 top-1/2 z-40 hidden -translate-y-1/2 md:block">
        <div className="rounded-[999px] border border-[#202020] bg-[#121212]/90 p-2 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-md">
          <SidebarItems compact />
        </div>
      </aside>

      <div className="fixed right-6 top-6 z-40 md:hidden">
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen((prev) => !prev)}
          className="rounded-xl border border-[#333333] bg-[#1a1a1a]/90 px-3 py-2 text-white backdrop-blur-sm transition hover:bg-[#2a2a2a]"
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={() => setOpen(false)}>
          <aside
            className="absolute left-4 top-20 w-[220px] rounded-2xl border border-[#222222] bg-[#1a1a1a]/95 px-4 py-5 backdrop-blur-md"
            onClick={(event) => event.stopPropagation()}
          >
            <SidebarItems compact={false} />
          </aside>
        </div>
      )}
    </>
  );
}
