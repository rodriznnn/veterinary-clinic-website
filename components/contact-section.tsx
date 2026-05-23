import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactSection() {
  return (
    <section id="contacto" className="py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <span className="text-primary font-medium text-sm tracking-wider uppercase">Contacto</span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-2 mb-6 text-balance">
              Estamos aquí para ayudarte
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              ¿Tienes alguna pregunta o necesitas agendar una cita? Contáctanos por cualquiera de 
              nuestros canales. Estaremos encantados de atenderte.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Dirección</h4>
                  <p className="text-muted-foreground">Av. Larco 1234, Miraflores<br />Lima, Perú</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Teléfono</h4>
                  <p className="text-muted-foreground">+51 999 888 777<br />+51 (01) 234 5678</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Email</h4>
                  <p className="text-muted-foreground">contacto@centurypet.pe<br />emergencias@centurypet.pe</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Horarios</h4>
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">Emergencias:</span> 24/7<br />
                    <span className="font-medium text-foreground">Consultas:</span> Lun - Sáb: 8am - 8pm<br />
                    <span className="font-medium text-foreground">Domingos:</span> 9am - 2pm
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-foreground/5 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-foreground/5 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="bg-card rounded-3xl p-8 shadow-lg border border-border">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
              Envíanos un mensaje
            </h3>
            <form className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Nombre
                  </label>
                  <Input
                    id="name"
                    placeholder="Tu nombre"
                    className="rounded-xl h-12 bg-muted/50 border-border"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Teléfono
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+51 999 888 777"
                    className="rounded-xl h-12 bg-muted/50 border-border"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  className="rounded-xl h-12 bg-muted/50 border-border"
                />
              </div>
              <div>
                <label htmlFor="pet" className="block text-sm font-medium text-foreground mb-2">
                  Nombre de tu mascota
                </label>
                <Input
                  id="pet"
                  placeholder="¿Cómo se llama tu mascota?"
                  className="rounded-xl h-12 bg-muted/50 border-border"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Mensaje
                </label>
                <Textarea
                  id="message"
                  placeholder="¿En qué podemos ayudarte?"
                  rows={4}
                  className="rounded-xl bg-muted/50 border-border resize-none"
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full h-12 text-base"
              >
                Enviar mensaje
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
