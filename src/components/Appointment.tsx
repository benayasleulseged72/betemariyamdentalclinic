import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { CLINIC, SERVICE_OPTIONS } from '../constants'
import {
  CalendarIcon,
  CheckIcon,
  PhoneIcon,
  TelegramIcon,
} from './icons'

type FormState = {
  fullName: string
  phone: string
  service: string
  date: string
}

const emptyForm: FormState = {
  fullName: '',
  phone: '',
  service: '',
  date: '',
}

export default function Appointment() {
  const [form, setForm] = useState<FormState>(emptyForm)
  const [submitted, setSubmitted] = useState(false)

  const today = new Date().toISOString().split('T')[0]

  const update =
    (field: keyof FormState) =>
    (event: { target: { value: string } }) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }))
    }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form.fullName || !form.phone || !form.service || !form.date) return
    setSubmitted(true)
  }

  const resetForm = () => {
    setForm(emptyForm)
    setSubmitted(false)
  }

  return (
    <section id="appointment" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-clinic-navy/10 bg-clinic-mist shadow-sm">
          <div className="grid lg:grid-cols-5">
            {/* Intro side */}
            <div className="bg-clinic-navy p-8 text-white sm:p-10 lg:col-span-2">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-clinic-teal">
                Book Appointment
              </p>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Request Your Visit
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                Fill in your details and our team will get back to you to confirm
                your appointment. For urgent concerns, call or message us
                directly.
              </p>

              <div className="mt-8 space-y-4 text-sm">
                <a
                  href={CLINIC.tel}
                  className="flex items-center gap-3 font-semibold text-white transition-opacity hover:opacity-80"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <PhoneIcon className="h-5 w-5" />
                  </span>
                  {CLINIC.phoneIntl}
                </a>
                <a
                  href={CLINIC.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 font-semibold text-white transition-opacity hover:opacity-80"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <TelegramIcon className="h-5 w-5" />
                  </span>
                  Chat on Telegram
                </a>
                <p className="flex items-center gap-3 font-semibold text-white/90">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <CalendarIcon className="h-5 w-5" />
                  </span>
                  {CLINIC.hours}
                </p>
              </div>
            </div>

            {/* Form side */}
            <div className="p-8 sm:p-10 lg:col-span-3">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-clinic-teal/10 text-clinic-teal">
                    <CheckIcon className="h-9 w-9" />
                  </span>
                  <h3 className="mt-5 text-xl font-extrabold text-clinic-navy sm:text-2xl">
                    Request Received!
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-clinic-navy/70">
                    Thank you, <strong>{form.fullName}</strong>. We&apos;ve noted
                    your request for{' '}
                    <strong>{form.service}</strong> on{' '}
                    <strong>{form.date}</strong>. Our team will contact you at{' '}
                    <strong>{form.phone}</strong> to confirm.
                  </p>

                  <div className="mt-7 flex w-full max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
                    <a
                      href={CLINIC.telegram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-clinic-blue px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-clinic-blue-dark"
                    >
                      <TelegramIcon className="h-4 w-4" />
                      Confirm on Telegram
                    </a>
                    <a
                      href={CLINIC.tel}
                      className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-clinic-blue px-6 py-3 text-sm font-bold text-clinic-blue transition-colors hover:bg-clinic-blue hover:text-white"
                    >
                      <PhoneIcon className="h-4 w-4" />
                      Call the Clinic
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-5 text-sm font-semibold text-clinic-navy/60 underline-offset-4 hover:text-clinic-blue hover:underline"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full Name" htmlFor="fullName">
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.fullName}
                        onChange={update('fullName')}
                        placeholder="e.g. Abebe Kebede"
                        className="w-full rounded-xl border border-clinic-navy/15 bg-white px-4 py-3 text-sm text-clinic-navy outline-none transition-colors placeholder:text-clinic-navy/35 focus:border-clinic-blue focus:ring-2 focus:ring-clinic-blue/20"
                      />
                    </Field>

                    <Field label="Phone Number" htmlFor="phone">
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={form.phone}
                        onChange={update('phone')}
                        placeholder="e.g. 09xx xxx xxx"
                        className="w-full rounded-xl border border-clinic-navy/15 bg-white px-4 py-3 text-sm text-clinic-navy outline-none transition-colors placeholder:text-clinic-navy/35 focus:border-clinic-blue focus:ring-2 focus:ring-clinic-blue/20"
                      />
                    </Field>

                    <Field label="Preferred Service" htmlFor="service">
                      <select
                        id="service"
                        name="service"
                        required
                        value={form.service}
                        onChange={update('service')}
                        className="w-full rounded-xl border border-clinic-navy/15 bg-white px-4 py-3 text-sm text-clinic-navy outline-none transition-colors focus:border-clinic-blue focus:ring-2 focus:ring-clinic-blue/20"
                      >
                        <option value="" disabled>
                          Select a service
                        </option>
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </Field>

                    <Field label="Preferred Date" htmlFor="date">
                      <input
                        id="date"
                        name="date"
                        type="date"
                        required
                        min={today}
                        value={form.date}
                        onChange={update('date')}
                        className="w-full rounded-xl border border-clinic-navy/15 bg-white px-4 py-3 text-sm text-clinic-navy outline-none transition-colors focus:border-clinic-blue focus:ring-2 focus:ring-clinic-blue/20"
                      />
                    </Field>
                  </div>

                  <button
                    type="submit"
                    className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-clinic-blue px-7 py-3.5 text-base font-bold text-white shadow-sm transition-colors hover:bg-clinic-blue-dark"
                  >
                    Request Appointment
                  </button>
                  <p className="text-center text-xs text-clinic-navy/50">
                    We respect your privacy — your details are only used to
                    arrange your visit.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: ReactNode
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-semibold text-clinic-navy"
      >
        {label}
      </label>
      {children}
    </div>
  )
}
