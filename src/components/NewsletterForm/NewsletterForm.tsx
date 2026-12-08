'use client'

import { useTranslations } from 'next-intl'

import { useId, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { Link } from '@/i18n/navigation'
import { NotificationToast, type ToastNotification } from '../NotificationToast'

export default function NewsletterForm() {
  const t = useTranslations()
  const errorMessage = t('newsletterError')
  const id = useId()
  const submitButtonRef = useRef<HTMLButtonElement>(null)
  const [email, setEmail] = useState('')
  const [pending, setPending] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const notification: ToastNotification | null = pending
    ? {
        title: t('wait'),
        message: t('processing'),
        variant: 'loading',
      }
    : status === 'success'
      ? {
          title: t('received'),
          message: t('eligible'),
          variant: 'success',
        }
      : status === 'error'
        ? {
            title: t('wentWrong'),
            message: errorMessage,
            variant: 'error',
          }
        : null

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return

    setPending(true)
    setStatus('idle')

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      if (!response.ok) throw new Error('Subscription failed')

      setStatus('success')
      setEmail('')
    } catch {
      setStatus('error')
    } finally {
      setPending(false)
    }
  }

  return (
    <section
      aria-labelledby={`${id}-heading`}
      className='flex flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-container-low p-gutter-lg text-on-surface'
    >
      <div className='flex flex-col gap-gutter-xs'>
        <span className='font-mono text-mono-sm text-secondary uppercase'>
          {t('newsletterTitle')}
        </span>
        <h2 id={`${id}-heading`} className='font-serif text-headline-sm'>
          {t('newsletterDescription')}
        </h2>
      </div>
      <form
        onSubmit={handleSubmit}
        className='flex flex-col gap-gutter-sm sm:flex-row'
        aria-busy={pending}
      >
        <label htmlFor={`${id}-email`} className='sr-only'>
          {t('email')}
        </label>
        <input
          id={`${id}-email`}
          name='email'
          type='email'
          autoComplete='email'
          required
          maxLength={254}
          value={email}
          onChange={event => setEmail(event.target.value)}
          disabled={pending}
          aria-describedby={`${id}-description`}
          placeholder={t('emailPlaceholder')}
          className='min-h-11 min-w-0 flex-1 rounded-full border border-outline-variant bg-surface-container-lowest px-gutter-lg py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-70'
        />
        <button
          ref={submitButtonRef}
          type='submit'
          disabled={pending}
          className='inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-gutter-xs rounded-full bg-primary px-gutter-lg py-2.5 text-label-lg text-on-primary transition-colors hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none disabled:cursor-wait disabled:opacity-70'
        >
          <FontAwesomeIcon
            icon={faEnvelope}
            aria-hidden='true'
            className='size-4'
          />
          {pending ? t('subscribing') : t('subscribe')}
        </button>
      </form>
      <div
        id={`${id}-description`}
        className='text-body-sm text-on-surface-variant'
      >
        <p>
          {t('newsletterPrivacy')}{' '}
          <Link
            href='/privacidad'
            className='rounded-sm text-secondary underline underline-offset-4 hover:text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
          >
            {t('privacy')}
          </Link>
          .
        </p>
        <p className='mt-gutter-sm'>
          {t('rejoin')}{' '}
          <a
            href='mailto:admin@cabalaviajera.com'
            className='rounded-sm text-secondary underline underline-offset-4 hover:text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
          >
            admin@cabalaviajera.com
          </a>
          .
        </p>
      </div>
      <NotificationToast
        notification={notification}
        onDismiss={() => {
          setStatus('idle')
          submitButtonRef.current?.focus({ preventScroll: true })
        }}
      />
    </section>
  )
}
