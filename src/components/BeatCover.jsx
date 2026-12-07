import { useState } from 'react';
import { publicAsset } from '../utils/productUtils';

export default function BeatCover({ youtubeId }) {
  const [unavailableId, setUnavailableId] = useState(null);
  const unavailable = unavailableId === youtubeId;

  return (
    <img
      src={unavailable
        ? publicAsset('images/vinyl-still-320.png')
        : `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
      alt=""
      loading="lazy"
      decoding="async"
      onError={unavailable ? undefined : () => setUnavailableId(youtubeId)}
    />
  );
}
