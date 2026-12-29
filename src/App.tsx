import { FormEvent, useState } from 'react'

type Mode = 'sign-in' | 'create-account'

function App() {
  const [mode, setMode] = useState<Mode>('sign-in')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [isSignedIn, setIsSignedIn] = useState(false)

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

    setIsSignedIn(true)
  }

  if (isSignedIn) {
    return (
      <main className="profile-page">
        <header className="site-header">
          <div className="brand-mark" aria-label="LetterBookd">
            <span className="mark-leaf" aria-hidden="true">L</span>
            <span>LetterBookd</span>
          </div>
          <button className="sign-out-button" type="button" onClick={() => setIsSignedIn(false)}>
            Sign out
          </button>
        </header>

        <div className="profile-content">
          <section className="profile-hero" aria-labelledby="profile-name">
            <img
              className="profile-picture"
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=320&h=320&q=85"
              alt="Ava Bennett"
            />
            <div className="profile-details">
              <p className="profile-eyebrow">A little about this reader</p>
              <h1 id="profile-name">Ava Bennett</h1>
              <p className="profile-username">@avareads</p>
              <p className="profile-bio">Collecting stories, quiet mornings, and books worth passing on.</p>
              <p className="profile-stats"><strong>128</strong> books read <span aria-hidden="true">·</span> <strong>Since 2021</strong></p>
            </div>
          </section>

          <BookShelf
            id="all-time-favorites"
            eyebrow="The forever shelf"
            title="Top 4 books of all time"
            books={[
              { title: 'The Secret History', author: 'Donna Tartt', style: 'secret-history' },
              { title: 'Pride and Prejudice', author: 'Jane Austen', style: 'pride-prejudice' },
              { title: 'Beloved', author: 'Toni Morrison', style: 'beloved' },
              { title: 'A Room of One’s Own', author: 'Virginia Woolf', style: 'room-ones-own' },
            ]}
          />

          <BookShelf
            id="recent-reads"
            eyebrow="Freshly turned pages"
            title="Recently read"
            books={[
              { title: 'Tomorrow, and Tomorrow, and Tomorrow', author: 'Gabrielle Zevin', style: 'tomorrow' },
              { title: 'Small Things Like These', author: 'Claire Keegan', style: 'small-things' },
              { title: 'Crying in H Mart', author: 'Michelle Zauner', style: 'crying-h-mart' },
              { title: 'The Thursday Murder Club', author: 'Richard Osman', style: 'thursday-club' },
            ]}
          />
        </div>
      </main>
    )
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

type Book = {
  title: string
  author: string
  style: string
}

type BookShelfProps = {
  id: string
  eyebrow: string
  title: string
  books: Book[]
}

function BookShelf({ id, eyebrow, title, books }: BookShelfProps) {
  return (
    <section className="book-shelf" aria-labelledby={`${id}-heading`}>
      <div className="shelf-heading">
        <div>
          <p className="profile-eyebrow">{eyebrow}</p>
          <h2 id={`${id}-heading`}>{title}</h2>
        </div>
        <span className="shelf-count">0{books.length} books</span>
      </div>
      <ul className="book-grid">
        {books.map((book) => (
          <li className="book-card" key={book.title}>
            <div className={`book-cover ${book.style}`} role="img" aria-label={`Cover artwork for ${book.title}`}>
              <span>{book.title}</span>
              <small>{book.author}</small>
            </div>
            <h3>{book.title}</h3>
            <p>{book.author}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
