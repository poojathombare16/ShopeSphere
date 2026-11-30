import { useState } from 'react'
import { Eye, EyeOff, ShieldCheck } from 'lucide-react'
import { useShop, go } from './store.jsx'
import { Redirect } from './ui.jsx'

const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
export function strength(pw) {
  let s = 0
  if (pw.length >= 8) s++; if (pw.length >= 12) s++
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++
  if (/\d/.test(pw)) s++; if (/[^A-Za-z0-9]/.test(pw)) s++
  return Math.min(4, s)
}
const labels = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong']

function Password({ value, onChange, label = 'Password', autoComplete, meter, error }) {
  const [show, setShow] = useState(false); const s = strength(value)
  return <label className={`fld ${error ? 'bad' : ''}`}><span>{label}</span>
    <div className="pw"><input type={show ? 'text' : 'password'} value={value} onChange={onChange} autoComplete={autoComplete} />
      <button type="button" onClick={() => setShow(x => !x)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
    {meter && value && <div className={`meter s${s}`}><i /><i /><i /><i /><small>{labels[s]}</small></div>}
    {error && <small className="err">{error}</small>}</label>
}

export default function Auth({ mode, route }) {
  const { user, login, register, resetPassword, toast } = useShop()
  const next = route.q.get('next') || '/'
  const [f, setF] = useState({ name: '', email: '', password: '', confirm: '', remember: true })
  const [er, setEr] = useState({}); const [busy, setBusy] = useState(false)
  const set = k => e => setF(x => ({ ...x, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))
  if (user) return <Redirect to={next} />

  const submit = async e => {
    e.preventDefault(); const x = {}
    if (mode === 'register' && f.name.trim().length < 2) x.name = 'Please enter your name'
    if (!emailOk(f.email)) x.email = 'Enter a valid email address'
    if (!f.password) x.password = mode === 'login' ? 'Enter your password' : 'Enter a password'
    else if (mode !== 'login' && f.password.length < 8) x.password = 'Use at least 8 characters'
    else if (mode !== 'login' && strength(f.password) < 2) x.password = 'Add numbers, capitals or symbols to make it stronger'
    if (mode !== 'login' && f.confirm !== f.password) x.confirm = 'Passwords do not match'
    setEr(x); if (Object.keys(x).length) return
    setBusy(true)
    const r = mode === 'login' ? await login(f) : mode === 'register' ? await register(f) : await resetPassword(f)
    setBusy(false)
    if (r.error) return setEr({ form: r.error })
    if (mode === 'reset') { toast('Password updated. Please sign in.'); go('/login') }
  }

  const title = { login: 'Sign in', register: 'Create account', reset: 'Reset password' }[mode]
  return <section className="auth">
    <a className="brand center" href="#/"><span className="brand-mark">s.</span><span className="brand-name">shopsphere</span></a>
    <form className="auth-card" onSubmit={submit} noValidate>
      <h1>{title}</h1>
      {mode === 'reset' && <p className="note">Demo store: you can set a new password for an email registered in this browser. A real store would email a secure link.</p>}
      {er.form && <div className="alert" role="alert">{er.form}</div>}
      {mode === 'register' && <label className={`fld ${er.name ? 'bad' : ''}`}><span>Your name</span><input value={f.name} onChange={set('name')} autoComplete="name" />{er.name && <small className="err">{er.name}</small>}</label>}
      <label className={`fld ${er.email ? 'bad' : ''}`}><span>Email</span><input type="email" value={f.email} onChange={set('email')} autoComplete="email" />{er.email && <small className="err">{er.email}</small>}</label>
      <Password value={f.password} onChange={set('password')} label={mode === 'reset' ? 'New password' : 'Password'} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} meter={mode !== 'login'} error={er.password} />
      {mode !== 'login' && <Password value={f.confirm} onChange={set('confirm')} label="Re-enter password" autoComplete="new-password" error={er.confirm} />}
      {mode === 'login' && <div className="auth-row"><label className="check"><input type="checkbox" checked={f.remember} onChange={set('remember')} />Keep me signed in</label><a href="#/reset">Forgot password?</a></div>}
      <button className="accent full" disabled={busy}>{busy ? 'Please wait…' : title}</button>
      <p className="legal"><ShieldCheck size={13} /> Passwords are hashed in your browser. Demo only — connect the API for real accounts.</p>
    </form>
    <div className="auth-alt">{mode === 'login' ? <><span>New to ShopSphere?</span><a className="outline full" href={`#/register?next=${encodeURIComponent(next)}`}>Create your account</a></> : <><span>Already have an account?</span><a className="outline full" href={`#/login?next=${encodeURIComponent(next)}`}>Sign in</a></>}</div>
  </section>
}
