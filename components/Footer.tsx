"use client";

export function Footer() {
  const text = "Looking forward to connect with you!";
  const letters = text.split("");
  
  // Rainbow colors
  const colors = [
    "#FF0000", // Red
    "#FF7F00", // Orange
    "#FFFF00", // Yellow
    "#00FF00", // Green
    "#0000FF", // Blue
    "#4B0082", // Indigo
    "#8B00FF", // Violet
  ];

  return (
    <footer className="w-full border-t border-border/40 bg-background py-8">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:flex-row">
        <p className="text-sm text-muted-foreground text-center md:text-left">
        </p>
        <div className="flex gap-6 items-center">
          <span className="text-sm font-medium">
            {letters.map((letter, index) => (
              <span
                key={index}
                className="rainbow-letter"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  display: letter === " " ? "inline-block" : "inline",
                  width: letter === " " ? "0.25em" : "auto"
                }}
              >
                {letter === " " ? "\u00A0" : letter}
              </span>
            ))}
          </span>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes rainbowWave {
          0% { color: #FF0000; }
          14.28% { color: #FF7F00; }
          28.56% { color: #FFFF00; }
          42.84% { color: #00FF00; }
          57.12% { color: #0000FF; }
          71.4% { color: #4B0082; }
          85.68% { color: #8B00FF; }
          100% { color: #FF0000; }
        }
        
        .rainbow-letter {
          animation: rainbowWave 5s linear infinite;
        }
      `}</style>
    </footer>
  );
}
