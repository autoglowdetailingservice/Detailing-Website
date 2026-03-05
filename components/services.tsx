import Image from "next/image"

const services = [
  {
    title: "Interior Detailing",
    image: "/images/interior-detail.jpg",
    description:
      "From basic wipe-downs to full deep cleans with steam and extraction. We shampoo seats, remove stains, and condition leather to restore your cabin.",
    features: ["Steam Cleaning", "Stain Removal", "Leather Conditioning", "Vacuum Extraction"],
  },
  {
    title: "Exterior Washes",
    image: "/images/exterior-detail.jpg",
    description:
      "Foam cannon hand washes with tire shine, wheel cleaning, and window detailing. Upgrade to our Glow Wash for 3-month protective wax.",
    features: ["Foam Cannon", "Hand Wash", "Tire Shine", "Protective Wax"],
  },
  {
    title: "Full Detail Packages",
    image: "/images/paint-correction.jpg",
    description:
      "Our Platinum and Diamond packages combine complete interior and exterior detailing with rain protection and optional 3-month wax coating.",
    features: ["Interior + Exterior", "Rain Protection", "Bug Removal", "Door Jams Cleaned"],
  },
  {
    title: "Add-on Services",
    image: "/images/exterior-detail.jpg",
    description:
      "Pet hair removal add-on priced by severity. We also offer custom quotes for specialty needs. We come to you - no need to leave your home.",
    features: ["Dog Hair Removal", "Mobile Service", "Custom Quotes", "At Your Location"],
  },
]

export function Services() {
  return (
    <section id="services" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-primary">
            Our Services
          </p>
          <h2 className="font-serif text-3xl text-foreground md:text-5xl text-balance">
            Meticulous Care for{" "}
            <span className="italic text-primary">Every Detail</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
            We bring high-quality car care right to your driveway. Every
            service is performed with premium products and meticulous attention.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative overflow-hidden rounded-lg border border-border bg-card transition-all duration-500 hover:border-primary/30"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden md:h-64">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              </div>

              {/* Content */}
              <div className="relative px-6 pb-6 pt-4">
                <h3 className="font-serif text-xl text-foreground md:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>

                {/* Feature Tags */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-sm bg-secondary px-3 py-1 text-[11px] uppercase tracking-wider text-muted-foreground"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
