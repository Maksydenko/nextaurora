import type { PaginationViewItem } from '../types/paginationViewItem.type'

const ITEMS_COUNT = 120

/**
 * Synthetic pagination rows for the navigation demo table.
 */
export const paginationViewItems: PaginationViewItem[] = Array.from(
  { length: ITEMS_COUNT },
  (_, i) => {
    const number = i + 1

    return {
      description:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.',
      id: `item-${String(number).padStart(3, '0')}`,
      ordinal: number,
      title: `Item ${String(number).padStart(2, '0')}`
    }
  }
)

/**
 * Page size used with {@link paginationViewItems} in the pagination demo.
 */
export const PAGINATION_VIEW_ITEMS_PER_PAGE = 12
