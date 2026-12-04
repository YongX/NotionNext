import { render, screen } from '@testing-library/react'
import ArticleInfo from '@/themes/gitbook/components/ArticleInfo'

jest.mock('@/lib/global', () => ({
  useGlobal: () => ({
    locale: {
      COMMON: { POST_TIME: '发布于', LAST_EDITED_TIME: '最后更新' }
    }
  })
}))

describe('GitBook article dates', () => {
  it('keeps the publication date separate from the actual last edit date', () => {
    const { container } = render(
      <ArticleInfo
        post={{
          date: { start_date: '2025-01-20' },
          publishDay: '2025-1-20',
          lastEditedDay: '2026-7-22',
          lastEditedDate: '2026-07-22T08:00:00.000Z'
        }}
      />
    )

    expect(screen.getByText('发布于').parentElement).toHaveTextContent(
      '2025-1-20'
    )
    expect(screen.getByText('最后更新').parentElement).toHaveTextContent(
      '2026-7-22'
    )
    expect(container.querySelectorAll('time')[0]).toHaveAttribute(
      'datetime',
      '2025-01-20T00:00:00.000Z'
    )
    expect(container.querySelectorAll('time')[1]).toHaveAttribute(
      'datetime',
      '2026-07-22T08:00:00.000Z'
    )
  })

  it('does not invent an update date when only the publication date exists', () => {
    render(<ArticleInfo post={{ date: { start_date: '2025-01-20' } }} />)

    expect(screen.getByText('发布于')).toBeInTheDocument()
    expect(screen.queryByText('最后更新')).not.toBeInTheDocument()
  })

  it('does not use the last edit date as a missing publication date', () => {
    render(<ArticleInfo post={{ lastEditedDay: '2026-7-22' }} />)

    expect(screen.getByText('最后更新')).toBeInTheDocument()
    expect(screen.queryByText('发布于')).not.toBeInTheDocument()
  })

  it.each([undefined, {}])(
    'renders no metadata when the post has no dates: %s',
    post => {
      const { container } = render(<ArticleInfo post={post} />)
      expect(container).toBeEmptyDOMElement()
    }
  )
})
