import { Alert } from '@mui/material';
import ProductCard from './ProductCard';

export default function ProductList({ products, cartQuantities, onQuantityChange }) {
  if (products.length === 0) {
    return <Alert severity="info">По выбранным условиям биты не найдены.</Alert>;
  }

  return (
    <div className="beat-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          quantity={cartQuantities.get(product.id) ?? 0}
          onQuantityChange={onQuantityChange}
        />
      ))}
    </div>
  );
}
