import React from 'react'
import { Link } from 'react-router-dom'

const courses = [
  {
    icon: '🔥',
    title: 'Fire Safety Training',
    duration: '1–2 Days',
    desc: 'Practical fire prevention, extinguisher handling, evacuation drills, and emergency response procedures for all industries.',
  },
  {
    icon: '🪜',
    title: 'Work at Height Safety',
    duration: '1 Day',
    desc: 'Harness fitting, anchor point selection, rescue planning, and fall prevention best practices for elevated work environments.',
  },
  {
    icon: '🦺',
    title: 'PPE Awareness & Usage',
    duration: 'Half Day',
    desc: 'Correct selection, fitting, maintenance, and disposal of personal protective equipment across all hazard categories.',
  },
  {
    icon: '⚠️',
    title: 'Hazard Identification & Risk Assessment',
    duration: '1 Day',
    desc: 'HIRA methodology, job safety analysis (JSA), and practical risk ranking for industrial workplaces.',
  },
  {
    icon: '🏭',
    title: 'Industrial Safety Induction',
    duration: 'Half Day',
    desc: 'Comprehensive onboarding safety training covering site rules, emergency contacts, and safe work practices.',
  },
  {
    icon: '🚗',
    title: 'Automotive Sector Safety',
    duration: '1–2 Days',
    desc: 'Specialised training for OEMs and Tier-1 automotive plants — machine guarding, ergonomics, and chemical handling.',
  },
]

export default function TrainingPage() {
  return (
    <div style={{ fontFamily: "'Segoe UI', Arial, sans-serif", background: '#f5f7fa', minHeight: '100vh' }}>

      {/* HERO */}
      <div style={{
        background: 'linear-gradient(135deg, #1a2540 0%, #253060 60%, #1a2540 100%)',
        padding: '64px 28px 52px', textAlign: 'center', position: 'relative', overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'inline-block', background: 'rgba(232,93,26,0.15)', color: '#e85d1a',
            border: '1px solid rgba(232,93,26,0.3)', fontSize: 11, fontWeight: 700,
            letterSpacing: '2.5px', textTransform: 'uppercase', padding: '5px 16px',
            borderRadius: 20, marginBottom: 16
          }}>Our Services</div>
          <h1 style={{ fontSize: 'clamp(28px,5vw,42px)', fontWeight: 800, color: '#fff', margin: '0 0 12px' }}>
            Safety <span style={{ color: '#ef7f1a' }}>Training</span>
          </h1>
          <p style={{ color: '#8fa5c2', fontSize: 15, maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>
            Certified, hands-on safety training programmes delivered at your site or our facility — building a culture of safety from the ground up.
          </p>
        </div>
      </div>

      {/* INTRO */}
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '56px 24px 0', textAlign: 'center' }}>
        <div style={{ width: 48, height: 4, background: '#ef7f1a', borderRadius: 2, margin: '0 auto 24px' }} />
        <p style={{ color: '#555', fontSize: 15.5, lineHeight: 1.9 }}>
          At Fusion Enterprises, we believe safety knowledge is just as important as safety equipment. Our expert trainers deliver practical, industry-specific programmes that comply with IS, OSHA, and ISO standards — empowering your workforce to identify hazards, respond to emergencies, and work safely every day.
        </p>
      </div>

      {/* COURSES GRID */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px 80px' }}>
        <h2 style={{ textAlign: 'center', color: '#1a2540', fontWeight: 800, fontSize: 'clamp(20px,3vw,26px)', marginBottom: 40 }}>
          Our Training Programmes
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
          {courses.map(c => (
            <div key={c.title} style={{
              background: '#fff', borderRadius: 14, padding: '28px 24px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
              borderTop: '3px solid #ef7f1a',
            }}>
              <div style={{ fontSize: 36, marginBottom: 12 }}>{c.icon}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <h3 style={{ color: '#1a2540', fontWeight: 700, fontSize: 16, margin: 0, flex: 1 }}>{c.title}</h3>
                <span style={{
                  background: 'rgba(239,127,26,0.1)', color: '#ef7f1a', fontSize: 11,
                  fontWeight: 700, padding: '3px 10px', borderRadius: 20, whiteSpace: 'nowrap',
                  marginLeft: 8, border: '1px solid rgba(239,127,26,0.25)'
                }}>{c.duration}</span>
              </div>
              <p style={{ color: '#666', fontSize: 13.5, lineHeight: 1.7, margin: 0 }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: 'linear-gradient(135deg, #1a2540, #253060)', padding: '56px 24px', textAlign: 'center' }}>
        <h2 style={{ color: '#fff', fontSize: 'clamp(20px,3vw,28px)', fontWeight: 800, margin: '0 0 12px' }}>
          Book a Training Session
        </h2>
        <p style={{ color: '#8fa5c2', fontSize: 15, margin: '0 0 28px', maxWidth: 480, marginLeft: 'auto', marginRight: 'auto' }}>
          On-site or off-site — we come to you. Contact us to schedule a programme for your team.
        </p>
        <Link to="/contact" style={{
          background: '#ef7f1a', color: '#fff', padding: '14px 40px', borderRadius: 50,
          fontWeight: 700, fontSize: '1rem', display: 'inline-block', textDecoration: 'none', letterSpacing: '0.5px'
        }}>
          Enquire Now →
        </Link>
      </div>
    </div>
  )
}