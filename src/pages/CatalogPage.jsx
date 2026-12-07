import { useState } from 'react';
import CatalogControls from '../components/CatalogControls';
import LoadState from '../components/LoadState';
import ProductList from '../components/ProductList';
import { useProducts } from '../hooks/useProducts';
import { getPreparedProducts } from '../utils/productUtils';

const initialFilters = { query: '', category: 'all', sort: 'default', freeOnly: false };

export default function CatalogPage({ cartQuantities, onQuantityChange }) {
  const [filters, setFilters] = useState(initialFilters);
  const { data, isLoading, error, retry } = useProducts();
  const visibleProducts = getPreparedProducts(data ?? [], filters);

  function changeFilter(name, value) {
    setFilters((previous) => ({ ...previous, [name]: value }));
  }

  return (
    <section className="page-stack" aria-labelledby="catalog-title">
      <div className="page-intro">
        <h1 id="catalog-title">Каталог битов</h1>
        <p>Выберите инструментал и послушайте его на странице бита. Цены учебные.</p>
      </div>

      {isLoading || error ? (
        <LoadState error={error} retry={retry} />
      ) : (
        <>
          <CatalogControls
            filters={filters}
            onChange={changeFilter}
            onReset={() => setFilters(initialFilters)}
          />
          <p className="results-count" role="status">Найдено битов: {visibleProducts.length}</p>
          <ProductList
            products={visibleProducts}
            cartQuantities={cartQuantities}
            onQuantityChange={onQuantityChange}
          />
        </>
      )}
    </section>
  );
}
