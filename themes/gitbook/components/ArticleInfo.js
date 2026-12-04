import { useGlobal } from '@/lib/global'

const toDateTime = value => {
  if (!value) return undefined
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString()
}

/**
 * 文章发布与更新时间。
 */
export default function ArticleInfo({ post, className = 'mt-3 mb-6' }) {
  const { locale } = useGlobal()
  const published = post?.publishDay || post?.date?.start_date
  const updated = post?.lastEditedDay

  if (!published && !updated) {
    return null
  }

  return (
    <dl
      className={`flex flex-wrap gap-x-5 gap-y-1 text-sm leading-6 text-gray-600 dark:text-gray-400 ${className}`}
    >
      {published && (
        <div className='flex gap-1.5'>
          <dt>{locale.COMMON.POST_TIME}</dt>
          <dd>
            <time
              dateTime={toDateTime(post?.date?.start_date || post?.publishDate)}
            >
              {published}
            </time>
          </dd>
        </div>
      )}
      {updated && (
        <div className='flex gap-1.5'>
          <dt>{locale.COMMON.LAST_EDITED_TIME}</dt>
          <dd>
            <time dateTime={toDateTime(post?.lastEditedDate)}>{updated}</time>
          </dd>
        </div>
      )}
    </dl>
  )
}
