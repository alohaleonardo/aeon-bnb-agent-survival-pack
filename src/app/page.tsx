import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Rewards } from "@/components/Rewards";
import { HowToJoin } from "@/components/HowToJoin";
import { Timeline } from "@/components/Timeline";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-grid">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Rewards />
        <HowToJoin />
        <Timeline />
      </main>
      <Footer />
    </div>
  );
}
