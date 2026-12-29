import { afterEach, describe, expect, it, vi } from 'vitest'
import { asText, clean, emptyEnquiry, handoffLinks, sendEnquiry, validate, type Enquiry } from '../lib/enquiry'

const good: Enquiry = {
  name: 'Asha', business: 'Asha Bakes', email: 'asha@example.com', type: 'Landing page', budget: '', message: 'I need a one page site for my bakery.',
}
afterEach(() => vi.unstubAllGlobals())

describe('validate', () => {
  it('accepts a complete enquiry with optional fields left empty', () => {
    expect(validate({ ...good, business: '' })).toEqual({})
  })
  it('flags every required field', () => {
    expect(Object.keys(validate(emptyEnquiry)).sort()).toEqual(['email', 'message', 'name', 'type'])
  })
  it.each(['asha', 'asha@', 'asha@example', 'a b@example.com'])('rejects the email %s', (email) => {
    expect(validate({ ...good, email }).email).toBeTruthy()
  })
  it('rejects a website type that is not on the list', () => {
    expect(validate({ ...good, type: '<script>' }).type).toBeTruthy()
  })
  it('limits long messages', () => {
    expect(validate({ ...good, message: 'x'.repeat(3001) }).message).toBeTruthy()
  })
})

describe('clean', () => {
  it('removes line breaks from single-line fields so headers cannot be injected', () => {
    expect(clean('Asha\r\nBcc: x@y.com')).toBe('Asha Bcc: x@y.com')
  })
  it('keeps line breaks in messages but drops control characters', () => {
    expect(clean('a\r\nb\u0000c', true)).toBe('a\nb c')
  })
})

describe('handoff', () => {
  it('leaves out an empty budget and encodes the message', () => {
    expect(asText(good)).not.toContain('Budget')
    const { whatsapp, email } = handoffLinks({ ...good, message: 'Cakes & bread? Yes, 100% of them.' })
    expect(new URL(whatsapp).searchParams.get('text')).toContain('Cakes & bread? Yes, 100% of them.')
    expect(email).toContain(encodeURIComponent('Cakes & bread? Yes, 100%'))
  })
})

describe('sendEnquiry', () => {
  const reply = (ok: boolean, body: unknown) => vi.fn().mockResolvedValue({ ok, status: ok ? 200 : 400, json: async () => body })
  it('posts the cleaned enquiry', async () => {
    const fetch = reply(true, { success: true })
    vi.stubGlobal('fetch', fetch)
    await sendEnquiry({ ...good, name: '  Asha ' }, 'key')
    const body = JSON.parse(fetch.mock.calls[0]![1].body)
    expect(body).toMatchObject({ access_key: 'key', name: 'Asha', website_type: 'Landing page' })
  })
  it('throws when the service refuses, even with a 200 status', async () => {
    vi.stubGlobal('fetch', reply(true, { success: false }))
    await expect(sendEnquiry(good, 'key')).rejects.toThrow()
    vi.stubGlobal('fetch', reply(false, null))
    await expect(sendEnquiry(good, 'key')).rejects.toThrow()
  })
})
