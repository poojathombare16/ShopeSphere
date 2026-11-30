import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, ShoppingCart, Sun, Moon, Heart, MapPin, User, Package, LogOut, ChevronDown, Menu, X } from 'lucide-react'
import { useShop, go } from './store.jsx'
import { categories, products } from './data'
import { Img } from './ui.jsx'

export default function Header({ route }) {
  const { user, logout, count, theme, setTheme, pincode, wishlist } = useShop()
  const [q, setQ] = useState(route.path === '/search' ? route.q.get('q') || '' : '')
  const [cat, setCat] = useState('all')
  const [focus, setFocus] = useState(false)
  const [menu, setMenu] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const box = useRef(null)

  useEffect(() => { if (route.path !== '/search') setQ('') }, [route.path])
  useEffect(() => { setDrawer(false); setMenu(false) }, [route.raw])
  useEffect(() => {
    const h = e => { if (box.current && !box.current.contains(e.target)) setFocus(false); if (!e.target.closest?.('.acct')) setMenu(false) }
    document.addEventListener('mousedown', h); return () => document.removeEventListener('mousedown', h)
  }, [])

  const suggestions = useMemo(() => {
    const t = q.trim().toLowerCase(); if (t.length < 2) return []
    return products.filter(p => (cat === 'all' || p.category === cat) && `${p.name} ${p.brand}`.toLowerCase().includes(t)).slice(0, 6)
  }, [q, cat])

  const submit = e => { e.preventDefault(); setFocus(false); go(`/search?q=${encodeURIComponent(q.trim())}${cat !== 'all' ? '&cat=' + cat : ''}`) }
  const first = user?.name.split(' ')[0]

  return <header className="header">
    <div className="header-main">
      <button className="icon-btn burger" onClick={() => setDrawer(true)} aria-label="Open menu"><Menu size={22} /></button>
      <a className="brand" href="#/"><span className="brand-mark">s.</span><span className="brand-name">shopsphere</span></a>
      <a className="deliver" href="#/account/addresses"><MapPin size={17} /><span><small>Deliver to</small><b>{pincode || 'Add pincode'}</b></span></a>

      <form className="search" onSubmit={submit} ref={box} role="search">
        <select value={cat} onChange={e => setCat(e.target.value)} aria-label="Search category">
          <option value="all">All</option>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input value={q} onChange={e => setQ(e.target.value)} onFocus={() => setFocus(true)} placeholder="Search for products, brands and more" aria-label="Search" />
        <button aria-label="Search"><Search size={18} /></button>
        {focus && suggestions.length > 0 && <ul className="suggest">{suggestions.map(p => <li key={p.id}><button type="button" onClick={() => { setFocus(false); go(`/p/${p.id}`) }}><Img src={p.image} /><span>{p.name}<small>in {categories.find(c => c.id === p.category).name}</small></span></button></li>)}</ul>}
      </form>

      <div className="header-actions">
        <button className="icon-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title={theme === 'dark' ? 'Light mode' : 'Dark mode'}>{theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}</button>
        <div className="acct">
          <button className="acct-btn" onClick={() => user ? setMenu(m => !m) : go('/login')} aria-haspopup="menu" aria-expanded={menu}>
            <User size={20} /><span><small>Hello, {user ? first : 'sign in'}</small><b>Account <ChevronDown size={12} /></b></span>
          </button>
          {menu && user && <div className="menu" role="menu">
            <div className="menu-head"><b>{user.name}</b><small>{user.email}</small></div>
            <a href="#/account">Your account</a><a href="#/orders">Your orders</a><a href="#/wishlist">Wishlist ({wishlist.length})</a><a href="#/account/addresses">Addresses</a>
            <button onClick={() => { setMenu(false); logout(); go('/') }}><LogOut size={15} /> Sign out</button>
          </div>}
        </div>
        <a className="orders-link" href="#/orders"><small>Returns</small><b>& Orders</b></a>
        <a className="icon-btn wl" href="#/wishlist" aria-label="Wishlist"><Heart size={20} />{wishlist.length > 0 && <i>{wishlist.length}</i>}</a>
        <a className="cart-link" href="#/cart" aria-label={`Cart, ${count} items`}><ShoppingCart size={23} /><b>{count}</b><span>Cart</span></a>
      </div>
    </div>

    <nav className="subnav" aria-label="Departments">
      <a href="#/" className={route.path === '/' ? 'on' : ''}>Home</a>
      <a href="#/deals" className={route.path === '/deals' ? 'on' : ''}>Today's Deals</a>
      {categories.map(c => <a key={c.id} href={`#/c/${c.id}`} className={route.path === `/c/${c.id}` ? 'on' : ''}>{c.name}</a>)}
    </nav>

    {drawer && <div className="overlay left" onMouseDown={e => e.target === e.currentTarget && setDrawer(false)}>
      <aside className="nav-drawer">
        <div className="nav-drawer-head"><b>{user ? `Hello, ${first}` : 'Hello, sign in'}</b><button className="icon-btn" onClick={() => setDrawer(false)} aria-label="Close menu"><X size={20} /></button></div>
        {!user && <a className="primary full" href="#/login">Sign in</a>}
        <h4>Shop by department</h4>
        {categories.map(c => <a key={c.id} href={`#/c/${c.id}`}>{c.name}</a>)}
        <h4>Your account</h4>
        <a href="#/deals">Today's Deals</a><a href="#/orders">Your orders</a><a href="#/wishlist">Wishlist</a><a href="#/account">Account & addresses</a>
        {user && <button className="plain" onClick={() => { logout(); setDrawer(false); go('/') }}>Sign out</button>}
      </aside>
    </div>}
  </header>
}
