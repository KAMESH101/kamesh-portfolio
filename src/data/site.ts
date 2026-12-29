/** Personal details, links and contact information. Everything on the site reads from here. */
export const site = {
  name: 'Kamesh',
  role: 'Freelance Web Developer',
  tagline: 'Ideas into Websites. Websites into Growth.',
  email: 'kams.offi.018@gmail.com',
  /** Digits only, with country code, as wa.me expects. */
  whatsapp: '917200092556',
  whatsappDisplay: '+91 72000 92556',
  github: 'https://github.com/KAMESH101',
  linkedin: 'https://www.linkedin.com/in/kams001/',
} as const

export const nav = [
  { label: 'Home', to: '/#home' },
  { label: 'Work', to: '/#work' },
  { label: 'Services', to: '/#services' },
  { label: 'About', to: '/#about' },
  { label: 'Contact', to: '/#contact' },
] as const

export const whatsappUrl = (text = "Hi Kamesh, I'd like to talk about a website.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
