import { CLINIC, NAV_LINKS } from '../constants'
import { PhoneIcon, TelegramIcon, ToothMark } from './icons'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-clinic-navy/10 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-clinic-blue text-white">
                <ToothMark className="h-6 w-6" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-sm font-extrabold text-clinic-navy">
                  Bete Maryam
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-clinic-blue">
                  Specialty Dental Clinic
                </span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-clinic-navy/65">
              Advanced specialty dental care for the whole family in Ayat, Addis
              Ababa.
            </p>
            <p className="mt-3 text-sm font-semibold text-clinic-navy/75">
              {CLINIC.nameAmharic}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-clinic-navy">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-clinic-navy/65 transition-colors hover:text-clinic-blue"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#appointment"
                  className="text-sm font-medium text-clinic-navy/65 transition-colors hover:text-clinic-blue"
                >
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-clinic-navy">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-clinic-navy/65">
              <li>{CLINIC.address}</li>
              <li>
                <a
                  href={CLINIC.tel}
                  className="font-semibold text-clinic-navy/80 transition-colors hover:text-clinic-blue"
                >
                  {CLINIC.phoneIntl}
                </a>
              </li>
              <li>
                <a
                  href={CLINIC.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-clinic-navy/80 transition-colors hover:text-clinic-blue"
                >
                  <TelegramIcon className="h-4 w-4" />
                  Telegram
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-clinic-navy">
              Working Hours
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-clinic-navy/65">
              <li className="font-semibold text-clinic-navy/80">
                Monday – Saturday
              </li>
              <li>8:30 AM – 6:30 PM</li>
              <li className="text-clinic-navy/50">Sunday: Closed</li>
            </ul>
            <a
              href={CLINIC.tel}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-clinic-blue px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-clinic-blue-dark"
            >
              <PhoneIcon className="h-4 w-4" />
              Call Now
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-clinic-navy/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-clinic-navy/50">
            © {year} {CLINIC.name}. All rights reserved.
          </p>
          <p className="text-xs text-clinic-navy/50">
            Ayat, Addis Ababa, Ethiopia · {CLINIC.phoneDisplay}
          </p>
        </div>
      </div>
    </footer>
  )
}
