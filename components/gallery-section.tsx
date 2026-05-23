const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1629740067905-bd3f515aa739?w=600&h=400&fit=crop",
    alt: "Interior de la clínica veterinaria"
  },
  {
    src: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=400&h=400&fit=crop",
    alt: "Veterinario examinando perro"
  },
  {
    src: "https://images.unsplash.com/photo-1596272875729-ed2ff7d6d9c5?w=400&h=400&fit=crop",
    alt: "Sala de espera moderna"
  },
  {
    src: "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=600&h=400&fit=crop",
    alt: "Perro recibiendo tratamiento"
  },
  {
    src: "https://images.unsplash.com/photo-1606567595334-d39972c85dfd?w=400&h=300&fit=crop",
    alt: "Gato en consulta veterinaria"
  },
  {
    src: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop",
    alt: "Golden retriever feliz"
  }
]

export function GallerySection() {
  return (
    <section className="py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm tracking-wider uppercase">Galería</span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-2 mb-4 text-balance">
            Conoce nuestras instalaciones
          </h2>
          <p className="text-muted-foreground">
            Un espacio diseñado pensando en la comodidad y bienestar de tu mascota.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="col-span-2 row-span-2 rounded-2xl overflow-hidden">
            <img
              src={galleryImages[0].src}
              alt={galleryImages[0].alt}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          {galleryImages.slice(1).map((image, index) => (
            <div key={index} className="rounded-2xl overflow-hidden aspect-square">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
