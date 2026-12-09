import LazyImage from '@/components/LazyImage'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import HomePageStyle from './HomePageStyle'
import SocialButton from './SocialButton'

const displayDay = value => {
  if (!value) return ''
  const [year, month, day] = value.split('T')[0].split('-')
  return year && month && day
    ? `${year}.${month.padStart(2, '0')}.${day.padStart(2, '0')}`
    : ''
}

export function HomePostList({ posts = [], headingAs: Title = 'h3' }) {
  const visiblePosts = posts.filter(post => post.title && post.href)
  if (visiblePosts.length === 0) {
    return <p className='gitbook-home-empty'>还没有公开的文章。</p>
  }

  return (
    <ul className='gitbook-home-posts'>
      {visiblePosts.map(post => {
        const dateTime = post.lastEditedDate || post.date?.start_date
        const day = displayDay(post.lastEditedDay || dateTime)
        return (
          <li key={post.id || post.href}>
            <SmartLink href={post.href} className='gitbook-home-post'>
              <div className='gitbook-home-post-copy'>
                <Title className='gitbook-home-post-title'>{post.title}</Title>
                <div className='gitbook-home-post-meta'>
                  {post.category && <span>{post.category}</span>}
                  {day && <time dateTime={dateTime}>{day}</time>}
                </div>
              </div>
              <i className='fas fa-arrow-right' aria-hidden='true' />
            </SmartLink>
          </li>
        )
      })}
    </ul>
  )
}

/** 分类入口复用公开导航数据，完整展示该主题下的文章。 */
export function HomeCategoryPage({ category, allNavPages = [] }) {
  const posts = allNavPages.filter(post => post.category?.includes(category))

  return (
    <div className='gitbook-home gitbook-home-category'>
      <HomePageStyle />
      <SmartLink href='/' className='gitbook-home-archive gitbook-home-back'>
        <i className='fas fa-arrow-left' aria-hidden='true' /> 返回主页
      </SmartLink>
      <div className='gitbook-home-section-heading'>
        <h1>{category}</h1>
        <span className='gitbook-home-count'>{posts.length} 篇文章</span>
      </div>
      <HomePostList posts={posts} headingAs='h2' />
    </div>
  )
}

/** 首页沿用站点资料和公开文章数据，不单独维护个人资料。 */
export default function HomePage({
  siteInfo,
  latestPosts = [],
  categoryOptions = [],
  postCount = 0
}) {
  const author = siteConfig('AUTHOR') || siteInfo?.title
  const bio = String(siteConfig('BIO') || '').trim()
  const categories = categoryOptions.filter(category => category.count > 0)
  const recentPosts = latestPosts.filter(post => post.title && post.href).slice(0, 4)

  return (
    <div className='gitbook-home'>
      <HomePageStyle />

      <section id='home-profile' className='gitbook-home-intro' aria-labelledby='home-title'>
        <div className='gitbook-home-profile'>
          {siteInfo?.icon && (
            <div className='gitbook-home-avatar'>
              <LazyImage
                src={siteInfo.icon}
                fallbackSrc={siteConfig('BLOG_FAVICON') || '/favicon.ico'}
                width={88}
                height={88}
                alt={author}
                priority
              />
            </div>
          )}
          <div className='gitbook-home-heading'>
            <h1 id='home-title'>{author}</h1>
            {bio && bio !== author && <p className='gitbook-home-bio'>{bio}</p>}
            <p className='gitbook-home-welcome'>先随便看看吧</p>
          </div>
        </div>

        <div className='gitbook-home-actions'>
          <a className='gitbook-home-browse' href='#home-recent'>
            浏览笔记 <i className='fas fa-arrow-down' aria-hidden='true' />
          </a>
          <SocialButton />
        </div>
      </section>

      <section id='home-recent' className='gitbook-home-section' aria-labelledby='home-recent-title'>
        <div className='gitbook-home-section-heading'>
          <h2 id='home-recent-title'>最近更新</h2>
          <SmartLink href='/archive' className='gitbook-home-archive'>
            全部文章 <i className='fas fa-arrow-right' aria-hidden='true' />
          </SmartLink>
        </div>

        <HomePostList posts={recentPosts} />
      </section>

      {categories.length > 0 && (
        <section id='home-topics' className='gitbook-home-section' aria-labelledby='home-topics-title'>
          <div className='gitbook-home-section-heading'>
            <h2 id='home-topics-title'>写些什么</h2>
            <span className='gitbook-home-count'>共 {postCount} 篇</span>
          </div>
          <ul className='gitbook-home-topics'>
            {categories.map(category => (
              <li key={category.name}>
                <SmartLink href={`/category/${encodeURIComponent(category.name)}`}>
                  <span>{category.name}</span>
                  <span className='gitbook-home-topic-count'>
                    {category.count} 篇 <i className='fas fa-arrow-right' aria-hidden='true' />
                  </span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
