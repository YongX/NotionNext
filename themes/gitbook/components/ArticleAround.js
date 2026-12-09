import { useGlobal } from '@/lib/global'
import SmartLink from '@/components/SmartLink'

/**
 * 上一篇，下一篇文章
 * @param {prev,next} param0
 * @returns
 */
export default function ArticleAround({ prev, next }) {
  const { locale } = useGlobal()

  if (!prev && !next) {
    return <></>
  }

  return (
    <nav className='gitbook-article-around' aria-label='相邻文章'>
      {prev ? <SmartLink
        href={prev.href}
        passHref
        className='gitbook-article-adjacent'>
        <i className='fas fa-arrow-left' aria-hidden='true' />
        <div>
          <span className='gitbook-adjacent-label'>{locale.COMMON.PREV_POST}</span>
          <span className='gitbook-adjacent-title'>{prev.title}</span>
        </div>
      </SmartLink> : <span />}

      {next ? <SmartLink
        href={next.href}
        passHref
        className='gitbook-article-adjacent gitbook-article-next'>
        <div>
          <span className='gitbook-adjacent-label'>{locale.COMMON.NEXT_POST}</span>
          <span className='gitbook-adjacent-title'>{next.title}</span>
        </div>
        <i className='fas fa-arrow-right' aria-hidden='true' />
      </SmartLink> : <span />}
    </nav>
  )
}
