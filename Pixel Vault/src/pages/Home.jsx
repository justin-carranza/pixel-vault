import { Link } from 'react-router-dom';
import { products, popularPlatforms } from '../data/products';
import { useStore } from '../context/StoreContext';
import { SectionHeading } from '../components/Layout';
import ProductCard from '../components/ProductCard';
import Icon from '../components/Icon';
import RetroTV from '../components/RetroTV';

function PlatformPicture({ symbol }) {
  if (symbol === 'disc') return <div className="platform-symbol platform-disc"><div/></div>;
  if (symbol === 'handheld') return <div className="platform-symbol platform-handheld"><div/><span>✚</span><i>● ●</i></div>;
  return <div className="platform-symbol platform-cube"><div/><span>✳</span></div>;
}

export default function Home() {
  const { recentIds } = useStore();
  const recentProducts = recentIds.map((id) => products.find((p) => p.id === id)).filter(Boolean).slice(0, 4);

  return <>
    <section className="hero">
      <div className="hero-pattern"/>
      <div className="site-width hero-grid">
        <div className="hero-copy">
          <div className="hero-eyebrow"><span className="blink-dot"/> WELCOME TO THE GOOD OLD DAYS</div>
          <h1>THE PAST<br/><em>PLAYS</em><br/>BETTER</h1>
          <p>Blow the dust off your childhood. Shop legendary games, classic consoles, and the accessories that started it all.</p>
          <div className="hero-actions">
            <Link className="btn btn-yellow btn-lg" to="/shop">EXPLORE THE VAULT <Icon name="arrowUp" size={20}/></Link>
            <Link className="hero-secondary" to="/shop?type=Consoles">SHOP CONSOLES <Icon name="arrow" size={18}/></Link>
          </div>
        </div>
        <div className="hero-visual">
          <span className="hero-star star-one">✳</span><span className="hero-star star-two">✳</span>
          <RetroTV />
          <div className="hero-sticker">100%<br/>RETRO<br/><span>★ ★ ★</span></div>
        </div>
      </div>
    </section>

    <div className="marquee-banner" aria-label="Retro games, consoles, accessories, repeat">
      <div className="marquee-content" aria-hidden="true">
        {Array.from({length: 4}, (_, i) => <span key={i}>INSERT COIN <b>✳</b> PLAY AGAIN <b>✳</b> SAVE YOUR PROGRESS <b>✳</b></span>)}
      </div>
    </div>

    <section className="era-section" id="eras">
      <div className="site-width">
        <SectionHeading kicker="PICK YOUR PLAYER" title="CHOOSE YOUR ERA." description="Every generation had its legends. Which one was yours?" action="/shop" actionLabel="ALL PLATFORMS" />
        <div className="platform-grid">
          {popularPlatforms.map((platform, index) => <Link
            className="platform-tile" to={`/shop?platform=${encodeURIComponent(platform.name)}`} key={platform.name}
            style={{ '--platform-color': platform.color }}>
              <div className="platform-number">0{index + 1} / 04 <Icon name="arrowUp" size={18}/></div>
              <PlatformPicture symbol={platform.symbol}/>
              <span className="platform-title">{platform.short}</span>
              <span className="platform-bottom"><strong>{platform.name}</strong><small>{platform.era}</small></span>
            </Link>)}
        </div>
      </div>
    </section>

    <section className="featured-section">
      <div className="site-width">
        <SectionHeading kicker="FRESHLY RESPAWNED" title="THE HOT DROPS." description="Handpicked favorites straight from the nostalgia vault." action="/shop" actionLabel="SHOP THE FULL COLLECTION" />
        <div className="product-grid featured-grid">
          {products.filter((product) => product.featured).map((product) => <ProductCard key={product.id} product={product}/>)}
        </div>
      </div>
    </section>

    <section className="perks-section">
      <div className="site-width perks-grid">
        <div className="perk"><span><Icon name="truck" size={27}/></span><div><h3>FREE SHIPPING $100+</h3><p>Load up your bag and save on shipping.</p></div></div>
        <div className="perk"><span><Icon name="shield" size={27}/></span><div><h3>CLASSICALLY CURATED</h3><p>Handpicked old-school favorites in one place.</p></div></div>
        <div className="perk"><span><Icon name="gamepad" size={27}/></span><div><h3>PRESS START ANYTIME</h3><p>Your wishlist and bag are saved in your browser.</p></div></div>
      </div>
    </section>

    {recentProducts.length > 0 && <section className="recent-section">
      <div className="site-width"><SectionHeading kicker="LOAD LAST SAVE" title="RECENTLY VIEWED." description="Pick up right where you left off."/>
        <div className="product-grid">{recentProducts.map((product) => <ProductCard key={product.id} product={product}/>)}</div>
      </div>
    </section>}
  </>;
}
