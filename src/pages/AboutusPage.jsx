import React, { useState, useEffect } from 'react'

// ── Slide data ──────────────────────────────────────────────────────────────
const sections = [
  {
    id: 'about',
    layout: 'img-left',
    images: [
      'https://suresafety.com/wp-content/uploads/2025/11/PPE.png',
      'https://suresafety.com/wp-content/uploads/2025/11/Work-at-height.png',
      'https://suresafety.com/wp-content/uploads/2025/11/Fire.png',
    ],
    eyebrow: 'Who We Are',
    title: 'About Fusion Enterprises – Fusion Safety Network',
    body: `Fusion Enterprises (Fusion Safety Network Professionals) is a dedicated safety solutions company headquartered in Greater Noida, Uttar Pradesh. We are the Authorised Channel Partner & Distributor of Sure Safety India — one of India's leading safety product manufacturers.

Our mission is to provide world-class, certified Personal Protective Equipment (PPE), Fall Protection Systems, Fire Protection Solutions, and Safety Consulting Services to industries across Pan India.

We believe that every worker deserves the highest level of protection, and every industry deserves a reliable safety partner. That belief drives everything we do.`,
  },
  {
    id: 'products',
    layout: 'img-right',
    images: [
      'https://suresafety.com/wp-content/uploads/2025/11/Fire.png',
      'https://suresafety.com/wp-content/uploads/2025/11/PPE.png',
      'https://suresafety.com/wp-content/uploads/2025/11/Work-at-height.png',
    ],
    eyebrow: 'Our Products',
    title: 'Comprehensive Safety Products & Solutions',
    body: `We supply 2,200+ certified safety products spanning five core verticals:

• Personal Protective Equipment (PPE) — helmets, gloves, safety shoes, goggles, and more.
• Fall Protection Systems — harnesses, lanyards, lifelines, anchor systems.
• Fire Protection — extinguishers, suppression systems, fire-retardant PPE.
• Respiratory Protection — masks, respirators, supplied-air systems.
• Consulting & Training — site audits, safety training programmes, compliance advisory.

All products conform to IS/BIS, EN, ANSI, and OSHA standards, ensuring full regulatory compliance for your organisation.`,
  },
  {
    id: 'mission',
    layout: 'img-left',
    images: [
      'https://suresafety.com/wp-content/uploads/2025/11/C-T-1.png',
      'https://suresafety.com/wp-content/uploads/2025/11/Fire.png',
      'https://suresafety.com/wp-content/uploads/2025/11/PPE.png',
    ],
    eyebrow: 'Our Mission',
    title: 'Safeguarding Industries Across Pan India',
    body: `At Fusion Enterprises, our vision is a zero-accident India. We combine cutting-edge safety technology with expert consulting to help businesses create safer workplaces.

We serve 50+ industries including Construction, Oil & Gas, Manufacturing, Automotive, Petrochemical, Mining, Power, and Infrastructure sectors.

With 5,000+ satisfied clients and a dedicated team of safety professionals, we deliver not just products — but complete safety ecosystems tailored to each client's unique operational needs.

Our pan-India distribution network ensures rapid delivery and after-sales support wherever you operate.`,
  },
  {
    id: 'why',
    layout: 'img-right',
    images: [
      'https://suresafety.com/wp-content/uploads/2025/11/Work-at-height.png',
      'https://suresafety.com/wp-content/uploads/2025/11/C-T-1.png',
      'https://suresafety.com/wp-content/uploads/2025/11/Fire.png',
    ],
    eyebrow: 'Why Choose Us',
    title: 'Your Trusted Safety Partner',
    body: `✔ Authorised distributor of Sure Safety India — a nationally recognised safety brand.
✔ 2,200+ certified products across all safety categories.
✔ Exclusive focus on the Automotive Sector with deep domain expertise.
✔ Pan-India reach — quick turnaround and on-site support nationwide.
✔ Certified safety experts on staff to guide product selection and compliance.
✔ Competitive pricing for bulk and B2B orders.
✔ End-to-end service — from need assessment to training and after-sales care.

We don't just sell safety products. We build long-term safety partnerships.`,
  },
]

// ── Auto-sliding image sub-component ─────────────────────────────────────────
function ImageSlider({ images, interval = 3000 }) {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIdx(p => (p + 1) % images.length), interval)
    return () => clearInterval(t)
  }, [images.length, interval])

  return (
    <div style={{
      position: 'relative', width: '100%', height: '100%',
      borderRadius: 16, overflow: 'hidden', background: '#fff',
      boxShadow: '0 8px 32px rgba(0,0,0,0.12)'
    }}>
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            objectFit: 'contain', padding: 24,
            opacity: i === idx ? 1 : 0,
            transition: 'opacity 0.8s ease',
          }}
          onError={e => { e.target.style.display = 'none' }}
        />
      ))}
      <div style={{
        position: 'absolute', bottom: 12, left: 0, right: 0,
        display: 'flex', justifyContent: 'center', gap: 6
      }}>
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            style={{
              width: i === idx ? 20 : 8, height: 8, borderRadius: 4, border: 'none',
              background: i === idx ? '#ef7f1a' : 'rgba(0,0,0,0.2)',
              cursor: 'pointer', transition: 'all 0.3s', padding: 0,
            }}
          />
        ))}
      </div>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────
export default function AboutusPage() {
  return (
    <div style={{ fontFamily: "'Segoe UI', Arial, sans-serif", background: '#f5f7fa', minHeight: '100vh' }}>

      {/* HERO BANNER */}
      <div style={{
        background: 'linear-gradient(135deg, #1a2540 0%, #253060 60%, #1a2540 100%)',
        padding: '64px 28px 52px', textAlign: 'center', position: 'relative', overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'inline-block', background: 'rgba(232,93,26,0.15)', color: '#e85d1a',
            border: '1px solid rgba(232,93,26,0.3)', fontSize: 11, fontWeight: 700,
            letterSpacing: '2.5px', textTransform: 'uppercase', padding: '5px 16px',
            borderRadius: 20, marginBottom: 16
          }}>About Us</div>
          <h1 style={{
            fontSize: 'clamp(28px,5vw,42px)', fontWeight: 800, color: '#fff',
            margin: '0 0 12px', letterSpacing: '-0.5px'
          }}>
            About <span style={{ color: '#ef7f1a' }}>Fusion Enterprises</span>
          </h1>
          <p style={{ color: '#8fa5c2', fontSize: 15, maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>
            Your trusted Authorised Channel Partner &amp; Distributor of Sure Safety India — delivering certified safety solutions across Pan India.
          </p>
        </div>
      </div>

      {/* STATS BAR */}
      <div style={{
        background: '#1a2540', borderTop: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', justifyContent: 'center', flexWrap: 'wrap'
      }}>
        {[
          ['2200+', 'Certified Products'],
          ['5000+', 'Clients Served'],
          ['50+', 'Industries'],
          ['Pan India', 'Coverage'],
        ].map(([num, label]) => (
          <div key={label} style={{
            padding: '18px 40px', textAlign: 'center',
            borderRight: '1px solid rgba(255,255,255,0.07)', flex: 1, minWidth: 140
          }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#ef7f1a', lineHeight: 1 }}>{num}</div>
            <div style={{ fontSize: 11, color: '#7a90b0', textTransform: 'uppercase', letterSpacing: 1, marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* ALTERNATING SECTIONS */}
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '60px 24px 80px' }}>
        {sections.map((sec, i) => {
          const isLeft = sec.layout === 'img-left'
          return (
            <div
              key={sec.id}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 48,
                alignItems: 'center',
                marginBottom: i < sections.length - 1 ? 80 : 0,
                direction: isLeft ? 'ltr' : 'rtl',
              }}
            >
              {/* Image Slider */}
              <div style={{ height: 340, direction: 'ltr' }}>
                <ImageSlider images={sec.images} />
              </div>

              {/* Text Block */}
              <div style={{ direction: 'ltr' }}>
                <div style={{
                  display: 'inline-block', background: 'rgba(239,127,26,0.10)', color: '#ef7f1a',
                  border: '1px solid rgba(239,127,26,0.25)', fontSize: 11, fontWeight: 700,
                  letterSpacing: '2px', textTransform: 'uppercase', padding: '4px 14px',
                  borderRadius: 20, marginBottom: 14
                }}>{sec.eyebrow}</div>
                <h2 style={{
                  fontSize: 'clamp(20px,3vw,28px)', fontWeight: 800, color: '#1a2540',
                  margin: '0 0 16px', lineHeight: 1.3
                }}>
                  {sec.title}
                </h2>
                <div style={{ width: 48, height: 4, background: '#ef7f1a', borderRadius: 2, marginBottom: 20 }} />
                <div style={{ color: '#555', fontSize: 14.5, lineHeight: 1.8, whiteSpace: 'pre-line' }}>
                  {sec.body}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* CALL TO ACTION */}
      <div style={{
        background: 'linear-gradient(135deg, #1a2540, #253060)',
        padding: '56px 24px', textAlign: 'center'
      }}>
        <h2 style={{ color: '#fff', fontSize: 'clamp(20px,3vw,30px)', fontWeight: 800, margin: '0 0 12px' }}>
          Ready to Build a Safer Workplace?
        </h2>
        <p style={{ color: '#8fa5c2', fontSize: 15, margin: '0 0 28px', maxWidth: 500, marginLeft: 'auto', marginRight: 'auto' }}>
          Talk to our safety experts today and get a customised solution for your industry.
        </p>
        <a
          href="/contact"
          style={{
            background: '#ef7f1a', color: '#fff', padding: '14px 40px', borderRadius: 50,
            fontWeight: 700, fontSize: '1rem', display: 'inline-block', textDecoration: 'none',
            transition: '.2s', letterSpacing: '0.5px'
          }}
        >
          Contact Us →
        </a>
      </div>

    </div>
  )
}