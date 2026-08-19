import React from 'react'
import { Link } from 'react-router-dom'
import { navCategories } from '../data/productsData'
import { categoryPages } from '../data/productsData'
import LetsTalkSection from '../components/LetsTalkSection'

const businessVerticals = [
  { title: 'Personal Protective Equipment', img: 'https://suresafety.com/wp-content/uploads/2025/11/PPE.png', link: '/products' },
  { title: 'Fall Protection Systems', img: 'https://suresafety.com/wp-content/uploads/2025/11/Work-at-height.png', link: '/product-category/fall-protection' },
  { title: 'Fire Protection Systems', img: 'https://suresafety.com/wp-content/uploads/2025/11/Fire.png', link: '/product-category/fire-protection' },
  { title: 'Consulting And Training', img: 'https://suresafety.com/wp-content/uploads/2025/11/C-T-1.png', link: 'https://suresafety.com/training/' },
]

export default function HomePage() {
  return (
    <div className="page-content">
      {/* VIDEO HERO BANNER */}
      <div style={{ position: 'relative', overflow: 'hidden', minHeight: '85vh', background: '#1a1a1a', display:'flex', alignItems:'center', justifyContent:'center' } }>
        <video
          autoPlay muted playsInline loop
          src="https://res.cloudinary.com/dmgwwxfbi/video/upload/v1781296325/using_my_given_above_images_pu_1_ptswsg.mp4"
          style={{ position:'absolute', top:0, left:0, width:'100%', height:'100%', objectFit:'cover', opacity:0.6 }}
        />
        {/* <div style={{ position:'relative', zIndex:2, textAlign:'center', color:'#fff', padding:'2rem 1rem', maxWidth:800 }}>
          <h1 style={{ fontFamily:"'Akrobat Bold',sans-serif", fontSize:'clamp(2.5rem,6vw,4.5rem)', fontWeight:900, textTransform:'uppercase', marginBottom:'0.5rem', color:'#ef7f1a' }}>
           FNSPRO
          </h1>
          <h2 style={{ fontSize:'clamp(1.2rem,3vw,2rem)', fontWeight:700, color:'#fff', marginBottom:'0.25rem' }}>
            Safeguarding Industries.
          </h2>
          <h2 style={{ fontSize:'clamp(1.2rem,3vw,2rem)', fontWeight:700, color:'#fff', marginBottom:'2rem' }}>
            Protecting Workers.
          </h2>
          <Link to="/products" style={{ background:'#ef7f1a', color:'#fff', padding:'14px 40px', borderRadius:50, fontWeight:700, fontSize:'1rem', display:'inline-block', textDecoration:'none', transition:'.2s' }}>
            Explore Products
          </Link>
        </div> */}
      </div>

      {/* OUR BUSINESS VERTICALS */}
      <section style={{ padding: '4rem 1.5rem', background: '#f9f9f9' }}>
        <div className="container" style={{ maxWidth: 1200 }}>
          <h2 style={{ textAlign:'center', fontWeight:700, fontSize:'2rem', marginBottom:'0.5rem' }}>
            Our Business Verticals
          </h2>
          <div style={{ width:60, height:4, background:'#ef7f1a', margin:'0 auto 2.5rem' }}></div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:'1.5rem' }}>
            {businessVerticals.map(v => (
              <a key={v.title} href={v.link.startsWith('http') ? v.link : undefined}
                onClick={v.link.startsWith('/') ? undefined : undefined}
                {...(v.link.startsWith('http') ? { href: v.link, target:'_blank', rel:'noreferrer' } : {})}
                style={{ textDecoration:'none', color:'inherit' }}>
                {v.link.startsWith('/') ? (
                  <Link to={v.link} style={{ textDecoration:'none', color:'inherit', display:'block' }}>
                    <VerticalCard v={v} />
                  </Link>
                ) : (
                  <a href={v.link} target="_blank" rel="noreferrer" style={{ textDecoration:'none', color:'inherit', display:'block' }}>
                    <VerticalCard v={v} />
                  </a>
                )}
              </a>
            ))}
          </div>
        </div>
      </section>

{/* PRODUCT CATEGORIES GRID */}
<section style={{ padding: '4rem 1.5rem' }}>
  <div className="container" style={{ maxWidth: 1200 }}>
    <h2 style={{ textAlign:'center', fontWeight:700, fontSize:'2rem', marginBottom:'0.5rem' }}>
      Product Categories
    </h2>
    <div style={{ width:60, height:4, background:'#ef7f1a', margin:'0 auto 2.5rem' }}></div>
    <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))', gap:'1.5rem' }}>
      {navCategories.map(cat => {
        const data = categoryPages[cat.slug]
        const totalProducts = data ? data.subcategories.reduce((a, s) => a + s.products.length, 0) : 0
        const firstImg = data?.subcategories?.[0]?.products?.[0]?.image
        return (
          <Link key={cat.slug} to={`/product-category/${cat.slug}`} style={{ textDecoration:'none', color:'inherit' }}>
            <div style={{
              background:'#f9f9f9', border:'1px solid #eee', borderRadius:12, overflow:'hidden',
              transition:'.3s', cursor:'pointer'
            }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow='0 8px 24px rgba(239,127,26,.2)'; e.currentTarget.style.transform='translateY(-3px)' }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow='none'; e.currentTarget.style.transform='none' }}
            >
              {firstImg && (
                <div style={{ height:140, overflow:'hidden', background:'#fff', display:'flex', alignItems:'center', justifyContent:'center', padding:'1rem' }}>
                  <img src={firstImg} alt={cat.label} style={{ maxHeight:120, objectFit:'contain' }}
                    onError={e => e.target.style.display='none'} />
                </div>
              )}
              <div style={{ padding:'1rem', borderTop:'1px solid #eee' }}>
                <div style={{ fontWeight:700, fontSize:'0.95rem', marginBottom:4 }}>{cat.label}</div>
                <div style={{ fontSize:'0.8rem', color:'#666' }}>{totalProducts} products</div>
              </div>
              <div style={{ background:'#ef7f1a', color:'#fff', textAlign:'center', padding:'8px', fontSize:'0.82rem', fontWeight:600 }}>
                View Products →
              </div>
            </div>
          </Link>
        )
      })}
    </div>
  </div>
</section>

      <LetsTalkSection />

      {/* STATS */}
      <section style={{ background:'#111', color:'#fff', padding:'3rem 1.5rem', textAlign:'center' }}>
        <div className="container" style={{ maxWidth:900 }}>
          <h2 style={{ fontWeight:700, marginBottom:'2rem' }}>Our Numbers Speak.</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(150px,1fr))', gap:'2rem' }}>
            {[['2200+','Products'],['5000+','Clients'],['10+','Industry Standard Certifications'],['50+','Industries we Serve']].map(([num,label]) => (
              <div key={label}>
                <div style={{ fontSize:'2.5rem', fontWeight:900, color:'#ef7f1a', fontFamily:"'Akrobat Bold'"}}>{num}</div>
                <div style={{ fontSize:'0.88rem', color:'#ccc', marginTop:4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function VerticalCard({ v }) {
  return (
    <div style={{
      background:'#fff', borderRadius:16, padding:'2rem 1rem', textAlign:'center',
      boxShadow:'0 2px 12px rgba(0,0,0,.06)', transition:'.3s',
      cursor:'pointer'
    }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow='0 8px 24px rgba(239,127,26,.2)'; e.currentTarget.style.transform='translateY(-4px)' }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow='0 2px 12px rgba(0,0,0,.06)'; e.currentTarget.style.transform='none' }}
    >
      <img src={v.img} alt={v.title} style={{ height:80, objectFit:'contain', margin:'0 auto 1rem' }}
        onError={e => e.target.style.display='none'} />
      <div style={{ fontWeight:600, fontSize:'0.9rem' }}>{v.title}</div>
    </div>
  )
}
