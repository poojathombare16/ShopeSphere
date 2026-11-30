import { useEffect, useState } from 'react'
import { Star, StarHalf, Heart, Plus, Check, Truck, Shirt, Apple, Smartphone, Sofa, Sparkles, BookOpen, Dumbbell, Puzzle, ImageOff } from 'lucide-react'
import { useShop, money, go } from './store.jsx'
import { discountOf } from './data'

export const catIcons = { Shirt, Apple, Smartphone, Sofa, Sparkles, BookOpen, Dumbbell, Puzzle }

export function Img({ src, alt = '', className = '' }) {
  const [bad, setBad] = useState(false)
  if (bad || !src) return <div className={`img-fallback ${className}`} role="img" aria-label={alt}><ImageOff size={26} /></div>
  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setBad(true)} />
}

export function Stars({ value, size = 14 }) {
  return <span className="stars" aria-label={`${value} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map(i => value >= i - 0.25 ? <Star key={i} size={size} fill="currentColor" /> : value >= i - 0.75 ? <span key={i} className="half"><Star size={size} /><StarHalf size={size} fill="currentColor" /></span> : <Star key={i} size={size} />)}
  </span>
}

export function Price({ p, big }) {
  return <div className={`price ${big ? 'big' : ''}`}>
    <b>{money(p.price)}</b><del>{money(p.oldPrice)}</del><span className="off">{discountOf(p)}% off</span>
  </div>
}

export function Wish({ id }) {
  const { wished, toggleWish } = useShop(); const on = wished(id)
  return <button className={`wish ${on ? 'on' : ''}`} aria-pressed={on} aria-label={on ? 'Remove from wishlist' : 'Add to wishlist'} onClick={e => { e.stopPropagation(); toggleWish(id) }}><Heart size={17} fill={on ? 'currentColor' : 'none'} /></button>
}

export function ProductCard({ p }) {
  const { add, cart, toast } = useShop(); const inCart = cart[p.id]
  return <article className="product-card" onClick={() => go(`/p/${p.id}`)}>
    <div className="product-image">
      <Img src={p.image} alt={p.name} />
      {p.badge && <span className={`badge ${p.badge === 'Deal' ? 'deal' : ''}`}>{p.badge}</span>}
      <Wish id={p.id} />
    </div>
    <div className="product-info">
      <p className="brand-line">{p.brand}</p>
      <h3>{p.name}</h3>
      <div className="rate-line"><Stars value={p.rating} size={13} /><span>{p.rating}</span><small>({p.reviews.toLocaleString('en-IN')})</small></div>
      <Price p={p} />
      <div className="card-foot">
        {p.prime ? <span className="prime"><Truck size={12} /> Fast delivery</span> : <span className="muted-s">Standard delivery</span>}
        {p.stock === 0 ? <span className="oos">Out of stock</span> :
          <button className={`add-button ${inCart ? 'added' : ''}`} onClick={e => { e.stopPropagation(); add(p.id); toast(`Added “${p.name}” to cart`) }} aria-label={`Add ${p.name} to cart`}>{inCart ? <Check size={17} /> : <Plus size={17} />}</button>}
      </div>
      {p.stock > 0 && p.stock <= 5 && <small className="low">Only {p.stock} left in stock</small>}
    </div>
  </article>
}

export function Row({ title, sub, to, items }) {
  return <section className="row-section">
    <div className="section-heading"><div><h2>{title}</h2>{sub && <p className="muted">{sub}</p>}</div>{to && <a className="see-all" href={to}>See all</a>}</div>
    <div className="h-scroll">{items.map(p => <div className="h-item" key={p.id}><ProductCard p={p} /></div>)}</div>
  </section>
}

export function Toasts() {
  const { toasts } = useShop()
  return <div className="toasts" aria-live="polite">{toasts.map(t => <div key={t.id} className={`toast ${t.kind}`}>{t.msg}</div>)}</div>
}

export function Redirect({ to }) { useEffect(() => { location.replace('#' + to) }, [to]); return null }
