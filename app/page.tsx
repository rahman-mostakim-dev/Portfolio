"use client";

import { useRef } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Tech } from "@/sections/Tech";
import { Projects } from "@/sections/Projects";
import { Interests } from "@/sections/Interests";
import { Contact } from "@/sections/Contact";
import { ScrollAnchor } from "@/components/ScrollAnchor";
import { useScroll, useTransform, motion } from "framer-motion";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // --- Animation Mapping ---
  // Revised Phasing (Compacted):
  // Total Scroll: 600vh (Faster progression)
  // Hero: Dwell(0-0.10) -> Exit(0.10-0.20)
  // About: Enter(0.10-0.20) -> Dwell(0.20-0.35) -> Exit(0.35-0.45)
  // Tech: Enter(0.40-0.50) -> Dwell(0.50-0.65) -> Exit(0.65-0.75)
  // Projects: Enter(0.70-0.80) -> Dwell(0.80-0.90) -> Exit(0.90-0.95)
  // Contact: Enter(0.95-1.00) (Terminal)

  // Hero
  const heroOpacity = useTransform(scrollYProgress, [0, 0.10, 0.20], [1, 1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.10, 0.20], [1, 1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 0.10, 0.20], ["0%", "0%", "-5%"]);

  // About
  const aboutOpacity = useTransform(scrollYProgress, [0.10, 0.20, 0.35, 0.45], [0, 1, 1, 0]);
  const aboutScale = useTransform(scrollYProgress, [0.10, 0.20, 0.35, 0.45], [0.95, 1, 1, 0.95]);
  const aboutY = useTransform(scrollYProgress, [0.10, 0.20, 0.35, 0.45], ["5%", "0%", "0%", "-5%"]);

  // Tech
  const techOpacity = useTransform(scrollYProgress, [0.40, 0.50, 0.65, 0.75], [0, 1, 1, 0]);
  const techScale = useTransform(scrollYProgress, [0.40, 0.50, 0.65, 0.75], [0.95, 1, 1, 0.95]);
  const techY = useTransform(scrollYProgress, [0.40, 0.50, 0.65, 0.75], ["5%", "0%", "0%", "-5%"]);
  
  // Projects
  const projectsOpacity = useTransform(scrollYProgress, [0.70, 0.80, 0.90, 0.95], [0, 1, 1, 0]);
  const projectsScale = useTransform(scrollYProgress, [0.70, 0.80, 0.90, 0.95], [0.95, 1, 1, 0.95]);
  const projectsX = useTransform(scrollYProgress, [0.70, 0.80], ["5%", "0%"]);
  const projectsCardTransform = useTransform(scrollYProgress, [0.70, 0.80, 0.90], ["rotateY(4deg)", "rotateY(0deg)", "rotateY(0deg)"]);

  // Interests (0.90 - 0.98)
  // Overall Container
  const interestsOpacity = useTransform(scrollYProgress, [0.90, 0.92, 0.98, 0.99], [0, 1, 1, 0]);
  const interestsY = useTransform(scrollYProgress, [0.90, 0.92, 0.98, 0.99], ["5%", "0%", "0%", "-5%"]);

  // Sub-items Sequential Entrance
  // Item 1 (Left)
  const item1X = useTransform(scrollYProgress, [0.90, 0.93], ["-20%", "0%"]);
  const item1Opacity = useTransform(scrollYProgress, [0.90, 0.93], [0, 1]);
  
  // Item 2 (Right)
  const item2X = useTransform(scrollYProgress, [0.91, 0.94], ["20%", "0%"]);
  const item2Opacity = useTransform(scrollYProgress, [0.91, 0.94], [0, 1]);

  // Item 3 (Left)
  const item3X = useTransform(scrollYProgress, [0.92, 0.95], ["-20%", "0%"]);
  const item3Opacity = useTransform(scrollYProgress, [0.92, 0.95], [0, 1]);

  // Contact
  const contactOpacity = useTransform(scrollYProgress, [0.98, 0.99, 1], [0, 1, 1]);
  const contactScale = useTransform(scrollYProgress, [0.98, 1], [0.98, 1]);

  return (
    <main ref={containerRef} className="relative w-full bg-background text-foreground">
      <div className="h-[700vh]" /> 

      <div className="fixed inset-0 overflow-hidden">
        <Navbar />

        <ScrollAnchor scrollYProgress={scrollYProgress} />

        <Hero 
          style={{ 
            opacity: heroOpacity, 
            scale: heroScale,
            y: heroY
          }} 
        />

        <About 
          style={{ 
            opacity: aboutOpacity, 
            scale: aboutScale,
            y: aboutY
          }} 
        />

        <Tech 
          style={{ 
            opacity: techOpacity,
            scale: techScale,
            y: techY
          }} 
        />

        <Projects 
          style={{ 
            opacity: projectsOpacity, 
            scale: projectsScale,
            x: projectsX 
          }}
          cardStyle={{
            transform: projectsCardTransform
          }}
        />

        <Interests 
          style={{
            opacity: interestsOpacity,
            y: interestsY
          }}
          childStyles={{
            item1: { x: item1X, opacity: item1Opacity },
            item2: { x: item2X, opacity: item2Opacity },
            item3: { x: item3X, opacity: item3Opacity },
          }}
        />

        <Contact 
          style={{ 
            opacity: contactOpacity,
            scale: contactScale
          }} 
        />
        
        <motion.div 
            style={{ opacity: contactOpacity }} 
            className="fixed bottom-0 left-0 right-0 z-50"
        >
            <Footer />
        </motion.div>

      </div>
    </main>
  );
}
