import { Button } from "@/components/ui/button"
import { Download, ArrowRight, Atom, Code, Cpu, Globe, Zap, Command } from "lucide-react"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center pt-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 z-10">
            <div className="inline-block">
              <span className="relative inline-block px-4 py-2 bg-primary text-primary-foreground text-sm font-bold rounded-lg after:content-[''] after:absolute after:top-full after:left-4 after:border-[6px] after:border-x-transparent after:border-b-transparent after:border-t-primary">Hello, I am</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground text-balance leading-tight">
              Rahman <br />
              <span className="text-foreground">Mostakim</span>
            </h1>
            <p className="text-xl md:text-xl text-muted-foreground text-pretty max-w-lg">
              A Professional Web Developer.
            </p>
            <div className="flex gap-4 pt-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 rounded-md">
                Download CV
              </Button>
            </div>
          </div>

          <div className="relative flex justify-center items-center">
            {/* Geometric Lines Overlay - Abstraction */}
            {/* "Code" Constellation Overlay */}
            <svg className="absolute inset-0 w-full h-full z-0 overflow-hidden" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
               {/* Background Stars (Random) */}
               {[...Array(100)].map((_, i) => (
                  <circle
                    key={`star-${i}`}
                    cx={Math.random() * 100}
                    cy={Math.random() * 100}
                    r={Math.random() * 0.1 + 0.05}
                    className="fill-white opacity-40"
                  />
               ))}

               {/* Constellation Lines */}
               <path 
                 d="
                   M25,40 L20,40 L15,50 L20,60 L25,60
                   M35,40 L45,40 L50,50 L45,60 L35,60 L30,50 Z
                   M55,40 L55,60 M55,40 L65,42 L65,58 L55,60
                   M85,40 L75,40 L75,60 L85,60 M75,50 L83,50
                 " 
                 stroke="white" 
                 strokeWidth="0.2" 
                 strokeOpacity="0.3" 
                 fill="none" 
               />

               {/* Constellation Nodes (Stars) - C */}
               <circle cx="25" cy="40" r="0.3" className="fill-white animate-surge" style={{animationDelay: '0s'}} />
               <circle cx="20" cy="40" r="0.3" className="fill-white animate-surge" style={{animationDelay: '1.5s'}} />
               <circle cx="15" cy="50" r="0.3" className="fill-white animate-surge" style={{animationDelay: '0.7s'}} />
               <circle cx="20" cy="60" r="0.3" className="fill-white animate-surge" style={{animationDelay: '0.2s'}} />
               <circle cx="25" cy="60" r="0.3" className="fill-white animate-surge" style={{animationDelay: '0.5s'}} />

               {/* Constellation Nodes (Stars) - O */}
               <circle cx="35" cy="40" r="0.3" className="fill-white animate-surge" style={{animationDelay: '1s'}} />
               <circle cx="45" cy="40" r="0.3" className="fill-white animate-surge" style={{animationDelay: '2s'}} />
               <circle cx="50" cy="50" r="0.3" className="fill-white animate-surge" style={{animationDelay: '0.2s'}} />
               <circle cx="45" cy="60" r="0.3" className="fill-white animate-surge" style={{animationDelay: '1.8s'}} />
               <circle cx="35" cy="60" r="0.3" className="fill-white animate-surge" style={{animationDelay: '0.8s'}} />
               <circle cx="30" cy="50" r="0.3" className="fill-white animate-surge" style={{animationDelay: '2.5s'}} />

               {/* Constellation Nodes (Stars) - D */}
               <circle cx="55" cy="40" r="0.3" className="fill-white animate-surge" style={{animationDelay: '0.4s'}} />
               <circle cx="55" cy="60" r="0.3" className="fill-white animate-surge" style={{animationDelay: '2.2s'}} />
               <circle cx="65" cy="42" r="0.3" className="fill-white animate-surge" style={{animationDelay: '1.2s'}} />
               <circle cx="65" cy="58" r="0.3" className="fill-white animate-surge" style={{animationDelay: '0.6s'}} />

               {/* Constellation Nodes (Stars) - E */}
               <circle cx="75" cy="40" r="0.3" className="fill-white animate-surge" style={{animationDelay: '1.4s'}} />
               <circle cx="75" cy="60" r="0.3" className="fill-white animate-surge" style={{animationDelay: '2.8s'}} />
               <circle cx="85" cy="40" r="0.3" className="fill-white animate-surge" style={{animationDelay: '0.3s'}} />
               <circle cx="85" cy="60" r="0.3" className="fill-white animate-surge" style={{animationDelay: '1.7s'}} />
               <circle cx="75" cy="50" r="0.3" className="fill-white animate-surge" style={{animationDelay: '2.4s'}} />
               <circle cx="83" cy="50" r="0.3" className="fill-white animate-surge" style={{animationDelay: '0.9s'}} />
            </svg>
            
            <div className="relative w-[300px] h-[400px] md:w-[400px] md:h-[500px] grayscale transition-all hover:grayscale-0">
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
