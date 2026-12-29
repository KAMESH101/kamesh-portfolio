export const categories = ['All', 'Business', 'E-commerce', 'Booking', 'Web app'] as const
export type Category = Exclude<(typeof categories)[number], 'All'>

export interface Shot {
  /** File stem in /public/projects. Each has two WebP widths. */
  file: string
  alt: string
}

export interface Project {
  slug: string
  name: string
  category: Category
  /** What kind of work this was. Shown to visitors, so keep it accurate. */
  kind: string
  summary: string
  problem: string
  solution: string
  features: string[]
  tech: string[]
  /** Honest note about the state of the public demo. */
  demoNote: string
  repo: string
  live: string
  tone: 'violet' | 'peach' | 'mint'
  shots: [Shot, ...Shot[]]
  mobile?: Shot
}

const gh = 'https://github.com/KAMESH101'

/** Every feature below was checked against the repository source, not only its README. */
export const projects: Project[] = [
  {
    slug: 'og-box-cafe',
    name: 'OG BOX Café',
    category: 'Business',
    kind: 'Concept website',
    summary: 'A café website that opens like the place itself: scroll, and you walk into a red container under string lights.',
    problem:
      'Most café websites are a menu PDF and a phone number. They say nothing about what it feels like to be there, which is often why people choose a café.',
    solution:
      'The home page is a scroll-driven 3D walk through the café, followed by the practical pages a customer needs: a searchable menu and a visit page with a map and directions. Slower phones get a lighter version of the same scene.',
    features: [
      'Scroll-driven 3D intro built with Three.js',
      'Three quality levels, chosen from what the visitor’s device can handle',
      'Menu with categories, search and a veg-only filter',
      'Visit page with map, opening hours and one-tap directions',
      'Smooth scrolling that switches off for people who prefer reduced motion',
    ],
    tech: ['React', 'Three.js', 'React Router', 'JavaScript', 'CSS', 'Vite'],
    demoNote: 'The demo uses sample contact details, opening hours and reviews.',
    repo: `${gh}/OGCafe`,
    live: 'https://ogcafe.vercel.app',
    tone: 'peach',
    shots: [
      { file: 'og-box-cafe-1', alt: 'OG BOX Café home page: a red shipping container café lit by string lights at night' },
      { file: 'og-box-cafe-2', alt: 'Inside the 3D café scene, looking down the container towards a chalkboard menu' },
      { file: 'og-box-cafe-3', alt: 'Wooden café wall with pinned photos of coffee, a doughnut and a cookie' },
      { file: 'og-box-cafe-4', alt: 'Menu page listing drinks and snacks with photos, category tabs and a search box' },
    ],
    mobile: { file: 'og-box-cafe-mobile', alt: 'OG BOX Café menu on a phone' },
  },
  {
    slug: 'shivora',
    name: 'Shivora',
    category: 'E-commerce',
    kind: 'Personal project',
    summary: 'A fashion store with a filterable catalogue, wishlist, cart, customer accounts and its own orders API.',
    problem:
      'Fashion shoppers browse before they buy. A store has to feel editorial while still making it quick to narrow things down by price and category.',
    solution:
      'A calm, magazine-like storefront in React backed by an Express and MongoDB API that handles products, orders and contact messages, with sign-in managed by Clerk.',
    features: [
      'Shop page with category and price filters, search and sorting',
      'Wishlist and cart',
      'Customer sign-in, with checkout and order history behind it',
      'Orders API with server-side validation of every request',
      'Contact messages saved to the database and emailed to the owner',
      'Light and dark themes',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Clerk', 'JavaScript', 'CSS'],
    demoNote:
      'The public demo is for browsing: the storefront runs on its built-in catalogue, and the orders API is not currently hosted. Checkout collects payment details as a simulation only, so never enter a real card. The store’s customer and product figures are sample content.',
    repo: `${gh}/Shivora`,
    live: 'https://shivora-fashion.vercel.app/',
    tone: 'violet',
    shots: [
      { file: 'shivora-1', alt: 'Shivora home page with a large fashion photograph and the headline Dress Like You Mean It' },
      { file: 'shivora-2', alt: 'Shivora shop page with category and price filters beside a product grid' },
      { file: 'shivora-3', alt: 'Shivora collections page featuring a Spring / Summer collection' },
    ],
    mobile: { file: 'shivora-mobile', alt: 'Shivora home page on a phone' },
  },
  {
    slug: 'grabngo',
    name: 'GrabNGo',
    category: 'Booking',
    kind: 'Personal project',
    summary: 'A rental marketplace for cars, bikes, cameras and equipment, with separate areas for customers, owners and admins.',
    problem:
      'Renting from another person takes trust on both sides. The owner wants to know who is collecting the item, and the customer wants a clear price and booking status.',
    solution:
      'Bookings move through fixed stages, from request to approval, advance payment, handover and return. Identity checks and a photo at handover protect both people.',
    features: [
      'Customer, owner and admin areas with role-based access',
      'Booking flow: requested, approved, confirmed, active, closed',
      'Razorpay test-mode payments with the signature verified on the server',
      'Pickup and delivery locations chosen on an interactive map',
      'Face matching for identity checks, running in the browser',
      'Listing management and downloadable PDF reports for owners',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Razorpay', 'Leaflet', 'face-api.js'],
    demoNote:
      'This is a working prototype: accounts and bookings are stored in your own browser, and payments run in Razorpay test mode. Demo accounts are on the site’s Test Accounts page.',
    repo: `${gh}/GrabnGo`,
    live: 'https://grabn-go-six.vercel.app/',
    tone: 'mint',
    shots: [
      { file: 'grabngo-1', alt: 'GrabNGo home page with the headline Rent Anything, Anytime and rental categories' },
      { file: 'grabngo-3', alt: 'Owner view listing motorbikes, cars and sound equipment with daily prices' },
      { file: 'grabngo-2', alt: 'Owner dashboard with listings, bookings and earnings' },
      { file: 'grabngo-4', alt: 'Admin dashboard with customer, owner, product and booking totals' },
    ],
  },
  {
    slug: 'lignogold',
    name: 'LignoGold Terra Solutions',
    category: 'Business',
    kind: 'Company website',
    summary: 'A multi-page company site that explains a technical wastewater product to partners in plain, visual steps.',
    problem:
      'LignoGold turns wastewater into fertiliser. That is hard to explain quickly, and its audience ranges from facility owners to farm buyers.',
    solution:
      'Each page answers one question: what the problem is, what impact the product has, who is behind it and how to get in touch. An earthy palette ties the story to the land.',
    features: [
      'Home, about, impact, team and contact pages',
      'Contact form with partnership type, connected through Formspree',
      'Sitemap and page-level metadata for search engines',
      'Mobile menu and layouts for small screens',
      'Company content kept in one file for easy updates',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    demoNote: 'The figures shown on that website are the company’s own.',
    repo: `${gh}/Lignogold_terra_solutions`,
    live: 'https://lignogold-terra-solutions.vercel.app',
    tone: 'mint',
    shots: [
      { file: 'lignogold-1', alt: 'LignoGold home page with a headline over an aerial photograph of farmland' },
      { file: 'lignogold-2', alt: 'LignoGold section explaining the wastewater problem in cards' },
      { file: 'lignogold-3', alt: 'LignoGold impact page with four areas of environmental impact' },
    ],
    mobile: { file: 'lignogold-mobile', alt: 'LignoGold home page on a phone' },
  },
  {
    slug: 'vendorfresh',
    name: 'VendorFresh',
    category: 'E-commerce',
    kind: 'Personal project',
    summary: 'A farm-to-home produce shop where every item carries the name and region of the farmer who grew it.',
    problem:
      'Buyers rarely know where their produce comes from, and small farmers have few ways to sell directly under their own name.',
    solution:
      'A produce shop that puts the farmer on every product card, with a cart that remembers its contents and a checkout prepared for Razorpay.',
    features: [
      'Product catalogue with search and category filter',
      'Farmer profiles by region',
      'Slide-out cart that keeps its items between visits',
      'Sign-in through Clerk',
      'Database schema with row-level security policies',
      'Order function that recalculates prices on the server',
    ],
    tech: ['React', 'Supabase', 'PostgreSQL', 'Clerk', 'Razorpay', 'Framer Motion', 'CSS'],
    demoNote:
      'The demo’s database is currently offline, so the catalogue takes about ten seconds to appear while it falls back to built-in data. Checkout is for testing only.',
    repo: `${gh}/Vendorfresh`,
    live: 'https://vendorfresh.vercel.app/',
    tone: 'peach',
    shots: [
      { file: 'vendorfresh-2', alt: 'VendorFresh catalogue with rice, tea, mangoes and vegetables priced per unit' },
      { file: 'vendorfresh-1', alt: 'VendorFresh home page with the headline From Farm to Fork, Fresh Indian Produce' },
    ],
  },
  {
    slug: 'medyphas',
    name: 'Medyphas AI',
    category: 'Web app',
    kind: 'Hackathon prototype',
    summary: 'A triage tool that sorts cases by urgency and gives bystanders a one-tap emergency screen that needs no login.',
    problem:
      'In an emergency, people lose time working out how serious it is and where to go. Medical documents are also hard for patients to read.',
    solution:
      'Safety rules and a machine-learning model sort cases into green, yellow or red, and the model can never lower a red set by the rules. AI is used only to explain documents in simple language.',
    features: [
      'Separate patient and medical staff sign-in',
      'Emergency screen with call button, location and nearby hospital ranking',
      'Report upload explained in English, Tamil or Hindi',
      'Staff triage form and hospital bed dashboard',
      'Python API with an automated test suite',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Python', 'FastAPI', 'SQL', 'XGBoost'],
    demoNote:
      'Built for Dexathon 2026 by team Codofobia. It uses demo data, is not medical advice, and its free server can take up to a minute to wake up.',
    repo: `${gh}/MEDYPHAS`,
    live: 'https://medyphas.vercel.app',
    tone: 'violet',
    shots: [
      { file: 'medyphas-2', alt: 'Medyphas staff dashboard with sample readiness, patient and waiting-time figures' },
      { file: 'medyphas-3', alt: 'Triage assessment screen with a health record upload area' },
      { file: 'medyphas-4', alt: 'Emergency help screen with a large Call 108 button and symptom choices' },
      { file: 'medyphas-1', alt: 'Medyphas sign-in page for medical staff and patients' },
    ],
    mobile: { file: 'medyphas-mobile', alt: 'Medyphas emergency screen on a phone' },
  },
]

export const findProject = (slug?: string) => projects.find((p) => p.slug === slug)
