import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import fnsproLogo from '../../assets/fnspro-logo.png'

export default function Footer() {
  const [formDone, setFormDone] = useState(false)
  const [interest, setInterest] = useState('')

  const interests = ['PPE', 'Fall Protection', 'Fire Protection', 'Safety Consulting', 'Safety Training']

  return (
    <>
      <style>{`
        /* ══════════════════════════════════════
           LETS TALK SECTION
        ══════════════════════════════════════ */
        .lets-talk-section {
          background: linear-gradient(135deg, #1a2540 0%, #253060 50%, #1e2d50 100%);
          padding: 72px 28px;
          position: relative;
          overflow: hidden;
        }
        .lets-talk-section::before {
          content: '';
          position: absolute;
          top: -80px; right: -80px;
          width: 320px; height: 320px;
          border-radius: 50%;
          background: rgba(232,93,26,0.07);
          pointer-events: none;
        }
        .lets-talk-section::after {
          content: '';
          position: absolute;
          bottom: -60px; left: -60px;
          width: 240px; height: 240px;
          border-radius: 50%;
          background: rgba(232,93,26,0.05);
          pointer-events: none;
        }
        .lets-talk-inner {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 60px;
          align-items: center;
          position: relative;
          z-index: 1;
        }
        @media (max-width: 860px) {
          .lets-talk-inner { grid-template-columns: 1fr; gap: 36px; }
        }
        .lets-talk-left .lt-eyebrow {
          display: inline-block;
          background: rgba(232,93,26,0.15);
          color: #e85d1a;
          border: 1px solid rgba(232,93,26,0.3);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          padding: 4px 14px;
          border-radius: 20px;
          margin-bottom: 14px;
        }
        .lets-talk-left h2 {
          font-size: clamp(26px, 4vw, 38px);
          font-weight: 800;
          color: #fff;
          margin: 0 0 10px;
          line-height: 1.15;
        }
        .lets-talk-left h2 span { color: #e85d1a; }
        .lets-talk-left p {
          color: #8fa5c2;
          font-size: 14.5px;
          line-height: 1.7;
          margin: 0 0 28px;
        }
        .lt-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .lt-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.10);
          border-radius: 20px;
          padding: 5px 14px;
          font-size: 12px;
          color: #c8d4e8;
        }
        .lt-badge i { color: #e85d1a; font-size: 11px; }

        /* Form */
        .lt-form-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.10);
          border-radius: 14px;
          padding: 32px;
          backdrop-filter: blur(4px);
        }
        .lt-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
          margin-bottom: 14px;
        }
        @media (max-width: 540px) { .lt-form-row { grid-template-columns: 1fr; } }
        .lt-field { display: flex; flex-direction: column; gap: 5px; margin-bottom: 14px; }
        .lt-field label {
          font-size: 11px;
          font-weight: 700;
          color: #8fa5c2;
          text-transform: uppercase;
          letter-spacing: 0.8px;
        }
        .lt-field input,
        .lt-field textarea {
          background: rgba(255,255,255,0.06);
          border: 1.5px solid rgba(255,255,255,0.12);
          border-radius: 8px;
          padding: 11px 14px;
          color: #fff;
          font-size: 14px;
          font-family: inherit;
          outline: none;
          transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
          width: 100%;
          box-sizing: border-box;
        }
        .lt-field input::placeholder,
        .lt-field textarea::placeholder { color: rgba(255,255,255,0.3); }
        .lt-field input:focus,
        .lt-field textarea:focus {
          border-color: #e85d1a;
          background: rgba(255,255,255,0.09);
          box-shadow: 0 0 0 3px rgba(232,93,26,0.15);
        }
        .lt-field textarea { resize: vertical; min-height: 90px; }
        .lt-interests-label {
          font-size: 11px;
          font-weight: 700;
          color: #8fa5c2;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          margin-bottom: 8px;
        }
        .lt-interests {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 18px;
        }
        .lt-interest-opt {
          display: none;
        }
        .lt-interest-opt + label {
          padding: 6px 14px;
          border-radius: 20px;
          border: 1.5px solid rgba(255,255,255,0.15);
          color: #8fa5c2;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          user-select: none;
        }
        .lt-interest-opt:checked + label,
        .lt-interest-opt + label:hover {
          background: #e85d1a;
          border-color: #e85d1a;
          color: #fff;
        }
        .lt-submit {
          width: 100%;
          padding: 14px;
          background: #e85d1a;
          color: #fff;
          border: none;
          border-radius: 8px;
          font-size: 13.5px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: background 0.2s, transform 0.15s;
          font-family: inherit;
        }
        .lt-submit:hover { background: #cf4f10; transform: translateY(-1px); }
        .lt-done {
          text-align: center;
          padding: 24px 0 8px;
        }
        .lt-done-icon {
          width: 60px; height: 60px;
          background: rgba(22,163,74,0.15);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 14px;
          border: 2px solid rgba(22,163,74,0.3);
        }
        .lt-done-icon i { color: #4ade80; font-size: 24px; }
        .lt-done h4 { color: #fff; font-size: 18px; margin: 0 0 6px; }
        .lt-done p { color: #8fa5c2; font-size: 13px; margin: 0 0 16px; }
        .lt-done button {
          background: none;
          border: 1.5px solid rgba(255,255,255,0.2);
          color: #c8d4e8;
          padding: 8px 20px;
          border-radius: 6px;
          font-size: 12px;
          cursor: pointer;
          font-family: inherit;
          transition: border-color 0.2s, color 0.2s;
        }
        .lt-done button:hover { border-color: #e85d1a; color: #e85d1a; }

        /* ══════════════════════════════════════
           FOOTER
        ══════════════════════════════════════ */
        .site-footer {
          background: #0f1825;
          color: #c8d4e8;
          font-family: 'Segoe UI', Arial, sans-serif;
        }
        .footer-top {
          max-width: 1200px;
          margin: 0 auto;
          padding: 60px 28px 48px;
          display: grid;
          grid-template-columns: 1.8fr 1.2fr 1fr 1fr;
          gap: 48px;
        }
        @media (max-width: 1000px) {
          .footer-top { grid-template-columns: 1fr 1fr; gap: 36px; }
        }
        @media (max-width: 580px) {
          .footer-top { grid-template-columns: 1fr; gap: 28px; }
        }

        .footer-col h4 {
          font-size: 13px;
          font-weight: 700;
          color: #fff;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin: 0 0 18px;
          padding-bottom: 10px;
          border-bottom: 2px solid #e85d1a;
          display: inline-block;
        }

        /* Brand column */
        .footer-brand-logo { height: 44px; margin-bottom: 16px; display: block; }
        .footer-brand-desc {
          font-size: 13px;
          color: #7a90b0;
          line-height: 1.75;
          margin: 0 0 20px;
        }
        .footer-social {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .footer-social a {
          width: 36px; height: 36px;
          border-radius: 8px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.08);
          display: flex; align-items: center; justify-content: center;
          color: #8fa5c2;
          text-decoration: none;
          transition: background 0.2s, color 0.2s, border-color 0.2s;
        }
        .footer-social a:hover {
          background: #e85d1a;
          color: #fff;
          border-color: #e85d1a;
        }
        .footer-social svg { width: 15px; height: 15px; fill: currentColor; }

        /* Contact column */
        .footer-contact-list {
          list-style: none;
          margin: 0; padding: 0;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .footer-contact-list li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 13px;
          color: #7a90b0;
          line-height: 1.55;
        }
        .footer-contact-list li .fci {
          width: 28px; height: 28px;
          background: rgba(232,93,26,0.12);
          border-radius: 6px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .footer-contact-list li .fci i { color: #e85d1a; font-size: 11px; }
        .footer-contact-list li a {
          color: #7a90b0;
          text-decoration: none;
          display: block;
          transition: color 0.2s;
        }
        .footer-contact-list li a:hover { color: #e85d1a; }

        /* Links column */
        .footer-links {
          list-style: none;
          margin: 0; padding: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-links li a {
          color: #7a90b0;
          text-decoration: none;
          font-size: 13.5px;
          display: flex;
          align-items: center;
          gap: 7px;
          transition: color 0.2s, gap 0.2s;
        }
        .footer-links li a::before {
          content: '›';
          color: #e85d1a;
          font-size: 16px;
          font-weight: 700;
          line-height: 1;
        }
        .footer-links li a:hover { color: #e85d1a; gap: 10px; }

        /* Services column */
        .footer-services {
          list-style: none;
          margin: 0; padding: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-services li {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #7a90b0;
        }
        .footer-services li i { color: #e85d1a; font-size: 11px; }

        /* Footer divider */
        .footer-divider {
          border: none;
          border-top: 1px solid rgba(255,255,255,0.07);
          margin: 0;
        }

        /* Footer bottom */
        .footer-bottom {
          max-width: 1200px;
          margin: 0 auto;
          padding: 18px 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
        }
        .footer-bottom p {
          font-size: 12.5px;
          color: #4a5a70;
          margin: 0;
        }
        .footer-bottom-links {
          display: flex;
          gap: 18px;
        }
        .footer-bottom-links a {
          font-size: 12px;
          color: #4a5a70;
          text-decoration: none;
          transition: color 0.2s;
        }
        .footer-bottom-links a:hover { color: #e85d1a; }

        /* ── WHATSAPP ── */
        .whatsapp-chat-btn {
          position: fixed;
          bottom: 24px;
          right: 24px;
          background: #25d366;
          color: #fff;
          border-radius: 50px;
          padding: 12px 20px 12px 14px;
          display: flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          box-shadow: 0 4px 18px rgba(37,211,102,0.4);
          z-index: 1000;
          transition: transform 0.2s, box-shadow 0.2s;
          font-family: 'Segoe UI', Arial, sans-serif;
        }
        .whatsapp-chat-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(37,211,102,0.5);
          color: #fff;
        }
        .whatsapp-chat-btn i { font-size: 20px; }
        .whatsapp-chat-btn .chat-text { font-size: 13px; }
      `}</style>

      {/* ══ LETS TALK ══ */}
      <div className="lets-talk-section">
        <div className="lets-talk-inner">
          <div className="lets-talk-left">
            <div className="lt-eyebrow">Get In Touch</div>
            <h2>Let's <span>Talk!</span></h2>
            <p>We have perfect safety solutions for you. Fill out the form and our experts will get right back to you.</p>
            <div className="lt-badges">
              <span className="lt-badge"><i className="fas fa-check-circle"></i> Free Consultation</span>
              <span className="lt-badge"><i className="fas fa-clock"></i> 24h Response</span>
              <span className="lt-badge"><i className="fas fa-shield-alt"></i> Pan India Coverage</span>
            </div>
          </div>

          <div className="lt-form-card">
            {formDone ? (
              <div className="lt-done">
                <div className="lt-done-icon"><i className="fas fa-check"></i></div>
                <h4>Message Sent!</h4>
                <p>We'll get back to you within 24 hours.</p>
                <button onClick={() => { setFormDone(false); setInterest('') }}>Send Another</button>
              </div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setFormDone(true) }}>
                <div className="lt-form-row">
                  <div className="lt-field">
                    <label>Full Name</label>
                    <input type="text" name="name" placeholder="John Smith" autoComplete="name" />
                  </div>
                  <div className="lt-field">
                    <label>Email Address</label>
                    <input type="email" name="email" placeholder="john@company.com" required autoComplete="email" />
                  </div>
                </div>
                <div className="lt-field">
                  <label>Contact Number</label>
                  <input type="tel" name="phone" placeholder="+91 98765 43210" required autoComplete="tel" />
                </div>
                <div>
                  <div className="lt-interests-label">Interested In</div>
                  <div className="lt-interests">
                    {interests.map(opt => (
                      <React.Fragment key={opt}>
                        <input
                          type="radio"
                          className="lt-interest-opt"
                          id={`int-${opt}`}
                          name="interest"
                          value={opt}
                          checked={interest === opt}
                          onChange={() => setInterest(opt)}
                        />
                        <label htmlFor={`int-${opt}`}>{opt}</label>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div className="lt-field">
                  <label>Message</label>
                  <textarea name="message" placeholder="Tell us about your requirements..."></textarea>
                </div>
                <button type="submit" className="lt-submit">
                  <i className="fas fa-paper-plane"></i>
                  Let's Talk
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* ══ FOOTER ══ */}
      <footer className="site-footer">
        <div className="footer-top">

          {/* Col 1: Brand */}
          <div className="footer-col">
            <img src={fnsproLogo} alt="FNSPRO" className="footer-brand-logo" />
            <p className="footer-brand-desc">
              FNSPRO is a leading manufacturer and distributor of personal protective equipment (PPE). We also carry renowned international brands such as 3M, Honeywell, Ansell, Pelican, and many more.<br /><br />
              We provide safety consulting, training, and systems implementation to ensure your workplace is always protected.
            </p>
            <div className="footer-social">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" title="Instagram">
                <svg viewBox="0 0 448 512"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/></svg>
              </a>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" title="Facebook">
                <svg viewBox="0 0 512 512"><path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z"/></svg>
              </a>
              <a href="https://x.com/" target="_blank" rel="noreferrer" title="X / Twitter">
                <svg viewBox="0 0 512 512"><path d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z"/></svg>
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" title="LinkedIn">
                <svg viewBox="0 0 448 512"><path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"/></svg>
              </a>
              <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" title="YouTube">
                <svg viewBox="0 0 576 512"><path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"/></svg>
              </a>
              <a href="https://wa.me/918600143232" target="_blank" rel="noreferrer" title="WhatsApp">
                <svg viewBox="0 0 448 512"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>
              </a>
            </div>
          </div>

          {/* Col 2: Contact */}
          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul className="footer-contact-list">
              <li>
                <div className="fci"><i className="fas fa-map-marker-alt"></i></div>
                <span>Plot-42, Besides Zenith Tin, A/B, National Highway 8, Yoginagar Twp, Chhani, Vadodara, Gujarat 391740</span>
              </li>
              <li>
                <div className="fci"><i className="fas fa-phone-alt"></i></div>
                <div>
                  <a href="tel:+919662522138">+91 96625 22138</a>
                  <a href="tel:+917229079494">+91 72290 79494</a>
                </div>
              </li>
              <li>
                <div className="fci"><i className="fas fa-envelope"></i></div>
                <div>
                  <a href="mailto:marketing@fnspro.com">marketing@fnspro.com</a>
                  <a href="mailto:onlinestore@fnspro.com">onlinestore@fnspro.com</a>
                </div>
              </li>
              <li>
                <div className="fci"><i className="fas fa-clock"></i></div>
                <span>Mon – Sat: 9:00 AM – 6:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><a href="#!">Privacy Policy</a></li>
              <li><a href="#!">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Col 4: Services */}
          <div className="footer-col">
            <h4>Our Services</h4>
            <ul className="footer-services">
              <li><i className="fas fa-check-circle"></i> Safety Training</li>
              <li><i className="fas fa-check-circle"></i> Fire Protection</li>
              <li><i className="fas fa-check-circle"></i> Work at Height</li>
              <li><i className="fas fa-check-circle"></i> Safety Consulting</li>
              <li><i className="fas fa-check-circle"></i> PPE Supply</li>
              <li><i className="fas fa-check-circle"></i> Site Safety Audits</li>
              <li><i className="fas fa-check-circle"></i> Fall Protection</li>
            </ul>
          </div>

        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <p>© FNSPRO 2025–26. All Rights Reserved.</p>
          <div className="footer-bottom-links">
            <a href="#!">Privacy Policy</a>
            <a href="#!">Terms & Conditions</a>
            <a href="#!">Sitemap</a>
          </div>
        </div>
      </footer>

      {/* WhatsApp FAB */}
      <a href="https://wa.me/918600143232" target="_blank" rel="noreferrer" className="whatsapp-chat-btn">
        <i className="fab fa-whatsapp"></i>
        <span className="chat-text">Chat with us</span>
      </a>
    </>
  )
}