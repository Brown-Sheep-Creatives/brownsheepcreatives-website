import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { site } from '../config/site'

type SeoProps = {
  /** Page title without the studio suffix; omit on the home page. */
  title?: string
  description: string
  /** Image URL (imported asset or absolute); defaults to the favicon. */
  image?: string
  type?: 'website' | 'article' | 'video.game'
  /** Structured data (schema.org) for rich search results. */
  jsonLd?: Record<string, unknown>
}

const DEFAULT_IMAGE = '/favicon.svg'

function absolute(url: string) {
  return url.startsWith('http') ? url : `${site.url}${url.startsWith('/') ? '' : '/'}${url}`
}

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.content = content
}

function setLink(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.rel = rel
    document.head.appendChild(element)
  }
  element.href = href
}

/**
 * Per-page <head> tags: title, description, canonical URL, Open Graph / Twitter cards,
 * robots and JSON-LD. Updates the existing tags from index.html so crawlers that don't
 * run JavaScript still see sensible defaults.
 */
export default function Seo({ title, description, image = DEFAULT_IMAGE, type = 'website', jsonLd }: SeoProps) {
  const { pathname } = useLocation()

  useEffect(() => {
    const fullTitle = title ? `${title} | ${site.name}` : `${site.name} — Rebellious Indie Games`
    const url = `${site.url}${pathname}`
    const imageUrl = absolute(image)

    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('name', 'robots', site.indexable ? 'index, follow' : 'noindex, nofollow')
    setLink('canonical', url)

    setMeta('property', 'og:site_name', site.name)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', imageUrl)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', imageUrl)

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.seo = 'page'
    script.textContent = JSON.stringify(
      jsonLd ?? { '@context': 'https://schema.org', '@type': 'Organization', name: site.name, url: site.url },
    )
    document.head.querySelectorAll('script[data-seo="page"]').forEach((el) => el.remove())
    document.head.appendChild(script)
  }, [title, description, image, type, jsonLd, pathname])

  return null
}
