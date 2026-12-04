import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { platforms, products } from '../data/products';
import ProductCard from '../components/ProductCard';
import Icon from '../components/Icon';

const types = ['All items', 'Games', 'Consoles', 'Accessories'];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') || '';
  const platform = searchParams.get('platform') || 'All platforms';
  const type = searchParams.get('type') || 'All items';
  const sort = searchParams.get('sort') || 'featured';

  function updateFilter(key, value, defaultValue = '') {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      if (!value || value === defaultValue) next.delete(key);
      else next.set(key, value);
      return next;
    });
  }

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const matches = products.filter((item) => {
      const searchMatch = !query || `${item.name} ${item.platform} ${item.genre} ${item.type}`.toLowerCase().includes(query);
      return searchMatch && (platform === 'All platforms' || item.platform === platform)
        && (type === 'All items' || item.type === type);
    });
    return [...matches].sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price;
      if (sort === 'price-high') return b.price - a.price;
      if (sort === 'name') return a.name.localeCompare(b.name);
      if (sort === 'newest') return b.year - a.year;
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [search, platform, type, sort]);

  const hasFilters = search || platform !== 'All platforms' || type !== 'All items' || sort !== 'featured';

  return <div className="shop-page paper-page">
    <div className="shop-page-banner">
      <div className="site-width shop-banner-inner"><div><span className="section-kicker">✳ THE WHOLE COLLECTION</span><h1>THE GAME AISLE</h1><p>Dig through the classics. Find your next obsession.</p></div></div>
    </div>
    <div className="site-width shop-layout">
      <aside className="filter-sidebar" aria-label="Product filters">
        <div className="sidebar-top"><h2><Icon name="filter" size={19}/> FILTERS</h2>{hasFilters && <button type="button" onClick={() => setSearchParams({})}>RESET</button>}</div>
        <div className="filter-group"><h3>ITEM TYPE</h3><div className="filter-choice-list">
          {types.map((item) => <button type="button" key={item} className={type === item ? 'active-filter' : ''} onClick={() => updateFilter('type', item, 'All items')}>
            <span className="fake-radio"/>{item}<small>{item === 'All items' ? products.length : products.filter((p) => p.type === item).length}</small>
          </button>)}
        </div></div>
        <div className="filter-group"><h3>CONSOLE / PLATFORM</h3><div className="filter-choice-list">
          {platforms.map((item) => <button type="button" key={item} className={platform === item ? 'active-filter' : ''} onClick={() => updateFilter('platform', item, 'All platforms')}>
            <span className="fake-radio"/>{item}<small>{item === 'All platforms' ? products.length : products.filter((p) => p.platform === item).length}</small>
          </button>)}
        </div></div>
      </aside>
      <div className="shop-results">
        <div className="shop-controls">
          <div className="shop-search-wrap"><Icon name="search" size={20}/><input aria-label="Search store inventory" type="search" placeholder="SEARCH GAMES, CONSOLES, AND MORE..." value={search} onChange={(e) => updateFilter('search', e.target.value)}/>{search && <button type="button" onClick={() => updateFilter('search', '')} aria-label="Clear search"><Icon name="close" size={18}/></button>}</div>
          <label className="sort-label">SORT BY <select aria-label="Sort products" value={sort} onChange={(e) => updateFilter('sort', e.target.value, 'featured')}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name: A-Z</option><option value="newest">Newest year</option></select></label>
        </div>
        <div className="results-meta"><span><strong>{filteredProducts.length}</strong> ITEMS FOUND {platform !== 'All platforms' && <> / <b>{platform.toUpperCase()}</b></>}</span><span>GAME ON ✳</span></div>
        <div className="mobile-filter-row"><select aria-label="Filter by platform" value={platform} onChange={(e) => updateFilter('platform', e.target.value, 'All platforms')}>{platforms.map((p) => <option key={p}>{p}</option>)}</select><select aria-label="Filter by type" value={type} onChange={(e) => updateFilter('type', e.target.value, 'All items')}>{types.map((t) => <option key={t}>{t}</option>)}</select></div>
        {hasFilters && <div className="active-filter-row">
          {search && <button onClick={() => updateFilter('search', '')}>SEARCH: {search} <Icon name="close" size={14}/></button>}
          {type !== 'All items' && <button onClick={() => updateFilter('type', 'All items', 'All items')}>{type} <Icon name="close" size={14}/></button>}
          {platform !== 'All platforms' && <button onClick={() => updateFilter('platform', 'All platforms', 'All platforms')}>{platform} <Icon name="close" size={14}/></button>}
          <button className="clear-filters" onClick={() => setSearchParams({})}>CLEAR ALL</button>
        </div>}
        {filteredProducts.length ? <div className="product-grid shop-grid">{filteredProducts.map((product) => <ProductCard key={product.id} product={product}/>)}</div>
          : <div className="no-results"><h2>NO GAMES FOUND!</h2><p>Looks like that cartridge isn't on our shelf yet. Try a different search or reset your filters.</p><button type="button" className="btn btn-dark" onClick={() => setSearchParams({})}>RESET FILTERS <Icon name="refresh"/></button></div>}
      </div>
    </div>
  </div>;
}
