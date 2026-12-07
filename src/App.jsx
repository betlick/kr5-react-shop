import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import LoadState from './components/LoadState';
import { useCart } from './hooks/useCart';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';

const CartPage = lazy(() => import('./pages/CartPage'));
const CatalogPage = lazy(() => import('./pages/CatalogPage'));
const OrderPage = lazy(() => import('./pages/OrderPage'));
const ProductPage = lazy(() => import('./pages/ProductPage'));

export default function App() {
  const { pathname } = useLocation();
  const cart = useCart();
  const cartQuantities = new Map(cart.items.map(({ productId, quantity }) => [productId, quantity]));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  function changeProductQuantity(product, difference) {
    if (difference < 0 || product.isAvailable) cart.changeQuantity(product.id, difference);
  }

  return (
    <div className="app">
      <a className="skip-link" href="#main-content">Перейти к содержимому</a>
      <Header cartCount={cart.count} />
      <main className="app-main" id="main-content" tabIndex={-1}>
        <Suspense fallback={<LoadState label="Загрузка страницы" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/catalog"
              element={<CatalogPage cartQuantities={cartQuantities} onQuantityChange={changeProductQuantity} />}
            />
            <Route
              path="/catalog/:productId"
              element={<ProductPage cartQuantities={cartQuantities} onQuantityChange={changeProductQuantity} />}
            />
            <Route path="/order" element={<OrderPage cartItems={cart.items} />} />
            <Route path="/cart" element={<CartPage cart={cart} />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <footer className="site-footer">
        <div className="site-shell">
          <strong>Beat Store</strong>
          <span>Учебный проект. Условия лицензии уточняйте у автора бита.</span>
        </div>
      </footer>
    </div>
  );
}
