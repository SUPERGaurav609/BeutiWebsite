'use client'

import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const HERO_SLIDES = [
  {
    id: 1,
    image: '/images/banners/hero-1.jpg',
    alt: 'Outline Belle Banner 1',
  },
  {
    id: 2,
    image: '/images/banners/hero-2.jpg',
    alt: 'Outline Belle Banner 2',
  },
  {
    id: 3,
    image: '/images/banners/hero-3.jpg',
    alt: 'Outline Belle Banner 3',
  },
]

export default function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [paused])

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
  }

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
  }

  return (
    <section
      aria-label="Hero Banner Carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full overflow-hidden bg-[#3a0308]"
    >
      {/* Slides Track */}
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {HERO_SLIDES.map((slide) => (
          <div key={slide.id} className="relative min-w-full">
            <img
              src={slide.image}
              alt={slide.alt}
              className="block h-auto w-full"
            />
          </div>
        ))}
      </div>

      {/* Left Arrow */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous banner"
        className="absolute top-1/2 left-3 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-black/35 text-white backdrop-blur-xs transition hover:border-[#f3c66c] hover:bg-[#6e0914]/85 sm:left-5 sm:h-10 sm:w-10"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Right Arrow */}
      <button
        type="button"
        onClick={goNext}
        aria-label="Next banner"
        className="absolute top-1/2 right-3 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-black/35 text-white backdrop-blur-xs transition hover:border-[#f3c66c] hover:bg-[#6e0914]/85 sm:right-5 sm:h-10 sm:w-10"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Bottom Pill / Dot Indicators */}
      <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to banner ${idx + 1}`}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-7 bg-[#f3c66c] shadow-sm'
                  : 'w-2 bg-white/55 hover:bg-white/85'
              }`}
            />
          )
        })}
      </div>
    </section>
  )
}
