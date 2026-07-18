import { ArrowRight, CheckCircle2, LoaderCircle } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { submitLead } from '../api'
import { Reveal } from './Reveal'

type FormState = {
  name: string
  email: string
  phone: string
  consent: boolean
}

type FormErrors = Partial<Record<keyof FormState, string>>

const initialState: FormState = { name: '', email: '', phone: '', consent: false }

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {}
  if (values.name.trim().length < 2) errors.name = 'Укажите имя — минимум 2 символа'
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'Проверьте формат email'
  if (values.phone.replace(/\D/g, '').length < 10) errors.phone = 'Введите телефон с кодом страны'
  if (!values.consent) errors.consent = 'Нужно согласие на обработку данных'
  return errors
}

export function LeadForm() {
  const [values, setValues] = useState(initialState)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')

  const updateField = (field: keyof FormState, value: string | boolean) => {
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(values)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      const firstInvalid = event.currentTarget.querySelector('[aria-invalid="true"]') as HTMLElement | null
      window.setTimeout(() => firstInvalid?.focus(), 0)
      return
    }

    setStatus('loading')
    await submitLead({ name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim() })
    setStatus('success')
    setValues(initialState)
  }

  if (status === 'success') {
    return (
      <div className="form-success" role="status" aria-live="polite">
        <CheckCircle2 aria-hidden="true" />
        <h3>Заявка отправлена</h3>
        <p>Спасибо! Мы свяжемся с вами в течение рабочего дня и пришлём подробную программу.</p>
        <button type="button" className="text-button" onClick={() => setStatus('idle')}>Отправить ещё одну</button>
      </div>
    )
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="lead-name">Имя</label>
        <input id="lead-name" name="name" autoComplete="name" placeholder="Как к вам обращаться?" value={values.name} onChange={(event) => updateField('name', event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
        {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="lead-email">Email</label>
          <input id="lead-email" name="email" type="email" autoComplete="email" placeholder="name@email.com" value={values.email} onChange={(event) => updateField('email', event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />
          {errors.email && <span className="field-error" id="email-error">{errors.email}</span>}
        </div>
        <div className="field">
          <label htmlFor="lead-phone">Телефон</label>
          <input id="lead-phone" name="phone" type="tel" autoComplete="tel" placeholder="+7 999 000-00-00" value={values.phone} onChange={(event) => updateField('phone', event.target.value)} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} />
          {errors.phone && <span className="field-error" id="phone-error">{errors.phone}</span>}
        </div>
      </div>
      <label className={`checkbox ${errors.consent ? 'checkbox--error' : ''}`}>
        <input type="checkbox" checked={values.consent} onChange={(event) => updateField('consent', event.target.checked)} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'consent-error' : undefined} />
        <span aria-hidden="true"><CheckCircle2 /></span>
        <small>Согласен с <a href="#privacy">политикой конфиденциальности</a> и обработкой персональных данных</small>
      </label>
      {errors.consent && <span className="field-error consent-error" id="consent-error">{errors.consent}</span>}
      <button className="button button--dark button--wide submit-button" type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? <><LoaderCircle className="spinner" /> Отправляем…</> : <>Оставить заявку <ArrowRight /></>}
      </button>
    </form>
  )
}

export function FinalCTA() {
  return (
    <section className="final-cta section" id="apply">
      <div className="shell final-cta-grid">
        <Reveal className="cta-copy">
          <span className="cta-badge">Набор открыт · 24 места</span>
          <h2>Твоя новая профессия начинается <em>с первого проекта</em></h2>
          <p>Оставь заявку — пришлём полную программу, расскажем о формате и поможем выбрать тариф.</p>
          <div className="cta-art" aria-hidden="true"><i /><i /><i /><span>START<br />HERE ↗</span></div>
        </Reveal>
        <Reveal className="form-card" delay={100}>
          <div className="form-card-head"><span>Заявка на обучение</span><i>01—04</i></div>
          <LeadForm />
        </Reveal>
      </div>
    </section>
  )
}
