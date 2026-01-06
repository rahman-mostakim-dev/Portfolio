import { Button } from "@/components/ui/button"
import { Download, ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center pt-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 z-10">
            <div className="inline-block">
              <span className="text-primary-foreground text-sm font-bold px-4 py-2 bg-primary rounded-tr-xl rounded-bl-xl">Hello, I am</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground text-balance leading-tight">
              Rahman <br />
              <span className="text-foreground">Mostakim</span>
            </h1>
            <p className="text-xl md:text-xl text-muted-foreground text-pretty max-w-lg">
              A Professional Web Developer and UI/UX Designer.
            </p>
            <div className="flex gap-4 pt-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 rounded-md">
                Download CV
              </Button>
            </div>
          </div>

          <div className="relative flex justify-center items-center">
            {/* Geometric Lines Overlay - Abstraction */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-20 opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
              <line x1="0" y1="20" x2="100" y2="80" stroke="white" strokeWidth="0.2" />
              <line x1="0" y1="50" x2="100" y2="50" stroke="white" strokeWidth="0.2" />
              <line x1="20" y1="0" x2="80" y2="100" stroke="white" strokeWidth="0.2" />
            </svg>
            
            <div className="relative w-[300px] h-[400px] md:w-[400px] md:h-[500px] grayscale transition-all hover:grayscale-0">
               {/* Background Glow */}
              <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full" />
              <img src="/professional-developer-portrait.png" alt="Rahman Mostakim" className="w-full h-full object-cover rounded-none z-10 relative" />
              
               {/* Decorative border frame */}
               <div className="absolute bottom-10 -left-10 w-20 h-20 border-l-4 border-b-4 border-primary/50" />
               <div className="absolute top-10 -right-10 w-20 h-20 border-r-4 border-t-4 border-primary/50" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
