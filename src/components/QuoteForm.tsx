import { useMemo, useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { useSearchParams } from 'react-router'
import { getProduct, products } from '../data/products'

interface FormData { name: string; email: string; company: string; country: string; product: string; quantity: string; message: string }

export function QuoteForm() {
  const [params] = useSearchParams()
  const requested = getProduct(params.get('product') || undefined)
  const [form, setForm] = useState<FormData>({ name: '', email: '', company: '', country: '', product: requested?.slug || '', quantity: '', message: requested ? `Please quote the ${requested.name} (${requested.code}).` : '' })
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [ready, setReady] = useState(false)
  const [copied, setCopied] = useState(false)

  const selected = getProduct(form.product)
  const requestText = useMemo(() => [
    'Red Dragon Hardware — Quote Request', '',
    `Name: ${form.name}`, `Business email: ${form.email}`, `Company: ${form.company || 'Not provided'}`, `Country / region: ${form.country}`,
    `Product: ${selected ? `${selected.name} (${selected.code})` : 'General / multiple products'}`, `Estimated quantity: ${form.quantity || 'To be discussed'}`, '',
    'Requirement:', form.message || 'Please contact me to discuss the requirement.',
  ].join('\n'), [form, selected])
  const mailto = `mailto:abbi@red-dragon.com?subject=${encodeURIComponent(`Quote request — ${selected?.name || 'Precast hardware'} — ${form.company || form.name}`)}&body=${encodeURIComponent(requestText)}`

  const update = (field: keyof FormData, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setReady(false)
    setCopied(false)
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const next: Partial<Record<keyof FormData, string>> = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid business email.'
    if (!form.country.trim()) next.country = 'Please enter your country or region.'
    if (!form.message.trim()) next.message = 'Tell us briefly what you need.'
    setErrors(next)
    if (Object.keys(next).length === 0) setReady(true)
  }

  const copyRequest = async () => {
    try {
      await navigator.clipboard.writeText(requestText)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <form className="quote-form" onSubmit={submit} noValidate>
      <h2>Request a quotation</h2>
      <p>Prepare a structured email to our sales team. Your request is not sent until you confirm it in your email application.</p>
      <div className="form-grid">
        <div className="form-field"><label htmlFor="quote-name">Name *</label><input id="quote-name" autoComplete="name" value={form.name} onChange={(e) => update('name', e.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />{errors.name && <span className="field-error" id="name-error">{errors.name}</span>}</div>
        <div className="form-field"><label htmlFor="quote-email">Business email *</label><input id="quote-email" type="email" autoComplete="email" value={form.email} onChange={(e) => update('email', e.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />{errors.email && <span className="field-error" id="email-error">{errors.email}</span>}</div>
        <div className="form-field"><label htmlFor="quote-company">Company</label><input id="quote-company" autoComplete="organization" value={form.company} onChange={(e) => update('company', e.target.value)} /></div>
        <div className="form-field"><label htmlFor="quote-country">Country / region *</label><input id="quote-country" autoComplete="country-name" value={form.country} onChange={(e) => update('country', e.target.value)} aria-invalid={Boolean(errors.country)} aria-describedby={errors.country ? 'country-error' : undefined} />{errors.country && <span className="field-error" id="country-error">{errors.country}</span>}</div>
        <div className="form-field"><label htmlFor="quote-product">Product</label><select id="quote-product" value={form.product} onChange={(e) => update('product', e.target.value)}><option value="">General / multiple products</option>{products.map((product) => <option key={product.slug} value={product.slug}>{product.code} — {product.name}</option>)}</select></div>
        <div className="form-field"><label htmlFor="quote-quantity">Estimated quantity</label><input id="quote-quantity" value={form.quantity} onChange={(e) => update('quantity', e.target.value)} placeholder="e.g. 500 pieces" /></div>
        <div className="form-field full"><label htmlFor="quote-message">Requirement *</label><textarea id="quote-message" value={form.message} onChange={(e) => update('message', e.target.value)} placeholder="Product reference, size, quantity, destination, required delivery date or drawing details…" aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} />{errors.message && <span className="field-error" id="message-error">{errors.message}</span>}</div>
      </div>
      <div className="button-row"><button type="submit" className="button button-primary">Prepare Quote Request <ArrowUpRight size={17} /></button></div>
      {ready && <div className="form-status" role="status"><strong><Check size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />Your request is ready.</strong><p>Review and send it using your email application, or copy the details for another channel.</p><div className="button-row" style={{ marginTop: 12 }}><a className="button button-dark" href={mailto}><Mail size={16} /> Open Email to Send</a><button className="button button-outline" type="button" onClick={copyRequest}><Copy size={16} /> {copied ? 'Copied' : 'Copy Request'}</button></div></div>}
      {Object.keys(errors).length > 0 && <div className="form-status error" role="alert">Please complete the highlighted fields before preparing your request.</div>}
      <p className="form-privacy">This static website does not store your form data. For attachments or drawings, email abbi@red-dragon.com directly.</p>
    </form>
  )
}
