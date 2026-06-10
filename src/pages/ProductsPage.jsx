import React from 'react'
import { Link } from 'react-router-dom'
import { navCategories, categoryPages } from '../data/productsData'

export default function ProductsPage() {
  return (
    <div className="page-content">
      {/* Banner */}
      <div className="banner d-flex justify-content-center align-items-center px-3"
        style={{ backgroundImage: "url('https://suresafety.com/wp-content/uploads/2025/12/Body-Protection-Banner.webp')" }}>
        <div>
          <div className="h1 mt-3 text-center product-category-title">Our Products</div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '3rem 1.5rem' }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))', gap:'1.5rem' }}>
          {navCategories.map(cat => {
            const data = categoryPages[cat.slug]
            const totalProducts = data ? data.subcategories.reduce((a,s) => a + s.products.length, 0) : 0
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
    </div>
  )
}
