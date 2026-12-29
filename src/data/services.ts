import { Building2, RefreshCw, Rocket, ShoppingBag, UserRound, UtensilsCrossed, Wrench, type LucideIcon } from 'lucide-react'

export interface Service {
  title: string
  icon: LucideIcon
  description: string
  benefits: string[]
}

export const services: Service[] = [
  {
    title: 'Business website',
    icon: Building2,
    description: 'A clear, professional site that explains what you do and makes it easy to get in touch.',
    benefits: ['Pages planned around customer questions', 'Contact form, map and WhatsApp links', 'Search-friendly page structure'],
  },
  {
    title: 'Restaurant or café website',
    icon: UtensilsCrossed,
    description: 'Show your food, your space and your menu in a way that makes people want to visit.',
    benefits: ['A menu that reads well on phones', 'Hours, location and directions', 'Room for your photos and atmosphere'],
  },
  {
    title: 'E-commerce website',
    icon: ShoppingBag,
    description: 'An online shop with a catalogue, cart and checkout, scoped around what you sell.',
    benefits: ['Search and category filters', 'Customer accounts and wishlists if you need them', 'Payment gateway set up with your own account'],
  },
  {
    title: 'Landing page',
    icon: Rocket,
    description: 'One focused page for a launch, an offer or a campaign, built around a single action.',
    benefits: ['One message and one clear next step', 'Light pages that load quickly', 'Enquiry or sign-up form'],
  },
  {
    title: 'Personal portfolio',
    icon: UserRound,
    description: 'A home for your work and your story, for professionals, creators and consultants.',
    benefits: ['A design that suits your field', 'Project or gallery pages', 'Your own link to share'],
  },
  {
    title: 'Website redesign',
    icon: RefreshCw,
    description: 'Give an ageing website a new look, a better phone experience and a clearer structure.',
    benefits: ['A review of what works today', 'Your existing content carried over', 'Layouts rebuilt for mobile'],
  },
  {
    title: 'Website maintenance',
    icon: Wrench,
    description: 'Help with updates, fixes and small improvements after your website is live.',
    benefits: ['Content and image changes', 'Bug fixes and dependency updates', 'Scope agreed to suit your site'],
  },
]

export const websiteTypes = [...services.map((s) => s.title), 'Something else']
export const budgets = ['Under ₹10,000', '₹10,000 – ₹25,000', '₹25,000 – ₹50,000', 'Above ₹50,000', 'Not sure yet']
