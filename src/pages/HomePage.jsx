import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Button, Stack } from '@mui/material';
import { Link } from 'react-router-dom';
import PhotoGallery from '../components/PhotoGallery';
import RecordArt from '../components/RecordArt';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>Звук для<br />вашего <em>трека.</em></h1>
          <p>Подберите инструментал для записи, послушайте превью и оформите заявку на лицензию.</p>
          <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: 'wrap' }}>
            <Button component={Link} to="/catalog" variant="contained" endIcon={<ArrowForwardIcon />}>
              Слушать биты
            </Button>
            <Button component={Link} to="/order" variant="outlined">Оставить заявку</Button>
          </Stack>
        </div>
        <RecordArt />
      </section>
      <section className="home-catalog" aria-labelledby="home-catalog-title">
        <div className="section-heading">
          <div>
            <h2 id="home-catalog-title">Каталог битов</h2>
            <p>Nine Vicious, UntilJapan и другие стили.</p>
          </div>
          <Button component={Link} to="/catalog" endIcon={<ArrowForwardIcon />}>Весь каталог</Button>
        </div>
        <PhotoGallery />
      </section>
    </>
  );
}
