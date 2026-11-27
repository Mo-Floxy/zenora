import { useState } from 'react'

const STORAGE_KEY = 'zenora.newsletter.preview'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function readSaved() {
  try {
    const value = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

/**
 * Phase 1 stores sign-ups locally so the form is genuinely functional.
 * Phase 4 replaces the storage call with POST /api/newsletter and only reports
 * success after the API confirms the record.
 */
export default function useNewsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  function submit(event) {
    event.preventDefault()
    const value = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(value)) {
      setStatus('error')
      setMessage('Please enter a valid email address.')
      return
    }

    try {
      const saved = readSaved()
      if (!saved.includes(value)) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...saved, value]))
      }
      setStatus('success')
      setMessage('Saved to your preview list. Live subscriptions connect in Phase 4.')
      setEmail('')
    } catch {
      setStatus('error')
      setMessage('Your browser blocked local storage. Please try again.')
    }
  }

  function reset() {
    setStatus('idle')
    setMessage('')
  }

  return { email, setEmail, status, message, submit, reset }
}
