import { useEffect, useState } from 'react';
import { CART_STORAGE_KEY, changeCart, parseCart } from '../utils/cart';
import { readStorage, writeStorage } from '../utils/storage';

function readCart() {
  return parseCart(readStorage(CART_STORAGE_KEY));
}

export function useCart() {
  const [items, setItems] = useState(readCart);

  useEffect(() => {
    function syncCart(event) {
      if (event.storageArea === window.localStorage &&
          (event.key === CART_STORAGE_KEY || event.key === null)) {
        setItems(readCart());
      }
    }

    window.addEventListener('storage', syncCart);
    return () => window.removeEventListener('storage', syncCart);
  }, []);

  useEffect(() => {
    if (JSON.stringify(items) !== JSON.stringify(readCart())) {
      writeStorage(CART_STORAGE_KEY, items);
    }
  }, [items]);

  return {
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    changeQuantity: (id, difference) => setItems((previous) => changeCart(previous, id, difference)),
    remove: (id) => setItems((previous) => previous.filter((item) => item.productId !== id)),
    clear: () => setItems([])
  };
}
