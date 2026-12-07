import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { Card, CardActions, CardContent, Chip, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import AddToCart from './AddToCart';
import BeatCover from './BeatCover';
import { categories, formatPrice } from '../utils/productUtils';

export default function ProductCard({ product, quantity, onQuantityChange }) {
  const productUrl = `/catalog/${product.id}`;

  return (
    <Card component="article" variant="outlined" className="beat-card">
      <Link to={productUrl} className="beat-image-link" aria-label={`Подробнее о ${product.name}`}>
        <BeatCover youtubeId={product.youtubeId} />
        <span className="beat-image-arrow"><ArrowOutwardIcon fontSize="small" /></span>
      </Link>
      <CardContent className="beat-card-content">
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Chip label={categories[product.category] ?? product.category} size="small" variant="outlined" />
          {product.isFree && <Chip label="Free" size="small" />}
        </Stack>
        <Typography variant="h5" component="h2">
          <Link className="text-link" to={productUrl}>{product.name}</Link>
        </Typography>
        <Typography variant="body2" color="text.secondary">{product.author}</Typography>
      </CardContent>
      <CardActions className="beat-card-actions">
        <Typography component="p" sx={{ fontWeight: 800 }}>{formatPrice(product.price)}</Typography>
        <AddToCart product={product} quantity={quantity} onQuantityChange={onQuantityChange} />
      </CardActions>
    </Card>
  );
}
