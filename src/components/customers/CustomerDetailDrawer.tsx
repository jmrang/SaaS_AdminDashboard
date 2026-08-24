import {
  Avatar,
  Box,
  Button,
  Chip,
  Divider,
  Drawer,
  Stack,
  Typography,
} from '@mui/material';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import { Customer, CustomerStatus } from '../../data/types';

const statusColor: Record<CustomerStatus, 'success' | 'default' | 'warning'> = {
  active: 'success',
  inactive: 'default',
  pending: 'warning',
};

interface CustomerDetailDrawerProps {
  customer: Customer | null;
  open: boolean;
  onClose: () => void;
}

export const CustomerDetailDrawer = ({
  customer,
  open,
  onClose,
}: CustomerDetailDrawerProps) => (
  <Drawer
    anchor="right"
    open={open}
    onClose={onClose}
    PaperProps={{ sx: { width: { xs: '100vw', sm: 400 }, p: 3 } }}
  >
    {customer && (
      <Stack spacing={3}>
        <Box>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            Customer details
          </Typography>

          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar src={customer.avatarUrl} sx={{ width: 64, height: 64 }}>
              {customer.name[0]}
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight={700}>
                {customer.name}
              </Typography>
              <Chip
                size="small"
                color={statusColor[customer.status]}
                label={customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}
              />
            </Box>
          </Stack>
        </Box>

        <Divider />

        <Stack spacing={1.5}>
          <InfoRow
            icon={<MailOutlineIcon fontSize="small" />}
            label="Email"
            value={customer.email}
          />
          {customer.phone && (
            <InfoRow
              icon={<CallOutlinedIcon fontSize="small" />}
              label="Phone"
              value={customer.phone}
            />
          )}
          {customer.location && (
            <InfoRow
              icon={<PlaceOutlinedIcon fontSize="small" />}
              label="Location"
              value={customer.location}
            />
          )}
          <InfoRow
            icon={<CalendarMonthOutlinedIcon fontSize="small" />}
            label="Joined"
            value={new Date(customer.joinDate).toLocaleDateString(undefined, {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          />
        </Stack>

        <Divider />

        <Box
          sx={{
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
            p: 2,
            textAlign: 'center',
          }}
        >
          <Typography variant="caption" color="text.secondary">
            Total spend
          </Typography>
          <Typography variant="h5" fontWeight={700}>
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(customer.totalSpend)}
          </Typography>
        </Box>

        <Button variant="outlined" onClick={onClose}>
          Close
        </Button>
      </Stack>
    )}
  </Drawer>
);

interface InfoRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const InfoRow = ({ icon, label, value }: InfoRowProps) => (
  <Stack direction="row" spacing={1.5} alignItems="center">
    <Box sx={{ display: 'flex', color: 'text.secondary' }}>{icon}</Box>
    <Box sx={{ minWidth: 0 }}>
      <Typography variant="caption" color="text.secondary" display="block">
        {label}
      </Typography>
      <Typography variant="body2" fontWeight={600} noWrap>
        {value}
      </Typography>
    </Box>
  </Stack>
);

export default CustomerDetailDrawer;
