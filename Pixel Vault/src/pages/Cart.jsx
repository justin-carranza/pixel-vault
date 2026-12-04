import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../data/products';
import { useStore } from '../context/StoreContext';
import ProductArt from '../components/ProductArt';
import Icon from '../components/Icon';
import { EmptyState } from '../components/Layout';

export default function Cart() {
  const { cartItems, cartCount, cartSubtotal, changeQuantity, removeFromCart, placeOrder } = useStore();
  const [orderNumber, setOrderNumber] = useState('');
  const shipping = cartSubtotal >= 100 || cartSubtotal === 0 ? 0 : 8.95;
  const total = cartSubtotal + shipping;
  const amountToFreeShipping = Math.max(0, 100 - cartSubtotal);

  return <div className="cart-page paper-page">
    <div className="subpage-heading"><div className="site-width"><span className="section-kicker">PLAYER INVENTORY</span><h1>YOUR LOOT BAG</h1><p>A collection worthy of your next all-night game session.</p></div></div>
    <div className="site-width cart-content">
      {orderNumber ? <div className="order-success"><div className="order-success-icon"><Icon name="check" size={43}/></div><span className="section-kicker">LEVEL COMPLETE!</span><p>Your Pixel Vault order <strong>{orderNumber}</strong> is complete.</p><Link to="/shop" className="btn btn-yellow">KEEP SHOPPING <Icon name="arrow"/></Link></div>
      : cartCount === 0 ? <EmptyState title="YOUR BAG IS EMPTY!" icon="bag" description="No games in your inventory? Time to start collecting. Your next favorite is one click away." action="/shop" actionText="SHOP THE VAULT"/>
      : <div className="cart-layout">
        <div className="cart-items"><div className="cart-header"><h2>IN YOUR BAG <span>({cartCount})</span></h2><Link to="/shop">← CONTINUE SHOPPING</Link></div>
          {cartItems.map(({product, quantity}) => <article className="cart-item" key={product.id}>
            <Link to={`/products/${product.id}`} className="cart-thumb" aria-label={`View ${product.name}`}><ProductArt product={product} compact/></Link>
            <div className="cart-item-info"><div className="product-platform">{product.platform.toUpperCase()}</div><Link to={`/products/${product.id}`} className="cart-item-name">{product.name}</Link><span className="cart-condition">CONDITION: {product.condition}</span><button type="button" className="cart-remove" onClick={() => removeFromCart(product.id)}><Icon name="trash" size={15}/> REMOVE</button></div>
            <div className="cart-item-end"><strong>{formatPrice(product.price * quantity)}</strong><div className="quantity-picker"><button type="button" onClick={() => changeQuantity(product.id, quantity - 1)} aria-label={`Decrease ${product.name} quantity`}><Icon name="minus" size={16}/></button><span>{quantity}</span><button type="button" disabled={quantity >= product.stock} onClick={() => changeQuantity(product.id, quantity + 1)} aria-label={`Increase ${product.name} quantity`}><Icon name="plus" size={16}/></button></div></div>
          </article>)}
        </div>
        <aside className="cart-summary"><h2>ORDER SUMMARY</h2>
          <div className="shipping-progress"><strong>{amountToFreeShipping === 0 ? 'NICE! FREE SHIPPING UNLOCKED.' : `${formatPrice(amountToFreeShipping)} AWAY FROM FREE SHIPPING!`}</strong><div className="progress-track"><div style={{width: `${Math.min(100, cartSubtotal)}%`}}/></div></div>
          <div className="summary-row"><span>SUBTOTAL ({cartCount} ITEMS)</span><strong>{formatPrice(cartSubtotal)}</strong></div>
          <div className="summary-row"><span>SHIPPING</span><strong>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</strong></div>
          <div className="summary-total"><span>ESTIMATED TOTAL</span><strong>{formatPrice(total)}</strong></div>
          <button type="button" className="btn btn-yellow checkout-button" onClick={() => setOrderNumber(placeOrder())}>COMPLETE ORDER <Icon name="arrow"/></button>
        </aside>
      </div>}
    </div>
  </div>;
}
