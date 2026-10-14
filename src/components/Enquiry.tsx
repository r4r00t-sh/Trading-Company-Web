import { useState, useRef, type FormEvent } from 'react'
import { businessTypes, formEndpoint } from '../data/content'
import { CheckCircle2, AlertCircle, Info } from 'lucide-react'
import { useSectionReveal } from '../hooks/useSectionReveal'

type FormState = {
  fullName: string
  companyName: string
  businessEmail: string
  contactNumber: string
  businessType: string
  productsOfInterest: string
  estimatedVolume: string
  deliveryLocation: string
  additionalRequirements: string
  website: string // honeypot
}

type FieldErrors = Partial<Record<keyof FormState, string>>

const initial: FormState = {
  fullName: '',
  companyName: '',
  businessEmail: '',
  contactNumber: '',
  businessType: '',
  productsOfInterest: '',
  estimatedVolume: '',
  deliveryLocation: '',
  additionalRequirements: '',
  website: '',
}

function validate(values: FormState): FieldErrors {
  const errors: FieldErrors = {}
  if (!values.fullName.trim()) errors.fullName = 'Full name is required.'
  if (!values.companyName.trim()) errors.companyName = 'Company name is required.'
  if (!values.businessEmail.trim()) {
    errors.businessEmail = 'Business email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.businessEmail)) {
    errors.businessEmail = 'Enter a valid email address.'
  }
  if (!values.contactNumber.trim()) {
    errors.contactNumber = 'Contact number is required.'
  } else if (values.contactNumber.replace(/\D/g, '').length < 7) {
    errors.contactNumber = 'Enter a valid contact number.'
  }
  if (!values.businessType) errors.businessType = 'Select a business type.'
  if (!values.productsOfInterest.trim()) {
    errors.productsOfInterest = 'Tell us which products interest you.'
  }
  if (!values.deliveryLocation.trim()) {
    errors.deliveryLocation = 'Delivery location is required.'
  }
  return errors
}

export function Enquiry() {
  const sectionRef = useRef<HTMLElement>(null)
  useSectionReveal({ scope: sectionRef, selector: '.reveal' })
  const [values, setValues] = useState<FormState>(initial)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'unconfigured'>(
    'idle',
  )
  const [statusMessage, setStatusMessage] = useState('')

  const update = (field: keyof FormState, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()

    // Honeypot — silently accept without sending
    if (values.website) {
      setStatus('success')
      setStatusMessage('Thank you. Your enquiry has been received.')
      return
    }

    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      setStatusMessage('Please correct the highlighted fields and try again.')
      return
    }

    if (!formEndpoint) {
      setStatus('unconfigured')
      setStatusMessage(
        'Enquiry form is ready, but no submission endpoint is configured yet. Add VITE_FORM_ENDPOINT in your .env file (for example a Formspree URL) to enable live submissions.',
      )
      return
    }

    setStatus('submitting')
    setStatusMessage('')

    try {
      const payload = {
        fullName: values.fullName.trim(),
        companyName: values.companyName.trim(),
        businessEmail: values.businessEmail.trim(),
        contactNumber: values.contactNumber.trim(),
        businessType: values.businessType,
        productsOfInterest: values.productsOfInterest.trim(),
        estimatedVolume: values.estimatedVolume.trim(),
        deliveryLocation: values.deliveryLocation.trim(),
        additionalRequirements: values.additionalRequirements.trim(),
      }

      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) throw new Error('Submission failed')

      setStatus('success')
      setStatusMessage('Thank you. Your business enquiry has been sent successfully.')
      setValues(initial)
    } catch {
      setStatus('error')
      setStatusMessage(
        'We could not send your enquiry right now. Please try again shortly or use the contact placeholders in the footer once verified details are available.',
      )
    }
  }

  return (
    <section id="contact" ref={sectionRef} className="section-pad bg-white text-ink">
      <div className="content-width grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="reveal eyebrow-dark mb-4">Partnership Enquiry</p>
          <h2 className="reveal section-heading">Looking for a Fresh Food Supply Partner?</h2>
          <p className="reveal section-copy mt-6">
            Tell us what your business needs. Our team can discuss product availability, sourcing
            requirements, quantities, and potential supply arrangements.
          </p>
          <div className="reveal mt-8 space-y-3 text-[0.9375rem] text-ink/65">
            <p>Fields marked with an asterisk are required.</p>
            {!formEndpoint && (
              <p className="rounded-2xl border border-royal/15 bg-cloud p-5 leading-relaxed">
                Live submission is disabled until <code className="text-royal">VITE_FORM_ENDPOINT</code>{' '}
                is set. Validation still runs so you can review the experience.
              </p>
            )}
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="reveal lg:col-span-7"
          noValidate
          aria-describedby="form-status"
        >
          {/* Honeypot — hidden from users and assistive tech */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={(e) => update('website', e.target.value)}
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <Field
              id="fullName"
              label="Full Name *"
              value={values.fullName}
              error={errors.fullName}
              onChange={(v) => update('fullName', v)}
              autoComplete="name"
            />
            <Field
              id="companyName"
              label="Company Name *"
              value={values.companyName}
              error={errors.companyName}
              onChange={(v) => update('companyName', v)}
              autoComplete="organization"
            />
            <Field
              id="businessEmail"
              label="Business Email *"
              type="email"
              value={values.businessEmail}
              error={errors.businessEmail}
              onChange={(v) => update('businessEmail', v)}
              autoComplete="email"
            />
            <Field
              id="contactNumber"
              label="Contact Number *"
              type="tel"
              value={values.contactNumber}
              error={errors.contactNumber}
              onChange={(v) => update('contactNumber', v)}
              autoComplete="tel"
            />

            <div className="sm:col-span-2">
              <label htmlFor="businessType" className="label">
                Business Type *
              </label>
              <select
                id="businessType"
                className={`field ${errors.businessType ? 'field-error' : ''}`}
                value={values.businessType}
                onChange={(e) => update('businessType', e.target.value)}
                aria-invalid={Boolean(errors.businessType)}
              >
                <option value="">Select business type</option>
                {businessTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.businessType && <ErrorText>{errors.businessType}</ErrorText>}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="productsOfInterest" className="label">
                Products of Interest *
              </label>
              <textarea
                id="productsOfInterest"
                rows={3}
                className={`field resize-y ${errors.productsOfInterest ? 'field-error' : ''}`}
                value={values.productsOfInterest}
                onChange={(e) => update('productsOfInterest', e.target.value)}
                placeholder="e.g. leafy greens, citrus, seasonal exotic fruits"
                aria-invalid={Boolean(errors.productsOfInterest)}
              />
              {errors.productsOfInterest && <ErrorText>{errors.productsOfInterest}</ErrorText>}
            </div>

            <Field
              id="estimatedVolume"
              label="Estimated Order Volume"
              value={values.estimatedVolume}
              onChange={(v) => update('estimatedVolume', v)}
              placeholder="Optional — e.g. weekly pallet estimate"
            />
            <Field
              id="deliveryLocation"
              label="Delivery Location *"
              value={values.deliveryLocation}
              error={errors.deliveryLocation}
              onChange={(v) => update('deliveryLocation', v)}
              placeholder="City / emirate"
            />

            <div className="sm:col-span-2">
              <label htmlFor="additionalRequirements" className="label">
                Additional Requirements
              </label>
              <textarea
                id="additionalRequirements"
                rows={4}
                className="field resize-y"
                value={values.additionalRequirements}
                onChange={(e) => update('additionalRequirements', e.target.value)}
                placeholder="Specifications, timing, packaging notes, or other commercial details"
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary mt-8 w-full sm:w-auto"
            disabled={status === 'submitting'}
          >
            {status === 'submitting' ? 'Sending…' : 'Send Business Enquiry'}
          </button>

          <div id="form-status" className="mt-5" role="status" aria-live="polite">
            {statusMessage && (
              <StatusBanner tone={status === 'success' ? 'success' : status === 'unconfigured' ? 'info' : 'error'}>
                {statusMessage}
              </StatusBanner>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  autoComplete,
  placeholder,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  type?: string
  autoComplete?: string
  placeholder?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
      </label>
      <input
        id={id}
        type={type}
        className={`field ${error ? 'field-error' : ''}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
      />
      {error && <ErrorText>{error}</ErrorText>}
    </div>
  )
}

function ErrorText({ children }: { children: string }) {
  return <p className="mt-1.5 text-sm text-red-600">{children}</p>
}

function StatusBanner({
  children,
  tone,
}: {
  children: string
  tone: 'success' | 'error' | 'info'
}) {
  const styles = {
    success: 'border-cyan/30 bg-cyan/10 text-midnight',
    error: 'border-red-200 bg-red-50 text-red-800',
    info: 'border-royal/15 bg-cloud text-ink',
  }
  const Icon = tone === 'success' ? CheckCircle2 : tone === 'info' ? Info : AlertCircle

  return (
    <div className={`flex gap-3 rounded-2xl border p-4 text-sm leading-relaxed ${styles[tone]}`}>
      <Icon size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
      <p>{children}</p>
    </div>
  )
}
