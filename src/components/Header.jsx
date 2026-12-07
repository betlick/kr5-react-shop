import GraphicEqIcon from '@mui/icons-material/GraphicEq';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { Button } from '@mui/material';
import { Link, NavLink } from 'react-router-dom';

export default function Header({ cartCount }) {
  return (
    <header className="site-header">
      <div className="site-shell header-inner">
        <Link className="brand" to="/" aria-label="Beat Store, главная">
          <span className="brand-icon"><GraphicEqIcon aria-hidden="true" /></span>
          Beat Store
        </Link>
        <nav className="site-nav" aria-label="Основная навигация">
          <Button component={NavLink} to="/" end>Главная</Button>
          <Button component={NavLink} to="/catalog">Каталог</Button>
          <Button component={NavLink} to="/order">Заявка</Button>
          <Button component={NavLink} to="/cart" startIcon={<ShoppingCartOutlinedIcon />}>
            Корзина <span className="cart-count" aria-live="polite">{cartCount}</span>
          </Button>
        </nav>
      </div>
    </header>
  );
}
