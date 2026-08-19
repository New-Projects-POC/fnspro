import React from 'react'
import { Link } from 'react-router-dom'

const services = [
  {
    slug: '/services/training',
    icon: '🎓',
    image: 'https://suresafety.com/wp-content/uploads/2025/11/C-T-1.png',
    eyebrow: 'Service 01',
    title: 'Training',
    tagline: 'Certified Safety Training Programmes',
    desc: 'Hands-on, industry-specific safety training delivered at your site or our facility — covering fire safety, work at height, PPE awareness, hazard identification, and more. Our certified trainers build a genuine culture of safety from the ground up.',
    highlights: ['Fire Safety Training', 'Work at Height Safety', 'PPE Awareness & Usage', 'Hazard Identification (HIRA)', 'Industrial Safety Induction', 'Automotive Sector Safety'],
    color: '#ef7f1a',
  },
  {
    slug: '/services/fire-protection',
    icon: '🔥',
    image: 'https://suresafety.com/wp-content/uploads/2025/11/Fire.png',
    eyebrow: 'Service 02',
    title: 'Fire Protection',
    tagline: 'End-to-End Fire Safety Solutions',
    desc: 'From certified extinguishers and suppression systems to fire-rated PPE and comprehensive site audits — we provide complete fire protection solutions that keep your facility compliant and your workers safe from fire hazards.',
    highlights: ['Fire Extinguisher Supply & AMC', 'Suppression & Sprinkler Systems', 'Fire Detection & Alarm Systems', 'Fire-Retardant PPE', 'Emergency Evacuation Equipment', 'Fire Risk Assessment & Audit'],
    color: '#e85d1a',
  },
  {
    slug: '/services/work-at-height',
    icon: '🪜',
    image: 'https://suresafety.com/wp-content/uploads/2025/11/Work-at-height.png',
    eyebrow: 'Service 03',
    title: 'Work at Height',
    tagline: 'Complete Fall Protection Systems',
    desc: 'Falls from height are the leading cause of industrial fatalities. We provide end-to-end fall protection — certified harnesses, anchor systems, lifelines, and SRLs — backed by expert site assessment, system design, and hands-on rescue training.',
    highlights: ['Full Body Harnesses', 'Lanyards & Energy Absorbers', 'Anchor Points & Lifelines', 'Self-Retracting Lifelines (SRL)', 'Rope Access Equipment', 'Rescue & Retrieval Systems'],
    color: '#253060',
  },
  {
    slug: '/services/consulting',
    icon: '📋',
    image: 'https://suresafety.com/wp-content/uploads/2025/11/C-T-1.png',
    eyebrow: 'Service 04',
    title: 'Consulting',
    tagline: 'Expert EHS Consulting & Advisory',
    desc: 'Our EHS consultants work as an extension of your team — conducting safety audits, building risk assessment frameworks, developing compliance documentation, and setting up ISO 45001-aligned management systems across all major industries.',
    highlights: ['Safety Audits', 'Risk Assessment (HIRA / JSA)', 'Safety Policy & Documentation', 'Regulatory Compliance Advisory', 'EHS Management System Setup', 'Automotive Sector EHS Consulting'],
    color: '#1a2540',
  },
]

export default function ServicesPage() {
  return (
    <div style={{ fontFamily: "'Segoe UI', Arial, sans-serif", background: '#f5f7fa', minHeight: '100vh' }}>

      {/* ── HERO BANNER ── */}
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
          }}>What We Offer</div>
          <h1 style={{ fontSize: 'clamp(28px,5vw,42px)', fontWeight: 800, color: '#fff', margin: '0 0 12px', letterSpacing: '-0.5px' }}>
            Our <span style={{ color: '#ef7f1a' }}>Services</span>
          </h1>
          <p style={{ color: '#8fa5c2', fontSize: 15, maxWidth: 580, margin: '0 auto', lineHeight: 1.7 }}>
            Beyond products — we deliver complete safety ecosystems through training, fire protection, height safety, and expert EHS consulting across Pan India.
          </p>
        </div>
      </div>

      {/* ── STATS BAR ── */}
      <div style={{
        background: '#1a2540', borderTop: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', justifyContent: 'center', flexWrap: 'wrap'
      }}>
        {[
          ['4', 'Core Service Areas'],
          ['50+', 'Industries Served'],
          ['5000+', 'Clients Across India'],
          ['Pan India', 'Service Coverage'],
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

      {/* ── INTRO ── */}
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '56px 24px 0', textAlign: 'center' }}>
        <p style={{ color: '#555', fontSize: 15.5, lineHeight: 1.9, margin: 0 }}>
          At Fusion Enterprises, we go beyond supplying safety products. We offer end-to-end safety services that help industries build safer workplaces, achieve regulatory compliance, and protect their most valuable asset — their people.
        </p>
      </div>

      {/* ── SERVICE CARDS ── */}
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '56px 24px 80px' }}>
        {services.map((svc, i) => {
          const isEven = i % 2 === 0
          return (
            <div
              key={svc.slug}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 0,
                marginBottom: i < services.length - 1 ? 48 : 0,
                borderRadius: 18,
                overflow: 'hidden',
                boxShadow: '0 8px 40px rgba(0,0,0,0.10)',
                direction: isEven ? 'ltr' : 'rtl',
              }}
            >
              {/* Image Panel */}
              <div style={{
                background: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: 40, minHeight: 280,
                direction: 'ltr',
              }}>
                <img
                  src={svc.image}
                  alt={svc.title}
                  style={{ maxHeight: 200, maxWidth: '100%', objectFit: 'contain' }}
                  onError={e => { e.target.style.display = 'none' }}
                />
              </div>

              {/* Content Panel */}
              <div style={{
                background: '#fff',
                borderLeft: isEven ? `4px solid ${svc.color}` : 'none',
                borderRight: !isEven ? `4px solid ${svc.color}` : 'none',
                padding: '40px 36px',
                direction: 'ltr',
                display: 'flex', flexDirection: 'column', justifyContent: 'center',
              }}>
                <div style={{
                  display: 'inline-block', background: 'rgba(239,127,26,0.10)', color: '#ef7f1a',
                  border: '1px solid rgba(239,127,26,0.25)', fontSize: 10, fontWeight: 700,
                  letterSpacing: '2px', textTransform: 'uppercase', padding: '3px 12px',
                  borderRadius: 20, marginBottom: 10, alignSelf: 'flex-start'
                }}>{svc.eyebrow}</div>

                <h2 style={{
                  fontSize: 'clamp(22px,3vw,30px)', fontWeight: 800,
                  color: '#1a2540', margin: '0 0 6px', lineHeight: 1.2
                }}>
                  <span style={{ fontSize: '1.1em' }}>{svc.icon}</span>{' '}
                  {svc.title}
                </h2>

                <p style={{
                  color: svc.color, fontWeight: 700, fontSize: 13.5,
                  margin: '0 0 14px', letterSpacing: 0.3
                }}>{svc.tagline}</p>

                <div style={{ width: 40, height: 3, background: '#ef7f1a', borderRadius: 2, marginBottom: 16 }} />

                <p style={{ color: '#555', fontSize: 14, lineHeight: 1.8, margin: '0 0 20px' }}>
                  {svc.desc}
                </p>

                {/* Highlights */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
                  {svc.highlights.map(h => (
                    <span key={h} style={{
                      background: '#f5f7fa', border: '1px solid #e2e6ed',
                      borderRadius: 6, padding: '4px 12px', fontSize: 12,
                      color: '#444', fontWeight: 500
                    }}>✓ {h}</span>
                  ))}
                </div>

                <Link
                  to={svc.slug}
                  style={{
                    alignSelf: 'flex-start',
                    background: '#ef7f1a', color: '#fff',
                    padding: '12px 28px', borderRadius: 50,
                    fontWeight: 700, fontSize: 13.5,
                    textDecoration: 'none', letterSpacing: '0.5px',
                    transition: '.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#cf6800'}
                  onMouseLeave={e => e.currentTarget.style.background = '#ef7f1a'}
                >
                  Learn More →
                </Link>
              </div>
            </div>
          )
        })}
      </div>

      {/* ── CTA ── */}
      <div style={{
        background: 'linear-gradient(135deg, #1a2540, #253060)',
        padding: '56px 24px', textAlign: 'center'
      }}>
        <h2 style={{ color: '#fff', fontSize: 'clamp(20px,3vw,30px)', fontWeight: 800, margin: '0 0 12px' }}>
          Not Sure Which Service You Need?
        </h2>
        <p style={{ color: '#8fa5c2', fontSize: 15, margin: '0 0 28px', maxWidth: 500, marginLeft: 'auto', marginRight: 'auto' }}>
          Our safety experts will assess your requirements and recommend the right solution for your industry.
        </p>
        <Link to="/contact" style={{
          background: '#ef7f1a', color: '#fff', padding: '14px 40px', borderRadius: 50,
          fontWeight: 700, fontSize: '1rem', display: 'inline-block', textDecoration: 'none', letterSpacing: '0.5px'
        }}>
          Talk to an Expert →
        </Link>
      </div>

    </div>
  )
}