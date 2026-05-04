import { Nav } from "@/components/Nav";
import { Hero } from "@/components/landing/Hero";
import { Preview } from "@/components/landing/Preview";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Features } from "@/components/landing/Features";
import { Examples } from "@/components/landing/Examples";
import { FAQ } from "@/components/landing/FAQ";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Preview />
        <HowItWorks />
        <Features />
        <Examples />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
