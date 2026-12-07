import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import { Button, Stack, Typography } from '@mui/material';
import { MAX_QUANTITY } from '../utils/cart';

export default function AddToCart({ product, quantity, onAdd, variant = 'outlined', size = 'small' }) {
  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
      <Button
        type="button"
        startIcon={<AddShoppingCartIcon />}
        variant={variant}
        size={size}
        disabled={!product.isAvailable || quantity >= MAX_QUANTITY}
        onClick={() => onAdd(product)}
      >
        {product.isAvailable ? 'В корзину' : 'Недоступно'}
      </Button>
      <Typography component="span" variant="caption" color="text.secondary" role="status" sx={{ whiteSpace: 'nowrap' }}>
        {quantity > 0 ? `В корзине: ${quantity}` : ''}
      </Typography>
    </Stack>
  );
}
