import { findProject, projects } from '../data/projects'
import { site } from '../data/site'

export interface Meta {
  title: string
  description: string
  /** Path of the share image inside /public. */
  image: string
  noindex?: boolean
}

export const routes = ['/', ...projects.map((p) => `/work/${p.slug}`)]

export function getMeta(path: string): Meta {
  if (path === '/')
    return {
      title: `${site.name} | ${site.role} for businesses`,
      description:
        'Freelance web developer creating responsive business websites, restaurant sites, online shops and landing pages. See recent work and start a project.',
      image: '/og.png',
    }
  const project = findProject(path.match(/^\/work\/([^/]+)\/?$/)?.[1])
  if (project)
    return { title: `${project.name} case study | ${site.name}`, description: project.summary, image: '/og.png' }
  return {
    title: `Page not found | ${site.name}`,
    description: 'This page does not exist.',
    image: '/og.png',
    noindex: true,
  }
}
