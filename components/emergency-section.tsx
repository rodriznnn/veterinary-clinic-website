import { Phone, AlertCircle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export function EmergencySection() {
  return (
    <section className="py-16 bg-primary">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-primary-foreground/20 flex items-center justify-center animate-pulse">
              <AlertCircle className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-serif font-semibold text-primary-foreground mb-2">
                Emergencias Veterinarias 24/7
              </h2>
              <p className="text-primary-foreground/80 max-w-xl">
                Nuestro equipo de especialistas está disponible las 24 horas para atender cualquier 
                emergencia. No estás solo, estamos aquí para cuidar a tu mascota.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex items-center gap-2 text-primary-foreground/90">
              <Clock className="w-5 h-5" />
              <span className="font-medium">Respuesta inmediata</span>
            </div>
            <a href="tel:+51999888777">
              <Button 
                size="lg" 
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-full px-8 h-14 text-base font-semibold shadow-lg"
              >
                <Phone className="w-5 h-5 mr-2" />
                +51 999 888 777
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
