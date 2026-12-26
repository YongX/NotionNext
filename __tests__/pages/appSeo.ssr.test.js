/** @jest-environment node */
import { renderToString } from 'react-dom/server'
import { HeadManagerContext } from 'next/dist/shared/lib/head-manager-context.shared-runtime'
import Loadable from 'next/dist/shared/lib/loadable.shared-runtime'
import App from '@/pages/_app'

// Exercise the real Pages Router head collector and the theme's dynamic boundary.
jest.unmock('next/head')
jest.unmock('next/dynamic')
jest.mock('next/config', () => () => ({
  publicRuntimeConfig: { THEMES: ['gitbook'] }
}))
jest.mock('@/themes/gitbook', () => ({
  LayoutBase: ({ children }) => <main>{children}</main>
}))
jest.mock('@/components/ExternalPlugins', () => () => null)
jest.mock('@/components/PWAInstaller', () => () => null)
jest.mock('@clerk/nextjs', () => ({
  ClerkProvider: ({ children }) => children,
  useUser: () => ({ isLoaded: true, isSignedIn: false })
}))

const siteInfo = {
  title: 'Example',
  description: 'Example description',
  link: 'https://example.org'
}
const pageProps = {
  siteInfo,
  NOTION_CONFIG: {
    THEME: 'gitbook',
    LINK: siteInfo.link,
    SEO_BING_SITE_VERIFICATION: 'bing-fixture',
    SEO_BAIDU_SITE_VERIFICATION: 'baidu-fixture',
    SEO_GOOGLE_SITE_VERIFICATION: 'google-fixture'
  }
}

async function renderHome() {
  // Next preloads known dynamic imports before rendering each request.
  await Loadable.preloadAll()
  const manager = { mountedInstances: new Set(), updateHead: jest.fn() }
  const body = renderToString(
    <HeadManagerContext.Provider value={manager}>
      <App Component={() => <p>Homepage</p>} pageProps={pageProps} />
    </HeadManagerContext.Provider>
  )
  const head = manager.updateHead.mock.lastCall?.[0] || []
  return { body, head }
}

function expectSeo({ head, body }) {
  const title = `${siteInfo.title} | ${siteInfo.description}`
  const single = (type, attrs = {}) => {
    const matches = head.filter(
      tag =>
        tag.type === type &&
        Object.entries(attrs).every(([key, value]) => tag.props[key] === value)
    )
    expect(matches).toHaveLength(1)
    return matches[0].props
  }

  for (const [name, content] of Object.entries({
    'msvalidate.01': pageProps.NOTION_CONFIG.SEO_BING_SITE_VERIFICATION,
    'baidu-site-verification':
      pageProps.NOTION_CONFIG.SEO_BAIDU_SITE_VERIFICATION,
    'google-site-verification':
      pageProps.NOTION_CONFIG.SEO_GOOGLE_SITE_VERIFICATION,
    description: siteInfo.description,
    'twitter:title': title
  })) {
    expect(single('meta', { name }).content).toBe(content)
  }
  expect(body).not.toMatch(/msvalidate\.01|(?:baidu|google)-site-verification/)
  expect(single('title').children).toBe(title)
  expect(single('link', { rel: 'canonical' }).href).toBe(siteInfo.link)
  expect(single('meta', { property: 'og:title' }).content).toBe(title)
  expect(single('meta', { property: 'og:url' }).content).toBe(siteInfo.link)
  const jsonLd = single('script', { type: 'application/ld+json' })
  expect(JSON.parse(jsonLd.dangerouslySetInnerHTML.__html)).toMatchObject({
    '@type': 'WebSite',
    url: siteInfo.link
  })
}

it('emits one set of SEO tags before and after the theme layout loads', async () => {
  const cold = await renderHome()
  const warm = await renderHome()
  expect(cold.body).not.toContain('Homepage')
  expect(warm.body).toContain('<main><p>Homepage</p></main>')
  expectSeo(cold)
  expectSeo(warm)
})
