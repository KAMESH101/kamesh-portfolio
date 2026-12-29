import { websiteTypes } from '../data/services'
import { site, whatsappUrl } from '../data/site'

export interface Enquiry {
  name: string
  business: string
  email: string
  type: string
  budget: string
  message: string
}
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>

export const emptyEnquiry: Enquiry = { name: '', business: '', email: '', type: '', budget: '', message: '' }
export const limits = { name: 80, business: 120, email: 254, message: 3000 } as const

const ENDPOINT = 'https://api.web3forms.com/submit'
const TIMEOUT_MS = 15_000

const isControl = (ch: string) => {
  const c = ch.charCodeAt(0)
  return (c < 32 && c !== 10) || c === 127
}
/** Strips control characters (line breaks survive only where allowed) and trims. */
export const clean = (value: string, multiline = false) => {
  const text = [...value.replace(/\r\n?/g, '\n')].map((ch) => (isControl(ch) ? ' ' : ch)).join('')
  return (multiline ? text : text.replace(/\n/g, ' ')).trim()
}

export const cleanEnquiry = (v: Enquiry): Enquiry => ({
  name: clean(v.name),
  business: clean(v.business),
  email: clean(v.email),
  type: clean(v.type),
  budget: clean(v.budget),
  message: clean(v.message, true),
})

export function validate(raw: Enquiry): EnquiryErrors {
  const v = cleanEnquiry(raw)
  const e: EnquiryErrors = {}
  if (v.name.length < 2) e.name = 'Please enter your name.'
  else if (v.name.length > limits.name) e.name = `Please keep your name under ${limits.name} characters.`
  if (v.business.length > limits.business) e.business = `Please keep this under ${limits.business} characters.`
  if (!v.email) e.email = 'Please enter your email address.'
  else if (v.email.length > limits.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email))
    e.email = 'This email address doesn’t look right. Example: name@business.com'
  if (!websiteTypes.includes(v.type)) e.type = 'Please choose a website type.'
  if (v.message.length < 20) e.message = 'Please describe your project in at least 20 characters.'
  else if (v.message.length > limits.message) e.message = `Please keep this under ${limits.message} characters.`
  return e
}

export const asText = (raw: Enquiry) => {
  const v = cleanEnquiry(raw)
  const lines = [
    `Hi Kamesh, I'm ${v.name}${v.business ? ` from ${v.business}` : ''}.`,
    `Website type: ${v.type}`,
    ...(v.budget ? [`Budget: ${v.budget}`] : []),
    `Email: ${v.email}`,
    '',
    v.message,
  ]
  return lines.join('\n')
}

export const handoffLinks = (v: Enquiry) => ({
  whatsapp: whatsappUrl(asText(v)),
  email: `mailto:${site.email}?subject=${encodeURIComponent('Website enquiry')}&body=${encodeURIComponent(asText(v))}`,
})

/** Sends the enquiry through Web3Forms. Throws if it was not accepted. */
export async function sendEnquiry(raw: Enquiry, accessKey: string) {
  const v = cleanEnquiry(raw)
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    body: JSON.stringify({
      access_key: accessKey,
      subject: `Website enquiry: ${v.type}`,
      from_name: 'Portfolio website',
      name: v.name,
      email: v.email,
      business: v.business || 'Not given',
      website_type: v.type,
      budget: v.budget || 'Not given',
      message: v.message,
      botcheck: '',
    }),
  })
  const data: unknown = await res.json().catch(() => null)
  const ok = typeof data === 'object' && data !== null && 'success' in data && data.success === true
  if (!res.ok || !ok) throw new Error(`Enquiry was not accepted (status ${res.status})`)
}
