import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { mockTransactions } from '../../data/mock';

const formatCurrency = (value: number): string =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

const RecentTransactions = () => {
  const recent = mockTransactions.slice(0, 6);

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardHeader
        title="Recent Transactions"
        titleTypographyProps={{ variant: 'h6', fontWeight: 700 }}
        subheader="Latest activity across all accounts"
        action={
          <Button
            component={RouterLink}
            to="/transactions"
            size="small"
            endIcon={<ArrowOutwardIcon />}
          >
            View all
          </Button>
        }
      />
      <CardContent sx={{ pt: 0, flexGrow: 1 }}>
        <List disablePadding>
          {recent.map((txn, index) => (
            <Box key={txn.id}>
              {index > 0 && <Divider component="li" />}
              <ListItem
                disableGutters
                secondaryAction={
                  <Stack alignItems="flex-end" spacing={0.25}>
                    <Typography variant="body2" fontWeight={700}>
                      {formatCurrency(txn.amount)}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {formatDate(txn.date)}
                    </Typography>
                  </Stack>
                }
                sx={{ pr: { xs: 0, sm: 2 } }}
              >
                <ListItemAvatar sx={{ minWidth: 44 }}>
                  <Box
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: (theme) =>
                        theme.palette.mode === 'light'
                          ? 'rgba(79, 70, 229, 0.1)'
                          : 'rgba(129, 140, 248, 0.15)',
                      color: 'primary.main',
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                    aria-hidden
                  >
                    {txn.customerName
                      .split(' ')
                      .map((p) => p[0])
                      .slice(0, 2)
                      .join('')
                      .toUpperCase()}
                  </Box>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Typography variant="body2" fontWeight={600} noWrap sx={{ maxWidth: 180 }}>
                      {txn.customerName}
                    </Typography>
                  }
                  secondary={
                    <Typography variant="caption" color="text.secondary" component="span">
                      {txn.id} · {txn.paymentMethod}
                    </Typography>
                  }
                />
              </ListItem>
            </Box>
          ))}
        </List>

        <Button
          component={RouterLink}
          to="/transactions"
          fullWidth
          variant="outlined"
          size="small"
          sx={{ mt: 2 }}
        >
          See transactions page
        </Button>
      </CardContent>
    </Card>
  );
};

export default RecentTransactions;
