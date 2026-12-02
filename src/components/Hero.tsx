import { useEffect, useState } from 'react'
import { CLINIC } from '../constants'
import { heroBackground, heroSlides } from '../data/images'
import { ArrowRightIcon, PhoneIcon, ToothMark } from './icons'

const SLIDE_INTERVAL = 3500

export default function Hero() {
  const [active, setActive] = useState(0)
  const [loaded, setLoaded] = useState<Record<number, boolean>>({})

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % heroSlides.length)
    }, SLIDE_INTERVAL)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section
      id="home"
      className="relative flex min-h-[560px] w-full items-center overflow-hidden bg-clinic-navy pt-16 sm:min-h-[640px] sm:pt-20 lg:min-h-[720px]"
    >
      {/* Slideshow (automatic crossfade, no controls) */}
      <div className="absolute inset-0" aria-hidden="true">
        {/* Instant bundled background — visible on first paint, no network wait */}
        <img
          src={heroBackground}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Optional clinic photography crossfades in over it once loaded */}
        {heroSlides.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt=""
            loading={index === 0 ? 'eager' : 'lazy'}
            fetchPriority={index === 0 ? 'high' : 'low'}
            decoding="async"
            onLoad={() =>
              setLoaded((prev) =>
                prev[index] ? prev : { ...prev, [index]: true },
              )
            }
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ease-in-out ${
              index === active && loaded[index] ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        {/* Balanced dark/blue gradient so text stays crystal clear on any photo */}
        <div className="absolute inset-0 bg-gradient-to-r from-clinic-navy/95 via-clinic-navy/70 to-clinic-navy/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-clinic-navy/90 via-transparent to-clinic-navy/30" />
      </div>

      {/* Content */}
      <div className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm sm:text-sm">
            <ToothMark className="h-4 w-4 text-white" />
            Ayat, Addis Ababa
          </span>

          <h1 className="animate-fade-up mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white drop-shadow-sm sm:text-4xl lg:text-5xl">
            {CLINIC.name}
          </h1>
          <p className="animate-fade-up mt-1.5 text-base font-semibold text-clinic-mist/90">
            {CLINIC.nameAmharic}
          </p>

          <p className="animate-fade-up mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            {CLINIC.tagline}. Gentle, modern and sterile care from experienced
            dental specialists.
          </p>

          <div className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#appointment"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-clinic-teal px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-clinic-teal/25 transition-colors hover:bg-clinic-teal-dark"
            >
              Book Appointment
              <ArrowRightIcon className="h-5 w-5" />
            </a>
            <a
              href={CLINIC.tel}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/70 bg-white/10 px-7 py-3.5 text-base font-bold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-clinic-navy"
            >
              <PhoneIcon className="h-5 w-5" />
              Call Now: {CLINIC.phoneDisplay}
            </a>
          </div>

          <p className="animate-fade-up mt-7 text-sm font-medium text-white/70">
            {CLINIC.hours}
          </p>
        </div>
      </div>
    </section>
  )
}
