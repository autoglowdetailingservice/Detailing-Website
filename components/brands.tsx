const brands = [
  "Ferrari",
  "Lamborghini",
  "Porsche",
  "Rolls-Royce",
  "Bentley",
  "McLaren",
  "Aston Martin",
  "Mercedes-AMG",
]

export function Brands() {
  return (
    <section className="bg-background py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-primary">
            Trusted By Owners Of
          </p>
          <h2 className="font-serif text-3xl text-foreground md:text-4xl text-balance">
            Luxury Vehicle{" "}
            <span className="italic text-primary">Specialists</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
            We specialize in exotic cars, luxury sedans, supercars, and
            collector vehicles. Your prized vehicle is in expert hands.
          </p>
        </div>

        {/* Brand Badges */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-6 lg:gap-10">
          {brands.map((brand) => (
            <div
              key={brand}
              className="flex items-center justify-center rounded-sm border border-border bg-card px-6 py-3 transition-colors hover:border-primary/40"
            >
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
