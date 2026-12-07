import { useEffect, useRef, useState } from 'react';
import { CART_STORAGE_KEY, changeCart, parseCart } from '../utils/cart';
import { readStorage, writeStorage } from '../utils/storage';

function readCart() {
  return parseCart(readStorage(CART_STORAGE_KEY));
}

export function useCart() {
  const [items, setItems] = useState(readCart);
  const currentItems = useRef(items);

  useEffect(() => {
    function syncCart(event) {
      if (event.storageArea === window.localStorage &&
          (event.key === CART_STORAGE_KEY || event.key === null)) {
        const next = readCart();
        currentItems.current = next;
        setItems(next);
      }
    }

    window.addEventListener('storage', syncCart);
    return () => window.removeEventListener('storage', syncCart);
  }, []);

  function updateCart(change) {
    // Только действия в этой вкладке сохраняют корзину. Событие storage обновляет её представление.
    const next = change(currentItems.current);
    if (next === currentItems.current) return;

    currentItems.current = next;
    setItems(next);
    writeStorage(CART_STORAGE_KEY, next);
  }

  return {
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    changeQuantity: (id, difference) => updateCart((previous) => changeCart(previous, id, difference)),
    remove: (id) => updateCart((previous) => previous.filter((item) => item.productId !== id)),
    clear: () => updateCart(() => [])
  };
}
