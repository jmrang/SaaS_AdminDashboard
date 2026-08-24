import { Chip, Stack } from '@mui/material';
import { TransactionStatus } from '../../data/types';

export type StatusChipFilter = TransactionStatus | 'All';

interface StatusFilterChipsProps {
  value: StatusChipFilter;
  onChange: (value: StatusChipFilter) => void;
  counts?: Partial<Record<StatusChipFilter, number>>;
}

const options: StatusChipFilter[] = ['All', 'Completed', 'Pending', 'Failed'];

const chipColor = (option: StatusChipFilter) =>
  option === 'Completed'
    ? 'success'
    : option === 'Pending'
      ? 'warning'
      : option === 'Failed'
        ? 'error'
        : 'primary';

const StatusFilterChips = ({ value, onChange, counts }: StatusFilterChipsProps) => (
  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
    {options.map((option) => {
      const selected = value === option;
      return (
        <Chip
          key={option}
          label={
            counts?.[option] !== undefined ? `${option} (${counts[option]})` : option
          }
          color={selected ? chipColor(option) : 'default'}
          variant={selected ? 'filled' : 'outlined'}
          onClick={() => onChange(option)}
          clickable
        />
      );
    })}
  </Stack>
);

export default StatusFilterChips;
