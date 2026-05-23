export function MapSection() {
  return (
    <section className="bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h3 className="font-serif text-2xl font-semibold text-foreground mb-2">
            Encuéntranos
          </h3>
          <p className="text-muted-foreground">
            Av. Larco 1234, Miraflores, Lima
          </p>
        </div>
      </div>
      <div className="w-full h-96 bg-muted">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.0507694374566!2d-77.03058108561746!3d-12.119176146201066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c83b9a3f72c7%3A0x8c8c8c8c8c8c8c8c!2sAv.%20Jos%C3%A9%20Larco%2C%20Miraflores%2015074!5e0!3m2!1ses!2spe!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Ubicación de Century Pet Clínica Veterinaria"
        />
      </div>
    </section>
  )
}
