"use client";

import { motion } from "framer-motion";

interface ContactProps {
  style?: any;
}

export function Contact({ style }: ContactProps) {
  return (
    <motion.section 
      style={style}
      id="contact" 
      className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center pointer-events-none"
    >
      <div className="mx-auto max-w-2xl space-y-12 pointer-events-auto">
        <div className="space-y-4">
            <h2 className="font-heading text-4xl font-bold sm:text-5xl tracking-tight">Open for collaboration.</h2>
            <p className="text-xl text-muted-foreground font-light">
            Ready to build something robust and scalable?
            </p>
        </div>
        
        <div className="flex flex-col items-center gap-8">
            <a 
            href="mailto:mrahmanofficial04@gmail.com" 
            className="text-2xl font-medium hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1"
            >
            mrahmanofficial04@gmail.com
            </a>
            
            <div className="flex justify-center gap-8">
             {/* Links removed from here as they are in footer generally, but keeping them as requested text-links only */}
            <a href="https://github.com/rahman-mostakim-dev" target="_blank" rel="noopener noreferrer" className="text-sm uppercase tracking-widest hover:text-primary transition-colors">
                GitHub
            </a>
            <a href="https://www.linkedin.com/in/rahman-mostakim/" target="_blank" rel="noopener noreferrer" className="text-sm uppercase tracking-widest hover:text-primary transition-colors">
                LinkedIn
            </a>
            </div>
        </div>
      </div>
    </motion.section>
  );
}
