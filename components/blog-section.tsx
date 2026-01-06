import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "lucide-react"

const posts = [
  {
    title: "10 Best Practices for Modern Web Development",
    date: "March 15, 2024",
    image: "web development code on screen",
  },
  {
    title: "The Future of UI/UX Design in 2024",
    date: "March 10, 2024",
    image: "ui ux design wireframes",
  },
  {
    title: "Building Responsive Websites with Tailwind CSS",
    date: "March 5, 2024",
    image: "responsive website design",
  },
]

export function BlogSection() {
  return (
    <section id="blog" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Latest Blog</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Insights, tutorials, and thoughts on web development and design.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Card
              key={post.title}
              className="bg-card border-border hover:border-primary transition-all duration-300 group overflow-hidden"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={`/.jpg?height=300&width=500&query=${post.image}`}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex items-center gap-2 text-primary text-sm mb-2">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">{post.title}</CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
