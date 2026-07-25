import { useEffect } from 'react'

const siteName = 'Zwivhuya Davhana'
const defaultDescription = 'Software Developer and Test Engineer creating reliable, user-friendly digital products.'

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value))
}

function Seo({ title, description = defaultDescription }) {
  useEffect(() => {
    document.title = title ? `${title} | ${siteName}` : `${siteName} | Software Developer & Test Engineer`
    upsertMeta('meta[name="description"]', { name: 'description', content: description })
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: document.title })
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description })
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: window.location.href })
  }, [title, description])

  return null
}

export default Seo
