import React, { useRef, useEffect } from 'react'

const videos = [
  {
    src: 'https://res.cloudinary.com/dmgwwxfbi/video/upload/v1781296325/using_my_given_above_images_pu_1_ptswsg.mp4',
    title: 'Sure Safety — Product Showcase',
  },
  {
    src: 'https://res.cloudinary.com/dmgwwxfbi/video/upload/v1781296325/using_my_given_above_images_pu_1_ptswsg.mp4',
    title: 'Sure Safety — PPE Solutions',
  },
  {
    src: 'https://res.cloudinary.com/dmgwwxfbi/video/upload/v1781296325/using_my_given_above_images_pu_1_ptswsg.mp4',
    title: 'Sure Safety — Automotive Safety',
  },
]

const benefits = [
  {
    icon: '🏆',
    title: 'Authorised Distributor',
    desc: 'Official channel partner status — guaranteed authentic Sure Safety products with full warranty support.',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZ-wUdWqf3XK48TYHC4cf27ufXsGw6RxNoUgnIkUm5sA&s',
  },
  {
    icon: '🚗',
    title: 'Automotive Expertise',
    desc: 'Exclusive focus on the Automotive sector with deep understanding of OEM and Tier-1 safety requirements.',
    img: 'https://images.unsplash.com/photo-1486006920555-c77dcf18193c?w=600&h=400&fit=crop',
  },
  {
    icon: '🇮🇳',
    title: 'Pan India Reach',
    desc: 'Nationwide distribution network ensuring fast delivery and on-site support anywhere in India.',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbQ3us3di3X0TC4p0L2Wswv1BeD6dZA7bBCvUk5-5OJw&s=10',
  },
  {
    icon: '📋',
    title: 'Full Compliance',
    desc: 'All products meet IS/BIS, EN, ANSI and OSHA standards — keeping your facility audit-ready.',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8F-eMCyzS_fVpM7JEqpXiSVtff3XSDN1a_M_ABwQQ3Q&s=10',
  },
]

function AutoVideo({ src, title }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.play().catch(() => {})
  }, [])

  return (
    <div style={{
      borderRadius: 14, overflow: 'hidden',
      boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
      background: '#111', flex: '1 1 0',
      minWidth: 0,
    }}>
      <video
        ref={ref}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        style={{ width: '100%', display: 'block', aspectRatio: '16/9', objectFit: 'cover' }}
      />
      <div style={{ padding: '12px 16px', background: '#1a2540' }}>
        <p style={{ color: '#cdd5e0', fontSize: 13, margin: 0, textAlign: 'center', fontWeight: 600 }}>{title}</p>
      </div>
    </div>
  )
}

export default function ChannelPartnerPage() {
  return (
    <div style={{ fontFamily: "'Segoe UI', Arial, sans-serif", background: '#f5f7fa', minHeight: '100vh' }}>

      {/* HERO BANNER */}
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
            borderRadius: 20, marginBottom: 20
          }}>Partnership</div>

          <h1 style={{
            fontSize: 'clamp(22px, 4.5vw, 38px)', fontWeight: 900, color: '#fff',
            margin: '0 0 14px', letterSpacing: '-0.5px', lineHeight: 1.25,
            maxWidth: 820, marginLeft: 'auto', marginRight: 'auto'
          }}>
            Authorised Channel Partner &amp; Distributor of{' '}
            <span style={{ color: '#ef7f1a' }}>Sure Safety Products</span>
          </h1>

          <div style={{
            display: 'inline-block',
            marginTop: 8,
            background: 'rgba(239,127,26,0.12)',
            border: '1px solid rgba(239,127,26,0.3)',
            borderRadius: 8,
            padding: '10px 24px',
          }}>
            <p style={{ color: '#ffd8aa', fontSize: 15, margin: 0, fontWeight: 700, letterSpacing: 0.5 }}>
              Exclusive Focus on the Automotive Sector — Pan India
            </p>
          </div>
        </div>
      </div>

      {/* ABOUT THE PARTNERSHIP */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '56px 24px 0' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{
            display: 'inline-block', background: 'rgba(239,127,26,0.10)', color: '#ef7f1a',
            border: '1px solid rgba(239,127,26,0.25)', fontSize: 11, fontWeight: 700,
            letterSpacing: '2px', textTransform: 'uppercase', padding: '4px 14px',
            borderRadius: 20, marginBottom: 14
          }}>Who We Partner With</div>
          <h2 style={{ fontSize: 'clamp(20px,3vw,28px)', fontWeight: 800, color: '#1a2540', margin: '0 0 14px' }}>
            Sure Safety India — A Trusted National Safety Brand
          </h2>
          <div style={{ width: 48, height: 4, background: '#ef7f1a', borderRadius: 2, margin: '0 auto 20px' }} />
          <p style={{ color: '#555', fontSize: 15, lineHeight: 1.8, maxWidth: 700, margin: '0 auto' }}>
            Sure Safety India is one of India's leading manufacturers of certified personal protective equipment and industrial safety solutions. FNSPRO is their exclusive Authorised Channel Partner & Distributor with a dedicated focus on the Automotive sector across Pan India — serving OEMs, Tier-1 suppliers, component manufacturers, and automotive assembly plants.
          </p>
        </div>

        {/* Benefits — single row of cards with images */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 20,
          marginBottom: 64,
          overflowX: 'auto',
        }}>
          {benefits.map(item => (
            <div key={item.title} style={{
              background: '#fff', borderRadius: 12, overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(0,0,0,0.07)', textAlign: 'center',
              display: 'flex', flexDirection: 'column', minWidth: 0,
            }}>
              <div style={{ width: '100%', aspectRatio: '4/3', overflow: 'hidden' }}>
                <img src={item.img} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
              <div style={{ padding: '20px 18px', flex: 1 }}>
                <h3 style={{ color: '#1a2540', fontWeight: 700, fontSize: 15, margin: '0 0 8px' }}>{item.title}</h3>
                <p style={{ color: '#666', fontSize: 13, lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* VIDEOS SECTION */}
      <div style={{ background: '#1a2540', padding: '56px 24px 64px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <div style={{
              display: 'inline-block', background: 'rgba(239,127,26,0.15)', color: '#ef7f1a',
              border: '1px solid rgba(239,127,26,0.3)', fontSize: 11, fontWeight: 700,
              letterSpacing: '2px', textTransform: 'uppercase', padding: '4px 14px',
              borderRadius: 20, marginBottom: 14
            }}>Watch</div>
            <h2 style={{ fontSize: 'clamp(20px,3vw,28px)', fontWeight: 800, color: '#fff', margin: '0 0 10px' }}>
              Sure Safety Products in Action
            </h2>
            <p style={{ color: '#8fa5c2', fontSize: 14, margin: 0 }}>
              See the quality and range of Sure Safety products we distribute across India.
            </p>
          </div>

          {/* 3 Videos — single row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {videos.map((v, i) => (
              <AutoVideo key={i} src={v.src} title={v.title} />
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: '#f5f7fa', padding: '56px 24px', textAlign: 'center' }}>
        <h2 style={{ color: '#1a2540', fontSize: 'clamp(20px,3vw,28px)', fontWeight: 800, margin: '0 0 12px' }}>
          Looking for Safety Products for Your Automotive Plant?
        </h2>
        <p style={{ color: '#666', fontSize: 15, margin: '0 0 28px', maxWidth: 500, marginLeft: 'auto', marginRight: 'auto' }}>
          Get in touch with our team for bulk pricing, product demos, and site assessments.
        </p>
        <a href="/contact" style={{
          background: '#ef7f1a', color: '#fff', padding: '14px 40px', borderRadius: 50,
          fontWeight: 700, fontSize: '1rem', display: 'inline-block', textDecoration: 'none',
          letterSpacing: '0.5px'
        }}>
          Get in Touch →
        </a>
      </div>
    </div>
  )
}