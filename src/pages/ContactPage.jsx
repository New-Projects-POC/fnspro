import React, { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon   from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import 'leaflet/dist/leaflet.css'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl:       markerIcon,
  shadowUrl:     markerShadow,
})

// ─── EmailJS config ── fill these in from your EmailJS dashboard ───────────
const EMAILJS_SERVICE_ID  = 'service_gbf7fcc'   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'template_5g5ih2y'  // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'sOepuvU7lMjlyAkKv'   // e.g. 'aBcDeFgHiJkLmNop'
// ──────────────────────────────────────────────────────────────────────────

const OFFICE_LAT = 28.600942547283008
const OFFICE_LNG = 77.43300526631106

const TILE_ATTRIBUTION = '\u00A9 <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'

export default function ContactPage() {
  const [status, setStatus] = useState('idle')
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const formRef = useRef(null)

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const isValid = () => {
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.subject || !form.message.trim()) {
      alert('Please fill in all required fields before sending.')
      return false
    }
    return true
  }

  const submit = async e => {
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
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank')
  }

  const reset = () => {
    setStatus('idle')
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${OFFICE_LAT},${OFFICE_LNG}`

  return (
    <>
      <style>{`
        .contact-page { font-family: 'Segoe UI', Arial, sans-serif; background: #f5f7fa; min-height: 100vh; }

        .contact-banner {
          background: linear-gradient(135deg, #1a2540 0%, #253060 60%, #1a2540 100%);
          padding: 64px 28px 52px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .contact-banner::before {
          content: '';
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        .contact-banner-eyebrow {
          display: inline-block; background: rgba(232,93,26,0.15); color: #e85d1a;
          border: 1px solid rgba(232,93,26,0.3); font-size: 11px; font-weight: 700;
          letter-spacing: 2.5px; text-transform: uppercase; padding: 5px 16px;
          border-radius: 20px; margin-bottom: 16px;
        }
        .contact-banner h1 { font-size: clamp(28px, 5vw, 42px); font-weight: 800; color: #fff; margin: 0 0 12px; letter-spacing: -0.5px; }
        .contact-banner h1 span { color: #e85d1a; }
        .contact-banner p { color: #8fa5c2; font-size: 15px; max-width: 500px; margin: 0 auto; line-height: 1.6; }

        .contact-stats { background: #1a2540; border-top: 1px solid rgba(255,255,255,0.06); display: flex; justify-content: center; flex-wrap: wrap; }
        .stat-item { padding: 18px 40px; text-align: center; border-right: 1px solid rgba(255,255,255,0.07); flex: 1; min-width: 140px; }
        .stat-item:last-child { border-right: none; }
        .stat-num { font-size: 22px; font-weight: 800; color: #e85d1a; line-height: 1; }
        .stat-label { font-size: 11px; color: #7a90b0; text-transform: uppercase; letter-spacing: 1px; margin-top: 4px; }

        .contact-body { max-width: 1160px; margin: 0 auto; padding: 56px 24px 80px; display: grid; grid-template-columns: 1fr 1.6fr; gap: 36px; align-items: start; }
        @media (max-width: 860px) { .contact-body { grid-template-columns: 1fr; } }

        .info-card { background: #fff; border-radius: 14px; box-shadow: 0 4px 24px rgba(0,0,0,0.07); overflow: hidden; }
        .info-card-header { background: linear-gradient(135deg, #1a2540, #253060); padding: 28px 28px 24px; }
        .info-card-header h3 { color: #fff; font-size: 18px; font-weight: 700; margin: 0 0 6px; }
        .info-card-header p { color: #8fa5c2; font-size: 13px; margin: 0; line-height: 1.5; }
        .info-card-body { padding: 28px; }
        .contact-info-item { display: flex; align-items: flex-start; gap: 16px; padding: 18px 0; border-bottom: 1px solid #f0f2f5; }
        .contact-info-item:last-of-type { border-bottom: none; }
        .info-icon { width: 42px; height: 42px; background: #fff5f0; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .info-icon i { color: #e85d1a; font-size: 16px; }
        .info-text strong { display: block; font-size: 12px; font-weight: 700; color: #1a2540; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 4px; }
        .info-text a, .info-text p { color: #555; font-size: 13.5px; text-decoration: none; display: block; margin: 0; line-height: 1.6; transition: color 0.2s; }
        .info-text a:hover { color: #e85d1a; }
        .social-row { display: flex; gap: 10px; margin-top: 20px; padding-top: 20px; border-top: 1px solid #f0f2f5; }
        .social-btn { width: 38px; height: 38px; border-radius: 8px; background: #f5f7fa; border: 1px solid #e8eaed; display: flex; align-items: center; justify-content: center; color: #555; font-size: 15px; text-decoration: none; transition: background 0.2s, color 0.2s, border-color 0.2s; }
        .social-btn:hover { background: #e85d1a; color: #fff; border-color: #e85d1a; }

        .leaflet-map-wrap { margin-top: 24px; border-radius: 14px; overflow: hidden; border: 1px solid #e2e6ed; box-shadow: 0 4px 24px rgba(0,0,0,0.07); }
        .map-popup-title { font-weight: 700; color: #1a2540; font-size: 13px; margin-bottom: 3px; }
        .map-popup-sub { color: #7a90b0; font-size: 12px; line-height: 1.5; }
        .map-directions-link { display: inline-block; margin-top: 8px; background: #e85d1a; color: #fff !important; padding: 5px 12px; border-radius: 6px; font-size: 11px; font-weight: 700; text-decoration: none !important; letter-spacing: 0.5px; }
        .map-directions-link:hover { background: #cf4f10 !important; }

        .form-card { background: #fff; border-radius: 14px; box-shadow: 0 4px 24px rgba(0,0,0,0.07); overflow: hidden; }
        .form-card-header { padding: 30px 34px 0; }
        .form-eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: #e85d1a; margin-bottom: 6px; }
        .form-card-header h2 { font-size: 22px; font-weight: 800; color: #1a2540; margin: 0 0 6px; }
        .form-card-header p { color: #7a90b0; font-size: 13.5px; margin: 0 0 28px; }
        .form-card-body { padding: 0 34px 34px; }

        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
        @media (max-width: 540px) { .form-row { grid-template-columns: 1fr; } }
        .form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px; }
        .form-group label { font-size: 12px; font-weight: 700; color: #1a2540; text-transform: uppercase; letter-spacing: 0.6px; }
        .form-group label span { color: #e85d1a; }
        .form-group input, .form-group textarea, .form-group select {
          width: 100%; padding: 12px 14px; border: 1.5px solid #e2e6ed; border-radius: 8px;
          font-size: 14px; color: #1a2540; background: #fafbfc;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
          outline: none; font-family: inherit; box-sizing: border-box;
        }
        .form-group input:focus, .form-group textarea:focus, .form-group select:focus {
          border-color: #e85d1a; background: #fff; box-shadow: 0 0 0 3px rgba(232,93,26,0.10);
        }
        .form-group textarea { resize: vertical; min-height: 130px; }

        .send-btn-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        @media (max-width: 480px) { .send-btn-row { grid-template-columns: 1fr; } }
        .btn-whatsapp, .btn-email {
          padding: 15px 10px; border: none; border-radius: 8px; font-size: 13px; font-weight: 700;
          letter-spacing: 0.8px; text-transform: uppercase; cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          transition: background 0.2s, transform 0.15s, opacity 0.2s;
        }
        .btn-whatsapp { background: #25D366; color: #fff; }
        .btn-whatsapp:hover { background: #1eb558; transform: translateY(-1px); }
        .btn-email { background: #e85d1a; color: #fff; }
        .btn-email:hover { background: #cf4f10; transform: translateY(-1px); }
        .btn-whatsapp:active, .btn-email:active { transform: translateY(0); }
        .btn-whatsapp:disabled, .btn-email:disabled { opacity: 0.65; cursor: not-allowed; transform: none; }

        .success-box { padding: 48px 34px; text-align: center; }
        .success-icon { width: 72px; height: 72px; background: #f0fff4; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; border: 2px solid #bbf7d0; }
        .success-icon i { font-size: 30px; color: #16a34a; }
        .success-box h3 { color: #1a2540; font-size: 22px; font-weight: 800; margin: 0 0 8px; }
        .success-box p { color: #7a90b0; font-size: 14px; margin: 0 0 24px; }
        .send-again-btn { background: none; border: 2px solid #e85d1a; color: #e85d1a; padding: 10px 28px; border-radius: 8px; font-size: 13px; font-weight: 700; cursor: pointer; transition: background 0.2s, color 0.2s; letter-spacing: 0.5px; }
        .send-again-btn:hover { background: #e85d1a; color: #fff; }
      `}</style>

      <div className="contact-page">

        <div className="contact-banner">
          <div className="contact-banner-eyebrow">Contact Us</div>
          <h1>Contact <span>Fusion Enterprises</span></h1>
          <p>Have a question about our products? Our team is ready to help you find the right solution for your needs.</p>
        </div>

        <div className="contact-stats">
          <div className="stat-item"><div className="stat-num">24h</div><div className="stat-label">Response Time</div></div>
          <div className="stat-item"><div className="stat-num">500+</div><div className="stat-label">Clients</div></div>
          <div className="stat-item"><div className="stat-num">2200+</div><div className="stat-label">Certified Products</div></div>
          <div className="stat-item"><div className="stat-num">Pan India</div><div className="stat-label">Service Coverage</div></div>
        </div>

        <div className="contact-body">

          {/* LEFT */}
          <div>
            <div className="info-card">
              <div className="info-card-header">
                <h3>Our Contact Details</h3>
                <p>Reach us through any of the channels below — we're happy to assist.</p>
              </div>
              <div className="info-card-body">
                <div className="contact-info-item">
                  <div className="info-icon"><i className="fas fa-map-marker-alt"></i></div>
                  <div className="info-text">
                    <strong>Address</strong>
                    <p>A17, Upper Ground<br />NX One Tower-3<br />Greater Noida, Uttar Pradesh 201318</p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="info-icon"><i className="fas fa-phone-alt"></i></div>
                  <div className="info-text"><strong>Phone</strong><a href="tel:+918600143232">+91 8600143232</a></div>
                </div>
                <div className="contact-info-item">
                  <div className="info-icon"><i className="fas fa-envelope"></i></div>
                  <div className="info-text">
                    <strong>Email</strong>
                    <a href="mailto:info@fsnpro.in">info@fsnpro.in</a>
                    <a href="mailto:sales@fsnpro.in">sales@fsnpro.in</a>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="info-icon"><i className="fas fa-clock"></i></div>
                  <div className="info-text"><strong>Business Hours</strong><p>Mon – Sat: 9:30 AM – 6:00 PM</p></div>
                </div>
                <div className="social-row">
                  <a href="https://wa.me/918600143232" className="social-btn" title="WhatsApp"><i className="fab fa-whatsapp"></i></a>
                  <a href="https://www.facebook.com/" className="social-btn" title="Facebook"><i className="fab fa-facebook-f"></i></a>
                  <a href="https://www.instagram.com/" className="social-btn" title="Instagram"><i className="fab fa-instagram"></i></a>
                  <a href="https://www.youtube.com/" className="social-btn" title="YouTube"><i className="fab fa-youtube"></i></a>
                </div>
              </div>
            </div>

            {/* ── Leaflet Map ── */}
            <div className="leaflet-map-wrap">
              <MapContainer
                center={[OFFICE_LAT, OFFICE_LNG]}
                zoom={15}
                scrollWheelZoom={false}
                style={{ height: '260px', width: '100%' }}
              >
                <TileLayer
                  attribution={TILE_ATTRIBUTION}
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[OFFICE_LAT, OFFICE_LNG]}>
                  <Popup>
                    <div className="map-popup-title">Fusion Enterprises</div>
                    <div className="map-popup-sub">
                      A17, Upper Ground, NX One Tower-3<br />
                      Greater Noida, UP 201318
                    </div>
                    <a
                      className="map-directions-link"
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get Directions →
                    </a>
                  </Popup>
                </Marker>
              </MapContainer>
            </div>
          </div>

          {/* RIGHT: Form */}
          <div className="form-card">
            {status === 'done' ? (
              <div className="success-box">
                <div className="success-icon"><i className="fas fa-check"></i></div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                <button className="send-again-btn" onClick={reset}>Send Another Message</button>
              </div>
            ) : (
              <>
                <div className="form-card-header">
                  <div className="form-eyebrow">Send a Message</div>
                  <h2>How Can We Help You?</h2>
                  <p>Fill in the form and choose how you'd like to reach us.</p>
                </div>
                <div className="form-card-body">
                  <form ref={formRef} onSubmit={submit}>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Full Name <span>*</span></label>
                        <input type="text" name="name" value={form.name} onChange={handle} placeholder="John Smith" required autoComplete="name" />
                      </div>
                      <div className="form-group">
                        <label>Email Address <span>*</span></label>
                        <input type="email" name="email" value={form.email} onChange={handle} placeholder="john@company.in" required autoComplete="email" />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Phone Number <span>*</span></label>
                        <input type="tel" name="phone" value={form.phone} onChange={handle} placeholder="+91 98765 43210" required autoComplete="tel" />
                      </div>
                      <div className="form-group">
                        <label>Subject</label>
                        <select name="subject" value={form.subject} onChange={handle} required>
                          <option value="">Select a topic</option>
                          <option>Product Enquiry</option>
                          <option>Bulk / B2B Order</option>
                          <option>Training Services</option>
                          <option>Fire Protection</option>
                          <option>Work at Height</option>
                          <option>Consulting</option>
                          <option>Careers</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Message <span>*</span></label>
                      <textarea name="message" value={form.message} onChange={handle} placeholder="Tell us about your requirements, quantity needed, or any questions you have..." required />
                    </div>
                    {status === 'error' && (
                      <p style={{ color: '#e85d1a', fontSize: 13, marginBottom: 12 }}>
                        ⚠ Something went wrong. Please try again or email us directly at info@fsnpro.in
                      </p>
                    )}
                    <div className="send-btn-row">
                      <button type="button" className="btn-whatsapp" onClick={handleWhatsApp} disabled={status === 'sending'}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                        </svg>
                        WhatsApp
                      </button>
                      <button type="submit" className="btn-email" disabled={status === 'sending'}>
                        <i className={`fas fa-${status === 'sending' ? 'spinner fa-spin' : 'paper-plane'}`}></i>
                        {status === 'sending' ? 'Sending…' : 'Send Email'}
                      </button>
                    </div>
                  </form>
                </div>
              </>
            )}
          </div>

        </div>
      </div>
    </>
  )
}