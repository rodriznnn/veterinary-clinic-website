"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "¿Atienden emergencias las 24 horas?",
    answer: "Sí, estamos disponibles las 24 horas del día, los 365 días del año. Contamos con un equipo de médicos veterinarios de guardia permanente para atender cualquier emergencia que tu mascota pueda tener."
  },
  {
    question: "¿Necesito hacer cita para una consulta?",
    answer: "Recomendamos agendar una cita para garantizar una atención sin esperas. Sin embargo, también aceptamos pacientes sin cita previa según disponibilidad. Las emergencias siempre se atienden de manera inmediata."
  },
  {
    question: "¿Qué métodos de pago aceptan?",
    answer: "Aceptamos efectivo, todas las tarjetas de crédito y débito (Visa, Mastercard, American Express), transferencias bancarias, Yape y Plin. También ofrecemos opciones de financiamiento para tratamientos mayores."
  },
  {
    question: "¿Tienen estacionamiento?",
    answer: "Sí, contamos con estacionamiento gratuito para nuestros clientes en las instalaciones de la clínica. El estacionamiento está disponible las 24 horas."
  },
  {
    question: "¿Atienden mascotas exóticas?",
    answer: "Sí, además de perros y gatos, atendemos conejos, hamsters, conejillos de indias y aves. Te recomendamos llamar previamente para confirmar la disponibilidad del especialista en mascotas exóticas."
  },
  {
    question: "¿Cómo funciona el servicio de hospitalización?",
    answer: "Nuestra área de hospitalización cuenta con monitoreo las 24 horas, cuidados de enfermería constantes y supervisión médica permanente. Los familiares pueden visitar a sus mascotas en horarios coordinados y reciben reportes diarios de evolución."
  },
  {
    question: "¿Realizan cirugías?",
    answer: "Sí, contamos con quirófano equipado con tecnología de última generación para realizar desde procedimientos menores hasta cirugías complejas. Todas las cirugías incluyen monitoreo anestésico completo."
  },
  {
    question: "¿Ofrecen planes de salud o paquetes?",
    answer: "Sí, tenemos planes de salud preventiva que incluyen consultas, vacunas, desparasitaciones y descuentos especiales. Consulta con nuestro equipo para encontrar el plan que mejor se adapte a las necesidades de tu mascota."
  }
]

export function FaqSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-primary font-medium text-sm tracking-wider uppercase">FAQ</span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-2 mb-4 text-balance">
              Preguntas frecuentes
            </h2>
            <p className="text-muted-foreground">
              Resolvemos tus dudas más comunes sobre nuestros servicios.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-muted/30 rounded-2xl px-6 border-none"
              >
                <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
