import { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  Stack,
  TableFooter,
  TablePagination,
  TableRow,
} from '@mui/material';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import { mockTransactions } from '../data/mock';
import { useFilter } from '../hooks/useFilter';
import { useDebounce } from '../hooks/useDebounce';
import usePagination from '../hooks/usePagination';
import PageHeader from '../components/common/PageHeader';
import SearchInput from '../components/common/SearchInput';
import EmptyState, { ClearFiltersAction } from '../components/common/EmptyState';
import TransactionTable, {
  TransactionSortKey,
} from '../components/transactions/TransactionTable';
import StatusFilterChips, {
  StatusChipFilter,
} from '../components/transactions/StatusFilterChips';

type SortKey = TransactionSortKey;

const TransactionsPage = () => {
  const [searchParams] = useSearchParams();

  const controls = useFilter<SortKey, StatusChipFilter>(
    ['id', 'customerName', 'amount', 'date', 'paymentMethod', 'status'],
    'date',
    'All',
  );
  const debouncedQuery = useDebounce(controls.query);
  const pagination = usePagination(mockTransactions.length, 10);

  // Seed the search box from ?q= (set via topbar search).
  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) controls.setQuery(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Reset to first page whenever filters change.
  useEffect(() => {
    pagination.resetPage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery, controls.filterValue]);

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    let rows = mockTransactions;

    if (controls.filterValue !== 'All') {
      rows = rows.filter((t) => t.status === controls.filterValue);
    }
    if (q) {
      rows = rows.filter(
        (t) =>
          t.id.toLowerCase().includes(q) ||
          t.customerName.toLowerCase().includes(q),
      );
    }

    const dir = controls.sort.direction === 'asc' ? 1 : -1;
    return [...rows].sort((a, b) => {
      switch (controls.sort.key) {
        case 'id':
          return a.id.localeCompare(b.id) * dir;
        case 'customerName':
          return a.customerName.localeCompare(b.customerName) * dir;
        case 'amount':
          return (a.amount - b.amount) * dir;
        case 'paymentMethod':
          return a.paymentMethod.localeCompare(b.paymentMethod) * dir;
        case 'status':
          return a.status.localeCompare(b.status) * dir;
        case 'date':
        default:
          return (
            (new Date(a.date).getTime() - new Date(b.date).getTime()) * dir
          );
      }
    });
  }, [debouncedQuery, controls.filterValue, controls.sort]);

  const pageRows = pagination.pageItems(filtered);

  const counts = useMemo(() => {
    const base: Partial<Record<StatusChipFilter, number>> = { All: mockTransactions.length };
    for (const txn of mockTransactions) {
      base[txn.status] = (base[txn.status] ?? 0) + 1;
    }
    return base;
  }, []);

  const handleExport = () => {
    // Stub: real implementation would generate a CSV/XLSX download.
    console.log('Export clicked — would export', filtered.length, 'transactions');
  };

  return (
    <Box>
      <PageHeader
        title="Transactions"
        subtitle={`${mockTransactions.length} total transactions`}
        actions={
          <Button
            variant="contained"
            startIcon={<FileDownloadOutlinedIcon />}
            onClick={handleExport}
          >
            Export
          </Button>
        }
      />

      <Card>
        <Stack spacing={2} sx={{ p: 2.5 }}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            alignItems={{ xs: 'stretch', sm: 'center' }}
            justifyContent="space-between"
          >
            <SearchInput
              value={controls.query}
              onChange={controls.setQuery}
              placeholder="Search by ID or customer…"
            />
            <StatusFilterChips
              value={controls.filterValue}
              onChange={controls.setFilterValue}
              counts={counts}
            />
          </Stack>
        </Stack>

        <TransactionTable
          rows={pageRows}
          sort={controls.sort}
          onSort={controls.toggleSort}
        />

        {filtered.length === 0 && (
          <EmptyState
            title="No transactions found"
            description="Try adjusting your search or status filter."
            action={
              <ClearFiltersAction
                onClick={() => {
                  controls.setQuery('');
                  controls.setFilterValue('All');
                }}
                label="Clear filters"
              />
            }
          />
        )}

        <TableFooter>
          <TableRow>
            <TablePagination
              count={filtered.length}
              page={pagination.page}
              onPageChange={(_e, newPage) => pagination.setPage(newPage)}
              rowsPerPage={pagination.pageSize}
              onRowsPerPageChange={(e) => pagination.setPageSize(Number(e.target.value))}
              rowsPerPageOptions={[5, 10, 25, 50]}
              colSpan={6}
            />
          </TableRow>
        </TableFooter>
      </Card>
    </Box>
  );
};

export default TransactionsPage;
