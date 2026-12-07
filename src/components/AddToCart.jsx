import { useLayoutEffect, useRef } from 'react';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import { Button } from '@mui/material';
import QuantityControls from './QuantityControls';

export default function AddToCart({
  product, quantity, onQuantityChange, variant = 'outlined', size = 'small'
}) {
  const actionButton = useRef(null);
  const restoreFocus = useRef(false);

  useLayoutEffect(() => {
    if (restoreFocus.current) {
      restoreFocus.current = false;
      actionButton.current?.focus();
    }
  }, [quantity]);

  function changeQuantity(difference, event) {
    // При замене кнопки сохраняем возможность продолжать работу с клавиатуры.
    if (event.detail === 0 && (quantity === 0 || quantity + difference === 0)) {
      restoreFocus.current = true;
    }
    onQuantityChange(product, difference);
  }

  if (quantity > 0) {
    return (
      <QuantityControls
        name={product.name}
        quantity={quantity}
        minQuantity={0}
        canIncrease={product.isAvailable}
        onChange={changeQuantity}
        increaseButtonRef={actionButton}
      />
    );
  }

  return (
    <Button
      ref={actionButton}
      type="button"
      startIcon={<AddShoppingCartIcon />}
      variant={variant}
      size={size}
      disabled={!product.isAvailable}
      onClick={(event) => changeQuantity(1, event)}
    >
      {product.isAvailable ? 'В корзину' : 'Недоступно'}
    </Button>
  );
}
