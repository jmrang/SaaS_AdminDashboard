import { Box, TableSortLabel } from '@mui/material';
import { SortState } from '../../hooks/useFilter';

interface SortableHeaderCellProps<K extends string> {
  label: string;
  sortKey: K;
  sort: SortState<K>;
  onSort: (key: K) => void;
  align?: 'left' | 'right' | 'center';
  width?: string | number;
}

export function SortableHeaderCell<K extends string>({
  label,
  sortKey,
  sort,
  onSort,
  align = 'left',
  width,
}: SortableHeaderCellProps<K>) {
  const isActive = sort.key === sortKey;
  return (
    <Box sx={{ width, textAlign: align }}>
      <TableSortLabel
        active={isActive}
        direction={isActive ? sort.direction : 'asc'}
        onClick={() => onSort(sortKey)}
        hideSortIcon={false}
        sx={{ '&.MuiTableSortLabel-root': { fontWeight: 700 } }}
      >
        {label}
      </TableSortLabel>
    </Box>
  );
}

export default SortableHeaderCell;
