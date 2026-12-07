import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Button, Stack } from '@mui/material';
import { Link } from 'react-router-dom';
import { publicAsset } from '../utils/productUtils';

const photos = [
  ['che_ss.jpg', 'Группа людей на музыкальном мероприятии'],
  ['lucy.jpg', 'Человек возле трейлера'],
  ['nine1.jpg', 'Музыкант на фоне светящегося экрана']
];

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
        <div className="hero-art">
          <img
            src={publicAsset('images/vinyl-still.png')}
            srcSet={`${publicAsset('images/vinyl-still-320.png')} 320w, ${publicAsset('images/vinyl-still.png')} 480w`}
            sizes="(max-width: 720px) 75vw, 420px"
            width="480"
            height="480"
            alt="Виниловая пластинка в конверте"
          />
        </div>
      </section>
      <section className="home-catalog" aria-labelledby="home-catalog-title">
        <div className="section-heading">
          <div>
            <h2 id="home-catalog-title">Каталог битов</h2>
            <p>Nine Vicious, UntilJapan и другие стили.</p>
          </div>
          <Button component={Link} to="/catalog" endIcon={<ArrowForwardIcon />}>Весь каталог</Button>
        </div>
        <div className="photo-strip">
          {photos.map(([image, alt]) => (
            <img key={image} src={publicAsset(`images/${image}`)} alt={alt} loading="lazy" />
          ))}
        </div>
      </section>
    </>
  );
}
