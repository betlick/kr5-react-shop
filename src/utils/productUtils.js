export const categories = {
  'nine-vicious': 'Nine Vicious',
  untiljapan: 'UntilJapan',
  other: 'Другие стили'
};

const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0
});

export function formatPrice(price) {
  return rubles.format(price);
}

export function publicAsset(path) {
  return `${import.meta.env.BASE_URL}${path}`;
}

export function getPreparedProducts(products, { query, category, sort, freeOnly }) {
  const search = query.trim().toLowerCase();
  const result = products.filter((product) =>
    product.title.toLowerCase().includes(search) &&
    (category === 'all' || product.category === category) &&
    (!freeOnly || product.isFree)
  );

  if (sort === 'price-asc') return result.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') return result.sort((a, b) => b.price - a.price);
  if (sort === 'title-asc') return result.sort((a, b) => a.name.localeCompare(b.name, 'ru'));

  return result;
}
