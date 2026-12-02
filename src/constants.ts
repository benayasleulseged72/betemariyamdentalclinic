export const CLINIC = {
  name: 'Bete Maryam Specialty Dental Clinic',
  nameAmharic: 'ቤተ ማርያም ስፔሻሊቲ የጥርስ ክሊኒክ',
  tagline: 'Advanced Specialty Dental Care in Ayat, Addis Ababa',
  address: 'Ayat, Addis Ababa, Ethiopia',
  phoneDisplay: '0973 973 992',
  phoneIntl: '+251 973 973 992',
  tel: 'tel:+251973973992',
  telegram: 'https://t.me/+251973973992',
  hours: 'Monday – Saturday, 8:30 AM – 6:30 PM',
} as const

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const

export const SERVICE_OPTIONS = [
  'General & Preventive Dentistry',
  'Cosmetic Dentistry & Teeth Whitening',
  'Dental Implants & Crowns',
  'Orthodontics & Braces',
  'Root Canal Therapy',
  'Pediatric & Emergency Dental Care',
  'General Consultation',
] as const
