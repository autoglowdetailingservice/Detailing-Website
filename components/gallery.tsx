"use client"

import { useState, useRef, useCallback } from "react"
import Image from "next/image"

const galleryItems = [
  {
    before: "/images/gallery-before-1.jpg",
    after: "/images/gallery-after-1.jpg",
    car: "Ferrari 488",
    service: "Diamond Full Detail",
  },
  {
    before: "/images/gallery-before-2.jpg",
    after: "/images/gallery-after-2.jpg",
    car: "Porsche 911",
    service: "Platinum Interior + Exterior",
  },
]

function BeforeAfterSlider({
  before,
  after,
  car,
  service,
}: {
  before: string
  after: string
  car: string
  service: string
}) {
  const [sliderPos, setSliderPos] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPos(percentage)
  }, [])

  const handleMouseDown = useCallback(() => {
    isDragging.current = true
  }, [])

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (isDragging.current) updatePosition(e.clientX)
    },
    [updatePosition]
  )

  const handleMouseUp = useCallback(() => {
    isDragging.current = false
  }, [])

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      updatePosition(e.touches[0].clientX)
    },
    [updatePosition]
  )

  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <div
        ref={containerRef}
        className="relative h-72 cursor-ew-resize select-none overflow-hidden md:h-96"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
        role="slider"
        aria-label={`Before and after comparison of ${car}`}
        aria-valuenow={Math.round(sliderPos)}
        aria-valuemin={0}
        aria-valuemax={100}
        tabIndex={0}
      >
        {/* After image (full) */}
        <Image
          src={after}
          alt={`${car} after ${service}`}
          fill
          className="object-cover"
        />

        {/* Before image (clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPos}%` }}
        >
          <Image
            src={before}
            alt={`${car} before ${service}`}
            fill
            className="object-cover"
          />
        </div>

        {/* Slider line */}
        <div
          className="absolute top-0 bottom-0 z-10 w-0.5 bg-primary"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-primary bg-background/90">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="text-primary"
            >
              <path
                d="M4 8H12M4 8L6 6M4 8L6 10M12 8L10 6M12 8L10 10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Labels */}
        <span className="absolute top-4 left-4 z-10 rounded-sm bg-background/80 px-3 py-1 text-[10px] uppercase tracking-widest text-foreground backdrop-blur-sm">
          Before
        </span>
        <span className="absolute top-4 right-4 z-10 rounded-sm bg-primary/90 px-3 py-1 text-[10px] uppercase tracking-widest text-primary-foreground backdrop-blur-sm">
          After
        </span>
      </div>

      {/* Caption */}
      <div className="bg-card px-5 py-4">
        <p className="font-serif text-lg text-foreground">{car}</p>
        <p className="text-xs uppercase tracking-wider text-muted-foreground">
          {service}
        </p>
      </div>
    </div>
  )
}

export function Gallery() {
  return (
    <section id="gallery" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-primary">
            Our Work
          </p>
          <h2 className="font-serif text-3xl text-foreground md:text-5xl text-balance">
            See the{" "}
            <span className="italic text-primary">Transformation</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
            Drag the slider to compare before and after results. Every vehicle
            we touch receives the same obsessive attention to detail.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {galleryItems.map((item) => (
            <BeforeAfterSlider
              key={item.car}
              before={item.before}
              after={item.after}
              car={item.car}
              service={item.service}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
