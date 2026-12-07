// Per-page <title>, description and canonical URL. Used by the build-time
// prerender (scripts/prerender.mjs) and by the client after navigation.
export const SITE = 'https://natelandon.dev'

export type PageMeta = { title: string; description: string }

export const pageMeta: Record<string, PageMeta> = {
  '/': {
    title: 'Nate Landon · Senior Full-Stack Engineer',
    description:
      'Nathaniel Landon, senior full-stack software engineer: C#/.NET, SQL Server, React, TypeScript, accessible UI and AI features.',
  },
  '/the-route': {
    title: 'Experience · Nate Landon',
    description:
      'Nathaniel Landon’s work history: Boulder County, the State of Vermont, Entergy and more, building enterprise web apps from data model to UI.',
  },
  '/attractions': {
    title: 'Projects · Nate Landon',
    description:
      'Projects by Nathaniel Landon, including Arches Visitation Analytics (React, D3, FastAPI and a local LLM) and this Route 66-themed portfolio.',
  },
  '/badges': {
    title: 'Certifications and badges · Nate Landon',
    description:
      'Certifications and learning badges earned by Nathaniel Landon from Microsoft, Google, AWS and IBM.',
  },
  '/contact': {
    title: 'Contact · Nate Landon',
    description: 'Get in touch with Nathaniel Landon by email or on LinkedIn and GitHub.',
  },
}

export const notFoundMeta: PageMeta = {
  title: 'Page not found · Nate Landon',
  description: 'This page doesn’t exist on natelandon.dev.',
}

export const canonicalFor = (path: string) => SITE + (path === '/' ? '/' : path)
