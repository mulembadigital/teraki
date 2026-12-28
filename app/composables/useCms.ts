import type { Service } from '~/data/services'
import { services as staticServices } from '~/data/services'
import type { Project } from '~/data/projects'
import { projects as staticProjects } from '~/data/projects'
import type { Faq } from '~/data/faqs'
import { faqs as staticFaqs } from '~/data/faqs'
import type { Job } from '~/data/jobs'
import { jobs as staticJobs } from '~/data/jobs'
import type { Testimonial } from '~/data/testimonials'
import { testimonials as staticTestimonials } from '~/data/testimonials'
import type { Site } from '~/data/site'
import { site as staticSite } from '~/data/site'

export interface CmsContent {
  site: Site
  services: Service[]
  projects: Project[]
  faqs: Faq[]
  jobs: Job[]
  testimonials: Testimonial[]
}

const fallbackContent: CmsContent = {
  site: staticSite,
  services: staticServices,
  projects: staticProjects,
  faqs: staticFaqs,
  jobs: staticJobs,
  testimonials: staticTestimonials,
}

export function useCms() {
  return useState<CmsContent>('cms-content', () => fallbackContent)
}

export function useCmsContent() {
  const cms = useCms()
  return {
    site: computed(() => cms.value.site),
    services: computed(() => cms.value.services),
    projects: computed(() => cms.value.projects),
    faqs: computed(() => cms.value.faqs),
    jobs: computed(() => cms.value.jobs),
    testimonials: computed(() => cms.value.testimonials),
  }
}

function mediaUrl(media: any, cmsUrl: string): string | null {
  const url = media?.url
  if (!url) return null
  if (/^https?:\/\//.test(url)) return url
  return `${cmsUrl.replace(/\/$/, '')}${url.startsWith('/') ? '' : '/'}${url}`
}

function safe(promise: Promise<any>, fallback: any, label: string): Promise<any> {
  return promise.catch((error: any) => {
    console.warn(`[cms] ${label} indisponível; a usar dados locais.`, error?.message || error)
    return fallback
  })
}

let cmsPromise: Promise<CmsContent> | null = null

export function loadCmsContent(strapi: any, cmsUrl: string): Promise<CmsContent> {
  if (!cmsUrl) return Promise.resolve(fallbackContent)
  if (!cmsPromise) cmsPromise = fetchCmsContent(strapi, cmsUrl)
  return cmsPromise
}

async function fetchCmsContent(strapi: any, cmsUrl: string): Promise<CmsContent> {
  const fetchOptions = { timeout: 6000 }
  const query = { populate: '*', pagination: { pageSize: 100 } }

  const [servicesRes, projectsRes, jobsRes, faqsRes, testimonialsRes, siteRes] = await Promise.all([
    safe(strapi.find('services', { ...query, sort: ['order:asc'] }, fetchOptions), null, 'serviços'),
    safe(strapi.find('projects', { ...query, sort: ['order:asc'] }, fetchOptions), null, 'projetos'),
    safe(strapi.find('jobs', { ...query }, fetchOptions), null, 'vagas'),
    safe(strapi.find('faqs', { ...query, sort: ['order:asc'] }, fetchOptions), null, 'FAQ'),
    safe(strapi.find('testimonials', { ...query, sort: ['order:asc'] }, fetchOptions), null, 'testemunhos'),
    safe(strapi.findOne('site-setting', undefined, { populate: '*' }, fetchOptions), null, 'configurações do site'),
  ])

  const services: Service[] = servicesRes?.data?.length
    ? servicesRes.data.map((s: any): Service => {
        const base = staticServices.find(item => item.slug === s.slug)
        return {
          slug: s.slug,
          title: s.title,
          shortTitle: s.shortTitle || s.title,
          icon: s.icon || base?.icon || 'Wrench',
          summary: s.summary || '',
          intro: s.intro || '',
          deliverables: (s.deliverables || []).map((d: any) => d?.text).filter(Boolean),
          process: (s.process || []).map((p: any) => ({ title: p?.title || '', text: p?.text || '' })),
          image: {
            slot: `service-${s.slug}`,
            src: mediaUrl(s.image, cmsUrl),
            alt: s.image?.alternativeText || base?.image.alt || s.title,
          },
        }
      })
    : fallbackContent.services

  const projects: Project[] = projectsRes?.data?.length
    ? projectsRes.data.map((p: any): Project => {
        const base = staticProjects.find(item => item.id === p.slug)
        const sector = p.sector?.name || p.sector?.data?.name || base?.sector || ''
        const media = (item: any, kind: string) => ({
          slot: `${kind}-${p.slug}`,
          src: mediaUrl(item, cmsUrl),
          alt: item?.alternativeText || base?.image.alt || p.title,
        })
        return {
          id: p.slug,
          title: p.title,
          sector,
          location: p.location || base?.location || '',
          year: Number(p.year) || base?.year || new Date().getFullYear(),
          summary: p.summary || '',
          body: (p.body || []).map((b: any) => b?.text).filter(Boolean),
          scope: (p.scope || []).map((b: any) => b?.text).filter(Boolean),
          image: {
            slot: `project-${p.slug}`,
            src: mediaUrl(p.image, cmsUrl),
            alt: p.image?.alternativeText || base?.image.alt || p.title,
          },
          detail1: media(p.detail1, 'project-detalhe-1'),
          detail2: media(p.detail2, 'project-detalhe-2'),
        }
      })
    : fallbackContent.projects

  const jobs: Job[] = jobsRes?.data?.length
    ? jobsRes.data
        .filter((j: any) => j.isOpen !== false)
        .map((j: any): Job => ({
          id: j.slug || String(j.id),
          title: j.title,
          location: j.location || 'Huambo',
          type: j.type || 'Tempo inteiro',
          department: j.department || '',
          summary: j.summary || '',
          requirements: (j.requirements || []).map((r: any) => r?.text).filter(Boolean),
        }))
    : fallbackContent.jobs

  const faqs: Faq[] = faqsRes?.data?.length
    ? faqsRes.data.map((f: any): Faq => ({ question: f.question, answer: f.answer }))
    : fallbackContent.faqs

  const testimonials: Testimonial[] = testimonialsRes?.data?.length
    ? testimonialsRes.data.map((t: any): Testimonial => ({
        quote: t.quote || '',
        name: t.author || 'Cliente',
        role: t.role || '',
      }))
    : fallbackContent.testimonials

  const rawSite = siteRes?.data
  const site: Site = rawSite
    ? {
        ...fallbackContent.site,
        name: rawSite.name || fallbackContent.site.name,
        legalName: rawSite.legalName || fallbackContent.site.legalName,
        tagline: rawSite.tagline || fallbackContent.site.tagline,
        city: rawSite.city || fallbackContent.site.city,
        province: rawSite.province || fallbackContent.site.province,
        address: rawSite.address || fallbackContent.site.address,
        phone: rawSite.phone || fallbackContent.site.phone,
        whatsapp: rawSite.whatsapp || fallbackContent.site.whatsapp,
        email: rawSite.email || fallbackContent.site.email,
        hours: rawSite.hours || fallbackContent.site.hours,
        domain: rawSite.domain || fallbackContent.site.domain,
        socials: rawSite.socials?.length
          ? rawSite.socials.map((s: any) => ({ label: s?.label || '', href: s?.href || '#' }))
          : fallbackContent.site.socials,
      }
    : fallbackContent.site

  return {
    site,
    services,
    projects,
    jobs: jobs.length ? jobs : fallbackContent.jobs,
    faqs,
    testimonials,
  }
}
