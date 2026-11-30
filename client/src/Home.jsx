import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Truck, ShieldCheck, RotateCcw, Headphones, ArrowRight, Timer } from 'lucide-react'
import { categories, heroSlides, products } from './data'
import { Img, Row, catIcons } from './ui.jsx'
import { useShop, byId } from './store.jsx'

function Countdown() {
  const [left, setLeft] = useState(() => { const e = new Date(); e.setHours(24, 0, 0, 0); return e - Date.now() })
  useEffect(() => { const t = setInterval(() => { const e = new Date(); e.setHours(24, 0, 0, 0); setLeft(e - Date.now()) }, 1000); return () => clearInterval(t) }, [])
  const s = Math.max(0, Math.floor(left / 1000)), pad = n => String(n).padStart(2, '0')
  return <span className="countdown"><Timer size={15} /> Ends in {pad(Math.floor(s / 3600))}:{pad(Math.floor(s % 3600 / 60))}:{pad(s % 60)}</span>
}

export default function Home() {
  const { recent } = useShop()
  const [i, setI] = useState(0), [paused, setPaused] = useState(false)
  useEffect(() => { if (paused) return; const t = setInterval(() => setI(x => (x + 1) % heroSlides.length), 5500); return () => clearInterval(t) }, [paused])
  const deals = [...products].sort((a, b) => (1 - b.price / b.oldPrice) - (1 - a.price / a.oldPrice)).slice(0, 10)
  const best = products.filter(p => p.badge === 'Best seller')
  const top = [...products].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews).slice(0, 10)
  const seen = recent.map(byId).filter(Boolean)

  return <>
    <section className="carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel">
      {heroSlides.map((s, n) => <div key={s.id} className={`slide ${s.tone} ${n === i ? 'on' : ''}`} aria-hidden={n !== i}>
        <Img src={s.image} className="slide-img" />
        <div className="slide-copy"><p className="eyebrow">{s.eyebrow}</p><h1>{s.title.split('\n').map((l, k) => <span key={k}>{l}<br /></span>)}</h1><p>{s.text}</p><a className="primary" href={s.to}>{s.cta} <ArrowRight size={16} /></a></div>
      </div>)}
      <button className="c-arrow l" onClick={() => setI((i + heroSlides.length - 1) % heroSlides.length)} aria-label="Previous slide"><ChevronLeft /></button>
      <button className="c-arrow r" onClick={() => setI((i + 1) % heroSlides.length)} aria-label="Next slide"><ChevronRight /></button>
      <div className="dots">{heroSlides.map((s, n) => <button key={s.id} className={n === i ? 'on' : ''} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`} />)}</div>
    </section>

    <section className="perks">
      {[[Truck, 'Free delivery', `On orders above ₹499`], [RotateCcw, '7-day returns', 'Easy, no-questions returns'], [ShieldCheck, 'Secure checkout', 'Your data stays protected'], [Headphones, '24×7 support', 'We are always here']].map(([Ic, t, d]) => <div key={t}><Ic size={22} /><span><b>{t}</b><small>{d}</small></span></div>)}
    </section>

    <section className="block">
      <div className="section-heading"><div><h2>Shop by department</h2><p className="muted">{categories.length} departments, one cart</p></div></div>
      <div className="category-grid">{categories.map((c, n) => { const Ic = catIcons[c.icon]; return <a key={c.id} className="category-card" href={`#/c/${c.id}`}>
        <div className="category-photo"><Img src={c.image} alt={c.name} /><span className="cat-ic"><Ic size={18} /></span></div>
        <div className="category-info"><div><h3>{c.name}</h3><p>{c.subtitle}</p></div><span className="round-arrow"><ArrowRight size={16} /></span></div>
      </a> })}</div>
    </section>

    <Row title="Today's deals" sub={<Countdown />} to="#/deals" items={deals} />
    <Row title="Best sellers" sub="Loved by thousands of customers" to="#/search?q=" items={best} />
    {seen.length > 0 && <Row title="Recently viewed" sub="Pick up where you left off" items={seen} />}
    <Row title="Top rated" sub="Highest rated by customers" items={top} />

    <section className="promo">
      <div><p className="eyebrow">NEW HERE?</p><h2>Get ₹200 off your first order</h2><p>Use code <b>WELCOME200</b> at checkout on orders above ₹799.</p></div>
      <a className="primary" href="#/register">Create your account <ArrowRight size={16} /></a>
    </section>
  </>
}
