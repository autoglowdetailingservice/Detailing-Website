import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Gallery } from "@/components/gallery"
import { Packages } from "@/components/packages"
import { Testimonials } from "@/components/testimonials"
import { About } from "@/components/about"
import { Brands } from "@/components/brands"
import { Booking } from "@/components/booking"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { FloatingCTA } from "@/components/floating-cta"

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <Services />
      <Gallery />
      <Packages />
      <Testimonials />
      <About />
      <Brands />
      <Booking />
      <Contact />
      <Footer />
      <FloatingCTA />
    </main>
  )
}
