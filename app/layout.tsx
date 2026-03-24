import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://your-portfolio.vercel.app"),
  title: "Suraj Sharma | CAD Designer Portfolio",
  description:
    "Personal portfolio of Suraj Sharma, a CAD designer creating clean and functional design outcomes.",
  openGraph: {
    title: "Suraj Sharma | CAD Designer Portfolio",
    description:
      "Personal portfolio of Suraj Sharma, a CAD designer creating clean and functional design outcomes.",
    images: ["/images/og-image.svg"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={plusJakartaSans.className}>{children}</body>
    </html>
  );
}
