import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Box,
  Card,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TableFooter,
  TablePagination,
  TableRow,
} from '@mui/material';
import { Customer, CustomerStatus } from '../data/types';
import { mockCustomers } from '../data/mock';
import { useFilter } from '../hooks/useFilter';
import { useDebounce } from '../hooks/useDebounce';
import usePagination from '../hooks/usePagination';
import SearchInput from '../components/common/SearchInput';
import PageHeader from '../components/common/PageHeader';
import EmptyState, { ClearFiltersAction } from '../components/common/EmptyState';
import CustomerTable, { CustomerSortKey } from '../components/customers/CustomerTable';
import CustomerDetailDrawer from '../components/customers/CustomerDetailDrawer';

type StatusFilter = CustomerStatus | 'all';

const statusOptions: StatusFilter[] = ['all', 'active', 'inactive', 'pending'];

const CustomersPage = () => {
  const [searchParams] = useSearchParams();

  const controls = useFilter<CustomerSortKey, StatusFilter>(
    ['name', 'status', 'joinDate', 'totalSpend'],
    'joinDate',
    'all',
  );
  const debouncedQuery = useDebounce(controls.query);
  const pagination = usePagination(mockCustomers.length, 10);

  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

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
    let rows = mockCustomers;

    if (controls.filterValue !== 'all') {
      rows = rows.filter((c) => c.status === controls.filterValue);
    }
    if (q) {
      rows = rows.filter(
        (c) =>
          c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q),
      );
    }

    const dir = controls.sort.direction === 'asc' ? 1 : -1;
    return [...rows].sort((a, b) => {
      switch (controls.sort.key) {
        case 'name':
          return a.name.localeCompare(b.name) * dir;
        case 'status':
          return a.status.localeCompare(b.status) * dir;
        case 'totalSpend':
          return (a.totalSpend - b.totalSpend) * dir;
        case 'joinDate':
        default:
          return (
            (new Date(a.joinDate).getTime() - new Date(b.joinDate).getTime()) * dir
          );
      }
    });
  }, [debouncedQuery, controls.filterValue, controls.sort]);

  const pageRows = pagination.pageItems(filtered);

  return (
    <Box>
      <PageHeader title="Customers" subtitle={`${mockCustomers.length} total customers`} />

      <Card>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ p: 2.5 }}
          alignItems={{ xs: 'stretch', sm: 'center' }}
        >
          <SearchInput
            value={controls.query}
            onChange={controls.setQuery}
            placeholder="Search by name or email…"
          />
          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel id="customer-status-filter-label">Status</InputLabel>
            <Select
              labelId="customer-status-filter-label"
              value={controls.filterValue}
              label="Status"
              onChange={(e) => controls.setFilterValue(e.target.value as StatusFilter)}
            >
              {statusOptions.map((s) => (
                <MenuItem key={s} value={s}>
                  {s === 'all' ? 'All statuses' : s.charAt(0).toUpperCase() + s.slice(1)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>

        <CustomerTable
          rows={pageRows}
          sort={controls.sort}
          onSort={controls.toggleSort}
          onRowClick={(customer) => {
            setSelectedCustomer(customer);
            setDrawerOpen(true);
          }}
        />

        {filtered.length === 0 && (
          <EmptyState
            title="No customers found"
            description="Try adjusting your search or status filter."
            action={
              <ClearFiltersAction
                onClick={() => {
                  controls.setQuery('');
                  controls.setFilterValue('all');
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
              colSpan={4}
            />
          </TableRow>
        </TableFooter>
      </Card>

      <CustomerDetailDrawer
        customer={selectedCustomer}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </Box>
  );
};

export default CustomersPage;
