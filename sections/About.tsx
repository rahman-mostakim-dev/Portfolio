"use client";

import { motion } from "framer-motion";

interface AboutProps {
  style?: any;
}

export function About({ style }: AboutProps) {
  return (
    <motion.section 
      style={style}
      id="about" 
      className="absolute inset-0 flex items-center justify-center px-4 sm:px-8 pointer-events-none"
    >
      <div className="mx-auto max-w-4xl space-y-8 text-center md:text-left glass-panel p-10 pointer-events-auto">
        <h2 className="font-heading text-3xl font-bold sm:text-4xl text-primary">About Me</h2>
        <div className="prose prose-lg dark:prose-invert text-muted-foreground mx-auto md:mx-0">
          <p>
            I’m a frontend-focused developer who cares deeply about clarity, performance, and interaction.
          </p>
          <p>
            I enjoy turning complex ideas into clean, intuitive interfaces with purposeful motion.
            Currently expanding into system design and backend fundamentals while building real, production-minded projects.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
