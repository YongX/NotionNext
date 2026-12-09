import { normalizePageBlock } from './normalizeUtil.js'

/** Fetch catalog rows without presentation grouping, retaining view filters/sort. */
export async function completeRootCollectionQuery(
  recordMap,
  pageId,
  notion,
  { viewIndex = 0, ...options } = {}
) {
  if (options.fetchCollections === false || !recordMap?.block) return recordMap

  const compactId = String(pageId).replace(/-/g, '')
  const rootEntry = Object.entries(recordMap.block).find(
    ([id]) => id.replace(/-/g, '') === compactId
  )?.[1]
  const root = normalizePageBlock(rootEntry)
  if (!['collection_view', 'collection_view_page'].includes(root?.type)) {
    return recordMap
  }

  const collectionId = root.collection_id || root.format?.collection_pointer?.id
  const viewId = root.view_ids?.[viewIndex]
  const view = normalizePageBlock(recordMap.collection_view?.[viewId])
  const query = recordMap.collection_query?.[collectionId]?.[viewId]
  const rows = query?.collection_group_results?.blockIds ??
    query?.reducerResults?.collection_group_results?.blockIds ??
    query?.results?.blockIds ?? query?.blockIds

  // An explicit empty row result is valid (for example, an empty filtered view).
  if (!collectionId || !viewId || !view || Array.isArray(rows)) return recordMap
  if (!view.format?.collection_group_by && !view.format?.board_columns_by) {
    return recordMap
  }

  const format = { ...view.format }
  delete format.collection_group_by
  delete format.board_columns_by

  const result = await notion.getCollectionData(
    collectionId,
    viewId,
    { ...view, type: 'table', format },
    {
      limit: options.collectionReducerLimit ?? 999,
      spaceId: root.space_id,
      ofetchOptions: options.ofetchOptions
    }
  )
  const reducers = result?.result?.reducerResults
  if (!Array.isArray(reducers?.collection_group_results?.blockIds)) {
    throw new Error('Notion catalog query returned no row results')
  }

  for (const table of ['block', 'collection', 'collection_view', 'notion_user']) {
    recordMap[table] = { ...recordMap[table], ...result.recordMap?.[table] }
  }
  recordMap.collection_query = {
    ...recordMap.collection_query,
    [collectionId]: {
      ...recordMap.collection_query?.[collectionId],
      [viewId]: { ...query, ...reducers }
    }
  }
  return recordMap
}
