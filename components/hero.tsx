import Image from "next/image"
import { Shield, Award, Sparkles, Car } from "lucide-react"

const badges = [
  { icon: Car, label: "Mobile Service" },
  { icon: Sparkles, label: "Premium Products" },
  { icon: Shield, label: "Fully Insured" },
  { icon: Award, label: "5-Star Rated" },
]

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-car.jpg"
          alt="Luxury car being professionally detailed"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 py-32 text-center lg:px-8">
        <p className="mb-6 text-xs font-medium uppercase tracking-[0.4em] text-primary">
          Mobile Detailing Services
        </p>

        <h1 className="font-serif text-4xl leading-tight text-foreground md:text-6xl lg:text-7xl text-balance">
          High-Quality Car Care Right to{" "}
          <span className="italic text-primary">Your Driveway</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          At Auto Glow Services, we bring premium mobile detailing straight to
          you. From interior deep cleans to full exterior washes and protective
          coatings.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#booking"
            className="rounded-sm bg-primary px-8 py-3.5 text-sm font-medium uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary/90"
          >
            Book Your Detail
          </a>
          <a
            href="#services"
            className="rounded-sm border border-border px-8 py-3.5 text-sm font-medium uppercase tracking-wider text-foreground transition-all hover:border-primary hover:text-primary"
          >
            View Services
          </a>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 lg:gap-12">
          {badges.map((badge) => (
            <div
              key={badge.label}
              className="flex items-center gap-2.5 text-muted-foreground"
            >
              <badge.icon className="h-4 w-4 text-primary" />
              <span className="text-xs uppercase tracking-widest">
                {badge.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Scroll
          </span>
          <div className="h-8 w-px bg-primary/40" />
        </div>
      </div>
    </section>
  )
}
