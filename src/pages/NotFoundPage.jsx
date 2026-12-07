import { Button } from '@mui/material';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="empty-panel">
      <h1>404. Страница не найдена</h1>
      <p>Проверьте адрес или вернитесь на главную.</p>
      <Button component={Link} to="/" variant="contained">На главную</Button>
    </section>
  );
}
