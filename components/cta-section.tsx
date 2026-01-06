import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section
      id="contact"
      className="py-32 relative overflow-hidden"
      style={{
        backgroundImage: "url('/modern-workspace-background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-background/90" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            I'm Available for Freelancing
          </h2>
          <p className="text-lg text-muted-foreground mb-8 text-pretty">
            Let's collaborate on your next project and create something amazing together.
          </p>
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=mrahmanofficial04@gmail.com" target="_blank" rel="noopener noreferrer">
              Work With Me
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
