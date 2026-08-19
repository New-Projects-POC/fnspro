import React from 'react'
import { Link } from 'react-router-dom'

const products = [
  {
    icon: '🪢',
    title: 'Full Body Harnesses',
    desc: 'EN 361 / IS 3521 certified full-body harnesses for construction, oil & gas, telecom, and industrial applications.',
  },
  {
    icon: '🔗',
    title: 'Lanyards & Energy Absorbers',
    desc: 'Single and twin-leg lanyards with shock absorbers — fixed length, self-retracting, and rope grab variants.',
  },
  {
    icon: '🏗️',
    title: 'Anchor Points & Lifelines',
    desc: 'Permanent and temporary anchor devices, horizontal lifeline systems, and vertical rail systems for multi-person use.',
  },
  {
    icon: '🧗',
    title: 'Self-Retracting Lifelines (SRL)',
    desc: 'Compact SRLs with automatic locking for tasks on rooftops, scaffolding, tanks, silos, and elevated platforms.',
  },
  {
    icon: '🔧',
    title: 'Rope Access Equipment',
    desc: 'Descenders, ascenders, pulleys, and rope clamps for industrial rope access operations and confined space work.',
  },
  {
    icon: '🦺',
    title: 'Rescue & Retrieval Systems',
    desc: 'Tripods, davit arms, winches, and confined space rescue kits for safe man-riding and emergency retrieval.',
  },
]

const steps = [
  { num: '01', title: 'Site Assessment', desc: 'We evaluate your work-at-height tasks, anchor locations, and fall risks.' },
  { num: '02', title: 'System Design', desc: 'Our engineers recommend the right fall protection system for your site.' },
  { num: '03', title: 'Product Supply', desc: 'We supply certified Sure Safety products with full documentation.' },
  { num: '04', title: 'Training', desc: 'Hands-on harness fitting, inspection, and rescue training for your team.' },
]

export default function WorkAtHeightPage() {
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
            Work at <span style={{ color: '#ef7f1a' }}>Height</span>
          </h1>
          <p style={{ color: '#8fa5c2', fontSize: 15, maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>
            Complete fall protection systems and height safety solutions — certified equipment, expert design, and hands-on training for working safely at height.
          </p>
        </div>
      </div>

      {/* INTRO */}
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '56px 24px 0', textAlign: 'center' }}>
        <div style={{ width: 48, height: 4, background: '#ef7f1a', borderRadius: 2, margin: '0 auto 24px' }} />
        <p style={{ color: '#555', fontSize: 15.5, lineHeight: 1.9 }}>
          Falls from height are the leading cause of fatalities in industrial workplaces. Fusion Enterprises provides end-to-end fall protection solutions — from certified harnesses and anchor systems to full site assessments and rescue training — ensuring your workers are protected at every height.
        </p>
      </div>

      {/* HOW WE WORK */}
      <div style={{ maxWidth: 1000, margin: '48px auto 0', padding: '0 24px' }}>
        <h2 style={{ textAlign: 'center', color: '#1a2540', fontWeight: 800, fontSize: 'clamp(20px,3vw,26px)', marginBottom: 36 }}>
          Our Process
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          {steps.map(s => (
            <div key={s.num} style={{
              background: '#fff', borderRadius: 14, padding: '28px 20px', textAlign: 'center',
              boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
            }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%', background: '#ef7f1a',
                color: '#fff', fontWeight: 800, fontSize: 16, display: 'flex',
                alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px'
              }}>{s.num}</div>
              <h3 style={{ color: '#1a2540', fontWeight: 700, fontSize: 15, margin: '0 0 8px' }}>{s.title}</h3>
              <p style={{ color: '#666', fontSize: 13, lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px 80px' }}>
        <h2 style={{ textAlign: 'center', color: '#1a2540', fontWeight: 800, fontSize: 'clamp(20px,3vw,26px)', marginBottom: 40 }}>
          Fall Protection Products
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
          {products.map(p => (
            <div key={p.title} style={{
              background: '#fff', borderRadius: 14, padding: '28px 24px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
              borderTop: '3px solid #ef7f1a',
            }}>
              <div style={{ fontSize: 36, marginBottom: 14 }}>{p.icon}</div>
              <h3 style={{ color: '#1a2540', fontWeight: 700, fontSize: 16, margin: '0 0 10px' }}>{p.title}</h3>
              <p style={{ color: '#666', fontSize: 13.5, lineHeight: 1.7, margin: 0 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: 'linear-gradient(135deg, #1a2540, #253060)', padding: '56px 24px', textAlign: 'center' }}>
        <h2 style={{ color: '#fff', fontSize: 'clamp(20px,3vw,28px)', fontWeight: 800, margin: '0 0 12px' }}>
          Need a Fall Protection System?
        </h2>
        <p style={{ color: '#8fa5c2', fontSize: 15, margin: '0 0 28px', maxWidth: 480, marginLeft: 'auto', marginRight: 'auto' }}>
          Our experts will assess your site and recommend the right certified system.
        </p>
        <Link to="/contact" style={{
          background: '#ef7f1a', color: '#fff', padding: '14px 40px', borderRadius: 50,
          fontWeight: 700, fontSize: '1rem', display: 'inline-block', textDecoration: 'none', letterSpacing: '0.5px'
        }}>
          Request a Site Assessment →
        </Link>
      </div>
    </div>
  )
}