'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useLanguage } from './LanguageProvider'
import { useAuth } from './AuthProvider'
import { translations, formspree, rsvp } from '@/src/config/wedding'

type FormState = 'idle' | 'submitting' | 'success' | 'error'

interface FormData {
  name: string
  attendees: string
  phone: string
  allergies: string
  notes: string
}

const INITIAL: FormData = { name: '', attendees: '', phone: '', allergies: '', notes: '' }

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-heading text-xs tracking-[0.2em] uppercase text-warm-grey">
        {label}{required && <span className="text-gold ms-1">*</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-red-400 text-xs"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const inputClass = `
  w-full px-4 py-3 bg-surface border border-gold-pale text-charcoal
  font-sans text-sm placeholder:text-warm-grey-2
  focus:outline-none focus:border-gold transition-colors duration-300
  rounded-none
`

export function RsvpSection() {
  const { lang } = useLanguage()
  const { inviteCode } = useAuth()
  const t = translations[lang].rsvp
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const [form, setForm] = useState<FormData>(INITIAL)
  const [state, setState] = useState<FormState>('idle')
  const [errors, setErrors] = useState<Partial<FormData>>({})

  const set = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
    setErrors((err) => ({ ...err, [field]: '' }))
  }

  const validate = (): boolean => {
    const e: Partial<FormData> = {}
    if (!form.name.trim()) e.name = t.nameRequired
    if (!form.attendees) e.attendees = t.attendeesRequired
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setState('submitting')
    try {
      const res = await fetch(`https://formspree.io/f/${formspree.endpointId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          Nom: form.name,
          'Nombre d\'invités': form.attendees,
          Téléphone: form.phone || '—',
          Allergies: form.allergies || '—',
          Message: form.notes || '—',
          'Code d\'invitation': inviteCode || '—',
          _lang: lang,
        }),
      })
      if (res.ok) {
        setState('success')
        setForm(INITIAL)
      } else {
        setState('error')
      }
    } catch {
      setState('error')
    }
  }

  const attendeeOptions = Array.from({ length: rsvp.maxAttendees }, (_, i) => i + 1)

  return (
    <section
      id="rsvp"
      className="section-pad bg-charcoal px-6 overflow-hidden"
      aria-label={t.title}
    >
      <div ref={ref} className="max-w-2xl mx-auto flex flex-col gap-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="flex flex-col items-center gap-3 text-center"
        >
          <p className="font-heading text-xs tracking-[0.35em] uppercase text-gold/70">
            {t.subtitle}
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-light text-ivory tracking-wide">
            {t.title}
          </h2>
          <div className="divider-gold w-20" />
        </motion.div>

        {/* Form / Success */}
        <AnimatePresence mode="wait">
          {state === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center gap-6 text-center py-8"
            >
              <div className="w-16 h-16 border border-gold/40 flex items-center justify-center">
                <svg className="w-7 h-7 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="font-script text-4xl text-ivory mb-2">{t.successTitle}</p>
                <p className="font-heading text-base font-light text-ivory/70 max-w-sm leading-relaxed">
                  {t.successMessage}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-px bg-gold/40" />
                <span className="text-gold/40 text-sm">✦</span>
                <div className="w-8 h-px bg-gold/40" />
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
              onSubmit={submit}
              noValidate
              className="flex flex-col gap-5"
            >
              {/* Row 1: Name */}
              <Field label={t.name} required error={errors.name}>
                <input
                  type="text"
                  value={form.name}
                  onChange={set('name')}
                  placeholder="ex: Mohammed Fantar"
                  className={inputClass}
                  autoComplete="name"
                />
              </Field>

              {/* Row 2: Attendees */}
              <Field label={t.attendees} required error={errors.attendees}>
                <select
                  value={form.attendees}
                  onChange={set('attendees')}
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="">{t.selectAttendees}</option>
                  {attendeeOptions.map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
                <p className="text-xs text-ivory/40 font-sans">{t.attendeesNote}</p>
              </Field>

              {/* Row 3: Phone */}
              <Field label={t.phone}>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={set('phone')}
                  placeholder="+216 __ __ __ __"
                  className={inputClass}
                  autoComplete="tel"
                />
              </Field>

              {/* Row 4: Allergies */}
              <Field label={t.allergies}>
                <textarea
                  value={form.allergies}
                  onChange={set('allergies')}
                  rows={2}
                  placeholder="ex: Gluten, fruits à coque..."
                  className={`${inputClass} resize-none`}
                />
              </Field>

              {/* Row 5: Notes */}
              <Field label={t.notes}>
                <textarea
                  value={form.notes}
                  onChange={set('notes')}
                  rows={3}
                  placeholder="..."
                  className={`${inputClass} resize-none`}
                />
              </Field>

              {state === 'error' && (
                <p className="text-red-400 text-sm text-center font-sans">
                  Une erreur est survenue. Veuillez réessayer.
                </p>
              )}

              <button
                type="submit"
                disabled={state === 'submitting'}
                className="
                  mt-2 py-4 bg-gold text-ivory font-heading text-sm tracking-[0.3em] uppercase
                  hover:bg-gold/80 disabled:opacity-60 disabled:cursor-not-allowed
                  transition-colors duration-500 cursor-pointer
                "
              >
                {state === 'submitting' ? t.submitting : t.submit}
              </button>
            </motion.form>
          )}
        </AnimatePresence>

      </div>
    </section>
  )
}
