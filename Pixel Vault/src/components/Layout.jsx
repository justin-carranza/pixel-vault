import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import Icon from './Icon';
import { products } from '../data/products';

export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export function Header() {
  const { cartCount, wishlist } = useStore();
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);
  useEffect(() => {
    if (location.pathname === '/shop') {
      setSearch(new URLSearchParams(location.search).get('search') || '');
    } else { setSearch(''); }
  }, [location.pathname, location.search]);

  function onSearch(event) {
    event.preventDefault();
    navigate(`/shop${search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ''}`);
  }

  function surpriseMe() {
    const pick = products[Math.floor(Math.random() * products.length)];
    navigate(`/products/${pick.id}`);
  }

  return <>
    <div className="top-strip">
      <div className="site-width strip-inner">
        <span>YOUR TIME MACHINE TO GAMING'S GOLDEN AGE</span>
        <strong>FREE SHIPPING ON ORDERS $100+</strong>
      </div>
    </div>
    <header className="site-header">
      <div className="site-width header-inner">
        <Link to="/" className="brand" aria-label="Pixel Vault home">
          <span className="brand-mark"><span>PV</span><span className="brand-spark">✳</span></span>
          <span className="brand-name"><strong>PIXEL<span>VAULT</span></strong><small>YOUR RETRO GAME HEADQUARTERS</small></span>
        </Link>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <NavLink to="/" end className={({isActive}) => isActive ? 'nav-active' : ''}>HOME</NavLink>
          <NavLink to="/shop" className={({isActive}) => isActive ? 'nav-active' : ''}>SHOP ALL</NavLink>
          <NavLink to="/wishlist" className={({isActive}) => isActive ? 'nav-active' : ''}>THE WISHLIST</NavLink>
          <button type="button" className="nav-surprise" onClick={surpriseMe}><Icon name="sparkle" size={15}/> SURPRISE ME</button>
        </nav>
        <div className="header-actions">
          <form className="header-search" role="search" onSubmit={onSearch}>
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="FIND YOUR NEXT GAME..." aria-label="Search products" />
            <button type="submit" aria-label="Search"><Icon name="search" size={19}/></button>
          </form>
          <Link to="/wishlist" className="action-icon header-heart" title="Wishlist" aria-label={`Wishlist, ${wishlist.length} items`}>
            <Icon name="heart" size={22}/>{wishlist.length > 0 && <span className="action-count">{wishlist.length}</span>}
          </Link>
          <Link to="/cart" className="cart-link" aria-label={`Shopping bag, ${cartCount} items`}>
            <Icon name="bag" size={20}/><span>BAG</span><strong>{cartCount}</strong>
          </Link>
          <button type="button" className="mobile-menu-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} size={23}/></button>
        </div>
      </div>
    </header>
  </>;
}

export function Footer() {
  return <footer className="site-footer">
    <div className="site-width">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-heading">PIXEL<span>VAULT</span><span className="footer-star">✳</span></div>
          <p>Old-school games. New favorite memories.<br/>Built for players who never really grew up.</p>
        </div>
        <div className="footer-links"><h4>EXPLORE</h4><Link to="/">Home</Link><Link to="/shop">Shop all</Link><Link to="/wishlist">My wishlist</Link><Link to="/cart">Shopping bag</Link></div>
        <div className="footer-links"><h4>POPULAR ERAS</h4><Link to="/shop?platform=Nintendo%2064">Nintendo 64</Link><Link to="/shop?platform=PlayStation">PlayStation</Link><Link to="/shop?platform=GameCube">GameCube</Link><Link to="/shop?platform=Game%20Boy">Game Boy</Link></div>
      </div>
      <div className="footer-bottom"><span>© 2026 PIXEL VAULT</span></div>
    </div>
  </footer>;
}

export function Toast() {
  const { toast, setToast } = useStore();
  useEffect(() => {
    if (!toast) return;
    const timeout = setTimeout(() => setToast(''), 3200);
    return () => clearTimeout(timeout);
  }, [toast, setToast]);
  if (!toast) return null;
  return <div className="toast" role="status"><span className="toast-check"><Icon name="check" size={18}/></span><span>{toast}</span><button type="button" onClick={() => setToast('')} aria-label="Dismiss notification"><Icon name="close" size={17}/></button></div>;
}

export function SectionHeading({ kicker, title, description, action, actionLabel = 'VIEW ALL' }) {
  return <div className="section-heading">
    <div><span className="section-kicker">{kicker}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>
    {action && <Link className="section-link" to={action}>{actionLabel} <Icon name="arrowUp" size={18}/></Link>}
  </div>;
}


export function EmptyState({ title, description, icon = 'gamepad', action = '/shop', actionText = 'BROWSE GAMES' }) {
  return <div className="empty-state">
    {icon && (
      <div className="empty-icon">
        <Icon name={icon} size={48} />
      </div>
    )}
    <span className="section-kicker">INSERT COIN TO CONTINUE</span>
    <h2>{title}</h2>
    <p>{description}</p>
    <Link className="btn btn-yellow" to={action}>
      {actionText} <Icon name="arrow" />
    </Link>
  </div>;
}
