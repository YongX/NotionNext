jest.mock('notion-utils', () => ({
  idToUuid: id =>
    `${id.slice(0, 8)}-${id.slice(8, 12)}-${id.slice(12, 16)}-${id.slice(
      16,
      20
    )}-${id.slice(20)}`
}))

import { convertInnerUrl } from '@/lib/db/notion/convertInnerUrl'

describe('convertInnerUrl', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
    window.history.replaceState({}, '', 'http://localhost/notice')
  })

  it('does not reset external links to the current tab after article rendering', () => {
    document.body.innerHTML = `<div id="notion-article">
      <a class="notion-link" href="https://example.com/docs" target="_blank" rel="nofollow">External</a>
    </div>`
    convertInnerUrl({ allPages: [] })
    const link = document.querySelector('a')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link.rel.split(' ')).toEqual(expect.arrayContaining(['nofollow', 'noopener', 'noreferrer']))
  })

  it('opens mapped Notion links and ordinary body links in new tabs when enabled', () => {
    document.body.innerHTML = `<div id="notion-article">
      <a class="notion-page-link" href="https://www.notion.so/4aea95fb3fd5fcf81846aaaaaaaaaaaa">Notion page</a>
      <a href="/posts/demo">Internal</a>
      <a href="//external.example.com/docs">External</a>
    </div>`
    convertInnerUrl({
      allPages: [{ short_id: 'fcf8-1846-aaaaaaaaaaaa', href: '/links' }],
      openLinksInNewTab: true
    })
    expect(document.querySelector('.notion-page-link')).toHaveAttribute('href', '/links')
    for (const link of document.querySelectorAll('a')) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })

  it('leaves same-document anchors and non-web protocols in the current page', () => {
    document.body.innerHTML = `<div id="notion-article">
      <a href="#section" target="_blank">Anchor</a>
      <a href="http://localhost/notice#section" target="_blank">Absolute anchor</a>
      <a href="mailto:test@example.com">Mail</a>
      <a href="tel:1234">Phone</a>
      <a href="http://[">Invalid</a>
    </div>`
    expect(() => convertInnerUrl({ allPages: [], openLinksInNewTab: true })).not.toThrow()
    const links = document.querySelectorAll('a')
    expect(links[0]).toHaveAttribute('target', '_self')
    expect(links[1]).toHaveAttribute('target', '_self')
    expect(links[2]).not.toHaveAttribute('target')
    expect(links[3]).not.toHaveAttribute('target')
  })

  it('can keep mapped and other internal links in the current tab when disabled', () => {
    document.body.innerHTML = `<div id="notion-article">
      <a class="notion-link" href="http://localhost/other" target="_blank">Internal</a>
    </div>`
    convertInnerUrl({ allPages: [], openLinksInNewTab: false })
    expect(document.querySelector('a')).toHaveAttribute('target', '_self')
  })

  it('maps notice links to published Page records from allLinkPages', () => {
    document.body.innerHTML = `
      <div id="notion-article">
        <a class="notion-link" href="https://www.notion.so/4aea95fb3fd5fcf81846aaaaaaaaaaaa" target="_blank">Links</a>
      </div>
    `

    convertInnerUrl({
      allPages: [
        {
          title: 'Links',
          type: 'Page',
          href: '/links',
          slug: 'links',
          short_id: 'fcf8-1846-aaaaaaaaaaaa'
        }
      ],
      lang: undefined
    })

    expect(document.querySelector('a.notion-link')).toHaveAttribute(
      'href',
      '/links'
    )
  })

  it('does not resolve Page links when only post navigation data is present', () => {
    const rawNotionUrl =
      'https://www.notion.so/4aea95fb3fd5fcf81846aaaaaaaaaaaa'
    document.body.innerHTML = `
      <div id="notion-article">
        <a class="notion-link" href="${rawNotionUrl}" target="_blank">Links</a>
      </div>
    `

    convertInnerUrl({
      allPages: [
        {
          title: 'Post only',
          type: 'Post',
          href: '/post-only',
          slug: 'post-only',
          short_id: '1111-2222-bbbbbbbbbbbb'
        }
      ],
      lang: undefined
    })

    expect(document.querySelector('a.notion-link')).toHaveAttribute(
      'href',
      rawNotionUrl
    )
  })

  it('keeps published Page slugs ahead of parent-path fallback', () => {
    document.body.innerHTML = `
      <div id="notion-article">
        <a class="notion-page-link" href="https://www.notion.so/4aea95fb3fd5fcf81846aaaaaaaaaaaa" target="_blank">Links</a>
      </div>
    `

    convertInnerUrl({
      allPages: [
        {
          title: 'Links',
          type: 'Page',
          href: '/links',
          slug: 'links',
          short_id: 'fcf8-1846-aaaaaaaaaaaa'
        }
      ],
      lang: undefined,
      innerPageUrlParentPath: true
    })

    expect(document.querySelector('a.notion-page-link')).toHaveAttribute(
      'href',
      '/links'
    )
  })

  it('can append unresolved Notion child pages to the current article path', () => {
    window.history.replaceState({}, '', 'http://localhost/article/parent-post')
    document.body.innerHTML = `
      <div id="notion-article">
        <a class="notion-page-link" href="https://www.notion.so/4aea95fb3fd5fcf81846aaaaaaaaaaaa" target="_blank">Child page</a>
      </div>
    `

    convertInnerUrl({
      allPages: [],
      lang: undefined,
      innerPageUrlParentPath: true
    })

    expect(document.querySelector('a.notion-page-link')).toHaveAttribute(
      'href',
      '/article/parent-post/4aea95fb3fd5fcf81846aaaaaaaaaaaa'
    )
  })

  it('strips query params before extracting Notion ID', () => {
    // Notion URLs often include ?pvs=4 which must not break ID extraction
    document.body.innerHTML = `
      <div id="notion-article">
        <a class="notion-link" href="https://www.notion.so/4aea95fb3fd5fcf81846aaaaaaaaaaaa?pvs=4" target="_blank">Links</a>
      </div>
    `

    convertInnerUrl({
      allPages: [
        {
          title: 'Links',
          type: 'Page',
          href: '/links',
          slug: 'links',
          short_id: 'fcf8-1846-aaaaaaaaaaaa'
        }
      ],
      lang: undefined
    })

    expect(document.querySelector('a.notion-link')).toHaveAttribute(
      'href',
      '/links'
    )
  })

  it('strips hash fragment before extracting Notion ID', () => {
    document.body.innerHTML = `
      <div id="notion-article">
        <a class="notion-link" href="https://www.notion.so/4aea95fb3fd5fcf81846aaaaaaaaaaaa#section" target="_blank">Links</a>
      </div>
    `

    convertInnerUrl({
      allPages: [
        {
          title: 'Links',
          type: 'Page',
          href: '/links',
          slug: 'links',
          short_id: 'fcf8-1846-aaaaaaaaaaaa'
        }
      ],
      lang: undefined
    })

    expect(document.querySelector('a.notion-link')).toHaveAttribute(
      'href',
      '/links'
    )
  })
})
