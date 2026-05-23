"use client"

import { useState } from "react"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    name: "María García",
    pet: "Dueña de Max (Golden Retriever)",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    rating: 5,
    text: "Llevé a Max de emergencia a las 2am y la atención fue excepcional. El equipo fue súper profesional y cariñoso. Max se recuperó completamente gracias a ellos. ¡Eternamente agradecida!"
  },
  {
    name: "Carlos Mendoza",
    pet: "Dueño de Luna (Gata Persa)",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    rating: 5,
    text: "La Dra. Fernández es increíble con Luna. Siempre nos explica todo con paciencia y se nota que ama lo que hace. El mejor lugar para cuidar a nuestras mascotas en Lima."
  },
  {
    name: "Ana Lucía Torres",
    pet: "Dueña de Rocky y Coco",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    rating: 5,
    text: "Tengo dos perros y en Century Pet siempre nos tratan como familia. Las instalaciones son impecables, el personal muy amable y los precios son justos. Totalmente recomendado."
  },
  {
    name: "Roberto Sánchez",
    pet: "Dueño de Pelusa (Caniche)",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    rating: 5,
    text: "El servicio de grooming es espectacular. Pelusa siempre sale hermosa y muy tranquila. Se nota que la tratan con mucho cariño. Los mejores de Miraflores sin duda."
  }
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonios" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm tracking-wider uppercase">Testimonios</span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-2 mb-4 text-balance">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-muted-foreground">
            La satisfacción de las familias que confían en nosotros es nuestro mayor orgullo.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-muted/30 rounded-3xl p-8 md:p-12">
            <Quote className="absolute top-8 left-8 w-12 h-12 text-primary/10" />
            
            <div className="text-center">
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              
              <p className="text-lg md:text-xl text-foreground leading-relaxed mb-8 italic">
                {`"${testimonials[currentIndex].text}"`}
              </p>
              
              <div className="flex items-center justify-center gap-4">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div className="text-left">
                  <p className="font-semibold text-foreground">{testimonials[currentIndex].name}</p>
                  <p className="text-sm text-muted-foreground">{testimonials[currentIndex].pet}</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-3 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prev}
                className="rounded-full"
                aria-label="Testimonio anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={next}
                className="rounded-full"
                aria-label="Siguiente testimonio"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? "bg-primary w-6" : "bg-primary/20"
                  }`}
                  aria-label={`Ir al testimonio ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
