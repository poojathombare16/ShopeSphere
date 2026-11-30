import { useState } from 'react'
import { Check, Plus, Lock, Truck, Zap, Wallet, Smartphone, CreditCard } from 'lucide-react'
import { useShop, priceCart, money, deliveryDate, go, SHIP_EXPRESS, SHIP_STANDARD } from './store.jsx'
import { Img, Redirect } from './ui.jsx'
import { Summary } from './Cart.jsx'

export function AddressForm({ initial, onSave, onCancel }) {
  const [f, setF] = useState(initial || { name: '', phone: '', pincode: '', line1: '', area: '', city: '', state: '', isDefault: false })
  const [e, setE] = useState({})
  const set = k => ev => setF(x => ({ ...x, [k]: ev.target.type === 'checkbox' ? ev.target.checked : ev.target.value }))
  const submit = ev => {
    ev.preventDefault()
    const er = {}
    if (f.name.trim().length < 2) er.name = 'Enter the full name'
    if (!/^[6-9]\d{9}$/.test(f.phone)) er.phone = 'Enter a valid 10-digit mobile number'
    if (!/^[1-9]\d{5}$/.test(f.pincode)) er.pincode = 'Enter a valid 6-digit pincode'
    if (f.line1.trim().length < 3) er.line1 = 'Enter flat / house number'
    if (f.area.trim().length < 3) er.area = 'Enter area / street'
    if (f.city.trim().length < 2) er.city = 'Enter city'
    if (f.state.trim().length < 2) er.state = 'Enter state'
    setE(er); if (!Object.keys(er).length) onSave({ ...f, name: f.name.trim() })
  }
  const field = (k, label, extra = {}) => <label className={`fld ${e[k] ? 'bad' : ''}`}><span>{label}</span><input value={f[k]} onChange={set(k)} {...extra} />{e[k] && <small className="err">{e[k]}</small>}</label>
  return <form className="addr-form" onSubmit={submit} noValidate>
    <div className="grid2">{field('name', 'Full name', { autoComplete: 'name' })}{field('phone', 'Mobile number', { inputMode: 'numeric', maxLength: 10, autoComplete: 'tel' })}</div>
    <div className="grid2">{field('pincode', 'Pincode', { inputMode: 'numeric', maxLength: 6, autoComplete: 'postal-code' })}{field('state', 'State', { autoComplete: 'address-level1' })}</div>
    {field('line1', 'Flat, house no., building', { autoComplete: 'address-line1' })}
    {field('area', 'Area, street, village', { autoComplete: 'address-line2' })}
    {field('city', 'Town / city', { autoComplete: 'address-level2' })}
    <label className="check"><input type="checkbox" checked={!!f.isDefault} onChange={set('isDefault')} />Make this my default address</label>
    <div className="row-btns"><button className="primary">Save address</button>{onCancel && <button type="button" className="outline" onClick={onCancel}>Cancel</button>}</div>
  </form>
}

export const addrLine = a => `${a.line1}, ${a.area}, ${a.city}, ${a.state} ${a.pincode}`

export default function Checkout() {
  const { user, cart, coupon, addresses, saveAddress, placeOrder, setPincode } = useShop()
  const [sel, setSel] = useState(() => addresses.find(a => a.isDefault)?.id || addresses[0]?.id)
  const [adding, setAdding] = useState(addresses.length === 0)
  const [shipping, setShipping] = useState('standard')
  const [pay, setPay] = useState('cod')
  const [step, setStep] = useState(addresses.length ? 2 : 1)
  const [busy, setBusy] = useState(false)
  const pr = priceCart(cart, coupon, shipping)
  const address = addresses.find(a => a.id === sel)

  if (!user) return <Redirect to="/login?next=/checkout" />
  if (!pr.lines.length) return <div className="empty big"><h3>Your cart is empty</h3><a className="primary" href="#/">Continue shopping</a></div>

  const place = () => {
    setBusy(true)
    setTimeout(() => { const o = placeOrder({ address, shipping, payment: pay }); setPincode(address.pincode); go(`/order/${o.id}?new=1`) }, 700)
  }
  const Head = ({ n, title, done, children }) => <div className="co-head"><span className={`step-n ${done ? 'done' : step === n ? 'cur' : ''}`}>{done ? <Check size={14} /> : n}</span><h2>{title}</h2>{children}</div>

  return <section className="checkout">
    <h1><Lock size={22} /> Secure checkout</h1>
    <div className="cart-layout">
      <div className="co-steps">
        <div className="co-card">
          <Head n={1} title="Delivery address" done={step > 1 && !!address}>{step !== 1 && address && <button className="link" onClick={() => setStep(1)}>Change</button>}</Head>
          {step === 1 ? <div className="co-body">
            {addresses.map(a => <label key={a.id} className={`addr-opt ${sel === a.id ? 'on' : ''}`}><input type="radio" name="addr" checked={sel === a.id} onChange={() => setSel(a.id)} /><span><b>{a.name}</b> · {a.phone}<br />{addrLine(a)}{a.isDefault && <em className="tag">Default</em>}</span></label>)}
            {adding ? <AddressForm onSave={a => { setSel(saveAddress(a)); setAdding(false) }} onCancel={addresses.length ? () => setAdding(false) : null} /> : <button className="outline" onClick={() => setAdding(true)}><Plus size={15} /> Add a new address</button>}
            {!adding && addresses.length > 0 && <button className="primary" disabled={!sel} onClick={() => setStep(2)}>Deliver to this address</button>}
            {!sel && addresses.length > 0 && !adding && <small className="muted">Select an address to continue</small>}
          </div> : address && <p className="co-sum"><b>{address.name}</b> · {addrLine(address)}</p>}
        </div>

        <div className={`co-card ${step < 2 ? 'dim' : ''}`}>
          <Head n={2} title="Delivery option" done={step > 2}>{step > 2 && <button className="link" onClick={() => setStep(2)}>Change</button>}</Head>
          {step === 2 && <div className="co-body">
            <label className={`addr-opt ${shipping === 'standard' ? 'on' : ''}`}><input type="radio" name="ship" checked={shipping === 'standard'} onChange={() => setShipping('standard')} /><span><b><Truck size={15} /> Standard delivery</b> — {deliveryDate(4)}<br /><small>{priceCart(cart, coupon, 'standard').delivery === 0 ? 'FREE' : money(SHIP_STANDARD)}</small></span></label>
            <label className={`addr-opt ${shipping === 'express' ? 'on' : ''}`}><input type="radio" name="ship" checked={shipping === 'express'} onChange={() => setShipping('express')} /><span><b><Zap size={15} /> Express delivery</b> — {deliveryDate(1)}<br /><small>{money(SHIP_EXPRESS)}</small></span></label>
            <button className="primary" onClick={() => setStep(3)}>Continue</button></div>}
          {step > 2 && <p className="co-sum">{shipping === 'express' ? `Express — arrives ${deliveryDate(1)}` : `Standard — arrives ${deliveryDate(4)}`}</p>}
        </div>

        <div className={`co-card ${step < 3 ? 'dim' : ''}`}>
          <Head n={3} title="Payment method" done={step > 3}>{step > 3 && <button className="link" onClick={() => setStep(3)}>Change</button>}</Head>
          {step === 3 && <div className="co-body">
            {[['cod', Wallet, 'Cash on delivery', 'Pay when your order arrives'], ['upi', Smartphone, 'UPI', 'Pay with any UPI app on delivery (demo)'], ['card', CreditCard, 'Credit / debit card', 'Card on delivery (demo)']].map(([k, Ic, t, d]) => <label key={k} className={`addr-opt ${pay === k ? 'on' : ''}`}><input type="radio" name="pay" checked={pay === k} onChange={() => setPay(k)} /><span><b><Ic size={15} /> {t}</b><br /><small>{d}</small></span></label>)}
            <p className="note">This is a demo store — no card or UPI details are collected and no money is charged.</p>
            <button className="primary" onClick={() => setStep(4)}>Use this payment method</button></div>}
          {step > 3 && <p className="co-sum">{{ cod: 'Cash on delivery', upi: 'UPI', card: 'Credit / debit card' }[pay]}</p>}
        </div>

        <div className={`co-card ${step < 4 ? 'dim' : ''}`}>
          <Head n={4} title="Review items" />
          {step === 4 && <div className="co-body"><ul className="mini-list">{pr.lines.map(({ p, qty }) => <li key={p.id}><Img src={p.image} alt="" /><span>{p.name}<small>Qty {qty}</small></span><b>{money(p.price * qty)}</b></li>)}</ul>
            <button className="accent big" disabled={busy} onClick={place}>{busy ? 'Placing order…' : `Place your order · ${money(pr.total)}`}</button>
            <small className="muted">By placing your order you agree to ShopSphere's demo terms.</small></div>}
        </div>
      </div>
      <Summary pr={pr} shipping={shipping} />
    </div>
  </section>
}
