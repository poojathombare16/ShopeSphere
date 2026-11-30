import { useState } from 'react'
import { Package, MapPin, Heart, UserCog, Pencil, Trash2, Plus } from 'lucide-react'
import { useShop, go } from './store.jsx'
import { ProductCard, Redirect } from './ui.jsx'
import { byId } from './store.jsx'
import { AddressForm, addrLine } from './Checkout.jsx'

export function Wishlist() {
  const { wishlist, user } = useShop()
  if (!user) return <Redirect to="/login?next=/wishlist" />
  const items = wishlist.map(byId).filter(Boolean)
  return <section><h1>Your wishlist</h1>{items.length ? <div className="product-grid">{items.map(p => <ProductCard key={p.id} p={p} />)}</div> : <div className="empty big"><Heart size={44} /><h3>Your wishlist is empty</h3><p>Tap the heart on any product to save it here.</p><a className="primary" href="#/">Browse products</a></div>}</section>
}

export default function Account({ sub }) {
  const { user, orders, addresses, wishlist, saveAddress, deleteAddress, updateProfile, toast } = useShop()
  const [editing, setEditing] = useState(null)   // null | 'new' | address
  const [name, setName] = useState(user?.name || ''); const [edName, setEdName] = useState(false)
  if (!user) return <Redirect to="/login?next=/account" />

  if (sub === 'addresses') return <section className="account">
    <div className="crumbs"><a href="#/account">Your account</a> / <span>Addresses</span></div>
    <h1>Your addresses</h1>
    {editing ? <div className="co-card"><h2>{editing === 'new' ? 'Add a new address' : 'Edit address'}</h2><AddressForm initial={editing === 'new' ? null : editing} onSave={a => { saveAddress(a); setEditing(null); toast('Address saved') }} onCancel={() => setEditing(null)} /></div> :
      <div className="addr-grid"><button className="addr-add" onClick={() => setEditing('new')}><Plus size={30} />Add address</button>
        {addresses.map(a => <div className="addr-card" key={a.id}>{a.isDefault && <em className="tag">Default</em>}<b>{a.name}</b><p>{addrLine(a)}</p><small>Phone: {a.phone}</small>
          <div className="row-btns"><button className="link" onClick={() => setEditing(a)}><Pencil size={13} /> Edit</button><button className="link" onClick={() => { deleteAddress(a.id); toast('Address removed') }}><Trash2 size={13} /> Remove</button></div></div>)}</div>}
  </section>

  const tiles = [[Package, 'Your orders', `${orders.length} orders`, '/orders'], [Heart, 'Wishlist', `${wishlist.length} saved items`, '/wishlist'], [MapPin, 'Addresses', `${addresses.length} saved`, '/account/addresses']]
  return <section className="account">
    <h1>Your account</h1>
    <div className="tiles">{tiles.map(([Ic, t, d, to]) => <a key={t} className="tile" href={'#' + to}><Ic size={30} /><span><b>{t}</b><small>{d}</small></span></a>)}</div>
    <div className="co-card"><h2><UserCog size={18} /> Login & profile</h2>
      <div className="prof"><span className="avatar lg">{user.name[0]}</span>
        <div>{edName ? <form className="inline-form" onSubmit={e => { e.preventDefault(); if (name.trim().length < 2) return; updateProfile(name); setEdName(false); toast('Profile updated') }}><input value={name} onChange={e => setName(e.target.value)} aria-label="Name" /><button className="primary sm">Save</button></form> : <><b>{user.name}</b> <button className="link" onClick={() => setEdName(true)}>Edit</button></>}
          <p className="muted">{user.email}</p><small className="muted">Member since {new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</small></div></div></div>
  </section>
}
