"use client";

import Hero from "@/components/Hero";
import PlaneExperience from "@/components/PlaneExperience";
import Navigation from "@/components/ui/Navigation";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="bg-background min-h-screen text-foreground relative">
        <Navigation />

        <Hero /> {/* h-[400vh] */}

        <div className="h-[100vh] bg-black flex items-center justify-center">
          <h2 className="text-4xl text-white font-thin tracking-[0.5em] uppercase">The Art of Speed</h2>
        </div>

        <PlaneExperience /> {/* h-[700vh] - Merged Emerge & Morph */}

        <Footer />
      </main>
    </SmoothScroll>
  );
}
