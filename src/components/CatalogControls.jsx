import { Button, Checkbox, FormControlLabel, MenuItem, Stack, TextField } from '@mui/material';
import { categories } from '../utils/productUtils';

export default function CatalogControls({ filters, onChange, onReset }) {
  const { query, category, sort, freeOnly } = filters;

  return (
    <section className="catalog-controls" aria-label="Управление каталогом">
      <div className="catalog-fields">
        <TextField
          label="Поиск по названию"
          type="search"
          value={query}
          onChange={(event) => onChange('query', event.target.value)}
          placeholder="Например, finewine"
          fullWidth
        />
        <TextField
          id="category-filter"
          label="Категория"
          select
          value={category}
          onChange={(event) => onChange('category', event.target.value)}
          fullWidth
        >
          <MenuItem value="all">Все категории</MenuItem>
          {Object.entries(categories).map(([id, name]) => (
            <MenuItem key={id} value={id}>{name}</MenuItem>
          ))}
        </TextField>
        <TextField
          id="sort-select"
          label="Сортировка"
          select
          value={sort}
          onChange={(event) => onChange('sort', event.target.value)}
          fullWidth
        >
          <MenuItem value="default">По умолчанию</MenuItem>
          <MenuItem value="price-asc">Сначала дешевле</MenuItem>
          <MenuItem value="price-desc">Сначала дороже</MenuItem>
          <MenuItem value="title-asc">По названию</MenuItem>
        </TextField>
      </div>
      <Stack direction="row"
        sx={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
        <FormControlLabel
          control={
            <Checkbox checked={freeOnly} onChange={(event) => onChange('freeOnly', event.target.checked)} />
          }
          label="С пометкой free"
        />
        <Button type="button" onClick={onReset}>Сбросить фильтры</Button>
      </Stack>
    </section>
  );
}
