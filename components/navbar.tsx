"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeLink, setActiveLink] = useState("")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)

    // Intersection Observer for active link highlighting
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(`#${entry.target.id}`)
          }
        })
      },
      { threshold: 0.5, rootMargin: "-100px 0px -50% 0px" } // Adjust rootMargin for better trigger points
    )

    // Observe all sections defined in navLinks
    const sections = ["about", "skills", "portfolio", "contact"]
    sections.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => {
      window.removeEventListener("scroll", handleScroll)
      observer.disconnect()
    }
  }, [])

  const navLinks = [
    { href: "#about", label: "About Me" },
    { href: "#skills", label: "Skills" },
    { href: "#portfolio", label: "Portfolio" },
    { href: "#contact", label: "Contact Me" },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 h-20 font-medium">
        <div className="flex items-center justify-between h-full">
          <Link 
            href="/" 
            className="text-3xl font-bold tracking-tighter shrink-0"
            onClick={() => setActiveLink("")}
          >
            <span className="text-primary">RAHMAN</span>
            {" "}
            <span className="text-foreground">MOSTAKIM</span>
          </Link>

          <div className="hidden md:flex items-center h-full">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setActiveLink(link.href)}
                className={`flex items-center justify-center px-8 h-full text-sm font-medium transition-colors duration-300 ${
                  activeLink === link.href
                    ? "bg-primary text-black"
                    : "text-foreground/80 hover:text-primary hover:bg-primary/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            <div className={`flex items-center justify-center px-8 h-full transition-colors duration-300 ${
                  activeLink === "work"
                    ? "bg-primary text-black"
                    : "text-foreground/80 hover:text-primary hover:bg-primary/5"
                }`}
            >
             {/* Using Button as a link wrapper matching other items' structure */}
             <a 
                href="https://mail.google.com/mail/?view=cm&fs=1&to=mrahmanofficial04@gmail.com" 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={() => setActiveLink("work")}
                className="flex items-center justify-center w-full h-full text-sm font-medium text-primary"
             >
               Work With Me
             </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
