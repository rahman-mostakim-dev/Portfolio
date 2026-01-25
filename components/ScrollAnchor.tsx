"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

export function ScrollAnchor({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  // 1. Hero (0 - 0.12): Spine
  // 2. About -> Tech (0.12 - 0.60): Frame
  // 3. Projects (0.60 - 0.85): Rail
  // 4. Contact (0.85 - 1.0): Fade

  const width = useTransform(scrollYProgress, 
    [0, 0.1, 0.12, 0.60, 0.65, 0.85, 0.90], 
    ["2px", "2px", "800px", "800px", "2px", "2px", "100%"]
  );
  
  const height = useTransform(scrollYProgress, 
    [0, 0.1, 0.9], 
    ["30vh", "30vh", "100vh"]
  );

  const x = useTransform(scrollYProgress,
    [0.60, 0.65, 0.85, 0.90],
    ["-50%", "-48vw", "-48vw", "-50%"]
  );

  const opacity = useTransform(scrollYProgress, 
     [0, 0.05, 0.9, 0.95], 
     [0, 1, 1, 0.1]
  );
  
  return (
    <motion.div
      style={{
        width,
        height,
        left: "50%",
        top: "50%",
        x,
        y: "-50%",
        opacity
      }}
      className="fixed z-0 border-l border-r border-foreground/10 bg-foreground/5 backdrop-blur-[2px] pointer-events-none transition-colors duration-700 shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
    >
        <motion.div 
            style={{ opacity: useTransform(width, (current) => parseInt(current as string) < 10 ? 1 : 0) }}
            className="absolute inset-y-0 left-1/2 w-px bg-primary/20 -translate-x-1/2" 
        />
    </motion.div>
  );
}
