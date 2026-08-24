import { useCallback, useMemo, useState } from 'react';

export type SortDirection = 'asc' | 'desc';

export interface SortState<K extends string> {
  key: K;
  direction: SortDirection;
}

export interface UseFilterReturn<K extends string, F extends string> {
  query: string;
  setQuery: (query: string) => void;
  filterValue: F;
  setFilterValue: (value: F) => void;
  sort: SortState<K>;
  toggleSort: (key: K) => void;
}

/**
 * Reusable table controls state: text search, a single dropdown-style filter
 * value ('all' allowed), and single-column sorting with direction toggling.
 */
export const useFilter = <K extends string, F extends string>(
  sortableKeys: readonly K[],
  defaultSortKey: K,
  initialFilter: F,
): UseFilterReturn<K, F> => {
  const [query, setQuery] = useState('');
  const [filterValue, setFilterValueState] = useState<F>(initialFilter);
  const [sort, setSort] = useState<SortState<K>>({
    key: defaultSortKey,
    direction: 'asc',
  });

  const toggleSort = useCallback(
    (key: K) => {
      if (!sortableKeys.includes(key)) return;
      setSort((prev) =>
        prev.key === key
          ? { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
          : { key, direction: 'asc' },
      );
    },
    [sortableKeys],
  );

  const setFilterValue = useCallback((value: F) => {
    setFilterValueState(value);
  }, []);

  return useMemo(
    () => ({ query, setQuery, filterValue, setFilterValue, sort, toggleSort }),
    [query, filterValue, sort, toggleSort, setFilterValue],
  );
};

export default useFilter;
