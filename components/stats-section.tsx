import { Card } from "@/components/ui/card"

const stats = [
  { number: "50+", label: "Clients" },
  { number: "88", label: "Projects" },
  { number: "30", label: "Awards" },
  { number: "06", label: "Years Experience" },
]

export function StatsSection() {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card 
              key={stat.label} 
              className={`border-border p-8 text-center transition-transform hover:scale-105 duration-300 ${
                index === 1 
                  ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20" 
                  : "bg-card hover:border-primary/50"
              }`}
            >
              <div className={`text-4xl md:text-5xl font-bold mb-2 ${index === 1 ? "text-primary-foreground" : "text-primary"}`}>
                {stat.number}
              </div>
              <div className={`text-sm md:text-base font-medium ${index === 1 ? "text-primary-foreground/90" : "text-muted-foreground"}`}>
                {stat.label}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
