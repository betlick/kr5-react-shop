const PRODUCTS_URL = `${import.meta.env.BASE_URL}products.json`;

async function requestJson(url, options) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`Ошибка HTTP ${response.status}.`);
  }

  try {
    return await response.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error('Сервер вернул данные каталога в неверном формате.');
    }
    throw error;
  }
}

function isProduct(product) {
  return Number.isSafeInteger(product?.id) &&
    Number.isFinite(product.price) &&
    Number.isFinite(product.rating) &&
    typeof product.isAvailable === 'boolean' &&
    typeof product.youtubeId === 'string' &&
    /^[A-Za-z0-9_-]{11}$/.test(product.youtubeId) &&
    ['name', 'title', 'category', 'author', 'description'].every(
      (field) => typeof product[field] === 'string'
    );
}

export async function getProducts(options = {}) {
  const products = await requestJson(PRODUCTS_URL, options);
  if (!Array.isArray(products) || !products.every(isProduct)) {
    throw new Error('Получены некорректные данные каталога.');
  }

  return products;
}

export async function getProductById(productId, options = {}) {
  if (!/^\d+$/.test(String(productId))) return null;

  const products = await getProducts(options);
  return products.find((product) => product.id === Number(productId)) ?? null;
}
