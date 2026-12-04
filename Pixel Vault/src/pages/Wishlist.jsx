import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { EmptyState } from '../components/Layout';
import Icon from '../components/Icon';

export default function Wishlist() {
  const { wishlist } = useStore();
  const saved = wishlist.map((id) => products.find((product) => product.id === id)).filter(Boolean);

  return <div className="wishlist-page paper-page">
    <div className="subpage-heading"><div className="site-width"><span className="section-kicker">✳ YOUR FAVORITES FOLDER</span><h1>THE WISHLIST</h1><p>Save the gems. Come back when you're ready for round two.</p></div></div>
    <div className="site-width wishlist-content">
      {saved.length ? <><div className="wishlist-status"><span><Icon name="heart" size={19} filled/> {saved.length} SAVED {saved.length === 1 ? 'FAVORITE' : 'FAVORITES'}</span><Link to="/shop">KEEP EXPLORING <Icon name="arrow" size={18}/></Link></div><div className="product-grid">{saved.map((product) => <ProductCard key={product.id} product={product}/>)}</div></>
        : <EmptyState title="NO FAVORITES YET!" icon={null} description="Looks like your wishlist is still on level one. Tap the heart on any product to save it here." action="/shop" actionText="FIND SOMETHING COOL"/>}
    </div>
  </div>;
}
