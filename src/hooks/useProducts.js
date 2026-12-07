import { useEffect, useState } from 'react';
import { getProductById, getProducts } from '../api/productsApi';

export function useProducts(productId) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal };
    const request = productId === undefined
      ? getProducts(options)
      : getProductById(productId, options);

    request
      .then((data) => {
        if (!controller.signal.aborted) {
          setResult({ productId, attempt, data });
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setResult({ productId, attempt, error: error.message || 'Ошибка соединения.' });
        }
      });

    return () => controller.abort();
  }, [productId, attempt]);

  // Предыдущий ответ не показывается после смены адреса или повторной загрузки.
  const current = result?.productId === productId && result?.attempt === attempt
    ? result
    : null;

  return {
    data: current?.data,
    error: current?.error,
    isLoading: !current,
    retry: () => setAttempt((previous) => previous + 1)
  };
}
