import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { Transaction } from '../../data/types';
import SortableHeaderCell from '../common/SortableHeaderCell';
import StatusChip from '../common/StatusChip';
import { SortState } from '../../hooks/useFilter';

export type TransactionSortKey =
  | 'id'
  | 'customerName'
  | 'amount'
  | 'date'
  | 'paymentMethod'
  | 'status';

interface TransactionTableProps {
  rows: Transaction[];
  sort: SortState<TransactionSortKey>;
  onSort: (key: TransactionSortKey) => void;
}

const formatCurrency = (value: number): string =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

const TransactionTable = ({ rows, sort, onSort }: TransactionTableProps) => (
  <TableContainer sx={{ overflowX: 'auto' }}>
    <Table sx={{ minWidth: 760 }} aria-label="transactions table">
      <TableHead>
        <TableRow>
          <TableCell>
            <SortableHeaderCell label="ID" sortKey="id" sort={sort} onSort={onSort} />
          </TableCell>
          <TableCell>
            <SortableHeaderCell
              label="Customer"
              sortKey="customerName"
              sort={sort}
              onSort={onSort}
            />
          </TableCell>
          <TableCell align="right">
            <SortableHeaderCell
              label="Amount"
              sortKey="amount"
              sort={sort}
              onSort={onSort}
              align="right"
            />
          </TableCell>
          <TableCell>
            <SortableHeaderCell label="Date" sortKey="date" sort={sort} onSort={onSort} />
          </TableCell>
          <TableCell>
            <SortableHeaderCell
              label="Payment method"
              sortKey="paymentMethod"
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
        </TableRow>
      </TableHead>
      <TableBody>
        {rows.map((txn) => (
          <TableRow key={txn.id} hover>
            <TableCell sx={{ whiteSpace: 'nowrap' }}>{txn.id}</TableCell>
            <TableCell>{txn.customerName}</TableCell>
            <TableCell align="right">{formatCurrency(txn.amount)}</TableCell>
            <TableCell sx={{ whiteSpace: 'nowrap' }}>
              {new Date(txn.date).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </TableCell>
            <TableCell>{txn.paymentMethod}</TableCell>
            <TableCell>
              <StatusChip status={txn.status} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);

export default TransactionTable;
