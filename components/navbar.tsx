"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { scrollToSection } from "@/lib/scroll";
import { useState, useEffect } from "react";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Tech", href: "#tech" },
  { name: "Projects", href: "#projects" },
  { name: "Interests", href: "#interests" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300",
        scrolled
          ? "bg-white/50 backdrop-blur-md dark:bg-black/50 py-3 shadow-sm"
          : "bg-transparent"
      )}
    >
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="flex items-center gap-3 text-xl font-heading font-bold tracking-tight opacity-0 sm:opacity-100 transition-opacity hover:opacity-80 text-foreground"
      >
        <Image 
          src="/hydra.svg" 
          alt="Hydra Logo" 
          width={32} 
          height={32}
          className="w-8 h-8"
        />
        Mostakim Rahman
      </button>

      <ul className="flex items-center gap-6 sm:gap-8">
        {navItems.map((item) => (
          <li key={item.name}>
            <Link
              href={item.href}
              onClick={(e) => scrollToSection(e, item.href)}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground hover:underline underline-offset-4"
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
