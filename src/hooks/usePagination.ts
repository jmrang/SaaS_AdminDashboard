import { useCallback, useMemo, useState } from 'react';

export interface PaginationState {
  page: number; // zero-based
  pageSize: number;
}

export interface UsePaginationReturn {
  page: number;
  pageSize: number;
  pageCount: number;
  pageItems: <T>(items: T[]) => T[];
  setPage: (page: number) => void;
  setPageSize: (pageSize: number) => void;
  resetPage: () => void;
  canPreviousPage: boolean;
  canNextPage: boolean;
  previousPage: () => void;
  nextPage: () => void;
}

/**
 * Client-side pagination hook. Slice computation is exposed via `pageItems`
 * so it can wrap any array of data.
 */
export const usePagination = (
  totalItems: number,
  initialPageSize = 10,
): UsePaginationReturn => {
  const [page, setPageState] = useState(0);
  const [pageSize, setPageSizeState] = useState(initialPageSize);

  // Keep the current page within bounds when the data shrinks.
  const pageCount = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(page, pageCount - 1);

  const setPage = useCallback(
    (newPage: number) => {
      setPageState(Math.max(0, newPage));
    },
    [],
  );

  const setPageSize = useCallback(
    (newPageSize: number) => {
      setPageSizeState(newPageSize);
      // Keep the first visible item roughly in place when the size changes.
      setPageState((prevPage) => Math.max(0, Math.floor((prevPage * pageSize) / newPageSize)));
    },
    [pageSize],
  );

  const resetPage = useCallback(() => setPageState(0), []);

  const pageItems = useCallback(
    <T,>(items: T[]): T[] =>
      items.slice(safePage * pageSize, (safePage + 1) * pageSize),
    [safePage, pageSize],
  );

  return useMemo(
    () => ({
      page: safePage,
      pageSize,
      pageCount,
      pageItems,
      setPage,
      setPageSize,
      resetPage,
      canPreviousPage: safePage > 0,
      canNextPage: safePage < pageCount - 1,
      previousPage: () => setPage(safePage - 1),
      nextPage: () => setPage(safePage + 1),
    }),
    [
      safePage,
      pageSize,
      pageCount,
      pageItems,
      setPage,
      setPageSize,
      resetPage,
    ],
  );
};

export default usePagination;
