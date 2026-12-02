import { CLINIC } from '../constants'
import { aboutImage } from '../data/images'
import {
  ArrowRightIcon,
  CheckIcon,
  HeartPulseIcon,
  MapPinIcon,
  ShieldIcon,
  SparkleIcon,
} from './icons'

const reasons = [
  {
    icon: <HeartPulseIcon className="h-6 w-6" />,
    title: 'Experienced Dental Specialists',
    description:
      'Highly trained dentists who handle everything from checkups to complex surgical procedures.',
  },
  {
    icon: <ShieldIcon className="h-6 w-6" />,
    title: 'Modern, Sterile Equipment',
    description:
      'Fully sterilized instruments and up-to-date technology for safe, hygienic treatment.',
  },
  {
    icon: <SparkleIcon className="h-6 w-6" />,
    title: 'Painless, Gentle Care',
    description:
      'Comfort-focused techniques and modern anesthesia so your visit is calm and stress-free.',
  },
  {
    icon: <MapPinIcon className="h-6 w-6" />,
    title: 'Convenient Ayat Location',
    description:
      'Easy to reach in Ayat, Addis Ababa, with friendly staff ready to welcome you and your family.',
  },
]

export default function WhyChooseUs() {
  return (
    <section id="about" className="bg-clinic-mist py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-clinic-navy via-clinic-blue-dark to-clinic-teal shadow-xl shadow-clinic-navy/10">
              <img
                src={aboutImage}
                alt="The dental team at Bete Maryam Specialty Dental Clinic"
                loading="lazy"
                decoding="async"
                className="h-72 w-full object-cover sm:h-96 lg:h-[460px]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-clinic-navy/85 to-transparent p-5 sm:p-6">
                <p className="text-sm font-semibold text-white sm:text-base">
                  Trusted, sterile and comfortable care — right here in Ayat.
                </p>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-clinic-blue">
              Why Choose Us
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-clinic-navy sm:text-3xl lg:text-4xl">
              Dental Care You Can Trust
            </h2>
            <p className="mt-4 text-base leading-relaxed text-clinic-navy/70">
              {CLINIC.name} combines skilled specialists, modern equipment and a
              caring approach to give you a healthy, confident smile.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {reasons.map((reason) => (
                <div key={reason.title} className="flex gap-3.5">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-white text-clinic-teal shadow-sm">
                    {reason.icon}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-clinic-navy">
                      {reason.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-clinic-navy/70">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#appointment"
                className="inline-flex items-center gap-2 rounded-full bg-clinic-blue px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-clinic-blue-dark"
              >
                Book Your Visit
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-clinic-navy/70">
                <CheckIcon className="h-4 w-4 text-clinic-teal" />
                Open {CLINIC.hours.replace('Monday – Saturday, ', '')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
