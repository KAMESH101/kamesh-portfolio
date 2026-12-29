import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from '../App'
import { ContactForm } from '../components/ContactForm'
import { projects } from '../data/projects'

const open = (path = '/') => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)

describe('pages', () => {
  it('filters projects by category', async () => {
    open()
    const group = screen.getByRole('group', { name: /filter projects/i })
    await userEvent.click(within(group).getByRole('button', { name: 'E-commerce' }))
    await waitFor(() => expect(screen.queryByRole('link', { name: 'View project: GrabNGo' })).not.toBeInTheDocument())
    expect(screen.getByRole('link', { name: 'View project: Shivora' })).toBeInTheDocument()
    expect(within(group).getByRole('button', { name: 'E-commerce' })).toHaveAttribute('aria-pressed', 'true')
  })
  it('toggles and remembers the theme', async () => {
    open()
    await userEvent.click(screen.getByRole('button', { name: /light and dark/i }))
    expect(document.documentElement).toHaveClass('dark')
    expect(localStorage.getItem('theme')).toBe('dark')
    await userEvent.click(screen.getByRole('button', { name: /light and dark/i }))
    expect(document.documentElement).not.toHaveClass('dark')
  })
  it('opens the mobile menu and closes it with Escape', async () => {
    open()
    const button = screen.getByRole('button', { name: 'Open menu' })
    await userEvent.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    await userEvent.keyboard('{Escape}')
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(button).toHaveFocus()
  })
  it('carries the chosen service into the contact form', async () => {
    open()
    await userEvent.click(screen.getByRole('link', { name: 'Enquire about: Landing page' }))
    expect(screen.getByLabelText(/website type/i)).toHaveValue('Landing page')
  })
  it.each(projects)('renders the $name case study', (p) => {
    open(`/work/${p.slug}`)
    expect(screen.getByRole('heading', { level: 1, name: p.name })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /open live demo/i })).toHaveAttribute('href', p.live)
  })
  it.each(['/nope', '/work/nope'])('shows the not found page for %s', (path) => {
    open(path)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('This page isn’t here.')
  })
})

describe('contact form', () => {
  beforeEach(() => vi.useFakeTimers({ shouldAdvanceTime: true, advanceTimeDelta: 200 }))
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals() })
  const user = () => userEvent.setup({ delay: null })
  const fill = async (u: ReturnType<typeof user>) => {
    await u.type(screen.getByLabelText('Name'), 'Asha')
    await u.type(screen.getByLabelText('Email'), 'asha@example.com')
    await u.selectOptions(screen.getByLabelText('Website type'), 'Landing page')
    await u.type(screen.getByLabelText('Project description'), 'A one page site for my bakery.')
  }
  const submit = (u: ReturnType<typeof user>) => u.click(screen.getByRole('button', { name: 'Send enquiry' }))
  const stub = (success: boolean) => {
    const f = vi.fn().mockResolvedValue({ ok: success, status: success ? 200 : 500, json: async () => ({ success }) })
    vi.stubGlobal('fetch', f)
    return f
  }

  it('shows errors, focuses the first one and sends nothing', async () => {
    const f = stub(true), u = user()
    render(<ContactForm accessKey="key" />)
    await submit(u)
    expect(screen.getByLabelText('Name')).toHaveFocus()
    expect(screen.getByLabelText('Name')).toHaveAccessibleDescription('Please enter your name.')
    expect(f).not.toHaveBeenCalled()
  })
  it('confirms once the service accepts the enquiry', async () => {
    const f = stub(true), u = user()
    render(<ContactForm accessKey="key" />)
    await fill(u); await submit(u)
    expect(await screen.findByText(/your enquiry is on its way/i, undefined, { timeout: 4000 })).toBeInTheDocument()
    expect(f).toHaveBeenCalledOnce()
  })
  it('keeps the text and offers alternatives when sending fails', async () => {
    stub(false)
    const u = user()
    render(<ContactForm accessKey="key" />)
    await fill(u); await submit(u)
    expect(await screen.findByRole('alert', undefined, { timeout: 4000 })).toHaveTextContent(/couldn’t be sent/)
    expect(screen.getByLabelText('Name')).toHaveValue('Asha')
    expect(screen.getByRole('link', { name: 'Send on WhatsApp' })).toHaveAttribute('href', expect.stringContaining('wa.me/917200092556'))
  })
  it('hands the message over when no form key is configured', async () => {
    const f = stub(true), u = user()
    render(<ContactForm accessKey="" />)
    await fill(u); await submit(u)
    expect(screen.getByText(/your message is ready/i)).toBeInTheDocument()
    expect(f).not.toHaveBeenCalled()
  })
  it('quietly drops submissions that fill the hidden field', async () => {
    const f = stub(true), u = user()
    const { container } = render(<ContactForm accessKey="key" />)
    await fill(u)
    await u.type(container.querySelector('#website')!, 'http://spam')
    await submit(u)
    expect(f).not.toHaveBeenCalled()
  })
})
