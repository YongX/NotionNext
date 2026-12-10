import { idToUuid } from 'notion-utils'
import { checkStrIsNotionId, getLastPartOfUrl, isBrowser } from '../../utils'

/**
 * 处理页面内连接跳转:
 * 1.按正文链接配置决定打开方式，页内锚点保留在当前窗口
 * 2.url是notion-id，转成站内文章链接
 */
export const convertInnerUrl = ({
  allPages,
  lang,
  innerPageUrlParentPath = false,
  openLinksInNewTab = false
}) => {
  if (!isBrowser) {
    return
  }
  const allAnchorTags = document
    ?.getElementById('notion-article')
    ?.querySelectorAll('a[href]')

  if (!allAnchorTags) {
    return
  }
  const { origin, pathname, search } = window.location
  const currentPathLang = pathname.split('/').filter(Boolean)[0]
  const langPrefix = lang === currentPathLang ? '/' + lang : ''
  const currentPath = pathname.replace(/\/$/, '') || '/'
  for (const anchorTag of allAnchorTags) {
    // url替换成slug
    if (anchorTag.matches('a.notion-link, a.notion-collection-card, a.notion-page-link')) {
      // 如果url是一个Notion_id，尝试匹配成博客的文章内链
      // 先去除查询参数和 hash，避免 ?pvs=4 等后缀干扰 ID 提取
      let hrefPath = anchorTag.href
      try {
        hrefPath = new URL(anchorTag.href).pathname
      } catch (_) {
        // 非标准 URL，回退到手动去 query/hash
        hrefPath = anchorTag.href.split('?')[0].split('#')[0]
      }
      const slug = getLastPartOfUrl(hrefPath)
      if (checkStrIsNotionId(slug)) {
        const slugPage = allPages?.find(page => {
          return idToUuid(slug).indexOf(page.short_id) === 14
        })
        if (slugPage) {
          anchorTag.href = langPrefix + slugPage?.href
        } else if (
          innerPageUrlParentPath &&
          anchorTag.classList?.contains('notion-page-link')
        ) {
          anchorTag.href =
            currentPath === '/' ? `/${slug}` : `${currentPath}/${slug}`
        }
      }
    }
    let url
    try {
      url = new URL(anchorTag.href)
    } catch {
      continue
    }
    if (!['http:', 'https:'].includes(url.protocol)) continue

    const sameOrigin = url.origin === origin
    const isPageAnchor = anchorTag.getAttribute('href').startsWith('#') ||
      (sameOrigin && url.pathname === pathname && url.search === search && Boolean(url.hash))
    const newTab = !isPageAnchor &&
      (openLinksInNewTab || !sameOrigin || anchorTag.href.endsWith('#'))
    anchorTag.target = newTab ? '_blank' : '_self'
    if (newTab) {
      anchorTag.rel = [...new Set(
        `${anchorTag.rel} noopener noreferrer`.split(/\s+/).filter(Boolean)
      )].join(' ')
    }
  }
}
