"use client"

import { Card } from "@/components/ui/card"
import { useState } from "react"

const testimonials = [
  {
    quote:
      "Working with this developer was an absolute pleasure. The attention to detail and professionalism exceeded all expectations. Highly recommended!",
    name: "Sarah Johnson",
    role: "CEO, Tech Startup",
    avatar: "professional woman portrait",
  },
  {
    quote:
      "Exceptional work quality and timely delivery. The project was completed beyond our expectations and the communication throughout was excellent.",
    name: "Michael Chen",
    role: "Product Manager",
    avatar: "professional man portrait",
  },
  {
    quote:
      "A true professional with amazing technical skills. The website they built for us has significantly improved our online presence and user engagement.",
    name: "Emily Rodriguez",
    role: "Marketing Director",
    avatar: "professional woman portrait",
  },
]

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)

  return (
    <section id="testimonials" className="py-24 bg-background relative overflow-hidden">
        {/* Background Decorative Elements */}
       <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
           <div className="absolute top-20 right-20 w-64 h-64 bg-primary rounded-full blur-[100px]" />
           <div className="absolute bottom-20 left-20 w-72 h-72 bg-blue-600 rounded-full blur-[120px]" />
       </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-balance">Client Testimonials</h2>
          
          <Card className="bg-card/50 backdrop-blur-sm border-border p-8 md:p-12 shadow-2xl relative">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-full text-primary-foreground">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z"></path></svg>
                </div>
            </div>
            
            <blockquote className="text-xl md:text-2xl text-foreground font-medium mb-8 leading-relaxed text-balance pt-6">
              "{testimonials[current].quote}"
            </blockquote>
            <div className="flex flex-col items-center gap-4">
                <img
                src={`/placeholder.svg?height=120&width=120&text=${encodeURIComponent(testimonials[current].name)}`}
                alt={testimonials[current].name}
                className="w-16 h-16 rounded-full object-cover border-2 border-primary"
                />
                <div>
                    <div className="text-foreground font-bold text-lg">{testimonials[current].name}</div>
                    <div className="text-primary text-sm font-medium">{testimonials[current].role}</div>
                </div>
            </div>
          </Card>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-2 rounded-full transition-all duration-300 ${index === current ? "bg-primary w-8" : "bg-muted w-2 hover:bg-primary/50"}`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
