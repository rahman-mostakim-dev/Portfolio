import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const skills = [
  { name: "WORDPRESS", percentage: 100 },
  { name: "HTML", percentage: 75 },
  { name: "PHP", percentage: 85 },
  { name: "CSS", percentage: 95 },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/10 rounded-2xl transform rotate-3 scale-105 z-0" />
            <img src="/desktop-setup.jpg" alt="Dream Desktop Setup" className="w-full rounded-2xl grayscale relative z-10 shadow-2xl" />
          </div>

          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-primary text-balance leading-tight">
              WHO AM I?
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              I’m a Front-End Developer who loves turning ideas into intuitive, user-friendly web experiences while expanding my skills in system architecture and backend development. I bring strong problem-solving, rapid adaptability, and effective communication to every project, ensuring solutions are both efficient and high-quality. Beyond coding, I’m professionally experienced in photography and creative writing, and I’m curious about cybersecurity. My goal is to explore unique, powerful technologies and create things that truly inspire.
            </p>

            <div className="flex gap-4 pt-4">
              <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=mrahmanofficial04@gmail.com" target="_blank" rel="noopener noreferrer">
                  Work With Me
                </a>
              </Button>
              <Button asChild variant="outline" className="border-border hover:border-primary bg-transparent text-foreground hover:text-primary">
                <a href="#contact">Contact Me</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
