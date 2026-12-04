import { Link } from 'react-router-dom';
import { formatPrice } from '../data/products';
import { useStore } from '../context/StoreContext';
import ProductArt from './ProductArt';
import Icon from './Icon';

export default function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const saved = wishlist.includes(product.id);
  const soldOut = product.stock === 0;

  return (
    <article className="product-card">
      <div className="card-art-wrap">
        <Link to={`/products/${product.id}`} className="card-image-link" aria-label={`View ${product.name}`}>
          <ProductArt product={product} />
        </Link>
        <button type="button" className={`favorite-button ${saved ? 'is-saved' : ''}`}
          onClick={() => toggleWishlist(product.id)} aria-label={`${saved ? 'Remove' : 'Save'} ${product.name} ${saved ? 'from' : 'to'} wishlist`}
          aria-pressed={saved} title={saved ? 'Remove from wishlist' : 'Save to wishlist'}>
          <Icon name="heart" size={19} filled={saved} />
        </button>
      </div>
      <div className="product-card-body">
        <div className="product-platform">{product.platform.toUpperCase()} <span>•</span> {product.type.toUpperCase()}</div>
        <Link to={`/products/${product.id}`} className="product-title">{product.name}</Link>
        <div className="product-meta"><span className="condition-dot"/>{product.condition}</div>
        <div className="card-bottom">
          <div className="card-prices">
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
          </div>
          <button type="button" className="add-mini-button" disabled={soldOut} onClick={() => addToCart(product.id)}
            aria-label={soldOut ? `${product.name} sold out` : `Add ${product.name} to cart`} title={soldOut ? 'Sold out' : 'Add to cart'}>
            <Icon name={soldOut ? 'close' : 'plus'} size={21}/>
          </button>
        </div>
      </div>
    </article>
  );
}
