"use client";

import { motion } from "framer-motion";

const skills = [
  { name: "JavaScript", description: "Core language for building interactive, event-driven web applications" },
  { name: "TypeScript", description: "Strongly typed JavaScript for scalable and predictable frontend systems" },
  { name: "React", description: "Component-based UI development with modern hooks and state patterns" },
  { name: "Next.js", description: "Full-stack React framework with routing, rendering, and performance optimization" },
  { name: "Tailwind CSS", description: "Utility-first styling for fast, consistent, and maintainable UI design" },
  { name: "Three.js / R3F", description: "GPU-accelerated 3D graphics and interactive visual experiences" },
];

const supportingSkills = [
  "Git", "VS Code", "Svelte", "FastAPI", "MongoDB", "Docker", "Linux", "Figma", "Photoshop", "Clerk"
];

interface TechProps {
  style?: any;
}

export function Tech({ style }: TechProps) {
  return (
    <motion.section 
      style={style}
      id="tech" 
      className="absolute inset-0 flex items-center justify-center px-4 pointer-events-none"
    >
      <div className="mx-auto max-w-6xl space-y-12 p-8 pointer-events-auto">
        <h2 className="font-heading text-3xl font-bold sm:text-4xl text-center">Tech Stack</h2>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <motion.div 
              key={skill.name} 
              // Stagger effect can be driven by a custom prop if needed, or we just rely on the parent container's enter animation
              className="flex flex-col gap-2 p-6 glass-panel glass-panel-hover"
            >
              <h3 className="font-heading text-xl font-semibold">{skill.name}</h3>
              <p className="text-sm text-muted-foreground">{skill.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="space-y-6 text-center">
          <h3 className="font-heading text-xl font-semibold">Supporting Skills</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {supportingSkills.map((skill) => (
              <span key={skill} className="rounded-full border bg-background px-4 py-1.5 text-sm text-foreground hover:bg-muted transition-colors">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
