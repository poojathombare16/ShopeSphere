import { useEffect, useState } from 'react'
import { Check, Package, Truck, Home, ClipboardCheck, Printer } from 'lucide-react'
import { useShop, money, deliveryDate, go } from './store.jsx'
import { Img } from './ui.jsx'
import { addrLine } from './Checkout.jsx'

const STAGES = [['Order placed', ClipboardCheck], ['Packed', Package], ['Shipped', Truck], ['Out for delivery', Truck], ['Delivered', Home]]
// Demo timeline: each stage advances every minute so you can watch tracking progress.
const stageOf = o => o.status === 'cancelled' ? -1 : Math.min(4, Math.floor((Date.now() - o.createdAt) / 60000))

function useTick() { const [, s] = useState(0); useEffect(() => { const t = setInterval(() => s(x => x + 1), 10000); return () => clearInterval(t) }, []) }

function Tracker({ o }) {
  const st = stageOf(o)
  if (st < 0) return <p className="cancelled">This order was cancelled.</p>
  return <ol className="tracker">{STAGES.map(([l, Ic], n) => <li key={l} className={n <= st ? 'done' : ''}><span><Ic size={15} /></span><small>{l}</small></li>)}</ol>
}

export function OrderList() {
  const { orders, add, toast } = useShop(); useTick()
  return <section className="orders">
    <h1>Your orders</h1>
    {orders.length === 0 ? <div className="empty big"><Package size={44} /><h3>No orders yet</h3><p>When you place an order it will show up here.</p><a className="primary" href="#/">Start shopping</a></div> :
      orders.map(o => { const st = stageOf(o); return <article className="order" key={o.id}>
        <header><div><small>ORDER PLACED</small><b>{new Date(o.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</b></div><div><small>TOTAL</small><b>{money(o.total)}</b></div><div><small>SHIP TO</small><b>{o.address.name}</b></div><div className="oid"><small>ORDER # {o.id}</small><a href={`#/order/${o.id}`}>View details</a></div></header>
        <div className="order-body"><h3>{o.status === 'cancelled' ? 'Cancelled' : st === 4 ? 'Delivered' : ['Order placed', 'Packed', 'Shipped', 'Out for delivery'][st] }</h3>
          <Tracker o={o} />
          <ul className="mini-list">{o.items.map(i => <li key={i.id}><a href={`#/p/${i.id}`}><Img src={i.image} alt="" /></a><span><a href={`#/p/${i.id}`}>{i.name}</a><small>Qty {i.qty}</small></span><button className="outline sm" onClick={() => { add(i.id, 1); toast('Added to cart'); }}>Buy it again</button></li>)}</ul></div>
      </article> })}
  </section>
}

export function OrderDetail({ id, isNew }) {
  const { orders, cancelOrder } = useShop(); useTick()
  const o = orders.find(x => x.id === id)
  if (!o) return <div className="empty"><h3>Order not found</h3><a className="primary" href="#/orders">Your orders</a></div>
  const st = stageOf(o)
  return <section className="order-detail">
    {isNew && <div className="success"><span className="success-icon"><Check size={30} /></span><div><h1>Order placed, thank you!</h1><p>Confirmation sent for order <b>{o.id}</b>. This is a demo store — nothing was charged.</p></div></div>}
    <div className="crumbs"><a href="#/orders">Your orders</a> / <span>{o.id}</span></div>
    <div className="od-grid">
      <div className="co-card"><h2>Tracking</h2><Tracker o={o} />{st >= 0 && st < 4 && <p className="muted">Arriving by <b>{deliveryDate(o.shipping === 'express' ? 1 : 4)}</b></p>}</div>
      <div className="co-card"><h2>Delivery address</h2><p><b>{o.address.name}</b><br />{addrLine(o.address)}<br />Phone: {o.address.phone}</p></div>
      <div className="co-card"><h2>Payment summary</h2>
        <div className="s-row"><span>Items subtotal</span><span>{money(o.subtotal)}</span></div>
        {o.discount > 0 && <div className="s-row good"><span>Coupon {o.coupon}</span><span>−{money(o.discount)}</span></div>}
        <div className="s-row"><span>Delivery</span><span>{o.delivery ? money(o.delivery) : 'FREE'}</span></div>
        <div className="s-row total"><span>Grand total</span><span>{money(o.total)}</span></div>
        <small className="muted">Paid via {{ cod: 'Cash on delivery', upi: 'UPI', card: 'Card' }[o.payment]}</small></div>
    </div>
    <div className="co-card"><h2>Items</h2><ul className="mini-list">{o.items.map(i => <li key={i.id}><a href={`#/p/${i.id}`}><Img src={i.image} alt="" /></a><span><a href={`#/p/${i.id}`}>{i.name}</a><small>Qty {i.qty} · {money(i.price)} each</small></span><b>{money(i.price * i.qty)}</b></li>)}</ul></div>
    <div className="row-btns"><button className="outline" onClick={() => window.print()}><Printer size={15} /> Print invoice</button>{st >= 0 && st < 2 && <button className="outline danger" onClick={() => { if (confirm('Cancel this order?')) cancelOrder(o.id) }}>Cancel order</button>}<a className="primary" href="#/">Continue shopping</a></div>
  </section>
}
