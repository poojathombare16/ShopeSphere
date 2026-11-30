import { createContext, useContext, useEffect, useMemo, useState, useCallback, useRef } from 'react'
import { products, coupons } from './data'

const KEY = 'shopsphere:v2'
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} } }

export const money = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)
export const byId = id => products.find(p => p.id === Number(id))

async function hash(email, password) {
  const text = `${email.toLowerCase()}::${password}::shopsphere-demo`
  if (globalThis.crypto?.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('')
  }
  let h = 0; for (const c of text) h = (h * 31 + c.charCodeAt(0)) | 0
  return String(h)
}

export const FREE_SHIPPING_AT = 499
export const SHIP_STANDARD = 40
export const SHIP_EXPRESS = 99

export function deliveryDate(days) {
  const d = new Date(); d.setDate(d.getDate() + days)
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
}

export function priceCart(cart, couponCode, shipping = 'standard') {
  const lines = Object.entries(cart).map(([id, qty]) => ({ p: byId(id), qty })).filter(l => l.p)
  const subtotal = lines.reduce((s, l) => s + l.p.price * l.qty, 0)
  const mrp = lines.reduce((s, l) => s + l.p.oldPrice * l.qty, 0)
  const items = lines.reduce((s, l) => s + l.qty, 0)
  const c = couponCode ? coupons[couponCode] : null
  let discount = 0, freeShip = false
  if (c && subtotal >= c.min) {
    if (c.type === 'percent') discount = Math.min(Math.round(subtotal * c.value / 100), c.max)
    if (c.type === 'flat') discount = c.value
    if (c.type === 'ship') freeShip = true
  }
  const base = shipping === 'express' ? SHIP_EXPRESS : (subtotal >= FREE_SHIPPING_AT || freeShip ? 0 : SHIP_STANDARD)
  const total = Math.max(0, subtotal - discount) + (subtotal ? base : 0)
  return { lines, subtotal, mrp, items, discount, delivery: subtotal ? base : 0, total, savings: mrp - subtotal + discount, couponApplied: !!(c && subtotal >= c.min) }
}

const Ctx = createContext(null)
export const useShop = () => useContext(Ctx)

export function ShopProvider({ children }) {
  const init = useRef(load()).current
  const [users, setUsers] = useState(init.users || [])
  const [session, setSession] = useState(init.session || null)          // email
  const [userData, setUserData] = useState(init.userData || {})         // email -> {orders, addresses, wishlist}
  const [cart, setCart] = useState(init.cart || {})
  const [saved, setSaved] = useState(init.saved || [])
  const [recent, setRecent] = useState(init.recent || [])
  const [reviews, setReviews] = useState(init.reviews || {})            // productId -> [review]
  const [coupon, setCoupon] = useState(init.coupon || null)
  const [theme, setTheme] = useState(init.theme || (matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))
  const [toasts, setToasts] = useState([])
  const [pincode, setPincode] = useState(init.pincode || '')

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify({ users, session, userData, cart, saved, recent, reviews, coupon, theme, pincode })) } catch { /* storage blocked */ }
  }, [users, session, userData, cart, saved, recent, reviews, coupon, theme, pincode])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme === 'dark' ? '#0f1412' : '#f6f7f3')
  }, [theme])

  const user = users.find(u => u.email === session) || null
  const mine = (user && userData[user.email]) || { orders: [], addresses: [], wishlist: [] }
  const patchMine = useCallback(fn => setUserData(d => {
    if (!session) return d
    const cur = d[session] || { orders: [], addresses: [], wishlist: [] }
    return { ...d, [session]: { ...cur, ...fn(cur) } }
  }), [session])

  const toast = useCallback((msg, kind = 'ok') => {
    const id = Math.random().toString(36).slice(2)
    setToasts(t => [...t.slice(-3), { id, msg, kind }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3200)
  }, [])

  // ---- auth ----
  const register = async ({ name, email, password }) => {
    email = email.trim().toLowerCase()
    if (users.some(u => u.email === email)) return { error: 'An account with this email already exists. Try signing in.' }
    const u = { name: name.trim(), email, pw: await hash(email, password), createdAt: Date.now() }
    setUsers(x => [...x, u]); setSession(email)
    toast(`Welcome to ShopSphere, ${u.name.split(' ')[0]}!`)
    return { ok: true }
  }
  const login = async ({ email, password }) => {
    email = email.trim().toLowerCase()
    const u = users.find(x => x.email === email)
    if (!u || u.pw !== await hash(email, password)) return { error: 'Incorrect email or password.' }
    setSession(email); toast(`Welcome back, ${u.name.split(' ')[0]}!`)
    return { ok: true }
  }
  const logout = () => { setSession(null); toast('You have been signed out.') }
  const updateProfile = name => setUsers(us => us.map(u => u.email === session ? { ...u, name: name.trim() } : u))
  const resetPassword = async ({ email, password }) => {
    email = email.trim().toLowerCase()
    if (!users.some(u => u.email === email)) return { error: 'No account found with that email.' }
    const pw = await hash(email, password)
    setUsers(us => us.map(u => u.email === email ? { ...u, pw } : u))
    return { ok: true }
  }

  // ---- cart ----
  const add = (id, qty = 1) => {
    const p = byId(id); if (!p || p.stock === 0) return
    setCart(c => ({ ...c, [id]: Math.min((c[id] || 0) + qty, Math.min(10, p.stock)) }))
  }
  const setQty = (id, qty) => setCart(c => {
    const n = { ...c }; if (qty <= 0) delete n[id]; else n[id] = Math.min(qty, 10, byId(id)?.stock ?? 10); return n
  })
  const remove = id => setCart(c => { const n = { ...c }; delete n[id]; return n })
  const saveForLater = id => { remove(id); setSaved(s => s.includes(id) ? s : [...s, id]); toast('Saved for later') }
  const moveToCart = id => { setSaved(s => s.filter(x => x !== id)); add(id) }
  const dropSaved = id => setSaved(s => s.filter(x => x !== id))
  const applyCoupon = code => {
    code = code.trim().toUpperCase()
    const c = coupons[code]; if (!c) return { error: 'That coupon code is not valid.' }
    const { subtotal } = priceCart(cart, null)
    if (subtotal < c.min) return { error: `Add items worth ${money(c.min - subtotal)} more to use ${code}.` }
    setCoupon(code); return { ok: true }
  }

  // ---- wishlist, recent ----
  const wished = id => mine.wishlist.includes(id)
  const toggleWish = id => {
    if (!user) { toast('Sign in to save items to your wishlist', 'warn'); location.hash = '#/login?next=' + encodeURIComponent(location.hash.slice(1) || '/'); return }
    patchMine(m => ({ wishlist: m.wishlist.includes(id) ? m.wishlist.filter(x => x !== id) : [...m.wishlist, id] }))
  }
  const viewed = id => setRecent(r => [id, ...r.filter(x => x !== id)].slice(0, 12))

  // ---- addresses ----
  const saveAddress = a => {
    const id = a.id || 'a' + Date.now()
    patchMine(m => {
      const list = a.id ? m.addresses.map(x => x.id === a.id ? { ...a } : x) : [...m.addresses, { ...a, id }]
    return { addresses: a.isDefault ? list.map(x => ({ ...x, isDefault: x.id === id })) : (list.length === 1 ? list.map(x => ({ ...x, isDefault: true })) : list) }
    })
    return id
  }
  const deleteAddress = id => patchMine(m => ({ addresses: m.addresses.filter(a => a.id !== id) }))

  // ---- orders ----
  const placeOrder = ({ address, shipping, payment }) => {
    const pr = priceCart(cart, coupon, shipping)
    const order = {
      id: 'SS' + Date.now().toString().slice(-9),
      createdAt: Date.now(), status: 'active', address, shipping, payment,
      items: pr.lines.map(l => ({ id: l.p.id, name: l.p.name, image: l.p.image, price: l.p.price, qty: l.qty })),
      subtotal: pr.subtotal, discount: pr.discount, delivery: pr.delivery, total: pr.total, coupon: pr.couponApplied ? coupon : null
    }
    patchMine(m => ({ orders: [order, ...m.orders] }))
    setCart({}); setCoupon(null)
    return order
  }
  const cancelOrder = id => { patchMine(m => ({ orders: m.orders.map(o => o.id === id ? { ...o, status: 'cancelled' } : o) })); toast('Order cancelled') }

  // ---- reviews ----
  const addReview = (pid, r) => setReviews(x => ({ ...x, [pid]: [{ ...r, name: user.name, at: Date.now() }, ...(x[pid] || [])] }))

  const value = {
    user, users, cart, saved, recent, reviews, coupon, theme, toasts, pincode, setPincode,
    orders: mine.orders, addresses: mine.addresses, wishlist: mine.wishlist,
    setTheme, toast, register, login, logout, updateProfile, resetPassword,
    add, setQty, remove, saveForLater, moveToCart, dropSaved, applyCoupon, removeCoupon: () => setCoupon(null),
    wished, toggleWish, viewed, saveAddress, deleteAddress, placeOrder, cancelOrder, addReview,
    count: useMemo(() => Object.values(cart).reduce((a, b) => a + b, 0), [cart])
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// ---- tiny hash router ----
export function useRoute() {
  const get = () => {
    const raw = location.hash.slice(1) || '/'
    const [path, qs = ''] = raw.split('?')
    return { path, q: new URLSearchParams(qs), raw }
  }
  const [r, setR] = useState(get)
  useEffect(() => {
    const on = () => { setR(get()); window.scrollTo(0, 0) }
    addEventListener('hashchange', on); return () => removeEventListener('hashchange', on)
  }, [])
  return r
}
export const go = to => { location.hash = to.startsWith('#') ? to : '#' + to }
