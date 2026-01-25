"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    name: "MuslimIlm",
    description: "Built a structured directory platform to organize and surface Islamic knowledge resources in a clean, searchable interface.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    link: "#",
    image: "/Muslimilm.png",
  },
  {
    name: "Learners Lab",
    description: "Learning prompt engineering like a pro with interactive courses.",
    tech: ["React", "JavaScript", "Tailwind CSS"],
    link: "https://learnerslab.netlify.app/",
    image: "/Learnerslab.png",
  },
];

interface ProjectsProps {
    style?: any;
    cardStyle?: any; // To pass parallax transforms to cards
}

export function Projects({ style, cardStyle }: ProjectsProps) {
  return (
    <motion.section 
      style={style}
      id="projects" 
      className="absolute inset-0 flex items-center justify-center px-4 pointer-events-none"
    >
      <div className="mx-auto max-w-5xl space-y-12 w-full">
        <h2 className="font-heading text-3xl font-bold sm:text-4xl text-center bg-background/50 backdrop-blur-md py-4 rounded-xl">Featured Projects</h2>
        
        <div className="grid gap-8 md:grid-cols-2 perspective-1000">
          {projects.map((project, index) => (
            <motion.div 
              key={project.name} 
              style={cardStyle} // Optional extra transform
              className="group flex flex-col overflow-hidden glass-panel glass-panel-hover pointer-events-auto"
            >
              <div className="aspect-video w-full bg-black/5 relative flex items-center justify-center text-muted-foreground group-hover:scale-105 transition-transform duration-500 overflow-hidden">
                  {project.image ? (
                    <Image 
                      src={project.image} 
                      alt={project.name} 
                      fill 
                      className="object-cover"
                    />
                  ) : (
                    <span className="font-heading font-medium">Project Preview</span>
                  )}
              </div>
              <div className="p-6 flex flex-col grow gap-4">
                <div className="space-y-2">
                    <h3 className="font-heading text-2xl font-bold">{project.name}</h3>
                    <p className="text-muted-foreground">{project.description}</p>
                </div>
                <div className="mt-auto flex flex-col gap-4">
                    <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                        <span key={t} className="rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
                        {t}
                        </span>
                    ))}
                    </div>
                    <div className="pt-2">
                    <a href={project.link} className="inline-flex items-center text-sm font-medium text-primary hover:underline underline-offset-4">
                        View Project &rarr;
                    </a>
                    </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
