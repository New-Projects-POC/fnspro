import React, { useState, useEffect, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { categoryPages, navCategories } from '../data/productsData'
import Sidebar from '../components/Sidebar'

export default function CategoryPage() {
  const { categorySlug } = useParams()
  const navigate = useNavigate()
  const catData = categoryPages[categorySlug]
  const [activeTab, setActiveTab] = useState(null)
  const swipers = useRef({})

  useEffect(() => {
    const hash = window.location.hash
    const hashMatch = hash.match(/^#sub-(\d+)$/)
    setActiveTab(hashMatch ? parseInt(hashMatch[1], 10) : null)
    Object.values(swipers.current).forEach(sw => { try { sw.destroy(true, true) } catch (e) {} })
    swipers.current = {}
  }, [categorySlug])

  useEffect(() => {
    if (!catData) return
    setTimeout(() => {
      document.querySelectorAll('.prodslider').forEach(el => {
        const slug = el.dataset.prod
        if (slug && window.Swiper && !swipers.current[slug]) {
          swipers.current[slug] = new window.Swiper(el, {
            loop: false,
            pagination: { el: el.querySelector('.swiper-pagination'), clickable: true },
          })
        }
      })
    }, 120)
  }, [activeTab, categorySlug, catData])

  if (!catData) {
    return (
      <div className="page-content" style={{
        minHeight: '60vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 16, background: '#f5f6f7'
      }}>
        <div style={{ fontSize: 56, lineHeight: 1 }}>🛡️</div>
        <h2 style={{ fontWeight: 800, color: '#1a1a1a', margin: 0 }}>Category not found</h2>
        <p style={{ color: '#888', margin: 0 }}>This category doesn't exist or has been moved.</p>
        <Link to="/products" style={{
          marginTop: 8, background: '#ef7f1a', color: '#fff', padding: '10px 28px',
          borderRadius: 50, fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none'
        }}>← Back to Products</Link>
      </div>
    )
  }

  const hasSubcats = catData.subcategories && catData.subcategories.length > 0
  const bannerImg = catData.bannerImage || 'https://suresafety.com/wp-content/uploads/2025/12/Body-Protection-Banner.webp'

  const visibleProducts = activeTab === null
    ? catData.subcategories.flatMap(sub => sub.products.map(p => ({ ...p, _subLabel: sub.label })))
    : (catData.subcategories[activeTab]?.products || []).map(p => ({
        ...p, _subLabel: catData.subcategories[activeTab].label
      }))

  const headingText = activeTab === null ? catData.title : catData.subcategories[activeTab]?.label
  const totalVisible = visibleProducts.length

  return (
    <div className="page-content">

      {/* ── BANNER ─────────────────────────────────────────────────────────── */}
      <div
        className="banner d-flex justify-content-center align-items-center px-3"
        style={{ backgroundImage: `url('${bannerImg}')` }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(255,255,255,0.9)', borderRadius: 50,
            padding: '5px 18px', marginBottom: 14, backdropFilter: 'blur(6px)'
          }}>
            <Link to="/" style={{ color: '#666', fontSize: '0.75rem', fontWeight: 600, textDecoration: 'none' }}>Home</Link>
            <span style={{ color: '#ccc', fontSize: '0.75rem' }}>›</span>
            <Link to="/products" style={{ color: '#666', fontSize: '0.75rem', fontWeight: 600, textDecoration: 'none' }}>Products</Link>
            <span style={{ color: '#ccc', fontSize: '0.75rem' }}>›</span>
            <span style={{ color: '#ef7f1a', fontSize: '0.75rem', fontWeight: 700 }}>{catData.title}</span>
          </div>
          <div className="h1 product-category-title" style={{ textShadow: '0 2px 16px rgba(0,0,0,.5)', color: '#fff' }}>
            {catData.title}
          </div>
        </div>
      </div>

      {/* ── SUBCATEGORY FILTER TABS ─────────────────────────────────────────── */}
      {hasSubcats && (
        <div style={{ background: '#1e1e1e', borderBottom: '3px solid #ef7f1a', position: 'sticky', top: 0, zIndex: 100 }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem' }}>
            <div style={{
              display: 'flex', alignItems: 'stretch', overflowX: 'auto',
              scrollbarWidth: 'none', msOverflowStyle: 'none',
              gap: 0,
            }}>
              {/* All tab */}
              <FilterTab
                label="All"
                count={catData.subcategories.reduce((a, s) => a + s.products.length, 0)}
                active={activeTab === null}
                onClick={() => setActiveTab(null)}
              />
              {catData.subcategories.map((sub, idx) => (
                <FilterTab
                  key={sub.id}
                  label={sub.label}
                  image={sub.image}
                  count={sub.products.length}
                  active={activeTab === idx}
                  onClick={() => setActiveTab(activeTab === idx ? null : idx)}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MAIN LAYOUT ────────────────────────────────────────────────────── */}
      <div style={{ background: '#f4f5f7', minHeight: '60vh', padding: '2rem 0 5rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '1.75rem', alignItems: 'start' }}
            className="category-layout-grid">

            {/* ── LEFT SIDEBAR ── */}
            <aside style={{
              background: '#fff', borderRadius: 14, border: '1px solid #e8e8e8',
              overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,.05)',
              position: 'sticky', top: hasSubcats ? 60 : 16,
            }}>
              {/* Sidebar header */}
              <div style={{
                background: '#1a1a1a', padding: '1rem 1.25rem',
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <div style={{ width: 3, height: 18, background: '#ef7f1a', borderRadius: 2, flexShrink: 0 }} />
                <span style={{ color: '#fff', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Browse & Enquire
                </span>
              </div>
              <div style={{ padding: '0.5rem 0' }}>
                <Sidebar />
              </div>
            </aside>

            {/* ── PRODUCTS COLUMN ── */}
            <div>
              {!hasSubcats ? (
                <div style={{
                  background: '#fff', borderRadius: 14, padding: '4rem 2rem',
                  textAlign: 'center', border: '1px solid #e8e8e8',
                  boxShadow: '0 2px 12px rgba(0,0,0,.04)'
                }}>
                  <div style={{ fontSize: 48, marginBottom: 12 }}>🛡️</div>
                  <h3 style={{ fontWeight: 700, color: '#1a1a1a', marginBottom: 8 }}>Products coming soon</h3>
                  <p style={{ color: '#777', marginBottom: 20, fontSize: '0.9rem' }}>
                    We're adding products to this category. Contact us for availability.
                  </p>
                  <Link to="/contact" style={{
                    display: 'inline-block', background: '#ef7f1a', color: '#fff',
                    padding: '10px 28px', borderRadius: 50, fontWeight: 700,
                    fontSize: '0.85rem', textDecoration: 'none'
                  }}>
                    Get in Touch
                  </Link>
                </div>
              ) : (
                <>
                  {/* Results bar */}
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    marginBottom: '1.25rem', flexWrap: 'wrap', gap: 10
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 4, height: 22, background: '#ef7f1a', borderRadius: 2 }} />
                      <h2 style={{ fontWeight: 800, fontSize: '1.1rem', color: '#1a1a1a', margin: 0, textTransform: 'capitalize' }}>
                        {headingText}
                      </h2>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{
                        background: '#fff', border: '1px solid #ddd', borderRadius: 50,
                        padding: '3px 12px', fontSize: '0.75rem', color: '#666', fontWeight: 600
                      }}>
                        {totalVisible} product{totalVisible !== 1 ? 's' : ''}
                      </span>
                      {activeTab !== null && (
                        <button onClick={() => setActiveTab(null)} style={{
                          background: 'transparent', border: '1.5px solid #ef7f1a', color: '#ef7f1a',
                          padding: '3px 12px', borderRadius: 50, fontSize: '0.75rem',
                          fontWeight: 700, cursor: 'pointer'
                        }}>
                          ✕ Clear
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Grid */}
                  {visibleProducts.length === 0 ? (
                    <div style={{
                      background: '#fff', borderRadius: 14, padding: '3rem',
                      textAlign: 'center', border: '1px solid #e8e8e8', color: '#999'
                    }}>
                      No products in this subcategory yet.
                    </div>
                  ) : (
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                      gap: '1.25rem'
                    }}>
                      {visibleProducts.map(prod => (
                        <ProductCard
                          key={prod.slug}
                          prod={prod}
                          onClick={() => navigate(`/product/${prod.slug}`)}
                        />
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* Responsive grid override */}
      <style>{`
        @media (max-width: 768px) {
          .category-layout-grid { grid-template-columns: 1fr !important; }
        }
        .prodslider .swiper-pagination-bullet-active { background: #ef7f1a !important; }
        .prodslider .swiper-pagination-bullet { background: #ccc; }
      `}</style>

    </div>
  )
}

/* ── Filter tab ────────────────────────────────────────────────────────────── */
function FilterTab({ label, image, count, active, onClick }) {
  const [hovered, setHovered] = useState(false)
  const isActive = active || hovered
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        gap: 7,
        background: active ? '#ef7f1a' : hovered ? 'rgba(239,127,26,.1)' : 'transparent',
        color: active ? '#fff' : hovered ? '#ef7f1a' : '#bbb',
        border: 'none',
        borderBottom: active ? '3px solid #ef7f1a' : '3px solid transparent',
        padding: '14px 18px',
        fontSize: '0.8rem',
        fontWeight: 700,
        cursor: 'pointer',
        letterSpacing: '0.03em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        transition: 'all .18s',
      }}
    >
      {image && (
        <img src={image} alt=""
          style={{
            width: 24, height: 24, borderRadius: '50%',
            objectFit: 'contain', background: '#fff', padding: 2,
            opacity: active ? 1 : 0.7,
          }}
          onError={e => { e.target.style.display = 'none' }}
        />
      )}
      {label}
      <span style={{
        background: active ? 'rgba(255,255,255,.25)' : 'rgba(255,255,255,.08)',
        color: active ? '#fff' : '#888',
        borderRadius: 50, padding: '1px 7px', fontSize: '0.68rem', fontWeight: 700,
        marginLeft: 2,
      }}>
        {count}
      </span>
    </button>
  )
}

/* ── Product card ──────────────────────────────────────────────────────────── */
function ProductCard({ prod, onClick }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fff',
        borderRadius: 14,
        border: `1.5px solid ${hovered ? '#ef7f1a' : '#e8e8e8'}`,
        overflow: 'hidden',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        transition: 'border-color .2s, box-shadow .2s, transform .2s',
        boxShadow: hovered ? '0 8px 28px rgba(239,127,26,.16)' : '0 2px 8px rgba(0,0,0,.05)',
        transform: hovered ? 'translateY(-3px)' : 'none',
      }}
    >
      {/* Image */}
      <div style={{
        position: 'relative',
        background: '#f8f8f8',
        borderBottom: '1px solid #f0f0f0',
        minHeight: 170,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div className="swiper prodslider" data-prod={prod.slug}
          style={{ width: '100%', padding: '1rem 1rem 1.5rem' }}>
          <div className="swiper-wrapper">
            <div className="swiper-slide" style={{ textAlign: 'center' }}>
              <img
                src={prod.image}
                alt={prod.name}
                className="prod_img"
                style={{ maxHeight: 130, maxWidth: '100%', objectFit: 'contain', display: 'block', margin: '0 auto' }}
                onError={e => { e.target.src = 'https://placehold.co/200x130?text=Product' }}
              />
            </div>
          </div>
          <div className="swiper-pagination" />
        </div>

        {/* Action buttons */}
        <div
          style={{ position: 'absolute', top: 8, right: 8, display: 'flex', flexDirection: 'column', gap: 5 }}
          onClick={e => e.stopPropagation()}
        >
          {prod.videoUrl && (
            <a href={prod.videoUrl} target="_blank" rel="noreferrer" title="Watch Video"
              style={{
                width: 30, height: 30, borderRadius: 8, background: '#fff',
                border: '1px solid #e0e0e0', display: 'flex', alignItems: 'center',
                justifyContent: 'center', color: '#ef7f1a', fontSize: '0.9rem',
                textDecoration: 'none', boxShadow: '0 1px 4px rgba(0,0,0,.1)',
              }}>
              <i className="bi bi-play-btn-fill" />
            </a>
          )}
          {prod.pdfUrl && (
            <a href={prod.pdfUrl} target="_blank" rel="noreferrer" title="Download Datasheet"
              style={{
                width: 30, height: 30, borderRadius: 8, background: '#fff',
                border: '1px solid #e0e0e0', display: 'flex', alignItems: 'center',
                justifyContent: 'center', color: '#555', fontSize: '0.85rem',
                textDecoration: 'none', boxShadow: '0 1px 4px rgba(0,0,0,.1)',
              }}>
              <i className="bi bi-file-earmark-pdf" />
            </a>
          )}
        </div>

        {/* Subcategory tag */}
        {prod._subLabel && (
          <div style={{
            position: 'absolute', bottom: 6, left: 8,
            background: 'rgba(26,26,26,.75)', color: '#fff',
            fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.05em',
            textTransform: 'uppercase', borderRadius: 4, padding: '2px 7px',
            backdropFilter: 'blur(4px)',
          }}>
            {prod._subLabel}
          </div>
        )}
      </div>

      {/* Name */}
      <div style={{
        padding: '0.75rem 0.9rem 0.5rem',
        fontWeight: 700, fontSize: '0.83rem', color: '#1a1a1a',
        textAlign: 'center', lineHeight: 1.4, textTransform: 'capitalize',
        flex: 1,
      }}>
        {prod.name}
      </div>

      {/* CTA */}
      <div style={{
        background: hovered ? '#d96e10' : '#ef7f1a',
        color: '#fff', textAlign: 'center',
        padding: '8px 12px', fontSize: '0.75rem',
        fontWeight: 700, letterSpacing: '0.05em',
        textTransform: 'uppercase', transition: 'background .18s',
      }}>
        View Details →
      </div>
    </div>
  )
}