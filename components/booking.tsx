"use client"

import { useState } from "react"
import { CheckCircle2 } from "lucide-react"

const serviceOptions = [
  "Silver Interior Basic",
  "Gold Interior",
  "Platinum (Interior + Exterior)",
  "Diamond (Interior + Exterior)",
  "Standard Wash",
  "Glow Wash",
  "Dog Hair Removal Add-on",
]

export function Booking() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="booking" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-primary">
            Book an Appointment
          </p>
          <h2 className="font-serif text-3xl text-foreground md:text-5xl text-balance">
            Request Your{" "}
            <span className="italic text-primary">Detail</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
            Fill out the form below and our team will be in touch within 24
            hours to confirm your appointment.
          </p>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center gap-4 rounded-lg border border-primary/30 bg-card p-12 text-center">
            <CheckCircle2 className="h-12 w-12 text-primary" />
            <h3 className="font-serif text-2xl text-foreground">
              Request Received
            </h3>
            <p className="text-muted-foreground">
              Thank you for choosing Autoglow Detailing Services. Our team will
              contact you shortly to confirm your appointment.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-4 rounded-sm border border-border px-6 py-2.5 text-sm uppercase tracking-wider text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Submit Another Request
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-lg border border-border bg-card p-8 md:p-10"
          >
            <div className="grid gap-6 md:grid-cols-2">
              {/* Full Name */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="fullName"
                  className="text-xs uppercase tracking-wider text-muted-foreground"
                >
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  className="rounded-sm border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                  placeholder="John Doe"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="text-xs uppercase tracking-wider text-muted-foreground"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="rounded-sm border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                  placeholder="john@example.com"
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="phone"
                  className="text-xs uppercase tracking-wider text-muted-foreground"
                >
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  className="rounded-sm border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                  placeholder="(555) 123-4567"
                />
              </div>

              {/* Vehicle Make */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="vehicleMake"
                  className="text-xs uppercase tracking-wider text-muted-foreground"
                >
                  Vehicle Make
                </label>
                <input
                  id="vehicleMake"
                  name="vehicleMake"
                  type="text"
                  required
                  className="rounded-sm border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                  placeholder="Toyota, Honda, BMW..."
                />
              </div>

              {/* Vehicle Model */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="vehicleModel"
                  className="text-xs uppercase tracking-wider text-muted-foreground"
                >
                  Vehicle Model
                </label>
                <input
                  id="vehicleModel"
                  name="vehicleModel"
                  type="text"
                  required
                  className="rounded-sm border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                  placeholder="Camry, Civic, 3 Series..."
                />
              </div>

              {/* Service Requested */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="service"
                  className="text-xs uppercase tracking-wider text-muted-foreground"
                >
                  Service Requested
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  className="rounded-sm border border-border bg-input px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none"
                >
                  <option value="">Select a service</option>
                  {serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Vehicle Type */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="vehicleType"
                  className="text-xs uppercase tracking-wider text-muted-foreground"
                >
                  Vehicle Type
                </label>
                <select
                  id="vehicleType"
                  name="vehicleType"
                  required
                  className="rounded-sm border border-border bg-input px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none"
                >
                  <option value="">Select type</option>
                  <option value="coupe">Coupe</option>
                  <option value="sedan">Sedan</option>
                  <option value="suv">SUV</option>
                  <option value="truck">Truck</option>
                </select>
              </div>

              {/* Preferred Date */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="preferredDate"
                  className="text-xs uppercase tracking-wider text-muted-foreground"
                >
                  Preferred Date
                </label>
                <input
                  id="preferredDate"
                  name="preferredDate"
                  type="date"
                  required
                  className="rounded-sm border border-border bg-input px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>

              {/* Additional Notes */}
              <div className="flex flex-col gap-2 md:col-span-2">
                <label
                  htmlFor="notes"
                  className="text-xs uppercase tracking-wider text-muted-foreground"
                >
                  Additional Notes
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={4}
                  className="rounded-sm border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                  placeholder="Tell us about your vehicle or any specific concerns..."
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-8 w-full rounded-sm bg-primary px-8 py-3.5 text-sm font-medium uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary/90"
            >
              Request Appointment
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
