import BookSection from "@/components/BookSection";
import Footer from "@/components/Footer";
import FloatingButton from "@/components/FloatingButton";
import Hero from "@/components/Hero";
import Newsletter from "@/components/Newsletter";
import Sidebar from "@/components/Sidebar";
import SideProjects from "@/components/SideProjects";
import Spotlight from "@/components/Spotlight";
import Testimonials from "@/components/Testimonials";
import ToolStack from "@/components/ToolStack";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <Sidebar />
      <main className="mx-auto max-w-[680px] px-6 py-14 md:ml-[280px] md:px-10 md:py-20">
        <Hero />
        <Work />
        <SideProjects />
        <Spotlight />
        <ToolStack />
        <BookSection />
        <Testimonials />
        <Newsletter />
        <Footer />
      </main>
      <FloatingButton />
    </>
  );
}
