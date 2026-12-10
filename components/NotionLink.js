import { siteConfig } from '@/lib/config'

const EXTERNAL_HTTP_LINK = /^https?:\/\//i

const mergeRelValues = (...values) => {
  const rel = new Set()

  values
    .filter(Boolean)
    .join(' ')
    .split(/\s+/)
    .filter(Boolean)
    .forEach(token => rel.add(token))

  return rel.size > 0 ? Array.from(rel).join(' ') : undefined
}

const isExternalHttpLink = (href, siteOrigin) => {
  if (typeof href !== 'string' || !EXTERNAL_HTTP_LINK.test(href)) {
    return false
  }

  if (!siteOrigin) {
    return true
  }

  try {
    const hrefUrl = new URL(href)
    return hrefUrl.origin !== siteOrigin
  } catch {
    return true
  }
}

export const shouldOpenNotionLinkInNewTab = (
  href, target, siteOrigin, openInternalLinks = false
) => {
  if (typeof href === 'string' && href.startsWith('#')) return false

  if (target === '_blank') {
    return true
  }

  const fallbackOrigin =
    siteOrigin ||
    (typeof window !== 'undefined' && window.location
      ? window.location.origin
      : null)

  if (openInternalLinks && typeof href === 'string' && href) {
    try {
      const url = new URL(href, fallbackOrigin || 'https://notionnext.local')
      return ['http:', 'https:'].includes(url.protocol)
    } catch {
      return false
    }
  }

  return isExternalHttpLink(href, fallbackOrigin)
}

const NotionLink = ({ href, target, rel, ...props }) => {
  const shouldOpenInNewTab = shouldOpenNotionLinkInNewTab(
    href, target, undefined, siteConfig('POST_LINK_OPEN_NEW_TAB', true)
  )
  const normalizedTarget = typeof href === 'string' && href.startsWith('#')
    ? undefined
    : shouldOpenInNewTab ? '_blank' : target
  const normalizedRel = shouldOpenInNewTab
    ? mergeRelValues(rel, 'noopener noreferrer')
    : rel

  return (
    <a {...props} href={href} target={normalizedTarget} rel={normalizedRel} />
  )
}

export default NotionLink
