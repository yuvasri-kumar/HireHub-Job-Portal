import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Mail, Lock, User, Eye, EyeOff, Briefcase, UserSearch, CheckCircle2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import Logo from '../components/Logo.jsx'

export default function Auth({ mode }) {
  const isRegister = mode === 'register'
  const { user, login, register } = useAuth()
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'seeker' })
  const [showPw, setShowPw] = useState(false)
  const [errors, setErrors] = useState({})

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const validate = () => {
    const err = {}
    if (isRegister && form.name.trim().length < 2) err.name = 'Enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Enter a valid email address.'
    if (form.password.length < 6) err.password = 'Password must be at least 6 characters.'
    return err
  }

  const submit = async (e) => {
    e.preventDefault()
    const err = validate()
    setErrors(err)
    if (Object.keys(err).length === 0) {
      setMessage(await (isRegister ? register(form) : login(form.email, form.password, isRegister ? form.role : undefined)))
    }
  }

  // Runs right after a successful login or sign up
  if (user) return <Navigate to={`/dashboard/${user.role}`} replace />

  return (
    <section className="auth">
      <aside className="auth-side">
        <Logo light />
        <h2>{isRegister ? 'Start your next chapter.' : 'Welcome back.'}</h2>
        <p>One account to discover roles, track applications and hire great people.</p>
        <ul>
          <li><CheckCircle2 size={18} /> Apply to jobs in one click</li>
          <li><CheckCircle2 size={18} /> Track every application status</li>
          <li><CheckCircle2 size={18} /> Post jobs and shortlist candidates</li>
        </ul>
      </aside>

      <div className="auth-panel">
        <form className="auth-card" onSubmit={submit} noValidate>
          <h1>{isRegister ? 'Create your account' : 'Log in to HireHub'}</h1>
          <p className="auth-sub">
            {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
            <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Log in' : 'Sign up'}</Link>
          </p>

          <div className="role-select" role="radiogroup" aria-label="Account type">
            <button type="button" role="radio" aria-checked={form.role === 'seeker'}
              className={form.role === 'seeker' ? 'active' : ''} onClick={() => setForm((f) => ({ ...f, role: 'seeker' }))}>
              <UserSearch size={22} /><strong>Job Seeker</strong><span>Find and apply to jobs</span>
            </button>
            <button type="button" role="radio" aria-checked={form.role === 'employer'}
              className={form.role === 'employer' ? 'active' : ''} onClick={() => setForm((f) => ({ ...f, role: 'employer' }))}>
              <Briefcase size={22} /><strong>Employer</strong><span>Post jobs and hire</span>
            </button>
          </div>

          {isRegister && (
            <div className="field">
              <label htmlFor="name">Full name</label>
              <div className={`input-wrap ${errors.name ? 'has-error' : ''}`}>
                <User size={18} />
                <input id="name" type="text" placeholder="Jane Cooper" value={form.name} onChange={update('name')} autoComplete="name" />
              </div>
              {errors.name && <small className="error">{errors.name}</small>}
            </div>
          )}

          <div className="field">
            <label htmlFor="email">Email</label>
            <div className={`input-wrap ${errors.email ? 'has-error' : ''}`}>
              <Mail size={18} />
              <input id="email" type="email" placeholder="you@company.com" value={form.email} onChange={update('email')} autoComplete="email" />
            </div>
            {errors.email && <small className="error">{errors.email}</small>}
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <div className={`input-wrap ${errors.password ? 'has-error' : ''}`}>
              <Lock size={18} />
              <input id="password" type={showPw ? 'text' : 'password'} placeholder="At least 6 characters"
                value={form.password} onChange={update('password')} autoComplete={isRegister ? 'new-password' : 'current-password'} />
              <button type="button" className="pw-toggle" onClick={() => setShowPw((s) => !s)} aria-label={showPw ? 'Hide password' : 'Show password'}>
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <small className="error">{errors.password}</small>}
          </div>

          {message && <p className="error" role="alert">{message}</p>}

          <button type="submit" className="btn btn-primary btn-lg btn-block">
            {isRegister ? 'Create account' : 'Log in'}
          </button>
          <p className="auth-note">Admin login is configured in your .env file. Employer and seeker accounts can be registered from Sign up.</p>
        </form>
      </div>
    </section>
  )
}
