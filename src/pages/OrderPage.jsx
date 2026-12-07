import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Alert, Button, Checkbox, CircularProgress, FormControlLabel, FormHelperText,
  MenuItem, Stack, TextField
} from '@mui/material';
import FormField from '../components/FormField';
import LoadState from '../components/LoadState';
import { useProducts } from '../hooks/useProducts';
import { getCartLines, getTotal } from '../utils/cart';
import { validateOrderForm } from '../utils/formValidation';
import { formatPrice } from '../utils/productUtils';
import { readStorage, writeStorage } from '../utils/storage';

const DRAFT_KEY = 'kr5-react-shop-order-draft';
const emptyForm = { name: '', email: '', phone: '', comment: '', consent: false };
const fields = [
  { name: 'name', label: 'Имя', required: true, autoComplete: 'name' },
  { name: 'email', label: 'E-mail', type: 'email', required: true, autoComplete: 'email' },
  { name: 'phone', label: 'Телефон', type: 'tel', required: true, autoComplete: 'tel' },
  { name: 'comment', label: 'Комментарий', multiline: true }
];

function readDraft() {
  const stored = readStorage(DRAFT_KEY);
  return Object.fromEntries(Object.entries(emptyForm).map(([field, initial]) => [
    field,
    typeof initial === 'string' && typeof stored?.[field] === 'string' ? stored[field] : initial
  ]));
}

function OrderForm({ products, lines, requestedId, cartRequested, cartBlocked }) {
  const [values, setValues] = useState(readDraft);
  const [selectedId, setSelectedId] = useState(requestedId);
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState('');
  const [success, setSuccess] = useState('');
  const errors = submitted ? validateOrderForm(values) : {};
  const selectedProduct = products.find((product) => String(product.id) === selectedId);
  const checkout = cartRequested && lines.length > 0 && !cartBlocked;

  useEffect(() => {
    const { name, email, phone, comment } = values;
    const draft = { name, email, phone, comment };
    writeStorage(DRAFT_KEY, Object.values(draft).some(Boolean) ? draft : null);
  }, [values]);

  useEffect(() => {
    if (!pending) return undefined;

    const timer = window.setTimeout(() => {
      setSuccess(pending);
      setPending('');
      setValues(emptyForm);
      setSubmitted(false);
    }, 350);

    return () => window.clearTimeout(timer);
  }, [pending]);

  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    setValues((previous) => ({ ...previous, [name]: type === 'checkbox' ? checked : value }));
    setSuccess('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (pending || cartBlocked) return;
    setSubmitted(true);
    if (Object.keys(validateOrderForm(values)).length > 0) return;

    if (checkout) {
      setPending(`Заявка на биты из корзины подготовлена. Итог: ${formatPrice(getTotal(lines))}.`);
    } else {
      setPending(selectedProduct
        ? `Заявка на «${selectedProduct.name}» подготовлена.`
        : 'Заявка на консультацию подготовлена.');
    }
  }

  function clearDraft() {
    setValues(emptyForm);
    setSubmitted(false);
    setSuccess('');
  }

  return (
    <form className="order-form" noValidate onSubmit={handleSubmit}>
      {checkout ? (
        <section className="order-summary" aria-labelledby="order-items">
          <h2 id="order-items">Биты из корзины</h2>
          <ul>
            {lines.map(({ product, quantity }) => (
              <li key={product.id}>{product.name} × {quantity}</li>
            ))}
          </ul>
          <strong>Итого {formatPrice(getTotal(lines))}</strong>
        </section>
      ) : (
        <>
          {cartRequested && !cartBlocked && (
            <Alert severity="info">Корзина пуста. Можно выбрать один бит или оформить консультацию.</Alert>
          )}
          {cartBlocked && (
            <Alert severity="warning">
              В корзине есть недоступные биты. <Link to="/cart">Вернитесь в корзину</Link> и удалите их.
            </Alert>
          )}
          {!cartBlocked && (
            <TextField
              id="order-product"
              label="Что вас интересует"
              select
              fullWidth
              value={selectedId}
              disabled={Boolean(pending)}
              onChange={(event) => {
                setSelectedId(event.target.value);
                setSuccess('');
              }}
            >
              <MenuItem value="">Консультация</MenuItem>
              {products.map((product) => (
                <MenuItem key={product.id} value={String(product.id)}>{product.name}</MenuItem>
              ))}
            </TextField>
          )}
        </>
      )}

      <div className="order-fields">
        {fields.map((field) => (
          <FormField
            key={field.name}
            {...field}
            value={values[field.name]}
            error={errors[field.name]}
            onChange={handleChange}
            disabled={Boolean(pending)}
          />
        ))}
      </div>

      <div>
        <FormControlLabel
          control={
            <Checkbox
              name="consent"
              checked={values.consent}
              onChange={handleChange}
              disabled={Boolean(pending)}
              slotProps={{ input: { 'aria-describedby': errors.consent ? 'order-consent-error' : undefined } }}
            />
          }
          label="Подтверждаю, что заявка учебная"
        />
        {errors.consent && <FormHelperText id="order-consent-error" error>{errors.consent}</FormHelperText>}
      </div>

      <Stack direction="row" spacing={1.5} useFlexGap flexWrap="wrap">
        <Button
          variant="contained"
          type="submit"
          disabled={Boolean(pending) || cartBlocked}
          startIcon={pending && <CircularProgress size={16} color="inherit" />}
        >
          {pending ? 'Подготовка заявки…' : 'Подготовить заявку'}
        </Button>
        <Button variant="outlined" type="button" disabled={Boolean(pending)} onClick={clearDraft}>
          Очистить черновик
        </Button>
      </Stack>

      {success && <Alert severity="success">{success}</Alert>}
    </form>
  );
}

export default function OrderPage({ cartItems }) {
  const [params] = useSearchParams();
  const { data: products, isLoading, error, retry } = useProducts();
  const cartRequested = params.get('cart') === '1';
  const lines = products ? getCartLines(cartItems, products) : [];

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
          products={products.filter((product) => product.isAvailable)}
          lines={lines}
          requestedId={products.find((product) =>
            product.isAvailable && String(product.id) === params.get('product')
          )?.id.toString() ?? ''}
          cartRequested={cartRequested}
          cartBlocked={cartRequested && lines.some(({ product }) => !product?.isAvailable)}
        />
      )}
    </section>
  );
}
