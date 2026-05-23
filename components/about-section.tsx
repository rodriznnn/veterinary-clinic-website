import { Heart, Users, Award, Shield } from "lucide-react"

export function AboutSection() {
  return (
    <section id="nosotros" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=300&h=400&fit=crop"
                    alt="Veterinario examinando mascota"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=300&h=250&fit=crop"
                    alt="Perros felices"
                    className="w-full h-40 object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&h=250&fit=crop"
                    alt="Gato recibiendo cuidados"
                    className="w-full h-40 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=300&h=400&fit=crop"
                    alt="Equipo veterinario profesional"
                    className="w-full h-48 object-cover"
                  />
                </div>
              </div>
            </div>
            
            {/* Experience badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground rounded-2xl px-8 py-4 shadow-xl">
              <p className="text-center">
                <span className="block text-3xl font-bold">+15</span>
                <span className="text-sm opacity-90">años de experiencia</span>
              </p>
            </div>
          </div>

          <div>
            <span className="text-primary font-medium text-sm tracking-wider uppercase">Sobre Nosotros</span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-2 mb-6 text-balance">
              Pasión por el bienestar animal desde 2009
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Century Pet nació de la visión de crear un espacio donde cada mascota reciba el mismo 
              nivel de atención y cariño que le daríamos a nuestra propia familia. Somos un equipo 
              de médicos veterinarios altamente capacitados, comprometidos con la excelencia médica 
              y el trato humano.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Contamos con equipos de última generación, laboratorio propio y un equipo 
              multidisciplinario disponible las 24 horas para garantizar que tu compañero esté 
              siempre en las mejores manos.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Heart className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Trato Humano</h4>
                  <p className="text-sm text-muted-foreground">Cuidamos con amor y dedicación</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Equipo Experto</h4>
                  <p className="text-sm text-muted-foreground">Especialistas certificados</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Calidad Premium</h4>
                  <p className="text-sm text-muted-foreground">Equipos de última generación</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Confianza Total</h4>
                  <p className="text-sm text-muted-foreground">Transparencia en todo momento</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
