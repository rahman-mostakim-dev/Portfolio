import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const projects = [
  { id: 1, title: "E-Commerce Platform", image: "modern e-commerce website", highlight: false },
  { id: 2, title: "Mobile Banking App", image: "mobile banking app ui", highlight: true },
  { id: 3, title: "Corporate Website", image: "corporate business website", highlight: false },
  { id: 4, title: "Social Media Dashboard", image: "social media analytics dashboard", highlight: false },
  { id: 5, title: "Restaurant Website", image: "restaurant menu website", highlight: false },
  { id: 6, title: "Fitness App", image: "fitness tracking app", highlight: false },
]

export function PortfolioSection() {
  return (
    <section id="portfolio" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Our Portfolio</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Explore our latest projects and see how we transform ideas into reality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projects.map((project) => (
            <Card
              key={project.id}
              className={`group relative overflow-hidden border-2 ${
                project.highlight ? "border-primary" : "border-border hover:border-primary"
              } transition-all duration-300 rounded-xl bg-card`}
            >
              <div className="aspect-4/3 overflow-hidden">
                <img
                  src={`/placeholder.svg?height=400&width=600&text=${encodeURIComponent(project.title)}`}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-background/95 via-background/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-xl font-bold text-foreground transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{project.title}</h3>
                <p className="text-primary font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">View Project</p>
              </div>
            </Card>
          ))}
        </div>
        
        <div className="flex justify-center">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300">
                View All Projects
            </Button>
        </div>
      </div>
    </section>
  )
}
