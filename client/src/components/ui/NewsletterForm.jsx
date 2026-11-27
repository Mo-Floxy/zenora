import { ArrowRight, Check, Mail } from 'lucide-react'
import useNewsletter from '../../hooks/useNewsletter'

export default function NewsletterForm({ variant = 'page', idPrefix = 'newsletter' }) {
  const { email, setEmail, status, message, submit, reset } = useNewsletter()

  return (
    <form className={`newsletter-form newsletter-form--${variant}`} onSubmit={submit} noValidate>
      <div className="newsletter-form__row">
        <label className="visually-hidden" htmlFor={`${idPrefix}-email`}>
          Email address
        </label>
        <span className="newsletter-form__icon" aria-hidden="true">
          <Mail size={18} />
        </span>
        <input
          id={`${idPrefix}-email`}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            if (status !== 'idle') reset()
          }}
          aria-invalid={status === 'error'}
          aria-describedby={`${idPrefix}-status`}
        />
        <button className="btn btn-zenora" type="submit">
          {status === 'success' ? <Check size={17} /> : <ArrowRight size={17} />}
          <span>Subscribe</span>
        </button>
      </div>
      <p
        id={`${idPrefix}-status`}
        className={`form-note ${status === 'error' ? 'is-error' : ''} ${status === 'success' ? 'is-success' : ''}`}
        role="status"
      >
        {message || 'No noise. Just considered travel ideas, once a month.'}
      </p>
    </form>
  )
}
