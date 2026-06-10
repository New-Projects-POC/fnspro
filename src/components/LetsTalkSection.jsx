import React, { useState } from 'react';

export default function LetsTalkSection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', interest: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, wire this to your backend / CF7 / EmailJS etc.
    setSubmitted(true);
  };

  return (
    <section className="lets-talk-section" id="lets-talk">
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '3rem', alignItems: 'center' }}
          className="lets-talk-grid">
          {/* Left text */}
          <div>
            <h2>Let's talk!</h2>
            <h5>We have perfect solutions for you.</h5>
            <p>Fill out the form to start the conversation! We will get right back to you.</p>
          </div>

          {/* Right form */}
          <div className="contact-form-box">
            {submitted ? (
              <div style={{ color: '#7fff7f', textAlign: 'center', padding: '2rem 0' }}>
                <i className="fas fa-check-circle" style={{ fontSize: '3rem', marginBottom: '1rem', display: 'block' }}></i>
                <h3 style={{ color: '#fff' }}>Thank you!</h3>
                <p>We'll get back to you shortly.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-submit"
                  style={{ marginTop: '1rem' }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email ID"
                  value={form.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                />
                <input
                  type="number"
                  name="phone"
                  placeholder="Contact Number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  autoComplete="tel"
                />
                <div className="radio-group">
                  <span>Interested In:</span><br />
                  {['PPE', 'Fall Protection', 'Fire Protection', 'Safety Consulting', 'Safety Training'].map((opt) => (
                    <label key={opt}>
                      <input
                        type="radio"
                        name="interest"
                        value={opt}
                        checked={form.interest === opt}
                        onChange={handleChange}
                      />
                      {opt}
                    </label>
                  ))}
                </div>
                <textarea
                  name="message"
                  placeholder="Write a Message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                />
                <button type="submit" className="btn-submit">Let's Talk</button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .lets-talk-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
