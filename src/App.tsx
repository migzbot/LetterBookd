import { FormEvent, useState } from 'react'

type Mode = 'sign-in' | 'create-account'

function App() {
  const [mode, setMode] = useState<Mode>('sign-in')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')

  const isCreateAccount = mode === 'create-account'

  function switchMode(nextMode: Mode) {
    setMode(nextMode)
    setMessage('')
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!email.trim()) {
      setMessage('Enter your email address.')
      return
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setMessage('Enter a valid email address.')
      return
    }

    if (password.length < 8) {
      setMessage('Password must be at least 8 characters.')
      return
    }

    setMessage(isCreateAccount ? 'Account created. Welcome to LetterBookd.' : 'Signed in. Welcome back.')
  }

  return (
    <main className="auth-shell">
      <section className="brand-panel" aria-label="LetterBookd introduction">
        <div className="brand-mark">
          <span className="mark-leaf" aria-hidden="true">L</span>
          <span>LetterBookd</span>
        </div>

        <div className="brand-copy">
          <p className="eyebrow">Your reading life, kept</p>
          <h1>Every book leaves<br />a little trace.</h1>
          <p>Log the books you read, remember how they felt, and build a shelf that is entirely yours.</p>
        </div>

        <div className="shelf-preview" aria-hidden="true">
          <span className="book book-one" />
          <span className="book book-two" />
          <span className="book book-three" />
          <span className="book book-four" />
        </div>
      </section>

      <section className="form-panel">
        <div className="mobile-brand" aria-label="LetterBookd">
          <span className="mark-leaf" aria-hidden="true">L</span>
          <span>LetterBookd</span>
        </div>

        <div className="form-wrap">
          <p className="form-eyebrow">{isCreateAccount ? 'Begin a new chapter' : 'Return to your shelf'}</p>
          <h2>{isCreateAccount ? 'Create an account' : 'Welcome back'}</h2>

          <form onSubmit={submit} noValidate>
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="reader@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />

            <div className="password-label">
              <label htmlFor="password">Password</label>
              {!isCreateAccount && <button type="button" className="text-button">Forgot password?</button>}
            </div>
            <div className="password-field">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete={isCreateAccount ? 'new-password' : 'current-password'}
                placeholder="At least 8 characters"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              <button
                type="button"
                className="visibility-button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((visible) => !visible)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            {message && <p className="form-message" role="status">{message}</p>}

            <button className="primary-button" type="submit">
              {isCreateAccount ? 'Create account' : 'Sign in'}
            </button>
          </form>

          <p className="mode-switch">
            {isCreateAccount ? 'Already have an account?' : 'New to LetterBookd?'}{' '}
            <button
              type="button"
              className="text-button"
              onClick={() => switchMode(isCreateAccount ? 'sign-in' : 'create-account')}
            >
              {isCreateAccount ? 'Sign in' : 'Create an account'}
            </button>
          </p>
        </div>
      </section>
    </main>
  )
}

export default App
