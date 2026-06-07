import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ParticleBackground } from "@/components/animations/ParticleBackground";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { Token } from "@/components/sections/Token";
import { Tokenomics } from "@/components/sections/Tokenomics";
import { Roadmap } from "@/components/sections/Roadmap";
import { Why } from "@/components/sections/Why";
import { Community } from "@/components/sections/Community";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <ParticleBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Ecosystem />
        <Token />
        <Tokenomics />
        <Roadmap />
        <Why />
        <Community />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
