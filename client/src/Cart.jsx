import { useState } from 'react'
import { Trash2, ShoppingCart, Tag, Truck, X } from 'lucide-react'
import { useShop, priceCart, money, byId, go, FREE_SHIPPING_AT } from './store.jsx'
import { coupons } from './data'
import { Img } from './ui.jsx'

export function Summary({ pr, shipping, action }) {
  return <aside className="summary">
    {action}
    <div className="s-row"><span>Items ({pr.items})</span><span>{money(pr.mrp)}</span></div>
    <div className="s-row good"><span>Discount</span><span>−{money(pr.mrp - pr.subtotal)}</span></div>
    {pr.discount > 0 && <div className="s-row good"><span>Coupon</span><span>−{money(pr.discount)}</span></div>}
    <div className="s-row"><span>Delivery</span>{pr.delivery === 0 ? <span className="good">FREE</span> : <span>{money(pr.delivery)}</span>}</div>
    <div className="s-row total"><span>Order total</span><span>{money(pr.total)}</span></div>
    {pr.savings > 0 && <p className="savings">You will save {money(pr.savings)} on this order</p>}
  </aside>
}

export default function Cart() {
  const { cart, saved, setQty, remove, saveForLater, moveToCart, dropSaved, coupon, applyCoupon, removeCoupon, user, toast } = useShop()
  const pr = priceCart(cart, coupon)
  const [code, setCode] = useState(''), [err, setErr] = useState('')
  const left = Math.max(0, FREE_SHIPPING_AT - pr.subtotal)
  const apply = e => { e.preventDefault(); const r = applyCoupon(code); if (r.error) setErr(r.error); else { setErr(''); setCode(''); toast('Coupon applied') } }

  return <section className="cart-page">
    <h1>Shopping cart</h1>
    {pr.lines.length === 0 ? <div className="empty big"><ShoppingCart size={44} /><h3>Your cart is empty</h3><p>Looks like you haven't added anything yet.</p><a className="primary" href="#/">Start shopping</a></div> :
      <div className="cart-layout">
        <div>
          <div className="ship-meter">{left > 0 ? <p><Truck size={16} /> Add <b>{money(left)}</b> more for FREE delivery</p> : <p><Truck size={16} /> <b>Your order qualifies for FREE delivery</b></p>}<div className="bar"><i style={{ width: `${Math.min(100, pr.subtotal / FREE_SHIPPING_AT * 100)}%` }} /></div></div>
          <ul className="cart-list">{pr.lines.map(({ p, qty }) => <li key={p.id} className="cart-line">
            <a href={`#/p/${p.id}`}><Img src={p.image} alt={p.name} /></a>
            <div className="cl-body"><a href={`#/p/${p.id}`}><h3>{p.name}</h3></a><small className="muted">{p.brand} · {p.detail}</small>
              <span className="instock">In stock</span>
              <div className="cl-actions">
                <label className="qty sm"><select value={qty} onChange={e => setQty(p.id, Number(e.target.value))} aria-label={`Quantity for ${p.name}`}>{Array.from({ length: Math.min(10, p.stock) }, (_, i) => <option key={i + 1}>{i + 1}</option>)}</select></label>
                <button className="link" onClick={() => remove(p.id)}>Delete</button><button className="link" onClick={() => saveForLater(p.id)}>Save for later</button></div></div>
            <b className="cl-price">{money(p.price * qty)}<small>{money(p.price)} each</small></b>
          </li>)}</ul>
          <form className="coupon" onSubmit={apply}><Tag size={16} />
            {coupon && pr.couponApplied ? <span className="applied"><b>{coupon}</b> applied — {coupons[coupon].label}<button type="button" onClick={removeCoupon} aria-label="Remove coupon"><X size={14} /></button></span>
              : <><input value={code} onChange={e => setCode(e.target.value)} placeholder="Enter coupon code" aria-label="Coupon code" /><button className="outline sm">Apply</button></>}
          </form>
          {err && <small className="err">{err}</small>}
          {!coupon && <p className="muted s">Try <code>WELCOME200</code>, <code>SAVE10</code> or <code>FREESHIP</code></p>}
        </div>
        <Summary pr={pr} action={<><button className="accent full" onClick={() => go(user ? '/checkout' : '/login?next=/checkout')}>{user ? 'Proceed to checkout' : 'Sign in to checkout'}</button></>} />
      </div>}
    {saved.length > 0 && <div className="saved"><h2>Saved for later ({saved.length})</h2><ul className="cart-list">{saved.map(byId).filter(Boolean).map(p => <li key={p.id} className="cart-line"><a href={`#/p/${p.id}`}><Img src={p.image} alt={p.name} /></a><div className="cl-body"><h3>{p.name}</h3><div className="cl-actions"><button className="link" onClick={() => moveToCart(p.id)}>Move to cart</button><button className="link" onClick={() => dropSaved(p.id)}>Delete</button></div></div><b className="cl-price">{money(p.price)}</b></li>)}</ul></div>}
  </section>
}
