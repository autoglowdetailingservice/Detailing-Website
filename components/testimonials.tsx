"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

const testimonials = [
  {
    name: "Michael R.",
    car: "Porsche 911 GT3",
    quote:
      "He treated my Porsche like it was his own. The paint looks better than when I bought it. Absolutely world-class attention to detail.",
    rating: 5,
  },
  {
    name: "Sarah L.",
    car: "Lamborghini Huracan",
    quote:
      "I've tried several detailers, but Autoglow is in a completely different league. My Huracan has never looked this clean inside and out.",
    rating: 5,
  },
  {
    name: "David K.",
    car: "Rolls-Royce Ghost",
    quote:
      "The interior restoration was impeccable. Every stitch, every surface was treated with the utmost care. My Ghost has never looked this good.",
    rating: 5,
  },
  {
    name: "James T.",
    car: "Ferrari F8 Tributo",
    quote:
      "After the full detail, my F8 looks like it just left the showroom. The team's attention to every surface is unmatched.",
    rating: 5,
  },
]

export function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () =>
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1))
  const next = () =>
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1))

  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-primary">
            Testimonials
          </p>
          <h2 className="font-serif text-3xl text-foreground md:text-5xl text-balance">
            What Our{" "}
            <span className="italic text-primary">Clients</span> Say
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className="relative">
          <div className="rounded-lg border border-border bg-card p-8 text-center md:p-12">
            {/* Stars */}
            <div className="mb-6 flex items-center justify-center gap-1">
              {Array.from({ length: testimonials[current].rating }).map(
                (_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-primary text-primary"
                  />
                )
              )}
            </div>

            {/* Quote */}
            <blockquote className="font-serif text-xl leading-relaxed text-foreground md:text-2xl">
              &ldquo;{testimonials[current].quote}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="mt-8">
              <p className="text-sm font-medium text-foreground">
                {testimonials[current].name}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                {testimonials[current].car}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === current
                      ? "w-6 bg-primary"
                      : "w-1.5 bg-border hover:bg-muted-foreground"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
