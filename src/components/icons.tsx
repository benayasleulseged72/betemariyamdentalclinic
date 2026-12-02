import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  viewBox: '0 0 24 24',
}

export function ToothMark(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 5.4c-1.35-1.05-3.25-1.5-4.6-.65C6 5.6 5.45 7.55 5.8 9.4c.23 1.25.85 2.4 1.25 3.6.4 1.2.62 2.62.9 3.95.2 1.02.42 2.2 1.35 2.3.92.1 1.05-1.2 1.25-2.2.2-1.02.4-2.15 1.45-2.15s1.25 1.13 1.45 2.15c.2 1 .33 2.3 1.25 2.2.93-.1 1.15-1.28 1.35-2.3.28-1.33.5-2.75.9-3.95.4-1.2 1.02-2.35 1.25-3.6.35-1.85-.2-3.8-1.6-4.65-1.35-.85-3.25-.4-4.6.65"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...base} aria-hidden="true" {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  )
}

export function TelegramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M21.94 4.6 18.6 20.2c-.25 1.1-.9 1.37-1.83.85l-5.05-3.72-2.44 2.35c-.27.27-.5.5-1.02.5l.36-5.15L17.9 6.6c.4-.36-.09-.56-.63-.2L5.88 13.5l-4.98-1.56c-1.08-.34-1.1-1.08.23-1.6L20.3 3.03c.9-.33 1.68.2 1.64 1.57Z" />
    </svg>
  )
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base} aria-hidden="true" {...props}>
      <path d="m20 6-11 11-5-5" />
    </svg>
  )
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg {...base} aria-hidden="true" {...props}>
      <rect x="3" y="4.5" width="18" height="16" rx="2" />
      <path d="M3 9.5h18M8 3v3M16 3v3" />
    </svg>
  )
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...base} aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 1.9" />
    </svg>
  )
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg {...base} aria-hidden="true" {...props}>
      <path d="M20 10c0 5.5-8 12-8 12s-8-6.5-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="2.8" />
    </svg>
  )
}

export function ShieldIcon(props: IconProps) {
  return (
    <svg {...base} aria-hidden="true" {...props}>
      <path d="M12 3 5 6v5c0 4.4 3 8.3 7 9.5 4-1.2 7-5.1 7-9.5V6l-7-3Z" />
      <path d="m9.3 12 1.9 1.9L15 10" />
    </svg>
  )
}

export function SparkleIcon(props: IconProps) {
  return (
    <svg {...base} aria-hidden="true" {...props}>
      <path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9 12 3.5Z" />
      <path d="M18.5 3.5v3M17 5h3" />
    </svg>
  )
}

export function ImplantIcon(props: IconProps) {
  return (
    <svg {...base} aria-hidden="true" {...props}>
      <path d="M12 3.5c1.9 0 3 1.4 3 3.2 0 1.2-.6 2.3-1.5 3l.4 10.3c0 .8-1.4.8-1.4 0L12 9.7c-.9-.7-1.5-1.8-1.5-3 0-1.8 1.1-3.2 3-3.2h-1.5Z" />
      <path d="M9.6 13.5h4.8M9.8 16.4h4.4" />
    </svg>
  )
}

export function BracesIcon(props: IconProps) {
  return (
    <svg {...base} aria-hidden="true" {...props}>
      <path d="M4 9h16M4 15h16" />
      <path d="M7 6.5v11M12 6.5v11M17 6.5v11" />
    </svg>
  )
}

export function RootCanalIcon(props: IconProps) {
  return (
    <svg {...base} aria-hidden="true" {...props}>
      <path d="M12 4.5c-2.2-1.6-4.9-1.3-6 .6-1.1 1.9-.5 4.3.4 6 .7 1.4 1 3.2 1.3 5 .2 1.4.6 2.4 1.5 2.4.9 0 1-1 1.3-2.4.3-1.7.7-3.4 1.5-3.4s1.2 1.7 1.5 3.4c.3 1.4.4 2.4 1.3 2.4.9 0 1.3-1 1.5-2.4.3-1.8.6-3.6 1.3-5 .9-1.7 1.5-4.1.4-6-1.1-1.9-3.8-2.2-6-.6Z" />
      <path d="M12 4.5v9" />
    </svg>
  )
}

export function ChildIcon(props: IconProps) {
  return (
    <svg {...base} aria-hidden="true" {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <path d="M10 8h.01M14 8h.01" />
    </svg>
  )
}

export function HeartPulseIcon(props: IconProps) {
  return (
    <svg {...base} aria-hidden="true" {...props}>
      <path d="M20.5 8.5c0 5-8.5 10.5-8.5 10.5S3.5 13.5 3.5 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 8.5 2.5Z" />
      <path d="M7 12h2.2l1.3-2.4L13 14l1.4-2h2.6" />
    </svg>
  )
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...base} aria-hidden="true" {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base} aria-hidden="true" {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base} aria-hidden="true" {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}
