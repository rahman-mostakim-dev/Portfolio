import Link from "next/link"
import { Github, Linkedin, Twitter, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary/30 border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <Link href="/" className="text-2xl font-bold tracking-tighter">
              <span className="text-foreground">Cod</span>
              <span className="text-primary">E</span>
              <span className="text-foreground">r</span>
            </Link>
            <p className="text-muted-foreground text-sm mt-2">Professional Web Developer & UI/UX Designer</p>
          </div>

          <div className="flex gap-4">
            <a
              href="#"
              className="w-10 h-10 bg-card border border-border hover:border-primary rounded-lg flex items-center justify-center transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5 text-foreground" />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-card border border-border hover:border-primary rounded-lg flex items-center justify-center transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 text-foreground" />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-card border border-border hover:border-primary rounded-lg flex items-center justify-center transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5 text-foreground" />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-card border border-border hover:border-primary rounded-lg flex items-center justify-center transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5 text-foreground" />
            </a>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © 2026 CodEr. All rights reserved. Built with passion and dedication.
          </p>
        </div>
      </div>
    </footer>
  )
}
