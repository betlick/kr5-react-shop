import { useSearchParams } from 'react-router-dom';
import LoadState from '../components/LoadState';
import OrderForm from '../components/OrderForm';
import { useProducts } from '../hooks/useProducts';
import { getCartSummary } from '../utils/cart';

export default function OrderPage({ cartItems }) {
  const [params] = useSearchParams();
  const { data: products, isLoading, error, retry } = useProducts();
  const availableProducts = (products ?? []).filter((product) => product.isAvailable);
  const productParam = params.get('product');
  const requestedId = availableProducts.some((product) => String(product.id) === productParam)
    ? productParam
    : '';
  const checkout = products && params.get('cart') === '1' ? getCartSummary(cartItems, products) : null;

  return (
    <section className="page-stack order-page" aria-labelledby="order-title">
      <div className="page-intro">
        <h1 id="order-title">Заявка</h1>
        <p>Учебная заявка без оплаты. Контакты из черновика хранятся в этом браузере.</p>
      </div>
      {isLoading || error ? (
        <LoadState error={error} retry={retry} />
      ) : (
        <OrderForm
          key={params.toString()}
          products={availableProducts}
          requestedId={requestedId}
          checkout={checkout}
        />
      )}
    </section>
  );
}
