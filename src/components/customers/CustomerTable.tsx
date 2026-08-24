import {
  Avatar,
  Box,
  Chip,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { Customer } from '../../data/types';
import SortableHeaderCell from '../common/SortableHeaderCell';
import { SortState } from '../../hooks/useFilter';

export type CustomerSortKey = 'name' | 'status' | 'joinDate' | 'totalSpend';

interface CustomerTableProps {
  rows: Customer[];
  sort: SortState<CustomerSortKey>;
  onSort: (key: CustomerSortKey) => void;
  onRowClick: (customer: Customer) => void;
}

const formatCurrency = (value: number): string =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

const statusColor = (status: string) =>
  status === 'active' ? 'success' : status === 'pending' ? 'warning' : 'default';

const CustomerTable = ({ rows, sort, onSort, onRowClick }: CustomerTableProps) => (
  <TableContainer sx={{ overflowX: 'auto' }}>
    <Table sx={{ minWidth: 640 }} aria-label="customers table">
      <TableHead>
        <TableRow>
          <TableCell>
            <SortableHeaderCell
              label="Customer"
              sortKey="name"
              sort={sort}
              onSort={onSort}
            />
          </TableCell>
          <TableCell>
            <SortableHeaderCell
              label="Status"
              sortKey="status"
              sort={sort}
              onSort={onSort}
            />
          </TableCell>
          <TableCell>
            <SortableHeaderCell
              label="Joined"
              sortKey="joinDate"
              sort={sort}
              onSort={onSort}
            />
          </TableCell>
          <TableCell align="right">
            <SortableHeaderCell
              label="Total spend"
              sortKey="totalSpend"
              sort={sort}
              onSort={onSort}
              align="right"
            />
          </TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {rows.map((customer) => (
          <TableRow
            key={customer.id}
            hover
            onClick={() => onRowClick(customer)}
            sx={{ cursor: 'pointer' }}
          >
            <TableCell>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Avatar src={customer.avatarUrl} sx={{ width: 36, height: 36 }}>
                  {customer.name[0]}
                </Avatar>
                <Box sx={{ minWidth: 0 }}>
                  <Typography component="div" fontWeight={600} noWrap>
                    {customer.name}
                  </Typography>
                  <Typography
                    component="div"
                    color="text.secondary"
                    fontSize={12}
                    noWrap
                  >
                    {customer.email}
                  </Typography>
                </Box>
              </Stack>
            </TableCell>
            <TableCell>
              <Chip
                size="small"
                variant="outlined"
                label={customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}
                color={statusColor(customer.status)}
              />
            </TableCell>
            <TableCell>
              {new Date(customer.joinDate).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </TableCell>
            <TableCell align="right">{formatCurrency(customer.totalSpend)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);

export default CustomerTable;
