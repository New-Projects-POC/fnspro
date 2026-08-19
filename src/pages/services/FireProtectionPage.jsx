import React from 'react'
import { Link } from 'react-router-dom'

const services = [
  {
    icon: '🧯',
    title: 'Fire Extinguisher Supply & Maintenance',
    desc: 'Supply, installation, and annual maintenance of ABC, CO₂, foam, and dry powder extinguishers for all occupancy types.',
  },
  {
    icon: '🚿',
    title: 'Suppression & Sprinkler Systems',
    desc: 'Design and supply of automatic sprinkler systems, gaseous suppression (FM-200, CO₂), and deluge systems.',
  },
  {
    icon: '🔔',
    title: 'Fire Detection & Alarm Systems',
    desc: 'Smoke detectors, heat detectors, manual call points, and integrated alarm panels for early warning and rapid response.',
  },
  {
    icon: '🦺',
    title: 'Fire-Retardant PPE',
    desc: 'FR coveralls, aluminised suits, proximity gear, and thermal protection equipment certified to EN/ISO standards.',
  },
  {
    icon: '🚪',
    title: 'Emergency Evacuation Equipment',
    desc: 'Fire escape ladders, emergency lighting, exit signage, evacuation chairs, and assembly point markers.',
  },
  {
    icon: '📋',
    title: 'Fire Risk Assessment & Audit',
    desc: 'Comprehensive site fire risk assessments, fire load calculations, and compliance reports as per NBC and NFPA guidelines.',
  },
]

export default function FireProtectionPage() {
  return (
    <div style={{ fontFamily: "'Segoe UI', Arial, sans-serif", background: '#f5f7fa', minHeight: '100vh' }}>

      {/* HERO */}
      <div style={{
        background: 'linear-gradient(135deg, #1a2540 0%, #253060 60%, #1a2540 100%)',
        padding: '64px 28px 52px', textAlign: 'center', position: 'relative', overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'inline-block', background: 'rgba(232,93,26,0.15)', color: '#e85d1a',
            border: '1px solid rgba(232,93,26,0.3)', fontSize: 11, fontWeight: 700,
            letterSpacing: '2.5px', textTransform: 'uppercase', padding: '5px 16px',
            borderRadius: 20, marginBottom: 16
          }}>Our Services</div>
          <h1 style={{ fontSize: 'clamp(28px,5vw,42px)', fontWeight: 800, color: '#fff', margin: '0 0 12px' }}>
            Fire <span style={{ color: '#ef7f1a' }}>Protection</span>
          </h1>
          <p style={{ color: '#8fa5c2', fontSize: 15, maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>
            End-to-end fire protection solutions — from detection and suppression systems to certified fire-retardant PPE and risk assessments.
          </p>
        </div>
      </div>

      {/* INTRO */}
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '56px 24px 0', textAlign: 'center' }}>
        <div style={{ width: 48, height: 4, background: '#ef7f1a', borderRadius: 2, margin: '0 auto 24px' }} />
        <p style={{ color: '#555', fontSize: 15.5, lineHeight: 1.9 }}>
          Fire hazards are among the most serious risks in industrial and commercial environments. Fusion Enterprises provides a complete range of fire protection products and services — from certified extinguishers and suppression systems to fire-rated PPE and comprehensive site audits — ensuring your facility meets all statutory requirements.
        </p>
      </div>

      {/* SERVICES GRID */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px 80px' }}>
        <h2 style={{ textAlign: 'center', color: '#1a2540', fontWeight: 800, fontSize: 'clamp(20px,3vw,26px)', marginBottom: 40 }}>
          Our Fire Protection Services
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
          {services.map(s => (
            <div key={s.title} style={{
              background: '#fff', borderRadius: 14, padding: '28px 24px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
              borderTop: '3px solid #ef7f1a',
            }}>
              <div style={{ fontSize: 36, marginBottom: 14 }}>{s.icon}</div>
              <h3 style={{ color: '#1a2540', fontWeight: 700, fontSize: 16, margin: '0 0 10px' }}>{s.title}</h3>
              <p style={{ color: '#666', fontSize: 13.5, lineHeight: 1.7, margin: 0 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: 'linear-gradient(135deg, #1a2540, #253060)', padding: '56px 24px', textAlign: 'center' }}>
        <h2 style={{ color: '#fff', fontSize: 'clamp(20px,3vw,28px)', fontWeight: 800, margin: '0 0 12px' }}>
          Protect Your Facility from Fire Hazards
        </h2>
        <p style={{ color: '#8fa5c2', fontSize: 15, margin: '0 0 28px', maxWidth: 480, marginLeft: 'auto', marginRight: 'auto' }}>
          Speak to our fire protection specialists for a free site consultation.
        </p>
        <Link to="/contact" style={{
          background: '#ef7f1a', color: '#fff', padding: '14px 40px', borderRadius: 50,
          fontWeight: 700, fontSize: '1rem', display: 'inline-block', textDecoration: 'none', letterSpacing: '0.5px'
        }}>
          Get a Free Consultation →
        </Link>
      </div>
    </div>
  )
}