import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { IconButton, Stack } from '@mui/material';
import { MAX_QUANTITY } from '../utils/cart';

export default function QuantityControls({
  name, quantity, onChange, minQuantity = 1, canIncrease = true, increaseButtonRef
}) {
  return (
    <Stack
      direction="row"
      sx={{ alignItems: 'center' }}
      className="quantity-controls"
      role="group"
      aria-label={`Количество ${name}`}
    >
      <IconButton
        type="button"
        aria-label={`Уменьшить количество ${name}`}
        disabled={quantity <= minQuantity}
        onClick={(event) => onChange(-1, event)}
      >
        <RemoveIcon fontSize="small" />
      </IconButton>
      <span role="status">{quantity}</span>
      <IconButton
        ref={increaseButtonRef}
        type="button"
        aria-label={`Увеличить количество ${name}`}
        disabled={!canIncrease || quantity >= MAX_QUANTITY}
        onClick={(event) => onChange(1, event)}
      >
        <AddIcon fontSize="small" />
      </IconButton>
    </Stack>
  );
}
