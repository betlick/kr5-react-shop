import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Alert, Button, Checkbox, CircularProgress, FormControlLabel, FormHelperText,
  MenuItem, Stack, TextField
} from '@mui/material';
import FormField from './FormField';
import { useOrderForm } from '../hooks/useOrderForm';
import { formatPrice } from '../utils/productUtils';

const fields = [
  { name: 'name', label: 'Имя', required: true, autoComplete: 'name' },
  { name: 'email', label: 'E-mail', type: 'email', required: true, autoComplete: 'email' },
  { name: 'phone', label: 'Телефон', type: 'tel', required: true, autoComplete: 'tel' },
  { name: 'comment', label: 'Комментарий', multiline: true }
];

function OrderTarget({ products, selectedId, onSelect, checkout, disabled }) {
  if (checkout?.hasUnavailable) {
    return (
      <Alert severity="warning">
        В корзине есть недоступные биты. <Link to="/cart">Вернитесь в корзину</Link> и удалите их.
      </Alert>
    );
  }

  if (checkout?.lines.length) {
    return (
      <section className="order-summary" aria-labelledby="order-items">
        <h2 id="order-items">Биты из корзины</h2>
        <ul>
          {checkout.lines.map(({ productId, product, quantity }) => (
            <li key={productId}>{product.name} × {quantity}</li>
          ))}
        </ul>
        <strong>Итого {formatPrice(checkout.total)}</strong>
      </section>
    );
  }

  return (
    <>
      {checkout && (
        <Alert severity="info">Корзина пуста. Можно выбрать один бит или оформить консультацию.</Alert>
      )}
      <TextField
        id="order-product"
        label="Что вас интересует"
        select
        fullWidth
        value={selectedId}
        disabled={disabled}
        onChange={(event) => onSelect(event.target.value)}
      >
        <MenuItem value="">Консультация</MenuItem>
        {products.map((product) => (
          <MenuItem key={product.id} value={String(product.id)}>{product.name}</MenuItem>
        ))}
      </TextField>
    </>
  );
}

function getSuccessMessage(checkout, product) {
  if (checkout?.lines.length) {
    return `Заявка на биты из корзины подготовлена. Итог: ${formatPrice(checkout.total)}.`;
  }
  if (product) return `Заявка на «${product.name}» подготовлена.`;
  return 'Заявка на консультацию подготовлена.';
}

export default function OrderForm({ products, requestedId, checkout }) {
  const [selectedId, setSelectedId] = useState(requestedId);
  const { values, errors, isPending, successMessage, updateField, clearSuccess, submit, clearDraft } = useOrderForm();
  const canSubmit = !isPending && !checkout?.hasUnavailable;

  function selectProduct(id) {
    setSelectedId(id);
    clearSuccess();
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!canSubmit) return;

    const selectedProduct = products.find((product) => String(product.id) === selectedId);
    submit(getSuccessMessage(checkout, selectedProduct));
  }

  return (
    <form className="order-form" noValidate onSubmit={handleSubmit}>
      <OrderTarget
        products={products}
        selectedId={selectedId}
        onSelect={selectProduct}
        checkout={checkout}
        disabled={isPending}
      />

      <div className="order-fields">
        {fields.map((field) => (
          <FormField
            key={field.name}
            {...field}
            value={values[field.name]}
            error={errors[field.name]}
            onChange={(event) => updateField(field.name, event.target.value)}
            disabled={isPending}
          />
        ))}
      </div>

      <div>
        <FormControlLabel
          control={
            <Checkbox
              name="consent"
              checked={values.consent}
              onChange={(event) => updateField('consent', event.target.checked)}
              disabled={isPending}
              slotProps={{ input: { 'aria-describedby': errors.consent ? 'order-consent-error' : undefined } }}
            />
          }
          label="Подтверждаю, что заявка учебная"
        />
        {errors.consent && <FormHelperText id="order-consent-error" error>{errors.consent}</FormHelperText>}
      </div>

      <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: 'wrap' }}>
        <Button
          variant="contained"
          type="submit"
          disabled={!canSubmit}
          startIcon={isPending && <CircularProgress size={16} color="inherit" />}
        >
          {isPending ? 'Подготовка заявки…' : 'Подготовить заявку'}
        </Button>
        <Button variant="outlined" type="button" disabled={isPending} onClick={clearDraft}>
          Очистить черновик
        </Button>
      </Stack>

      {successMessage && <Alert severity="success">{successMessage}</Alert>}
    </form>
  );
}
