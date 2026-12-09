import { completeRootCollectionQuery } from '@/lib/db/notion/completeRootCollectionQuery'

const pageId = '11111111-1111-1111-1111-111111111111'

function fixture() {
  return {
    block: {
      [pageId]: { value: { value: {
        id: pageId,
        type: 'collection_view_page',
        collection_id: 'collection',
        view_ids: ['selected', 'other'],
        space_id: 'space'
      } } }
    },
    collection_view: {
      selected: { value: { value: {
        id: 'selected',
        type: 'table',
        format: {
          collection_group_by: { property: 'category', type: 'select' },
          property_filters: [{ filter: { property: 'status' } }]
        },
        query2: {
          filter: { property: 'year' },
          sort: [{ property: 'date', direction: 'descending' }]
        },
        page_sort: ['excluded']
      } } }
    },
    collection_query: {
      collection: {
        selected: { table_groups: { type: 'groups', results: [] } },
        other: { collection_group_results: { blockIds: ['other-view-row'] } }
      }
    }
  }
}

it('loads grouped catalog rows with the selected view filters and merges their blocks', async () => {
  const recordMap = fixture()
  const originalView = JSON.parse(JSON.stringify(recordMap.collection_view.selected))
  const notion = {
    getCollectionData: jest.fn().mockResolvedValue({
      result: { reducerResults: {
        collection_group_results: { blockIds: ['published'] }
      } },
      recordMap: { block: { published: { value: { id: 'published' } } } }
    })
  }
  const result = await completeRootCollectionQuery(recordMap, pageId, notion)
  const [collectionId, viewId, view] = notion.getCollectionData.mock.calls[0]
  expect([collectionId, viewId]).toEqual(['collection', 'selected'])
  expect(view.format.collection_group_by).toBeUndefined()
  expect(view.format.property_filters).toEqual(originalView.value.value.format.property_filters)
  expect(view.query2).toEqual(originalView.value.value.query2)
  expect(recordMap.collection_view.selected).toEqual(originalView)
  expect(result.collection_query.collection.selected.collection_group_results.blockIds).toEqual(['published'])
  expect(result.collection_query.collection.other.collection_group_results.blockIds).toEqual(['other-view-row'])
  expect(result.block.published.value.id).toBe('published')
})

it.each([{ blockIds: [] }, { blockIds: ['published'] }])('keeps explicit row results unchanged: %j', async ({ blockIds }) => {
  const recordMap = fixture()
  recordMap.collection_query.collection.selected.collection_group_results = { blockIds }
  const notion = { getCollectionData: jest.fn() }
  await completeRootCollectionQuery(recordMap, pageId, notion)
  expect(notion.getCollectionData).not.toHaveBeenCalled()
})

it('does not alter embedded grouped views in an ordinary article', async () => {
  const recordMap = fixture()
  recordMap.block[pageId].value.value.type = 'page'
  const notion = { getCollectionData: jest.fn() }
  await completeRootCollectionQuery(recordMap, pageId, notion)
  expect(notion.getCollectionData).not.toHaveBeenCalled()
})

it('does not fetch collections when the caller disabled them', async () => {
  const notion = { getCollectionData: jest.fn() }
  await completeRootCollectionQuery(fixture(), pageId, notion, { fetchCollections: false })
  expect(notion.getCollectionData).not.toHaveBeenCalled()
})

it('propagates query failures instead of treating a missing catalog as empty', async () => {
  const notion = { getCollectionData: jest.fn().mockRejectedValue(new Error('Notion unavailable')) }
  await expect(completeRootCollectionQuery(fixture(), pageId, notion)).rejects.toThrow('Notion unavailable')
})

it('rejects an incomplete row response', async () => {
  const notion = { getCollectionData: jest.fn().mockResolvedValue({ result: {} }) }
  await expect(completeRootCollectionQuery(fixture(), pageId, notion)).rejects.toThrow('no row results')
})
