import { Button } from '@mui/material';
import { useState } from 'react';
import { publicAsset } from '../utils/productUtils';

export default function RecordArt() {
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  return (
    <div className="hero-art">
      <img
        className="record-disc"
        data-playing={playing}
        src={publicAsset('images/vinyl-still.png')}
        srcSet={`${publicAsset('images/vinyl-still-320.png')} 320w, ${publicAsset('images/vinyl-still.png')} 480w`}
        sizes="(max-width: 720px) 75vw, 420px"
        width="480"
        height="480"
        alt="Виниловая пластинка"
      />
      <Button
        className="record-toggle"
        variant="outlined"
        type="button"
        onClick={() => setPlaying((previous) => !previous)}
      >
        {playing ? 'Остановить вращение' : 'Включить вращение'}
      </Button>
    </div>
  );
}
