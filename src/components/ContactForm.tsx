import { LoaderCircle } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { budgets, websiteTypes } from '../data/services'
import { site } from '../data/site'
import { emptyEnquiry, handoffLinks, limits, sendEnquiry, validate, type Enquiry, type EnquiryErrors } from '../lib/enquiry'
import { buttonClass } from './Button'

type Status = 'idle' | 'sending' | 'sent' | 'handoff' | 'failed'
/** People need longer than this to fill in the form. Scripts usually don't. */
const MIN_FILL_MS = 3000

function Field({ id, label, optional, error, children }: { id: keyof Enquiry; label: string; optional?: boolean; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label} {optional && <span className="font-normal text-soft">(optional)</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-danger">{error}</p>}
    </div>
  )
}

interface Props {
  /** Website type chosen from a service's Enquire link. */
  presetType?: string
  accessKey?: string
}

export function ContactForm({ presetType, accessKey = import.meta.env.VITE_WEB3FORMS_KEY }: Props) {
  const [values, setValues] = useState<Enquiry>({ ...emptyEnquiry, type: presetType ?? '' })
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const trap = useRef<HTMLInputElement>(null)
  const result = useRef<HTMLDivElement>(null)
  const started = useRef(0)

  useEffect(() => {
    started.current = Date.now()
  }, [])
  useEffect(() => {
    if (status === 'sent' || status === 'handoff' || status === 'failed') result.current?.focus()
  }, [status])

  const bind = (id: keyof Enquiry) => ({
    id,
    name: id,
    value: values[id],
    'aria-invalid': !!errors[id],
    'aria-describedby': errors[id] ? `${id}-error` : undefined,
    onChange: (e: { target: { value: string } }) => {
      setValues((v) => ({ ...v, [id]: e.target.value }))
      setErrors((x) => ({ ...x, [id]: undefined }))
    },
  })

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (status === 'sending') return
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(emptyEnquiry).find((k) => found[k as keyof Enquiry])
    if (first) {
      document.getElementById(first)?.focus()
      return
    }
    // Bots that fill the hidden field are told it worked, so they don't retry.
    if (trap.current?.value) return setStatus('sent')
    if (!accessKey) return setStatus('handoff')

    setStatus('sending')
    const wait = MIN_FILL_MS - (Date.now() - started.current)
    if (wait > 0) await new Promise((r) => setTimeout(r, wait))
    try {
      await sendEnquiry(values, accessKey)
      setStatus('sent')
      setValues(emptyEnquiry)
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent')
    return (
      <div ref={result} tabIndex={-1} role="status" className="outline-none">
        <h3 className="text-3xl">Thanks, your enquiry is on its way.</h3>
        <p className="mt-3 text-lg text-soft">I’ll reply to the email address you gave. If it’s urgent, WhatsApp is the quickest way to reach me.</p>
        <button type="button" className={`${buttonClass('outline')} mt-6`} onClick={() => { setValues(emptyEnquiry); setStatus('idle') }}>Send another enquiry</button>
      </div>
    )

  const links = handoffLinks(values)
  const choices = (
    <div className="mt-4 flex flex-wrap gap-3">
      <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className={buttonClass()}>Send on WhatsApp</a>
      <a href={links.email} className={buttonClass('outline')}>Send by email</a>
    </div>
  )

  if (status === 'handoff')
    return (
      <div ref={result} tabIndex={-1} role="status" className="outline-none">
        <h3 className="text-3xl">Your message is ready. Choose how to send it.</h3>
        <p className="mt-3 text-lg text-soft">It opens with your details filled in. Press send there and it comes straight to me.</p>
        {choices}
        <button type="button" className="mt-5 min-h-11 font-semibold underline underline-offset-4" onClick={() => setStatus('idle')}>Edit my message</button>
      </div>
    )

  return (
    <form noValidate onSubmit={onSubmit} aria-label="Project enquiry" className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}><input {...bind('name')} required autoComplete="name" maxLength={limits.name} className="field" /></Field>
        <Field id="business" label="Business name" optional error={errors.business}><input {...bind('business')} autoComplete="organization" maxLength={limits.business} className="field" /></Field>
        <Field id="email" label="Email" error={errors.email}><input {...bind('email')} required type="email" inputMode="email" autoComplete="email" maxLength={limits.email} className="field" /></Field>
        <Field id="type" label="Website type" error={errors.type}>
          <select {...bind('type')} required className="field">
            <option value="">Choose one</option>
            {websiteTypes.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
      </div>
      <Field id="budget" label="Budget range" optional>
        <select {...bind('budget')} className="field">
          <option value="">Choose a range</option>
          {budgets.map((b) => <option key={b}>{b}</option>)}
        </select>
      </Field>
      <Field id="message" label="Project description" error={errors.message}>
        <textarea {...bind('message')} required rows={5} maxLength={limits.message} className="field resize-y" />
      </Field>
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="website">Leave this empty</label>
        <input ref={trap} id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {status === 'failed' && (
        <div ref={result} tabIndex={-1} role="alert" className="rounded-2xl border-[1.5px] border-danger p-5 outline-none">
          <p className="font-semibold">Your enquiry couldn’t be sent. Nothing you typed was lost.</p>
          <p className="mt-1 text-soft">Try again, or send the same message another way:</p>
          {choices}
        </div>
      )}
      <button type="submit" aria-disabled={status === 'sending'} className={buttonClass()}>
        {status === 'sending' ? <><LoaderCircle className="size-5 animate-spin" aria-hidden /> Sending…</> : 'Send enquiry'}
      </button>
      <p className="text-sm text-soft">
        Your details are used only to reply to you{accessKey ? ', and reach me through the Web3Forms email service' : ''}. Prefer email? Write to{' '}
        <a href={`mailto:${site.email}`} className="underline underline-offset-4">{site.email}</a>.
      </p>
    </form>
  )
}
