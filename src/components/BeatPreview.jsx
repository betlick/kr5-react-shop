import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { Button, Stack } from '@mui/material';
import { useState } from 'react';
import { publicAsset } from '../utils/productUtils';

export default function BeatPreview({ product }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const watchUrl = `https://www.youtube.com/watch?v=${product.youtubeId}`;

  return (
    <Stack spacing={1.5}>
      <div className="beat-preview">
        {isPlaying ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${product.youtubeId}?autoplay=1`}
            title={`Прослушать ${product.name}`}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <>
            <img src={publicAsset(product.image)} alt="" />
            {product.embedAvailable && (
              <Button
                variant="contained"
                startIcon={<PlayArrowIcon />}
                onClick={() => setIsPlaying(true)}
              >
                Прослушать
              </Button>
            )}
          </>
        )}
      </div>
      <Button component="a" href={watchUrl} target="_blank" rel="noopener noreferrer" variant="outlined">
        Открыть на YouTube
      </Button>
    </Stack>
  );
}
