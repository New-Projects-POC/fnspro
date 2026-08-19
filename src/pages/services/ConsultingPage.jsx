import React from 'react'
import { Link } from 'react-router-dom'

const services = [
  {
    icon: '🔍',
    title: 'Safety Audits',
    desc: 'Comprehensive workplace safety audits identifying hazards, compliance gaps, and actionable improvement recommendations.',
  },
  {
    icon: '📋',
    title: 'Risk Assessment (HIRA / JSA)',
    desc: 'Hazard identification, risk ranking, and job safety analysis for manufacturing, construction, and process industries.',
  },
  {
    icon: '📄',
    title: 'Safety Policy & Documentation',
    desc: 'Development of safety manuals, SOPs, emergency response plans, and statutory compliance documentation.',
  },
  {
    icon: '✅',
    title: 'Regulatory Compliance Advisory',
    desc: 'Guidance on Factories Act, OSHA, IS standards, ISO 45001, and industry-specific regulatory requirements across India.',
  },
  {
    icon: '🏭',
    title: 'EHS Management System Setup',
    desc: 'Design and implementation of Environment, Health & Safety management systems tailored to your operations.',
  },
  {
    icon: '🚗',
    title: 'Automotive Sector Consulting',
    desc: 'Specialist EHS consulting for OEMs, Tier-1 and Tier-2 automotive suppliers — covering IATF, MSME, and customer-specific requirements.',
  },
]

const industries = [
  'Automotive & Auto Components', 'Construction & Infrastructure',
  'Oil, Gas & Petrochemical', 'Manufacturing & Engineering',
  'Power & Energy', 'Mining & Minerals',
  'Pharmaceuticals & Chemicals', 'Logistics & Warehousing',
]

export default function ConsultingPage() {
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
            Safety <span style={{ color: '#ef7f1a' }}>Consulting</span>
          </h1>
          <p style={{ color: '#8fa5c2', fontSize: 15, maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>
            Expert EHS consulting services to help your organisation build robust safety systems, achieve compliance, and create a zero-accident culture.
          </p>
        </div>
      </div>

      {/* INTRO */}
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '56px 24px 0', textAlign: 'center' }}>
        <div style={{ width: 48, height: 4, background: '#ef7f1a', borderRadius: 2, margin: '0 auto 24px' }} />
        <p style={{ color: '#555', fontSize: 15.5, lineHeight: 1.9 }}>
          Fusion Enterprises's consulting team brings decades of field experience across India's most demanding industries. We work as an extension of your team — understanding your operations, identifying gaps, and building practical safety systems that stick.
        </p>
      </div>

      {/* SERVICES GRID */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px 0' }}>
        <h2 style={{ textAlign: 'center', color: '#1a2540', fontWeight: 800, fontSize: 'clamp(20px,3vw,26px)', marginBottom: 40 }}>
          Consulting Services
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

      {/* INDUSTRIES */}
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '56px 24px 80px' }}>
        <h2 style={{ textAlign: 'center', color: '#1a2540', fontWeight: 800, fontSize: 'clamp(20px,3vw,26px)', marginBottom: 32 }}>
          Industries We Serve
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
          {industries.map(ind => (
            <span key={ind} style={{
              background: '#fff', border: '1.5px solid #e2e6ed', borderRadius: 50,
              padding: '8px 20px', fontSize: 13.5, color: '#1a2540', fontWeight: 600,
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            }}>{ind}</span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: 'linear-gradient(135deg, #1a2540, #253060)', padding: '56px 24px', textAlign: 'center' }}>
        <h2 style={{ color: '#fff', fontSize: 'clamp(20px,3vw,28px)', fontWeight: 800, margin: '0 0 12px' }}>
          Ready to Strengthen Your Safety Systems?
        </h2>
        <p style={{ color: '#8fa5c2', fontSize: 15, margin: '0 0 28px', maxWidth: 480, marginLeft: 'auto', marginRight: 'auto' }}>
          Talk to our EHS experts for a free initial consultation.
        </p>
        <Link to="/contact" style={{
          background: '#ef7f1a', color: '#fff', padding: '14px 40px', borderRadius: 50,
          fontWeight: 700, fontSize: '1rem', display: 'inline-block', textDecoration: 'none', letterSpacing: '0.5px'
        }}>
          Book a Free Consultation →
        </Link>
      </div>
    </div>
  )
}