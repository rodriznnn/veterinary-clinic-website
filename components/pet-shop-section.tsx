import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingBag } from "lucide-react"

const categories = [
  {
    name: "Alimentos Premium",
    image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=300&h=300&fit=crop",
    items: "+50 marcas"
  },
  {
    name: "Accesorios",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=300&h=300&fit=crop",
    items: "Collares, correas y más"
  },
  {
    name: "Juguetes",
    image: "https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=300&h=300&fit=crop",
    items: "Diversión garantizada"
  },
  {
    name: "Higiene",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=300&h=300&fit=crop",
    items: "Cuidado completo"
  }
]

export function PetShopSection() {
  return (
    <section id="petshop" className="py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-primary font-medium text-sm tracking-wider uppercase">Pet Shop</span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-2 mb-6 text-balance">
              Todo para el bienestar de tu mascota
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              En nuestro Pet Shop encontrarás productos cuidadosamente seleccionados para cada 
              necesidad de tu compañero. Desde alimentos premium hasta accesorios de las mejores 
              marcas, con la asesoría de nuestros especialistas.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3 text-foreground">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Alimentos para perros, gatos y mascotas exóticas
              </li>
              <li className="flex items-center gap-3 text-foreground">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Snacks y premios saludables
              </li>
              <li className="flex items-center gap-3 text-foreground">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Productos de higiene y cuidado
              </li>
              <li className="flex items-center gap-3 text-foreground">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Camas, transportadores y accesorios
              </li>
            </ul>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8">
              <ShoppingBag className="w-4 h-4 mr-2" />
              Visitar Pet Shop
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {categories.map((category) => (
              <Card 
                key={category.name} 
                className="group overflow-hidden rounded-2xl border-border hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="p-0">
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="font-semibold text-card text-lg">{category.name}</h3>
                      <p className="text-card/80 text-sm">{category.items}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
