import { Link, useParams } from 'react-router-dom';
import { Button, Chip, Stack, Typography } from '@mui/material';
import AddToCart from '../components/AddToCart';
import BeatPreview from '../components/BeatPreview';
import LoadState from '../components/LoadState';
import { useProducts } from '../hooks/useProducts';
import { categories, formatPrice } from '../utils/productUtils';

export default function ProductPage({ cartQuantities, onQuantityChange }) {
  const { productId } = useParams();
  const { data: product, isLoading, error, retry } = useProducts(productId);

  if (isLoading || error) {
    return <LoadState error={error} retry={retry} label="Загрузка бита" />;
  }

  if (!product) {
    return (
      <section className="empty-panel">
        <h1>Товар не найден</h1>
        <p>Проверьте адрес страницы или выберите другой бит.</p>
        <Button component={Link} to="/catalog" variant="contained">Вернуться в каталог</Button>
      </section>
    );
  }

  return (
    <section className="page-stack">
      <Button className="back-link" component={Link} to="/catalog">← Назад в каталог</Button>
      <div className="product-layout">
        <BeatPreview key={product.id} product={product} />
        <div className="product-details">
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
            <Chip label={categories[product.category] ?? product.category} variant="outlined" />
            <Chip label={product.isAvailable ? 'Доступен для заявки' : 'Нет в наличии'} />
            {product.isFree && <Chip label="Free" size="small" />}
          </Stack>
          <h1>{product.name}</h1>
          <Typography color="text.secondary">{product.title}</Typography>
          <Typography>{product.description}</Typography>
          <dl className="beat-facts">
            <div><dt>Автор</dt><dd>{product.author}</dd></div>
            <div><dt>Учебный рейтинг</dt><dd>{product.rating.toLocaleString('ru-RU')} / 5</dd></div>
            <div><dt>Учебная цена</dt><dd>{formatPrice(product.price)}</dd></div>
          </dl>
          <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: 'wrap' }}>
            <AddToCart
              product={product}
              quantity={cartQuantities.get(product.id) ?? 0}
              onQuantityChange={onQuantityChange}
              variant="contained"
              size="medium"
            />
            {product.isAvailable && (
              <Button component={Link} to={`/order?product=${product.id}`} variant="outlined">Оставить заявку</Button>
            )}
          </Stack>
          <Typography variant="body2" color="text.secondary">
            Условия использования уточняйте у автора. Пометка free зависит от условий его лицензии.
          </Typography>
        </div>
      </div>
    </section>
  );
}
