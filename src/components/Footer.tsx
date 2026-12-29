import { Link } from 'react-router-dom'
import { nav, site, whatsappUrl } from '../data/site'

const links = [
  { label: 'Email', href: `mailto:${site.email}` },
  { label: 'WhatsApp', href: whatsappUrl() },
  { label: 'GitHub', href: site.github },
  { label: 'LinkedIn', href: site.linkedin },
]
const linkClass = 'inline-block py-1.5 underline-offset-4 hover:underline'

export const Footer = () => (
  <footer className="border-t border-cream/15 bg-band text-cream">
    <div className="wrap grid gap-12 py-16 md:grid-cols-[1fr_auto_auto] md:gap-20">
      <p className="max-w-[20ch] font-display text-[clamp(1.9rem,4.2vw,3.25rem)] leading-[1.05] font-semibold tracking-tight">{site.tagline.split(/(?<=\.) /).map((s) => <span key={s} className="block">{s} </span>)}</p>
      <nav aria-label="Footer">
        <ul>{nav.map((n) => <li key={n.to}><Link to={n.to} className={linkClass}>{n.label}</Link></li>)}</ul>
      </nav>
      <ul>
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className={linkClass} {...(l.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>{l.label}</a>
          </li>
        ))}
      </ul>
    </div>
    {/* Extra room at the bottom keeps the floating buttons off the text. */}
    <p className="wrap pb-24 text-sm text-cream/75 md:pb-10">© {new Date().getFullYear()} {site.name}. {site.role}.</p>
  </footer>
)
