import Link from "next/link";

export default function Footer() {
  const marqueeText = "Thanks for Visiting. Explore Around. Until Next Time. Cya.";

  return (
    <footer id="playground" className="section-padding border-t border-[#222222]">
      <div className="overflow-hidden">
        <div className="marquee-track flex w-[200%] whitespace-nowrap text-3xl font-bold text-[#2d2d2d] sm:text-5xl">
          <span className="pr-8">{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>
      <div className="mt-8 flex items-center justify-center gap-4 text-sm text-[#aaaaaa]">
        <p>Suraj Sharma {new Date().getFullYear()}</p>
        <Link href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white">
          LinkedIn
        </Link>
        <Link href="mailto:suraj@example.com" className="hover:text-white">
          Email
        </Link>
      </div>
    </footer>
  );
}
