import React, { useEffect, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { allProducts, categoryPages, navCategories } from '../data/productsData'
import Sidebar from '../components/Sidebar'

function getRelated(product, limit = 10) {
  return Object.values(allProducts)
    .filter(p => p.subcategory === product.subcategory && p.slug !== product.slug)
    .slice(0, limit)
}

export default function ProductDetailPage() {
  const { productSlug } = useParams()
  const navigate = useNavigate()
  const product = allProducts[productSlug]
  const relSwiperRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (relSwiperRef.current) {
      try { relSwiperRef.current.destroy(true, true) } catch (e) {}
    }
    setTimeout(() => {
      const el = document.querySelector('.related-swiper')
      if (el && window.Swiper) {
        relSwiperRef.current = new window.Swiper(el, {
          loop: true,
          slidesPerView: 2,
          spaceBetween: 16,
          autoplay: { delay: 3000, disableOnInteraction: false },
          pagination: { el: el.querySelector('.swiper-pagination'), clickable: true },
          breakpoints: {
            576: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            992: { slidesPerView: 5 },
          },
        })
      }
    }, 200)
    return () => {
      if (relSwiperRef.current) {
        try { relSwiperRef.current.destroy(true, true) } catch (e) {}
      }
    }
  }, [productSlug])

  if (!product) {
    return (
      <div className="page-content" style={{ padding: '6rem 2rem', textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔍</div>
        <h2>Product Not Found</h2>
        <Link to="/products" style={{ color: '#ef7f1a' }}>← Browse All Products</Link>
      </div>
    )
  }

  const catSlug = product.categorySlug || 'body-protection'
  const catData = categoryPages[catSlug]
  const bannerImg =
    catData?.bannerImage ||
    'https://suresafety.com/wp-content/uploads/2025/12/Body-Protection-Banner.webp'
  const related = getRelated(product)

  return (
    <div className="page-content">

      {/* ── BANNER ────────────────────────────────────────────────────────── */}
      <div
        className="banner d-flex justify-content-center align-items-center px-3"
        style={{ backgroundImage: `url('${bannerImg}')` }}
      >
        <div>
          <div className="rounded-5 bg-white w-auto px-3 py-1">
            <nav style={{ '--bs-breadcrumb-divider': "'>'" }} aria-label="breadcrumb">
              <ol className="breadcrumb mb-0 m-0 p-0 w-100 justify-content-center text-center">
                <li className="breadcrumb-item mb-0">
                  <Link className="text-dark fw-semibold" to="/products" style={{ fontSize: '0.82rem' }}>
                    Products
                  </Link>
                </li>
                <li className="breadcrumb-item mb-0 text-dark fw-semibold" style={{ fontSize: '0.82rem' }}>
                  <Link className="text-dark fw-semibold" to={`/product-category/${catSlug}`}>
                    {product.category}
                  </Link>
                </li>
                <li
                  className="breadcrumb-item mb-0 active text-dark fw-semibold"
                  aria-current="page"
                  style={{ fontSize: '0.82rem' }}
                >
                  {product.name}
                </li>
              </ol>
            </nav>
          </div>
          <div className="h1 mt-3 text-center product-category-title">{product.category}</div>
        </div>
      </div>

      {/* ── SUBCATEGORY TABS (with images, matching the category page) ────── */}
      {/* {catData?.subcategories?.length > 0 && (
        <div className="sub_cat position-relative py-5 py-md-0">
          <div className="container">
            <div className="row">
              <div className="col-md-3 col-xl-2 py-md-4 pb-3">
                <div className="h5 text-white lh-base">
                  Please Select a Category of {product.category}
                </div>
              </div>
              <div className="col-md-9 col-xl-10 py-md-4">
                <ul className="row nav nav-tabs subcat_btn border-0 row-gap-3" role="tablist">
                  {catData.subcategories.map((sub, idx) => {
                    const isActive = sub.label === product.subcategory
                    return (
                      <li key={sub.id} className="col-sm-6 col-md-3 nav-item" role="presentation"> */}
                        {/*
                          Clicking a subcategory tab navigates to the category page.
                          We encode the subcategory index in the URL hash so CategoryPage
                          can read it and pre-select that tab.
                        */}
                        {/* <Link
                          to={`/product-category/${catSlug}#sub-${idx}`}
                          className={`nav-link px-lg-4 p-3 w-100 rounded-3 d-flex align-items-center gap-2 text-decoration-none${isActive ? ' active' : ''}`}
                        > */}
                          {/* Subcategory image circle */}
                          {/* <div className="rounded_full subcat_btnimgbox bg-white">
                            <img
                              src={sub.image}
                              alt=""
                              onError={e => { e.target.style.opacity = '0.3' }}
                            />
                          </div>
                          <div className="h5 subcat_btntxt fw-semibold capitalize-words">
                            {sub.label}
                          </div>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )} */}
      

      {/* ── PRODUCT DETAIL ────────────────────────────────────────────────── */}
      <div className="prod_sec py-5">
        <div className="container">
          <div className="row">

            {/* Sidebar */}
            <div className="col-md-4 col-xl-3">
              <SidebarHighlight catSlug={catSlug} />
            </div>

            {/* Main content */}
            <div className="col-md-8 col-xl-9">

              {/* Subcategory heading + Back button */}
              <div className="position-relative mb-4">
                <h4 className="bg-black text-white prodlist_head p-3 fw-bold akrobat-bold d-inline-block">
                  {product.subcategory}
                </h4>
                <div className="backbtnafter">
                  <Link
                    to={`/product-category/${catSlug}`}
                    style={{
                      color: '#fff', fontSize: '0.88rem', fontWeight: 600,
                      padding: '6px 16px', background: '#333', borderRadius: 4,
                      display: 'inline-flex', alignItems: 'center', gap: 6,
                    }}
                  >
                    <i className="fas fa-arrow-left"></i> Back to {product.category}
                  </Link>
                </div>
              </div>

              {/* Product image + info */}
              <div className="row g-4 align-items-start mb-5">

                {/* Left – image */}
                <div className="col-lg-6">
                  <div className="wc-zoom-wrapper">
                    <img
                      className="main-product-img"
                      src={product.image}
                      alt={product.name}
                      onError={e => {
                        e.target.src = 'https://placehold.co/400x400?text=Product+Image'
                      }}
                    />
                  </div>
                </div>

                {/* Right – details */}
                <div className="col-lg-6 description">
                  <h1
                    style={{
                      fontFamily: "'Akrobat Bold', sans-serif",
                      fontSize: '2rem', fontWeight: 700,
                      textTransform: 'uppercase', marginBottom: '1rem', lineHeight: 1.2,
                    }}
                  >
                    {product.name}
                  </h1>

                  <p style={{ color: '#555', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                    High-quality <strong>{product.name}</strong> from Suresafety's{' '}
                    <strong>Saviour</strong> brand — engineered to meet international safety
                    standards and provide reliable protection in demanding work environments.
                  </p>

                  {/* Action buttons */}
                  <div className="d-flex flex-wrap gap-2 mb-4">
                    {product.pdfUrl && (
                      <a
                        href={product.pdfUrl}
                        style={{
                          background: '#222', color: '#fff', border: 'none',
                          padding: '10px 20px', borderRadius: 6, fontWeight: 600,
                          fontSize: '0.88rem', textDecoration: 'none',
                          display: 'inline-flex', alignItems: 'center', gap: 6,
                        }}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <i className="bi bi-download"></i> Download Datasheet
                      </a>
                    )}
                    {product.videoUrl && (
                      <a
                        href={product.videoUrl}
                        style={{
                          background: '#000', color: '#fff', border: 'none',
                          padding: '10px 20px', borderRadius: 6, fontWeight: 600,
                          fontSize: '0.88rem', textDecoration: 'none',
                          display: 'inline-flex', alignItems: 'center', gap: 6,
                        }}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <i className="bi bi-play-btn-fill"></i> Watch Video
                      </a>
                    )}
                    <Link
                      to="/contact"
                      style={{
                        background: '#ef7f1a', color: '#fff',
                        padding: '10px 20px', borderRadius: 6, fontWeight: 600,
                        fontSize: '0.88rem', textDecoration: 'none',
                        display: 'inline-flex', alignItems: 'center', gap: 6,
                      }}
                    >
                      <i className="bi bi-envelope"></i> Enquire Now
                    </Link>
                  </div>

                  {/* Meta table */}
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                    <tbody>
                      {[
                        ['Brand', 'Saviour by Suresafety', false],
                        ['Category', product.category, 'link'],
                        ['Type', product.subcategory, false],
                        ['Availability', '✓ In Stock', 'green'],
                      ].map(([key, val, extra]) => (
                        <tr key={key} style={{ borderBottom: '1px solid #eee' }}>
                          <td
                            style={{
                              padding: '8px 12px', fontWeight: 600,
                              background: '#f9f9f9', width: '40%', color: '#555',
                            }}
                          >
                            {key}
                          </td>
                          <td
                            style={{
                              padding: '8px 12px',
                              color: extra === 'green' ? '#16a34a' : '#111',
                              fontWeight: extra === 'green' ? 700 : 400,
                            }}
                          >
                            {extra === 'link' ? (
                              <Link to={`/product-category/${catSlug}`} style={{ color: '#ef7f1a' }}>
                                {val}
                              </Link>
                            ) : val}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* ── YOU MAY ALSO LIKE ──────────────────────────────────────── */}
              {related.length > 0 && (
                <div className="you-may-also-like mt-4 mb-4">
                  <h3
                    style={{
                      fontWeight: 700, marginBottom: '1.2rem', fontSize: '1.4rem',
                      fontFamily: "'Akrobat Bold', sans-serif",
                    }}
                  >
                    You May Also Like
                  </h3>
                  <div className="swiper related-swiper pb-5">
                    <div className="swiper-wrapper">
                      {related.map(prod => (
                        <div
                          key={prod.slug}
                          className="swiper-slide"
                          style={{ cursor: 'pointer' }}
                          onClick={() => navigate(`/product/${prod.slug}`)}
                        >
                          <a onClick={e => e.preventDefault()} style={{ display: 'block' }}>
                            <img
                              src={prod.image}
                              alt={prod.name}
                              style={{
                                width: '100%', height: 120, objectFit: 'contain',
                                background: '#fff', padding: '0.5rem',
                              }}
                              onError={e => {
                                e.target.src = 'https://placehold.co/200x120?text=Product'
                              }}
                            />
                            <h5 style={{ textTransform: 'capitalize', fontSize: '0.8rem', marginBottom: 0 }}>
                              {prod.name}
                            </h5>
                          </a>
                        </div>
                      ))}
                    </div>
                    <div className="swiper-pagination" style={{ bottom: 0 }}></div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

/* Sidebar that highlights the current category */
function SidebarHighlight({ catSlug }) {
  return (
    <>
      <label htmlFor="sidebar-toggle" className="sidebar-toggle-btn">☰ Categories</label>
      <input type="checkbox" id="sidebar-toggle" hidden />
      <div className="sidebar rounded-2">
        <h4 className="bg-black text-white prodlist_head p-3 fw-bold mb-4 akrobat-bold">
          Our Core Products
        </h4>
        <div className="p-4 pt-0">
          <ul className="sidebarlist p-0 m-0 d-flex gap-2 flex-column">
            {navCategories.map(cat => (
              <li key={cat.slug} className={cat.slug === catSlug ? 'active' : ''}>
                <Link to={`/product-category/${cat.slug}`}>
                  <i className="fas fa-chevron-right"></i>
                  <span className="capitalize-words">{cat.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
