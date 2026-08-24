import { TextField, InputAdornment, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  size?: 'small' | 'medium';
  sx?: object;
}

export const SearchInput = ({
  value,
  onChange,
  placeholder = 'Search…',
  size = 'small',
  sx,
}: SearchInputProps) => (
  <TextField
    size={size}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    aria-label={placeholder}
    sx={{ minWidth: { xs: '100%', sm: 260 }, ...sx }}
    InputProps={{
      startAdornment: (
        <InputAdornment position="start">
          <SearchIcon fontSize="small" />
        </InputAdornment>
      ),
      endAdornment: value ? (
        <InputAdornment position="end">
          <IconButton
            size="small"
            onClick={() => onChange('')}
            aria-label="clear search"
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </InputAdornment>
      ) : undefined,
    }}
  />
);

export default SearchInput;
