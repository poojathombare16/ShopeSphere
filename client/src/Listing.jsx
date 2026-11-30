import { useMemo, useState } from 'react'
import { SlidersHorizontal, X, Star } from 'lucide-react'
import { categories, products, discountOf } from './data'
import { ProductCard } from './ui.jsx'

const sorts = { featured: 'Featured', low: 'Price: Low to High', high: 'Price: High to Low', rating: 'Avg. customer rating', discount: 'Biggest discount', reviews: 'Most reviews' }

export default function Listing({ route }) {
  const isDeals = route.path === '/deals'
  const catId = route.path.startsWith('/c/') ? route.path.slice(3) : route.q.get('cat')
  const category = categories.find(c => c.id === catId)
  const q = (route.q.get('q') || '').toLowerCase().trim()

  const [sort, setSort] = useState('featured')
  const [maxPrice, setMaxPrice] = useState(null)
  const [minRating, setMinRating] = useState(0)
  const [fast, setFast] = useState(false)
  const [inStock, setInStock] = useState(false)
  const [brands, setBrands] = useState([])
  const [panel, setPanel] = useState(false)

  const base = useMemo(() => products.filter(p =>
    (!category || p.category === category.id) &&
    (!isDeals || discountOf(p) >= 25) &&
    (!q || `${p.name} ${p.brand} ${p.detail} ${p.category}`.toLowerCase().includes(q))), [category, isDeals, q])

  const ceiling = Math.max(...base.map(p => p.price), 1000)
  const cap = maxPrice ?? ceiling
  const brandList = [...new Set(base.map(p => p.brand))].sort()

  const list = useMemo(() => {
    const l = base.filter(p => p.price <= cap && p.rating >= minRating && (!fast || p.prime) && (!inStock || p.stock > 0) && (!brands.length || brands.includes(p.brand)))
    const s = { low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, rating: (a, b) => b.rating - a.rating, discount: (a, b) => discountOf(b) - discountOf(a), reviews: (a, b) => b.reviews - a.reviews }[sort]
    return s ? [...l].sort(s) : l
  }, [base, cap, minRating, fast, inStock, brands, sort])

  const reset = () => { setMaxPrice(null); setMinRating(0); setFast(false); setInStock(false); setBrands([]) }
  const active = (maxPrice !== null) + (minRating > 0) + fast + inStock + brands.length
  const title = isDeals ? "Today's Deals" : category ? category.name : q ? `Results for “${route.q.get('q')}”` : 'All products'

  const filters = <div className="filters">
    <div className="f-head"><h3>Filters</h3>{active > 0 && <button className="link" onClick={reset}>Clear all</button>}</div>
    <fieldset><legend>Customer rating</legend>{[4, 3, 2].map(r => <label key={r} className="radio"><input type="radio" name="rating" checked={minRating === r} onChange={() => setMinRating(r)} /><span className="r-stars">{[1, 2, 3, 4, 5].map(i => <Star key={i} size={13} fill={i <= r ? 'currentColor' : 'none'} />)}</span> &amp; up</label>)}
      {minRating > 0 && <button className="link" onClick={() => setMinRating(0)}>Any rating</button>}</fieldset>
    <fieldset><legend>Price up to <b>₹{cap.toLocaleString('en-IN')}</b></legend><input type="range" min="100" max={ceiling} step="50" value={cap} onChange={e => setMaxPrice(Number(e.target.value))} aria-label="Maximum price" /></fieldset>
    {brandList.length > 1 && <fieldset><legend>Brand</legend>{brandList.map(b => <label key={b} className="check"><input type="checkbox" checked={brands.includes(b)} onChange={() => setBrands(x => x.includes(b) ? x.filter(y => y !== b) : [...x, b])} />{b}</label>)}</fieldset>}
    <fieldset><legend>Delivery &amp; availability</legend>
      <label className="check"><input type="checkbox" checked={fast} onChange={e => setFast(e.target.checked)} />Fast delivery</label>
      <label className="check"><input type="checkbox" checked={inStock} onChange={e => setInStock(e.target.checked)} />Exclude out of stock</label></fieldset>
  </div>

  return <section className="listing">
    <div className="crumbs"><a href="#/">Home</a> / <span>{title}</span></div>
    <div className="list-head"><div><h1>{title}</h1><p className="muted">{list.length} {list.length === 1 ? 'result' : 'results'}{category && ` · ${category.subtitle}`}</p></div>
      <div className="list-tools"><button className="filter-btn" onClick={() => setPanel(true)}><SlidersHorizontal size={16} /> Filters{active > 0 && ` (${active})`}</button>
        <label className="sort">Sort by <select value={sort} onChange={e => setSort(e.target.value)}>{Object.entries(sorts).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label></div></div>
    <div className="list-layout">
      <aside className="filters-col">{filters}</aside>
      <div>
        {list.length ? <div className="product-grid">{list.map(p => <ProductCard key={p.id} p={p} />)}</div>
          : <div className="empty"><h3>No products match</h3><p>Try removing some filters or searching for something else.</p>{active > 0 && <button className="primary" onClick={reset}>Clear filters</button>}</div>}
      </div>
    </div>
    {panel && <div className="overlay" onMouseDown={e => e.target === e.currentTarget && setPanel(false)}><aside className="sheet"><button className="icon-btn close" onClick={() => setPanel(false)} aria-label="Close filters"><X size={20} /></button>{filters}<button className="primary full" onClick={() => setPanel(false)}>Show {list.length} results</button></aside></div>}
  </section>
}
