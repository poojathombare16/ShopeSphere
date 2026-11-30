import { useEffect, useRef, useState } from 'react'
import { Heart, MapPin, ShieldCheck, RotateCcw, Truck, Check, ZoomIn } from 'lucide-react'
import { categories, products, discountOf, sampleReviews } from './data'
import { useShop, byId, money, deliveryDate, go } from './store.jsx'
import { Img, Stars, Price, Wish, Row } from './ui.jsx'

function Gallery({ p }) {
  const [i, setI] = useState(0); const [zoom, setZoom] = useState(null)
  useEffect(() => setI(0), [p.id])
  return <div className="gallery">
    <div className="thumbs">{p.images.map((src, n) => <button key={n} className={n === i ? 'on' : ''} onMouseEnter={() => setI(n)} onClick={() => setI(n)} aria-label={`View image ${n + 1}`}><Img src={src} /></button>)}</div>
    <div className="stage" onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); setZoom({ x: (e.clientX - r.left) / r.width * 100, y: (e.clientY - r.top) / r.height * 100 }) }} onMouseLeave={() => setZoom(null)}>
      <Img key={p.images[i]} src={p.images[i]} alt={p.name} className="stage-img" />
      {zoom && <div className="zoom-lens" style={{ backgroundImage: `url(${p.images[i]})`, backgroundPosition: `${zoom.x}% ${zoom.y}%` }} />}
      <span className="zoom-hint"><ZoomIn size={14} /> Hover to zoom</span>
    </div>
  </div>
}

function Reviews({ p }) {
  const { user, reviews, addReview, toast } = useShop()
  const mine = reviews[p.id] || []
  const all = [...mine, ...sampleReviews.map((r, n) => ({ ...r, at: Date.now() - r.days * 864e5, id: n }))]
  const dist = [5, 4, 3, 2, 1].map(s => {
    const base = Math.round(p.reviews * ({ 5: Math.max(.2, (p.rating - 3) / 2 * .8), 4: .18, 3: .07, 2: .03, 1: .02 }[s])) ; return [s, base]
  })
  const total = dist.reduce((a, [, n]) => a + n, 0)
  const [rating, setRating] = useState(5), [title, setTitle] = useState(''), [body, setBody] = useState('')
  const submit = e => { e.preventDefault(); if (body.trim().length < 5) return toast('Please write a few words about the product', 'warn'); addReview(p.id, { rating, title: title.trim() || 'My review', body: body.trim() }); setTitle(''); setBody(''); setRating(5); toast('Thanks for your review!') }
  return <section className="reviews" id="reviews">
    <h2>Customer reviews</h2>
    <div className="rev-layout">
      <div className="rev-sum"><div className="big-rate"><b>{p.rating}</b><span>out of 5</span></div><Stars value={p.rating} size={18} /><small>{p.reviews.toLocaleString('en-IN')} global ratings</small>
        {dist.map(([s, n]) => <div className="bar-row" key={s}><span>{s} star</span><div className="bar"><i style={{ width: `${n / total * 100}%` }} /></div><span>{Math.round(n / total * 100)}%</span></div>)}
        <div className="write"><h4>Review this product</h4>
          {user ? <form onSubmit={submit}>
            <div className="pick-stars" role="radiogroup" aria-label="Your rating">{[1, 2, 3, 4, 5].map(s => <button type="button" key={s} role="radio" aria-checked={rating === s} onClick={() => setRating(s)} className={s <= rating ? 'on' : ''}>★</button>)}</div>
            <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Headline" maxLength={80} />
            <textarea value={body} onChange={e => setBody(e.target.value)} placeholder="What did you like or dislike?" rows={3} maxLength={800} />
            <button className="primary">Submit review</button></form>
            : <><p className="muted">Share your thoughts with other customers.</p><a className="outline" href={`#/login?next=/p/${p.id}`}>Sign in to write a review</a></>}
        </div></div>
      <div className="rev-list">{all.map((r, n) => <article key={n} className="rev"><div className="rev-top"><span className="avatar">{r.name[0]}</span><b>{r.name}</b></div>
        <div className="rev-mid"><Stars value={r.rating} size={13} /><b>{r.title}</b></div>
        <small className="muted">Reviewed {new Date(r.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} · <span className="verified"><Check size={11} /> Verified Purchase</span></small>
        <p>{r.body}</p></article>)}</div>
    </div>
  </section>
}

export default function Product({ id }) {
  const p = byId(id)
  const { add, viewed, pincode, setPincode, toast, cart } = useShop()
  const [qty, setQty] = useState(1), [pin, setPin] = useState(pincode), [pinErr, setPinErr] = useState('')
  const [tab, setTab] = useState('about')
  useEffect(() => { if (p) viewed(p.id); setQty(1) }, [id])
  if (!p) return <div className="empty"><h3>Product not found</h3><a className="primary" href="#/">Back to home</a></div>

  const cat = categories.find(c => c.id === p.category)
  const days = pincode ? 1 + (Number(pincode[0]) % 4) + (p.prime ? 0 : 2) : null
  const checkPin = e => { e.preventDefault(); if (!/^[1-9]\d{5}$/.test(pin)) return setPinErr('Enter a valid 6-digit pincode'); setPinErr(''); setPincode(pin) }
  const related = products.filter(x => x.category === p.category && x.id !== p.id)
  const max = Math.min(10, p.stock)

  return <>
    <div className="crumbs"><a href="#/">Home</a> / <a href={`#/c/${cat.id}`}>{cat.name}</a> / <span>{p.name}</span></div>
    <section className="pdp">
      <Gallery p={p} />
      <div className="pdp-main">
        <p className="brand-link">Brand: <b>{p.brand}</b></p>
        <h1>{p.name}</h1>
        <p className="muted">{p.detail}</p>
        <a className="rate-line big" href="#reviews"><b>{p.rating}</b><Stars value={p.rating} size={16} /><span>{p.reviews.toLocaleString('en-IN')} ratings</span></a>
        <hr />
        <div className="deal-line"><span className="deal-pill">-{discountOf(p)}%</span><Price p={{ ...p }} big /></div>
        <small className="muted">M.R.P.: <del>{money(p.oldPrice)}</del> · Inclusive of all taxes · You save {money(p.oldPrice - p.price)}</small>
        <div className="offers"><b>Offers</b><span>Use <code>WELCOME200</code> for ₹200 off above ₹799</span><span>Use <code>SAVE10</code> for 10% off above ₹999</span></div>
        <div className="trust"><span><RotateCcw size={18} />7-day returns</span><span><ShieldCheck size={18} />1-year warranty</span><span><Truck size={18} />Free delivery ₹499+</span></div>
        <h3>About this item</h3>
        <ul className="bullets">{p.bullets.map(b => <li key={b}>{b}</li>)}</ul>
      </div>

      <aside className="buybox">
        <b className="bb-price">{money(p.price)}</b>
        <p className="deliv"><Truck size={16} /><span>{days ? <>FREE delivery <b>{deliveryDate(days)}</b> to {pincode}</> : <>Free delivery on orders over ₹499</>}</span></p>
        <form className="pin" onSubmit={checkPin}><MapPin size={15} /><input value={pin} onChange={e => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))} inputMode="numeric" placeholder="Enter pincode" aria-label="Pincode" /><button className="outline sm">Check</button></form>
        {pinErr && <small className="err">{pinErr}</small>}
        {p.stock === 0 ? <p className="oos big">Currently unavailable</p> : <>
          <p className={p.stock <= 5 ? 'low' : 'instock'}>{p.stock <= 5 ? `Only ${p.stock} left in stock` : 'In stock'}</p>
          <label className="qty">Quantity <select value={qty} onChange={e => setQty(Number(e.target.value))}>{Array.from({ length: max }, (_, i) => <option key={i + 1}>{i + 1}</option>)}</select></label>
          <button className="primary full" onClick={() => { add(p.id, qty); toast(`Added ${qty} × ${p.name} to cart`) }}>Add to cart</button>
          <button className="accent full" onClick={() => { add(p.id, qty); go('/checkout') }}>Buy now</button></>}
        <div className="bb-meta"><span>Sold by</span><b>ShopSphere Retail</b><span>Payment</span><b>Secure transaction</b></div>
        <Wishlist id={p.id} />
      </aside>
    </section>

    <section className="tabs">
      <div className="tab-bar" role="tablist">{[['about', 'Description'], ['specs', 'Specifications']].map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}</div>
      {tab === 'about' ? <p className="desc">{p.description}</p> : <table className="specs"><tbody>{Object.entries({ Brand: p.brand, Category: cat.name, ...p.specs }).map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table>}
    </section>

    <Reviews p={p} />
    <Row title={`More in ${cat.name}`} items={related} />
  </>
}

function Wishlist({ id }) {
  const { wished, toggleWish } = useShop(); const on = wished(id)
  return <button className="outline full" onClick={() => toggleWish(id)}><Heart size={16} fill={on ? 'currentColor' : 'none'} /> {on ? 'In your wishlist' : 'Add to wishlist'}</button>
}
