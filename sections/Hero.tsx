"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { scrollToSection } from "@/lib/scroll";

interface HeroProps {
  style?: any;
}

export function Hero({ style }: HeroProps) {
  return (
    <motion.section 
      style={style}
      className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center pointer-events-none"
    >
      <div className="z-10 max-w-4xl space-y-6 pointer-events-auto">
        <h1 className="font-heading text-4xl font-extrabold sm:text-5xl md:text-6xl lg:text-7xl text-foreground">
          Mostakim Rahman
        </h1>
        
        <p className="text-lg text-muted-foreground sm:text-xl md:text-2xl max-w-2xl mx-auto font-light">
          Frontend Developer crafting interactive, performance-driven web experiences
        </p>
        
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row pt-4">
          <Link
            href="#projects"
            onClick={(e) => scrollToSection(e, "#projects")}
            className="rounded-full bg-foreground text-background px-8 py-3 text-sm font-medium transition-all hover:opacity-90 active:scale-95 shadow-lg hover:shadow-black/10"
          >
            See My Work
          </Link>
          <Link
            href="#contact"
            onClick={(e) => scrollToSection(e, "#contact")}
            className="rounded-full border border-foreground/10 bg-white/50 backdrop-blur-sm px-8 py-3 text-sm font-medium transition-all hover:bg-white/80 active:scale-95 text-foreground"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </motion.section>
  );
}
