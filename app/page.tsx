import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { EmergencySection } from "@/components/emergency-section"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { WhyChooseUsSection } from "@/components/why-choose-us-section"
import { PetShopSection } from "@/components/pet-shop-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { GallerySection } from "@/components/gallery-section"
import { FaqSection } from "@/components/faq-section"
import { ContactSection } from "@/components/contact-section"
import { MapSection } from "@/components/map-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <EmergencySection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <PetShopSection />
      <TestimonialsSection />
      <GallerySection />
      <FaqSection />
      <ContactSection />
      <MapSection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
