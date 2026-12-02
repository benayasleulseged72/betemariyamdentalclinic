import heroBg from '../assets/images/hero-bg.svg'

const IMAGE_ENDPOINT = 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image'

/**
 * Instant, same-origin background bundled by Vite. Rendered immediately so the
 * hero never appears empty while the (optional) photography loads.
 */
export const heroBackground: string = heroBg

export type ImageSize =
  | 'square_hd'
  | 'square'
  | 'portrait_4_3'
  | 'portrait_16_9'
  | 'landscape_4_3'
  | 'landscape_16_9'

/**
 * Builds a URL for the platform image generation service. The prompt is
 * URL-encoded so it can safely contain spaces, commas and percent characters.
 */
export function clinicImage(prompt: string, imageSize: ImageSize): string {
  return `${IMAGE_ENDPOINT}?prompt=${encodeURIComponent(prompt)}&image_size=${imageSize}`
}

export type HeroSlide = {
  src: string
  alt: string
}

export const heroSlides: HeroSlide[] = [
  {
    src: clinicImage(
      'Modern bright dental clinic treatment room, clean white and sky blue interior, dental chair and sterilization equipment, soft natural daylight, professional architectural healthcare photography, wide angle',
      'landscape_16_9',
    ),
    alt: 'Modern treatment room at Bete Maryam Specialty Dental Clinic',
  },
  {
    src: clinicImage(
      'Happy Ethiopian woman patient with a bright healthy smile seated in a modern dental clinic, dentist in blue scrubs softly blurred in the background, clean bright medical setting, professional healthcare photography',
      'landscape_16_9',
    ),
    alt: 'Smiling patient after treatment at the clinic',
  },
  {
    src: clinicImage(
      'Friendly professional dentist wearing blue scrubs and mask gently examining a smiling patient, modern dental office, clean white interior, natural light, healthcare photography, wide shot',
      'landscape_16_9',
    ),
    alt: 'Dentist providing gentle care to a patient',
  },
]

export const aboutImage = clinicImage(
  'Team of professional Ethiopian dentists and dental assistants in clean white coats standing confidently in a modern bright dental clinic reception, white and blue interior, healthcare photography',
  'landscape_4_3',
)
