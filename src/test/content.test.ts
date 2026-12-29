import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { technologies } from '../data/content'
import { findProject, projects } from '../data/projects'
import { getMeta, routes } from '../lib/meta'

describe('projects', () => {
  it('has unique slugs and secure links', () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length)
    for (const p of projects) {
      expect(p.repo).toMatch(/^https:\/\/github\.com\/KAMESH101\//)
      expect(p.live).toMatch(/^https:\/\//)
    }
  })
  it('has both sizes of every screenshot on disk', () => {
    for (const p of projects) {
      for (const s of p.shots) for (const w of [720, 1440]) expect(existsSync(`public/projects/${s.file}-${w}.webp`), s.file).toBe(true)
      if (p.mobile) for (const w of [400, 780]) expect(existsSync(`public/projects/${p.mobile.file}-${w}.webp`)).toBe(true)
    }
  })
  it('only credits technologies to projects that exist', () => {
    for (const g of technologies) for (const t of g.items) for (const slug of t.usedIn) expect(findProject(slug), slug).toBeDefined()
  })
})

describe('metadata', () => {
  it('gives every page a unique title and description', () => {
    const metas = routes.map(getMeta)
    expect(new Set(metas.map((m) => m.title)).size).toBe(routes.length)
    expect(new Set(metas.map((m) => m.description)).size).toBe(routes.length)
  })
  it('keeps unknown pages out of search results', () => {
    expect(getMeta('/work/nope').noindex).toBe(true)
  })
})
