import { ShopProvider, useRoute, useShop } from './store.jsx'
import Header from './Header.jsx'
import Home from './Home.jsx'
import Listing from './Listing.jsx'
import Product from './Product.jsx'
import Cart from './Cart.jsx'
import Checkout from './Checkout.jsx'
import { OrderList, OrderDetail } from './Orders.jsx'
import Auth from './Auth.jsx'
import Account, { Wishlist } from './Account.jsx'
import { Toasts } from './ui.jsx'
import { ArrowUp } from 'lucide-react'

function Router({ route }) {
  const { path } = route
  let m
  if (path === '/') return <Home />
  if (path === '/deals' || path === '/search' || path.startsWith('/c/')) return <Listing route={route} key={route.raw} />
  if ((m = path.match(/^\/p\/(\d+)$/))) return <Product id={m[1]} key={m[1]} />
  if (path === '/cart') return <Cart />
  if (path === '/checkout') return <Checkout />
  if (path === '/orders') return <OrderList />
  if ((m = path.match(/^\/order\/(\w+)$/))) return <OrderDetail id={m[1]} isNew={route.q.get('new') === '1'} />
  if (path === '/login') return <Auth mode="login" route={route} />
  if (path === '/register') return <Auth mode="register" route={route} />
  if (path === '/reset') return <Auth mode="reset" route={route} />
  if (path === '/wishlist') return <Wishlist />
  if (path === '/account') return <Account />
  if (path === '/account/addresses') return <Account sub="addresses" />
  return <div className="empty big"><h3>Page not found</h3><a className="primary" href="#/">Go home</a></div>
}

function Shell() {
  const route = useRoute()
  const bare = ['/login', '/register', '/reset'].includes(route.path)
  return <div className="app">
    {!bare && <Header route={route} />}
    <main className={bare ? 'bare' : ''}><Router route={route} /></main>
    {!bare && <footer>
      <button className="to-top" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={14} /> Back to top</button>
      <div className="foot-cols">
        <div><h4>Get to know us</h4><a href="#/">About ShopSphere</a><a href="#/deals">Today's Deals</a></div>
        <div><h4>Shop with us</h4><a href="#/account">Your account</a><a href="#/orders">Your orders</a><a href="#/wishlist">Wishlist</a></div>
        <div><h4>Help</h4><a href="#/cart">Cart</a><a href="#/account/addresses">Addresses</a><span>7-day easy returns</span></div>
      </div>
      <p className="copy"><span className="brand-mini">s.</span> © {new Date().getFullYear()} ShopSphere · Demo storefront — no real orders or payments.</p>
    </footer>}
    <Toasts />
  </div>
}

export default function App() { return <ShopProvider><Shell /></ShopProvider> }
