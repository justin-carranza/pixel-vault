import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { ScrollToTop, Header, Footer, Toast } from './components/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Wishlist from './pages/Wishlist';
import Cart from './pages/Cart';
import { EmptyState } from './components/Layout';

function Storefront() {
  return <div className="app-shell crt-on">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <ScrollToTop />
    <Header />
    <main id="main-content">
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/shop" element={<Shop/>}/>
        <Route path="/products/:id" element={<ProductDetails/>}/>
        <Route path="/wishlist" element={<Wishlist/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="*" element={<div className="paper-page page-padding"><div className="site-width"><EmptyState title="404: LOST A LIFE" description="That page doesn't exist in this dimension." action="/" actionText="BACK TO HOME"/></div></div>}/>
      </Routes>
    </main>
    <Footer />
    <Toast />
  </div>;
}

export default function App() {
  return <BrowserRouter><StoreProvider><Storefront/></StoreProvider></BrowserRouter>;
}
