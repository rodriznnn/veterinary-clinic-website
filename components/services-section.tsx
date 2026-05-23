import { 
  Stethoscope, 
  Syringe, 
  Scissors, 
  FlaskConical, 
  Heart, 
  Building2,
  Pill,
  Apple,
  AlertCircle,
  ShoppingBag
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: AlertCircle,
    title: "Emergencias 24/7",
    description: "Atención inmediata para situaciones críticas. Equipo de guardia disponible todos los días del año."
  },
  {
    icon: Stethoscope,
    title: "Consultas Veterinarias",
    description: "Evaluación integral de la salud de tu mascota con médicos especialistas certificados."
  },
  {
    icon: Syringe,
    title: "Vacunación",
    description: "Programa completo de inmunización con vacunas de alta calidad y certificación oficial."
  },
  {
    icon: Scissors,
    title: "Grooming",
    description: "Servicio de baño, corte y cuidado estético profesional para mantener a tu mascota radiante."
  },
  {
    icon: FlaskConical,
    title: "Laboratorio",
    description: "Análisis clínicos con resultados rápidos y precisos gracias a nuestro laboratorio propio."
  },
  {
    icon: Heart,
    title: "Medicina Preventiva",
    description: "Planes de salud personalizados para prevenir enfermedades y mantener el bienestar."
  },
  {
    icon: Building2,
    title: "Hospitalización",
    description: "Área de internamiento con monitoreo constante y cuidados intensivos especializados."
  },
  {
    icon: Pill,
    title: "Farmacia",
    description: "Medicamentos veterinarios de calidad con asesoría profesional para cada tratamiento."
  },
  {
    icon: Apple,
    title: "Nutrición",
    description: "Asesoría nutricional y alimentos premium para cada etapa de vida de tu mascota."
  },
  {
    icon: ShoppingBag,
    title: "Pet Shop",
    description: "Accesorios, juguetes y productos seleccionados para el cuidado y diversión de tu mascota."
  }
]

export function ServicesSection() {
  return (
    <section id="servicios" className="py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm tracking-wider uppercase">Nuestros Servicios</span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-2 mb-4 text-balance">
            Cuidado integral para tu compañero
          </h2>
          <p className="text-muted-foreground">
            Ofrecemos una amplia gama de servicios veterinarios con los más altos estándares de 
            calidad para garantizar la salud y felicidad de tu mascota.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {services.map((service) => (
            <Card 
              key={service.title} 
              className="group bg-card border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 rounded-2xl overflow-hidden"
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <service.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
