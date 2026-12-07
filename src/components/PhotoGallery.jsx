import { Button, IconButton } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useEffect, useRef, useState } from 'react';
import { publicAsset } from '../utils/productUtils';

const photos = [
  ['che_ss.jpg', 'Группа людей на музыкальном мероприятии'],
  ['lucy.jpg', 'Человек возле трейлера'],
  ['nine1.jpg', 'Музыкант на фоне светящегося экрана'],
  ['protect.jpg', 'Человек перед зданием с традиционной крышей']
];
const slideCount = photos.length;

function nextIndex(index, direction) {
  return (index + direction + slideCount) % slideCount;
}

export default function PhotoGallery() {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const gallery = useRef(null);
  const swipeStart = useRef(null);
  const [image, alt] = photos[active];

  useEffect(() => {
    if (!autoplay) return undefined;

    const timer = window.setInterval(() => {
      const area = gallery.current.getBoundingClientRect();
      if (!document.hidden && area.top < window.innerHeight && area.bottom > 0) {
        setActive((current) => nextIndex(current, 1));
      }
    }, 5000);

    return () => window.clearInterval(timer);
  }, [active, autoplay]);

  function move(direction) {
    setActive((current) => nextIndex(current, direction));
  }

  function handleKeyDown(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  }

  function handlePointerDown(event) {
    if (!event.isPrimary || event.button !== 0) return;

    swipeStart.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerUp(event) {
    if (!event.isPrimary || swipeStart.current === null) return;

    const distance = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(distance) >= 45) move(distance > 0 ? -1 : 1);
  }

  return (
    <section
      className="photo-gallery"
      aria-label="Фотогалерея Beat Store"
      aria-roledescription="карусель"
      onKeyDown={handleKeyDown}
      ref={gallery}
    >
      <div
        className="gallery-slide"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => { swipeStart.current = null; }}
      >
        <img src={publicAsset(`images/${image}`)} alt={alt} loading="lazy" draggable={false} />
      </div>
      <div className="gallery-controls">
        <span className="gallery-counter" aria-live={autoplay ? 'off' : 'polite'}>
          {active + 1} / {slideCount}
        </span>
        <div className="gallery-buttons" role="group" aria-label="Выбор фотографии">
          {photos.map(([photo], index) => (
            <IconButton
              key={photo}
              aria-label={`Фото ${index + 1}`}
              aria-current={index === active ? 'true' : undefined}
              onClick={() => setActive(index)}
            >
              <span className="gallery-dot" />
            </IconButton>
          ))}
        </div>
        <div className="gallery-buttons">
          <IconButton aria-label="Предыдущее фото" onClick={() => move(-1)}>
            <ArrowBackIcon />
          </IconButton>
          <IconButton aria-label="Следующее фото" onClick={() => move(1)}>
            <ArrowForwardIcon />
          </IconButton>
        </div>
        <Button type="button" onClick={() => setAutoplay((previous) => !previous)}>
          {autoplay ? 'Пауза слайдера' : 'Включить автопрокрутку'}
        </Button>
      </div>
    </section>
  );
}
