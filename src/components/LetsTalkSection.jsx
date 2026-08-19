import React, { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'

// ─── EmailJS config ── fill these in from your EmailJS dashboard ───────────
const EMAILJS_SERVICE_ID  = 'service_gbf7fcc'   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'template_5g5ih2y'  // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'sOepuvU7lMjlyAkKv'   // e.g. 'aBcDeFgHiJkLmNop'
// ──────────────────────────────────────────────────────────────────────────

// ── Your WhatsApp number (with country code, no + or spaces) ──
const WHATSAPP_NUMBER = '918600143232'

export default function LetsTalkSection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | done | error
  const formRef = useRef(null)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  // ── Validate required fields before either action ──
  const isValid = () => {
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.subject || !form.message.trim()) {
      alert('Please fill in all required fields before sending.')
      return false
    }
    return true
  }

  // ── Email send (EmailJS) ──
  const handleEmailSubmit = async e => {
    e.preventDefault()
    if (!isValid()) return
    setStatus('sending')
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
      setStatus('done')
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
    }
  }

  // ── WhatsApp send ──
  const handleWhatsApp = e => {
    e.preventDefault()
    if (!isValid()) return
    const text = [
      `*New Enquiry from Website*`,
      `👤 Name: ${form.name}`,
      `📧 Email: ${form.email}`,
      `📞 Phone: ${form.phone}`,
      `📌 Subject: ${form.subject}`,
      `💬 Message: ${form.message}`,
    ].join('\n')
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank')
  }

  const reset = () => {
    setStatus('idle')
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  return (
    <section className="lets-talk-section" id="lets-talk">
      <style>{`
        .lets-talk-section {
          background: linear-gradient(135deg, #1a2540 0%, #253060 100%);
          padding: 5rem 1.5rem;
        }
        .lets-talk-grid {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: 3rem;
          align-items: center;
          max-width: 1100px;
          margin: 0 auto;
        }
        @media (max-width: 768px) { .lets-talk-grid { grid-template-columns: 1fr; } }
        .lets-talk-section h2 { color: #ef7f1a; font-size: 2.2rem; font-weight: 800; margin: 0 0 .5rem; }
        .lets-talk-section h5 { color: #fff; font-size: 1.1rem; font-weight: 600; margin: 0 0 1rem; }
        .lets-talk-section p { color: #8fa5c2; line-height: 1.7; margin: 0; }
        .contact-form-box { background: rgba(255,255,255,0.05); border-radius: 14px; padding: 2rem; border: 1px solid rgba(255,255,255,0.1); }
        .contact-form-box input,
        .contact-form-box select,
        .contact-form-box textarea {
          width: 100%; padding: 11px 14px; border-radius: 8px;
          border: 1.5px solid rgba(255,255,255,0.15);
          background: rgba(255,255,255,0.07); color: #fff;
          font-size: 14px; margin-bottom: 14px; box-sizing: border-box;
          outline: none; font-family: inherit;
          transition: border-color .2s;
        }
        .contact-form-box input::placeholder,
        .contact-form-box textarea::placeholder { color: #8fa5c2; }
        .contact-form-box input:focus,
        .contact-form-box select:focus,
        .contact-form-box textarea:focus { border-color: #ef7f1a; background: rgba(255,255,255,0.10); }
        .contact-form-box select option { background: #1a2540; color: #fff; }
        .contact-form-box textarea { resize: vertical; min-height: 100px; }

        /* ── Dual button row ── */
        .send-btn-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 4px;
        }
        .btn-whatsapp, .btn-email {
          padding: 13px 10px; border: none; border-radius: 8px;
          font-size: 14px; font-weight: 700; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          gap: 7px; transition: background .2s, opacity .2s;
          letter-spacing: .4px;
        }
        .btn-whatsapp { background: #25D366; color: #fff; }
        .btn-whatsapp:hover { background: #1ebe5d; }
        .btn-email    { background: #ef7f1a; color: #fff; }
        .btn-email:hover { background: #cf6800; }
        .btn-whatsapp:disabled,
        .btn-email:disabled { opacity: .65; cursor: not-allowed; }

        @media (max-width: 480px) {
          .send-btn-row { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="lets-talk-grid">
        {/* Left text */}
        <div>
          <h2>Let's Talk!</h2>
          <h5>We have perfect safety solutions for you.</h5>
          <p>Fill out the form to start the conversation. Our safety experts will get right back to you.</p>
          <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <a href="tel:+918600143232" style={{ color: '#ef7f1a', textDecoration: 'none', fontWeight: 600, fontSize: 15 }}>
              <i className="fas fa-phone-alt" style={{ marginRight: 8 }}></i>+91 8600143232
            </a>
            <a href="mailto:info@fsnpro.in" style={{ color: '#8fa5c2', textDecoration: 'none', fontSize: 14 }}>
              <i className="fas fa-envelope" style={{ marginRight: 8 }}></i>info@fsnpro.in
            </a>
          </div>
        </div>

        {/* Right form */}
        <div className="contact-form-box">
          {status === 'done' ? (
            <div style={{ color: '#7fff7f', textAlign: 'center', padding: '2rem 0' }}>
              <i className="fas fa-check-circle" style={{ fontSize: '3rem', marginBottom: '1rem', display: 'block', color: '#4ade80' }}></i>
              <h3 style={{ color: '#fff', margin: '0 0 8px' }}>Thank you!</h3>
              <p style={{ color: '#8fa5c2', marginBottom: '1.5rem' }}>We'll get back to you shortly.</p>
              <button onClick={reset} className="btn-email" style={{ maxWidth: 200, margin: '0 auto', display: 'block' }}>
                Send Another
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleEmailSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 14px' }}>
                <input type="text"  name="name"    placeholder="Full Name *"       value={form.name}    onChange={handleChange} required />
                <input type="email" name="email"   placeholder="Email Address *"   value={form.email}   onChange={handleChange} required />
              </div>
              <input type="tel" name="phone"   placeholder="Phone Number *"    value={form.phone}   onChange={handleChange} required />
              <select name="subject" value={form.subject} onChange={handleChange} required>
                <option value="">Select Subject</option>
                <option>Product Enquiry</option>
                <option>Bulk / B2B Order</option>
                <option>Training Services</option>
                <option>Fire Protection</option>
                <option>Work at Height</option>
                <option>Consulting</option>
                <option>Other</option>
              </select>
              <textarea name="message" placeholder="Your message or requirements..." value={form.message} onChange={handleChange} required />

              {status === 'error' && (
                <p style={{ color: '#fca5a5', fontSize: 13, marginBottom: 12 }}>
                  ⚠ Something went wrong. Please email us at info@fsnpro.in
                </p>
              )}

              {/* ── Dual action buttons ── */}
              <div className="send-btn-row">
                <button
                  type="button"
                  className="btn-whatsapp"
                  onClick={handleWhatsApp}
                  disabled={status === 'sending'}
                >
                  {/* WhatsApp SVG icon */}
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp
                </button>

                <button
                  type="submit"
                  className="btn-email"
                  disabled={status === 'sending'}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                  {status === 'sending' ? 'Sending…' : 'Email'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}