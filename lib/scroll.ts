export const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  
  // Updated Dwell Centers for 600vh timeline
  const timelineMap: Record<string, number> = {
    "#about": 0.275,   // Center of 0.20-0.35 Dwell
    "#tech": 0.575,    // Center of 0.50-0.65 Dwell
    "#projects": 0.85, // Center of 0.80-0.90 Dwell
    "#interests": 0.945, // Center of 0.93-0.96 (Short Dwell)
    "#contact": 0.99,  // End
  };

  const targetPct = timelineMap[href];
  if (targetPct !== undefined) {
    const totalHeight = document.body.scrollHeight - window.innerHeight;
    const targetY = totalHeight * targetPct;
    
    window.scrollTo({
      top: targetY,
      behavior: "smooth"
    });
  }
};
