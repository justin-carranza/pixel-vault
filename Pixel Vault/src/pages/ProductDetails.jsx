import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findProduct, formatPrice, products } from '../data/products';
import { useStore } from '../context/StoreContext';
import ProductArt from '../components/ProductArt';
import ProductCard from '../components/ProductCard';
import { EmptyState, SectionHeading } from '../components/Layout';
import Icon from '../components/Icon';

export default function ProductDetails() {
  const { id } = useParams();
  const product = findProduct(id);
  const { addToCart, cart, wishlist, toggleWishlist, markViewed } = useStore();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => { if (product) markViewed(product.id); }, [id]);
  useEffect(() => { setQuantity(1); }, [id]);

  if (!product) return <div className="paper-page site-width page-padding"><EmptyState title="404: GAME NOT FOUND" description="This cartridge appears to be missing from the vault." action="/shop" actionText="BACK TO THE SHOP"/></div>;

  const saved = wishlist.includes(product.id);
  const remaining = Math.max(0, product.stock - (cart[product.id] || 0));
  const related = products.filter((item) => item.id !== product.id && item.platform === product.platform).slice(0, 4);
  if (related.length < 4) related.push(...products.filter((item) => item.id !== product.id && !related.includes(item)).slice(0, 4 - related.length));

  return <div className="detail-page paper-page">
    <div className="site-width">
      <div className="breadcrumbs"><Link to="/">HOME</Link><Icon name="chevron" size={14}/><Link to="/shop">SHOP</Link><Icon name="chevron" size={14}/><span>{product.name.toUpperCase()}</span></div>
      <div className="detail-grid">
        <div className="detail-art-col">
          <div className="detail-art-stage">
            <ProductArt product={product} />
          </div>
        </div>
        <div className="detail-info">
          <span className="detail-category">{product.platform.toUpperCase()} / {product.type.toUpperCase()}</span>
          <h1>{product.name}</h1>
          <p className="detail-lede">{product.description}</p>
          <div className="detail-price-line"><strong>{formatPrice(product.price)}</strong>{product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}{product.oldPrice && <span className="sale-save">SAVE {Math.round((1 - product.price / product.oldPrice) * 100)}%</span>}</div>
          <div className="detail-stock"><span className={`stock-light ${!product.stock ? 'stock-empty' : ''}`}/>{!product.stock ? 'SOLD OUT' : product.stock <= 3 ? `LOW STOCK — ONLY ${product.stock} LEFT` : `IN STOCK — ${product.stock} AVAILABLE`}</div>
          <div className="detail-specs">
            <div><span>PLATFORM</span><strong>{product.platform}</strong></div><div><span>CONDITION</span><strong>{product.condition}</strong></div>
            <div><span>YEAR</span><strong>{product.year}</strong></div><div><span>GENRE / TYPE</span><strong>{product.genre}</strong></div>
          </div>
          <div className="purchase-controls"><div className="quantity-picker" aria-label="Quantity to add"><button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} disabled={quantity <= 1} aria-label="Decrease quantity"><Icon name="minus" size={17}/></button><span>{quantity}</span><button type="button" onClick={() => setQuantity(Math.min(Math.max(remaining, 1), quantity + 1))} disabled={quantity >= remaining} aria-label="Increase quantity"><Icon name="plus" size={17}/></button></div><button type="button" className="btn btn-yellow detail-add" disabled={remaining === 0} onClick={() => addToCart(product.id, quantity)}><Icon name="bag" size={21}/>{product.stock === 0 ? 'SOLD OUT' : remaining === 0 ? 'ALL IN YOUR BAG' : 'ADD TO BAG'}<Icon name="arrow" size={20}/></button></div>
          <button type="button" className={`wishlist-detail ${saved ? 'is-saved' : ''}`} onClick={() => toggleWishlist(product.id)}><Icon name="heart" size={20} filled={saved}/>{saved ? 'SAVED TO YOUR WISHLIST' : 'SAVE TO WISHLIST'}</button>
          <div className="demo-detail-note"><Icon name="truck" size={22}/> Free shipping on orders $100+</div>
        </div>
      </div>
    </div>
    <section className="detail-related"><div className="site-width"><SectionHeading kicker="KEEP THE STREAK ALIVE" title="YOU MIGHT ALSO DIG." action="/shop" actionLabel="EXPLORE MORE"/><div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item}/>)}</div></div></section>
  </div>;
}
