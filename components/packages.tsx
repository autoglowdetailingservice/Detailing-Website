"use client"

import { Check, Dog } from "lucide-react"
import { useState } from "react"

type VehicleType = "coupe" | "sedan" | "suv" | "truck"

const vehicleTypes: { key: VehicleType; label: string }[] = [
  { key: "coupe", label: "Coupes" },
  { key: "sedan", label: "Sedans" },
  { key: "suv", label: "SUVs" },
  { key: "truck", label: "Trucks" },
]

const packages = [
  {
    name: "Silver Interior",
    subtitle: "Basic Package",
    pricing: { coupe: "$60", sedan: "$70", suv: "$80", truck: "$100" },
    features: [
      "Windows cleaned inside & out",
      "Interior vacuum",
      "Dashboard, door panels, center console wipe down",
      "Light air blowout (cracks & crevices)",
    ],
    highlighted: false,
    type: "interior" as const,
  },
  {
    name: "Gold Interior",
    subtitle: "Deep Clean",
    pricing: { coupe: "$80+", sedan: "$100+", suv: "$115+", truck: "$150+" },
    features: [
      "Windows cleaned inside",
      "Interior vacuum",
      "Dashboard, door panels, center console wipe down",
      "Stain removal (drill brush + steamer)",
      "Vacuum extraction",
      "Full air blowout",
      "Seats shampooed and extracted",
    ],
    highlighted: true,
    type: "interior" as const,
  },
  {
    name: "Platinum",
    subtitle: "Interior + Exterior",
    pricing: {
      coupe: "$50-100",
      sedan: "$60-120",
      suv: "$70-180",
      truck: "$80-200",
    },
    features: [
      "Full vacuum & air blowout",
      "Door panels & console cleaned",
      "Seats cleaned / leather conditioned",
      "Steam cleaned & vacuum extraction",
      "Carpets shampooed & conditioned",
      "Inside windows cleaned",
      "Foam cannon + contact wash",
      "Tires & rims cleaned / tire shine",
      "Door jams cleaned",
      "All mirrors & windows cleaned",
      "Bug removal",
      "Bead maker (rain protection)",
    ],
    highlighted: false,
    type: "combo" as const,
  },
  {
    name: "Diamond",
    subtitle: "Interior + Exterior",
    pricing: {
      coupe: "$60-125",
      sedan: "$70-160",
      suv: "$90-210",
      truck: "$100-230",
    },
    features: [
      "Full vacuum & air blowout",
      "Door panels & console cleaned",
      "Seats cleaned / leather conditioned",
      "Steam cleaned & vacuum extraction",
      "Carpets shampooed & conditioned",
      "Inside windows cleaned",
      "Foam cannon + contact wash",
      "Tires & rims cleaned / tire shine",
      "Door jams cleaned",
      "All mirrors & windows cleaned",
      "Bug removal",
      "Bead maker (rain protection)",
      "3 month protective wax",
    ],
    highlighted: true,
    type: "combo" as const,
  },
  {
    name: "Standard Wash",
    subtitle: "Exterior Only",
    pricing: { coupe: "$35", sedan: "$45", suv: "$55", truck: "$65" },
    features: [
      "Foam cannon & hand washed",
      "Tires & wheels cleaned",
      "Tire shine",
      "Outside windows cleaned",
    ],
    highlighted: false,
    type: "exterior" as const,
  },
  {
    name: "Glow Wash",
    subtitle: "Premium Exterior",
    pricing: { coupe: "$50", sedan: "$70", suv: "$80", truck: "$100" },
    features: [
      "Foam cannon & hand washed",
      "Tires & wheels cleaned",
      "Tire shine",
      "Outside windows cleaned",
      "3 month protective wax",
    ],
    highlighted: false,
    type: "exterior" as const,
  },
]

const dogHairPricing = [
  { level: "Light", price: "+$15" },
  { level: "Moderate", price: "+$30" },
  { level: "Heavy", price: "+$50" },
]

export function Packages() {
  const [vehicleType, setVehicleType] = useState<VehicleType>("sedan")

  return (
    <section id="packages" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-primary">
            Pricing
          </p>
          <h2 className="font-serif text-3xl text-foreground md:text-5xl text-balance">
            Service{" "}
            <span className="italic text-primary">Packages</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
            High-quality mobile detailing brought right to your driveway. Select
            your vehicle type to see pricing.
          </p>
        </div>

        {/* Vehicle Type Selector */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-2">
          {vehicleTypes.map((vt) => (
            <button
              key={vt.key}
              onClick={() => setVehicleType(vt.key)}
              className={`rounded-sm px-5 py-2.5 text-xs font-medium uppercase tracking-wider transition-all ${
                vehicleType === vt.key
                  ? "bg-primary text-primary-foreground"
                  : "border border-border text-muted-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {vt.label}
            </button>
          ))}
        </div>

        {/* Interior Packages */}
        <div className="mb-8">
          <h3 className="mb-6 text-center font-serif text-xl text-foreground md:text-2xl">
            Interior Packages
          </h3>
          <div className="grid gap-6 md:grid-cols-2">
            {packages
              .filter((pkg) => pkg.type === "interior")
              .map((pkg) => (
                <PackageCard
                  key={pkg.name}
                  pkg={pkg}
                  vehicleType={vehicleType}
                />
              ))}
          </div>
        </div>

        {/* Exterior Packages */}
        <div className="mb-8">
          <h3 className="mb-6 text-center font-serif text-xl text-foreground md:text-2xl">
            Exterior Washes
          </h3>
          <div className="grid gap-6 md:grid-cols-2">
            {packages
              .filter((pkg) => pkg.type === "exterior")
              .map((pkg) => (
                <PackageCard
                  key={pkg.name}
                  pkg={pkg}
                  vehicleType={vehicleType}
                />
              ))}
          </div>
        </div>

        {/* Combo Packages */}
        <div className="mb-12">
          <h3 className="mb-6 text-center font-serif text-xl text-foreground md:text-2xl">
            Full Detail Packages
          </h3>
          <div className="grid gap-6 md:grid-cols-2">
            {packages
              .filter((pkg) => pkg.type === "combo")
              .map((pkg) => (
                <PackageCard
                  key={pkg.name}
                  pkg={pkg}
                  vehicleType={vehicleType}
                />
              ))}
          </div>
        </div>

        {/* Dog Hair Add-on */}
        <div className="rounded-lg border border-border bg-card p-8">
          <div className="flex flex-col items-center gap-4 text-center md:flex-row md:text-left">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-secondary">
              <Dog className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <h4 className="font-serif text-lg text-foreground">
                Dog Hair Removal Add-on
              </h4>
              <p className="mt-1 text-sm text-muted-foreground">
                Pet hair removal charges are based on severity and time required.
                We&apos;ll give you an upfront quote before starting.
              </p>
            </div>
            <div className="flex gap-4">
              {dogHairPricing.map((tier) => (
                <div key={tier.level} className="text-center">
                  <p className="font-serif text-lg text-primary">
                    {tier.price}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    {tier.level}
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

function PackageCard({
  pkg,
  vehicleType,
}: {
  pkg: (typeof packages)[number]
  vehicleType: VehicleType
}) {
  return (
    <div
      className={`relative flex flex-col rounded-lg border p-8 transition-all duration-300 ${
        pkg.highlighted
          ? "border-primary bg-card shadow-lg shadow-primary/5"
          : "border-border bg-card hover:border-primary/30"
      }`}
    >
      {/* Badge */}
      <span
        className={`mb-4 text-[10px] font-medium uppercase tracking-[0.3em] ${
          pkg.highlighted ? "text-primary" : "text-muted-foreground"
        }`}
      >
        {pkg.subtitle}
      </span>

      {/* Title */}
      <h3 className="font-serif text-2xl text-foreground">{pkg.name}</h3>

      {/* Price */}
      <div className="mt-3 mb-6">
        <span className="text-xs text-muted-foreground">Starting at</span>
        <p className="font-serif text-3xl text-foreground">
          {pkg.pricing[vehicleType]}
        </p>
      </div>

      {/* Divider */}
      <div className="mb-6 h-px bg-border" />

      {/* Features */}
      <ul className="mb-8 flex flex-1 flex-col gap-2.5">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary" />
            <span className="text-sm leading-relaxed text-muted-foreground">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="#booking"
        className={`block rounded-sm py-3 text-center text-sm font-medium uppercase tracking-wider transition-all ${
          pkg.highlighted
            ? "bg-primary text-primary-foreground hover:bg-primary/90"
            : "border border-border text-foreground hover:border-primary hover:text-primary"
        }`}
      >
        Book Now
      </a>
    </div>
  )
}
