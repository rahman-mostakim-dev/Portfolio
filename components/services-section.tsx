import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Code, Database, Layout, Server, Sparkles, Terminal, Globe, Cpu } from "lucide-react"

const skills = [
  {
    icon: Code,
    title: "Frontend Development",
    description: "Expertise in React, Next.js, and modern CSS frameworks like Tailwind to build responsive user interfaces.",
  },
  {
    icon: Server,
    title: "Backend Integration",
    description: "Proficient in Node.js, Express, and connecting frontends to robust API services and databases.",
  },
  {
    icon: Layout,
    title: "UI/UX Design",
    description: "Creating intuitive designs with Figma and translating them into pixel-perfect code experiences.",
  },
  {
    icon: Database,
    title: "Database Management",
    description: "Experience with SQL and NoSQL databases like PostgreSQL and MongoDB for efficient data storage.",
  },
  {
    icon: Terminal,
    title: "Version Control",
    description: "Strong command of Git and GitHub for collaborative development and efficient code management.",
  },
  {
    icon: Sparkles,
    title: "Performance Optimization",
    description: "Optimizing web applications for speed, accessibility, and SEO to ensure maximum reach and retention.",
  },
  {
    icon: Globe,
    title: "API Development",
    description: "Building and consuming RESTful and GraphQL APIs to enable seamless data exchange between systems.",
  },
  {
    icon: Cpu,
    title: "System Architecture",
    description: "Designing scalable and maintainable system architectures for complex web applications.",
  },
]

export function ServicesSection() {
  return (
    <section id="skills" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">My Skills</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            A comprehensive toolkit of technologies and methodologies I use to bring digital products to life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <Card
              key={skill.title}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 group hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5"
            >
              <CardHeader className="space-y-4">
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <skill.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <CardTitle className="text-xl">{skill.title}</CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {skill.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
