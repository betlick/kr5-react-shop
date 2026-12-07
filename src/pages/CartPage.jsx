import { Alert, Button, IconButton, Stack, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { Link } from 'react-router-dom';
import LoadState from '../components/LoadState';
import { useProducts } from '../hooks/useProducts';
import { getCartLines, getTotal, MAX_QUANTITY } from '../utils/cart';
import { formatPrice, publicAsset } from '../utils/productUtils';

function CartContents({ cart }) {
  const { data: products, isLoading, error, retry } = useProducts();

  if (isLoading || error) return <LoadState error={error} retry={retry} />;

  const lines = getCartLines(cart.items, products);
  const availableLines = lines.filter(({ product }) => product?.isAvailable);
  const canOrder = availableLines.length === lines.length;

  return (
    <div className="cart-layout">
      <ul className="cart-lines">
        {lines.map(({ productId, product, quantity }) => (
          <li className="cart-line" key={productId}>
            {product && <img src={publicAsset(product.image)} alt="" />}
            <div className="cart-line-title">
              {product ? (
                <Link className="text-link" to={`/catalog/${productId}`}>{product.name}</Link>
              ) : (
                <strong>Бит №{productId}</strong>
              )}
              <Typography variant="body2" color="text.secondary">
                {product?.isAvailable ? `${formatPrice(product.price)} за шт.` : 'Недоступен'}
              </Typography>
            </div>
            {product?.isAvailable && (
              <Stack direction="row" alignItems="center" className="quantity-controls">
                <IconButton
                  aria-label={`Уменьшить количество ${product.name}`}
                  disabled={quantity <= 1}
                  onClick={() => cart.changeQuantity(productId, -1)}
                >
                  <RemoveIcon fontSize="small" />
                </IconButton>
                <span aria-live="polite">{quantity}</span>
                <IconButton
                  aria-label={`Увеличить количество ${product.name}`}
                  disabled={quantity >= MAX_QUANTITY}
                  onClick={() => cart.changeQuantity(productId, 1)}
                >
                  <AddIcon fontSize="small" />
                </IconButton>
              </Stack>
            )}
            {product?.isAvailable && <strong>{formatPrice(product.price * quantity)}</strong>}
            <IconButton aria-label={`Удалить ${product?.name ?? `бит №${productId}`}`} onClick={() => cart.remove(productId)}>
              <DeleteOutlineIcon />
            </IconButton>
          </li>
        ))}
      </ul>
      <aside className="cart-summary">
        <h2>Итого</h2>
        <p className="cart-total" role="status">{formatPrice(getTotal(availableLines))}</p>
        <p className="muted">Учебные цены</p>
        {canOrder ? (
          <Button component={Link} to="/order?cart=1" variant="contained">Оформить заявку</Button>
        ) : (
          <Alert severity="warning">Удалите недоступные биты, чтобы оформить заявку.</Alert>
        )}
        <Button type="button" onClick={cart.clear}>Очистить корзину</Button>
      </aside>
    </div>
  );
}

export default function CartPage({ cart }) {
  return (
    <section className="page-stack" aria-labelledby="cart-title">
      <div className="page-intro"><h1 id="cart-title">Корзина</h1></div>
      {cart.items.length > 0 ? (
        <CartContents cart={cart} />
      ) : (
        <div className="empty-panel">
          <p>Корзина пока пуста.</p>
          <Button component={Link} to="/catalog" variant="contained">Выбрать биты</Button>
        </div>
      )}
    </section>
  );
}
