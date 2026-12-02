import { CLINIC } from '../constants'
import { ClockIcon, MapPinIcon, PhoneIcon, TelegramIcon } from './icons'

const contactCards = [
  {
    icon: <MapPinIcon className="h-6 w-6" />,
    label: 'Visit Us',
    value: CLINIC.address,
    href: 'https://www.google.com/maps?q=Ayat,Addis+Ababa,Ethiopia',
  },
  {
    icon: <PhoneIcon className="h-6 w-6" />,
    label: 'Call or Telegram',
    value: CLINIC.phoneIntl,
    href: CLINIC.tel,
  },
  {
    icon: <TelegramIcon className="h-6 w-6" />,
    label: 'Telegram',
    value: 'Chat with us',
    href: CLINIC.telegram,
  },
  {
    icon: <ClockIcon className="h-6 w-6" />,
    label: 'Working Hours',
    value: CLINIC.hours,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="bg-clinic-navy py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-clinic-teal">
            Contact Us
          </p>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
            Get in Touch Today
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            We&apos;re ready to welcome you in Ayat, Addis Ababa. Reach out by
            phone, Telegram or drop by during working hours.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((card) => {
            const content = (
              <>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-clinic-teal">
                  {card.icon}
                </span>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-white/50">
                  {card.label}
                </p>
                <p className="mt-1 text-sm font-semibold leading-relaxed text-white">
                  {card.value}
                </p>
              </>
            )

            return card.href ? (
              <a
                key={card.label}
                href={card.href}
                target={card.href.startsWith('http') ? '_blank' : undefined}
                rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-clinic-teal/40 hover:bg-white/10"
              >
                {content}
              </a>
            ) : (
              <div
                key={card.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                {content}
              </div>
            )
          })}
        </div>

        {/* Map */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 shadow-lg">
          <iframe
            title="Bete Maryam Specialty Dental Clinic location — Ayat, Addis Ababa"
            src="https://www.google.com/maps?q=Ayat,Addis+Ababa,Ethiopia&z=14&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-72 w-full sm:h-80"
          />
        </div>
      </div>
    </section>
  )
}
