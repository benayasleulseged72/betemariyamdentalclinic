import type { ReactNode } from 'react'
import {
  BracesIcon,
  ChildIcon,
  HeartPulseIcon,
  ImplantIcon,
  RootCanalIcon,
  SparkleIcon,
} from './icons'

type Service = {
  title: string
  description: string
  icon: ReactNode
}

const services: Service[] = [
  {
    title: 'General & Preventive Dentistry',
    description:
      'Routine dental checkups, oral examinations, professional scaling and polishing to keep your teeth and gums healthy.',
    icon: <HeartPulseIcon className="h-7 w-7" />,
  },
  {
    title: 'Cosmetic Dentistry & Whitening',
    description:
      'Teeth whitening, veneers and smile makeovers that brighten your smile safely and naturally.',
    icon: <SparkleIcon className="h-7 w-7" />,
  },
  {
    title: 'Dental Implants & Crowns',
    description:
      'Permanent replacement of missing teeth with durable implants, crowns and bridges for a confident bite.',
    icon: <ImplantIcon className="h-7 w-7" />,
  },
  {
    title: 'Orthodontics & Braces',
    description:
      'Braces and aligners that straighten crowded or misaligned teeth for children, teens and adults.',
    icon: <BracesIcon className="h-7 w-7" />,
  },
  {
    title: 'Root Canal Therapy',
    description:
      'Painless endodontic treatment that saves infected teeth and relieves severe toothache.',
    icon: <RootCanalIcon className="h-7 w-7" />,
  },
  {
    title: 'Pediatric & Emergency Dental Care',
    description:
      'Kind, child-friendly dentistry for little ones plus prompt emergency care when you need it most.',
    icon: <ChildIcon className="h-7 w-7" />,
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-clinic-blue">
            Our Services
          </p>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-clinic-navy sm:text-3xl lg:text-4xl">
            Complete Specialty Dental Care
          </h2>
          <p className="mt-4 text-base leading-relaxed text-clinic-navy/70">
            From routine checkups to advanced treatments, our specialists
            deliver comfortable, high-quality dentistry for the whole family.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group flex flex-col rounded-2xl border border-clinic-navy/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-clinic-blue/30 hover:shadow-xl hover:shadow-clinic-blue/10"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-clinic-mist text-clinic-blue transition-colors duration-300 group-hover:bg-clinic-blue group-hover:text-white">
                {service.icon}
              </span>
              <h3 className="mt-5 text-lg font-bold text-clinic-navy">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-clinic-navy/70">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
