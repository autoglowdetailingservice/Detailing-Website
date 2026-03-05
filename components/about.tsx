import Image from "next/image"

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "3,000+", label: "Vehicles Detailed" },
  { value: "500+", label: "Happy Clients" },
  { value: "100%", label: "Client Satisfaction" },
]

export function About() {
  return (
    <section id="about" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
              <Image
                src="/images/about-founder.jpg"
                alt="Founder of Autoglow Detailing Services"
                fill
                className="object-cover"
              />
            </div>
            {/* Accent border */}
            <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-lg border border-primary/20" />
          </div>

          {/* Content */}
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-primary">
              About Us
            </p>
            <h2 className="font-serif text-3xl text-foreground md:text-5xl text-balance">
              A Passion for{" "}
              <span className="italic text-primary">Perfection</span>
            </h2>
            <div className="mt-6 flex flex-col gap-4 text-muted-foreground leading-relaxed">
              <p>
                At Autoglow Detailing Services, we bring high-quality car care
                right to your driveway. No need to drop off your vehicle or wait
                at a shop - our fully equipped mobile team comes to you with
                premium products and professional-grade equipment.
              </p>
              <p>
                From basic interior wipe-downs and exterior hand washes to full
                deep cleans with steam extraction and protective coatings, we
                handle it all on-site. We take pride in giving every vehicle the
                attention it deserves, whether it&apos;s a daily commuter or
                your weekend ride.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-3xl text-primary">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
