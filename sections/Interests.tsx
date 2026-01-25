"use client";

import { motion } from "framer-motion";

const interests = [
  { 
    name: "Photography", 
    description: "Capturing moments in light & shadow.", 
    icon: "📷", 
    color: "#FF7F50", // Coral
  },
  { 
    name: "Cooking", 
    description: "Experimenting with global flavors.", 
    icon: "🍳", 
    color: "#FFA500", // Orange
  },
  { 
    name: "Cybersecurity", 
    description: "Understanding systems & vulnerabilities.", 
    icon: "🔐", 
    color: "#02FF02", // Neon Green
  },
];

interface InterestsProps {
  style?: any;
  childStyles?: {
    item1?: any;
    item2?: any;
    item3?: any;
  }; 
}

export function Interests({ style, childStyles }: InterestsProps) {
  return (
    <motion.section 
      style={style}
      id="interests" 
      className="absolute inset-x-0 inset-y-0 flex flex-col items-center justify-center p-4 pointer-events-none"
    >
      <div className="w-full max-w-4xl glass-panel p-8 md:p-12 pointer-events-auto flex flex-col gap-6 relative">
        <h2 className="font-heading text-2xl font-bold text-muted-foreground text-center mb-4">Personal Interests</h2>
        
        {/* Item 1: Photography */}
        <motion.div 
            style={childStyles?.item1}
            className="self-start w-full md:w-[60%] glass-panel bg-white/30 p-6 flex items-center gap-4 shadow-sm transition-all duration-300 group"
            whileHover={{ 
              boxShadow: `0 0 20px ${interests[0].color}40`,
              y: -2
            }}
        >
            <div 
              className="text-4xl filter-none transition-transform duration-300 group-hover:scale-110"
              style={{ filter: `drop-shadow(0 0 8px ${interests[0].color})` }}
            >
              {interests[0].icon}
            </div>
            <div>
                <h3 className="font-heading font-semibold text-foreground" style={{ color: interests[0].color }}>
                  {interests[0].name}
                </h3>
                <p className="text-sm text-muted-foreground">{interests[0].description}</p>
            </div>
        </motion.div>

        {/* Item 2: Cooking */}
        <motion.div 
            style={childStyles?.item2}
            className="self-end w-full md:w-[60%] glass-panel bg-white/30 p-6 flex items-center gap-4 shadow-sm transition-all duration-300 group"
            whileHover={{ 
              boxShadow: `0 0 20px ${interests[1].color}40`,
              y: -2
            }}
        >
            <div>
                <h3 className="font-heading font-semibold text-foreground text-right" style={{ color: interests[1].color }}>
                  {interests[1].name}
                </h3>
                <p className="text-sm text-muted-foreground text-right">{interests[1].description}</p>
            </div>
            <div 
              className="text-4xl filter-none transition-transform duration-300 group-hover:scale-110"
              style={{ filter: `drop-shadow(0 0 8px ${interests[1].color})` }}
            >
              {interests[1].icon}
            </div>
        </motion.div>

        {/* Item 3: Cybersecurity */}
        <motion.div 
            style={childStyles?.item3}
            className="self-start w-full md:w-[60%] glass-panel bg-white/30 p-6 flex items-center gap-4 shadow-sm transition-all duration-300 group"
            whileHover={{ 
              boxShadow: `0 0 20px ${interests[2].color}40`,
              y: -2
            }}
        >
            <div 
              className="text-4xl filter-none transition-transform duration-300 group-hover:scale-110"
              style={{ filter: `drop-shadow(0 0 8px ${interests[2].color})` }}
            >
              {interests[2].icon}
            </div>
            <div>
                <h3 className="font-heading font-semibold text-foreground" style={{ color: interests[2].color }}>
                  {interests[2].name}
                </h3>
                <p className="text-sm text-muted-foreground">{interests[2].description}</p>
            </div>
        </motion.div>

      </div>
    </motion.section>
  );
}
