import Scene from "@/components/canvas/Scene";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import WhyCA from "@/components/sections/WhyCA";
import Responsibilities from "@/components/sections/Responsibilities";
import Rewards from "@/components/sections/Rewards";
import DashboardPreview from "@/components/sections/DashboardPreview";
import Leaderboard from "@/components/sections/Leaderboard";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Registration from "@/components/sections/Registration";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="relative w-full">
      <Scene />
      
      {/* Scrollable DOM Content */}
      <div className="relative z-10 w-full">
        <Hero />
        <About />
        <WhyCA />
        <Responsibilities />
        <Rewards />
        <DashboardPreview />
        <Leaderboard />
        <Testimonials />
        <FAQ />
        <Registration />
        <Contact />
      </div>
    </main>
  );
}
