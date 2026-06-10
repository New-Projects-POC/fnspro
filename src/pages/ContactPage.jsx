import React, { useState } from 'react'

export default function ContactPage() {
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = e => { e.preventDefault(); setDone(true) }

  return (
    <>
      <style>{`
        .contact-page { font-family: 'Segoe UI', Arial, sans-serif; background: #f5f7fa; min-height: 100vh; }

        /* ── HERO BANNER ── */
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
          display: inline-block;
          background: rgba(232,93,26,0.15);
          color: #e85d1a;
          border: 1px solid rgba(232,93,26,0.3);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          padding: 5px 16px;
          border-radius: 20px;
          margin-bottom: 16px;
        }
        .contact-banner h1 {
          font-size: clamp(28px, 5vw, 42px);
          font-weight: 800;
          color: #fff;
          margin: 0 0 12px;
          letter-spacing: -0.5px;
        }
        .contact-banner h1 span { color: #e85d1a; }
        .contact-banner p {
          color: #8fa5c2;
          font-size: 15px;
          margin: 0;
          max-width: 500px;
          margin: 0 auto;
          line-height: 1.6;
        }

        /* ── STATS BAR ── */
        .contact-stats {
          background: #1a2540;
          border-top: 1px solid rgba(255,255,255,0.06);
          display: flex;
          justify-content: center;
          gap: 0;
          flex-wrap: wrap;
        }
        .stat-item {
          padding: 18px 40px;
          text-align: center;
          border-right: 1px solid rgba(255,255,255,0.07);
          flex: 1;
          min-width: 140px;
        }
        .stat-item:last-child { border-right: none; }
        .stat-num {
          font-size: 22px;
          font-weight: 800;
          color: #e85d1a;
          line-height: 1;
        }
        .stat-label {
          font-size: 11px;
          color: #7a90b0;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-top: 4px;
        }

        /* ── MAIN CONTENT ── */
        .contact-body {
          max-width: 1160px;
          margin: 0 auto;
          padding: 56px 24px 80px;
          display: grid;
          grid-template-columns: 1fr 1.6fr;
          gap: 36px;
          align-items: start;
        }
        @media (max-width: 860px) {
          .contact-body { grid-template-columns: 1fr; }
        }

        /* ── LEFT INFO CARD ── */
        .info-card {
          background: #fff;
          border-radius: 14px;
          box-shadow: 0 4px 24px rgba(0,0,0,0.07);
          overflow: hidden;
        }
        .info-card-header {
          background: linear-gradient(135deg, #1a2540, #253060);
          padding: 28px 28px 24px;
        }
        .info-card-header h3 {
          color: #fff;
          font-size: 18px;
          font-weight: 700;
          margin: 0 0 6px;
        }
        .info-card-header p {
          color: #8fa5c2;
          font-size: 13px;
          margin: 0;
          line-height: 1.5;
        }
        .info-card-body { padding: 28px; }

        .contact-info-item {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          padding: 18px 0;
          border-bottom: 1px solid #f0f2f5;
        }
        .contact-info-item:last-of-type { border-bottom: none; }
        .info-icon {
          width: 42px; height: 42px;
          background: #fff5f0;
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .info-icon i { color: #e85d1a; font-size: 16px; }
        .info-text strong {
          display: block;
          font-size: 12px;
          font-weight: 700;
          color: #1a2540;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          margin-bottom: 4px;
        }
        .info-text a, .info-text p {
          color: #555;
          font-size: 13.5px;
          text-decoration: none;
          display: block;
          margin: 0;
          line-height: 1.6;
          transition: color 0.2s;
        }
        .info-text a:hover { color: #e85d1a; }

        /* Map */
        .contact-map {
          margin-top: 4px;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #eee;
        }

        /* Social icons */
        .social-row {
          display: flex;
          gap: 10px;
          margin-top: 20px;
          padding-top: 20px;
          border-top: 1px solid #f0f2f5;
        }
        .social-btn {
          width: 38px; height: 38px;
          border-radius: 8px;
          background: #f5f7fa;
          border: 1px solid #e8eaed;
          display: flex; align-items: center; justify-content: center;
          color: #555;
          font-size: 15px;
          text-decoration: none;
          transition: background 0.2s, color 0.2s, border-color 0.2s;
        }
        .social-btn:hover { background: #e85d1a; color: #fff; border-color: #e85d1a; }

        /* ── RIGHT FORM CARD ── */
        .form-card {
          background: #fff;
          border-radius: 14px;
          box-shadow: 0 4px 24px rgba(0,0,0,0.07);
          overflow: hidden;
        }
        .form-card-header {
          padding: 30px 34px 0;
        }
        .form-eyebrow {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #e85d1a;
          margin-bottom: 6px;
        }
        .form-card-header h2 {
          font-size: 22px;
          font-weight: 800;
          color: #1a2540;
          margin: 0 0 6px;
        }
        .form-card-header p {
          color: #7a90b0;
          font-size: 13.5px;
          margin: 0 0 28px;
        }
        .form-card-body { padding: 0 34px 34px; }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 16px;
        }
        @media (max-width: 540px) { .form-row { grid-template-columns: 1fr; } }

        .form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px; }
        .form-group label {
          font-size: 12px;
          font-weight: 700;
          color: #1a2540;
          text-transform: uppercase;
          letter-spacing: 0.6px;
        }
        .form-group label span { color: #e85d1a; }
        .form-group input,
        .form-group textarea,
        .form-group select {
          width: 100%;
          padding: 12px 14px;
          border: 1.5px solid #e2e6ed;
          border-radius: 8px;
          font-size: 14px;
          color: #1a2540;
          background: #fafbfc;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
          outline: none;
          font-family: inherit;
          box-sizing: border-box;
        }
        .form-group input:focus,
        .form-group textarea:focus,
        .form-group select:focus {
          border-color: #e85d1a;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(232,93,26,0.10);
        }
        .form-group textarea { resize: vertical; min-height: 130px; }

        .submit-btn {
          width: 100%;
          padding: 15px;
          background: #e85d1a;
          color: #fff;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .submit-btn:hover { background: #cf4f10; transform: translateY(-1px); }
        .submit-btn:active { transform: translateY(0); }

        /* Success state */
        .success-box {
          padding: 48px 34px;
          text-align: center;
        }
        .success-icon {
          width: 72px; height: 72px;
          background: #f0fff4;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 20px;
          border: 2px solid #bbf7d0;
        }
        .success-icon i { font-size: 30px; color: #16a34a; }
        .success-box h3 { color: #1a2540; font-size: 22px; font-weight: 800; margin: 0 0 8px; }
        .success-box p { color: #7a90b0; font-size: 14px; margin: 0 0 24px; }
        .send-again-btn {
          background: none;
          border: 2px solid #e85d1a;
          color: #e85d1a;
          padding: 10px 28px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
          letter-spacing: 0.5px;
        }
        .send-again-btn:hover { background: #e85d1a; color: #fff; }
      `}</style>

      <div className="contact-page">

        {/* ── HERO BANNER ── */}
        <div className="contact-banner">
          <div className="contact-banner-eyebrow">Get In Touch</div>
          <h1>Contact <span>FNSPRO</span></h1>
          <p>Have a question about our safety solutions? Our team is ready to help you find the right PPE for your needs.</p>
        </div>

        {/* ── STATS BAR ── */}
        <div className="contact-stats">
          <div className="stat-item">
            <div className="stat-num">24h</div>
            <div className="stat-label">Response Time</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">500+</div>
            <div className="stat-label">Happy Clients</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">15+</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">Pan India</div>
            <div className="stat-label">Service Coverage</div>
          </div>
        </div>

        {/* ── BODY ── */}
        <div className="contact-body">

          {/* LEFT: Info */}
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
                    <p>A13, Under Ground <br />NX One Tower-3<br />Greater Noida, Uttar Pradesh 201306</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="info-icon"><i className="fas fa-phone-alt"></i></div>
                  <div className="info-text">
                    <strong>Phone</strong>
                    <a href="tel:+918600143232">+91 8600143232</a>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="info-icon"><i className="fas fa-envelope"></i></div>
                  <div className="info-text">
                    <strong>Email</strong>
                    <a href="mailto:marketing@fnspro.in">marketing@fnspro.in</a>
                    <a href="mailto:onlinestore@fnspro.in">onlinestore@fnspro.in</a>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="info-icon"><i className="fas fa-clock"></i></div>
                  <div className="info-text">
                    <strong>Business Hours</strong>
                    <p>Mon – Sat: 9:00 AM – 6:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>

                {/* Social */}
                <div className="social-row">
                  <a href="#" className="social-btn" title="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
                  <a href="https://wa.me/918600143232" className="social-btn" title="Facebook"><i className="fab fa-facebook-f"></i></a>
                  <a href="#" className="social-btn" title="Instagram"><i className="fab fa-instagram"></i></a>
                  <a href="https://wa.me/918600143232" className="social-btn" title="WhatsApp"><i className="fab fa-whatsapp"></i></a>
                  <a href="#" className="social-btn" title="YouTube"><i className="fab fa-youtube"></i></a>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="contact-map" style={{ marginTop: 24 }}>
              <iframe
                title="FNSPRO Location"
                src="https://www.google.in/maps/embed?pb=!1m18!1m12!1m3!1d3690.9!2d73.18!3d22.37!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc5!2sFNSPRO!5e0!3m2!1sen!2sin!4v1"
                width="100%" height="240" style={{ border: 0, display: 'block' }}
                allowFullScreen loading="lazy"
              />
            </div>
          </div>

          {/* RIGHT: Form */}
          <div className="form-card">
            {done ? (
              <div className="success-box">
                <div className="success-icon"><i className="fas fa-check"></i></div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                <button className="send-again-btn" onClick={() => { setDone(false); setForm({ name:'', email:'', phone:'', subject:'', message:'' }) }}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <div className="form-card-header">
                  <div className="form-eyebrow">Send a Message</div>
                  <h2>How Can We Help You?</h2>
                  <p>Fill in the form below and our safety experts will respond promptly.</p>
                </div>
                <div className="form-card-body">
                  <form onSubmit={submit}>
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
                        <select name="subject" value={form.subject} onChange={handle}>
                          <option value="">Select a topic</option>
                          <option>Product Enquiry</option>
                          <option>Bulk / B2B Order</option>
                          <option>Training Services</option>
                          <option>Fire Protection</option>
                          <option>Work at Height</option>
                          <option>Consulting</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Message <span>*</span></label>
                      <textarea name="message" value={form.message} onChange={handle} placeholder="Tell us about your requirements, quantity needed, or any questions you have..." required />
                    </div>
                    <button type="submit" className="submit-btn">
                      <i className="fas fa-paper-plane"></i>
                      Send Message
                    </button>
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