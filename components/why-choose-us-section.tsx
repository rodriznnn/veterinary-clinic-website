import { Check } from "lucide-react"

const reasons = [
  {
    number: "01",
    title: "Atención de Emergencia 24/7",
    description: "Somos una de las pocas clínicas en Lima con atención de emergencias las 24 horas, los 365 días del año. Tu mascota nunca estará sola."
  },
  {
    number: "02",
    title: "Equipamiento de Última Generación",
    description: "Contamos con rayos X digital, ecografía, laboratorio propio y quirófano completamente equipado para cualquier procedimiento."
  },
  {
    number: "03",
    title: "Equipo Multidisciplinario",
    description: "Médicos veterinarios especializados en diferentes áreas trabajando en conjunto para ofrecer un diagnóstico y tratamiento integral."
  },
  {
    number: "04",
    title: "Ubicación Estratégica",
    description: "En el corazón de Miraflores, con fácil acceso desde San Isidro, Barranco y Surco. Estacionamiento disponible para tu comodidad."
  }
]

const features = [
  "Laboratorio con resultados en el día",
  "Farmacia veterinaria completa",
  "Sistema de citas online",
  "Recordatorios de vacunas",
  "Historia clínica digital",
  "Seguimiento post-consulta"
]

export function WhyChooseUsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <span className="text-primary font-medium text-sm tracking-wider uppercase">¿Por qué elegirnos?</span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-2 mb-8 text-balance">
              La confianza de miles de familias nos respalda
            </h2>

            <div className="space-y-6">
              {reasons.map((reason) => (
                <div key={reason.number} className="flex gap-4">
                  <span className="text-3xl font-serif font-bold text-primary/20">{reason.number}</span>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{reason.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-muted/50 rounded-3xl p-8 lg:p-12">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
              Todo lo que necesitas en un solo lugar
            </h3>
            <p className="text-muted-foreground mb-8">
              Hemos diseñado cada aspecto de nuestra clínica pensando en la comodidad de tu mascota y la tuya.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-sm text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-card rounded-2xl border border-border">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center text-xs">🐕</div>
                  <div className="w-10 h-10 rounded-full bg-accent/20 border-2 border-card flex items-center justify-center text-xs">🐈</div>
                  <div className="w-10 h-10 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center text-xs">🐰</div>
                </div>
                <div>
                  <p className="font-semibold text-foreground">+10,000 mascotas felices</p>
                  <p className="text-xs text-muted-foreground">y familias que confían en nosotros</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
