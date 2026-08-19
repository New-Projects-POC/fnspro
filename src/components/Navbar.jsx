import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { navCategories } from '../data/productsData'
import fnsproLogo from '../../assets/fnspro-logo.png'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [prodOpen, setProdOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const loc = useLocation()
  const navigate = useNavigate()

  const isActive = (path) => loc.pathname === path || loc.pathname.startsWith(path + '/')

  const closeMenu = () => {
    setMobileOpen(false)
    setProdOpen(false)
    setAboutOpen(false)
    setServicesOpen(false)
  }

  return (
    <>
      <style>{`
        #masthead {
          background: #1a2540;
          position: sticky;
          top: 0;
          z-index: 999;
          box-shadow: 0 2px 16px rgba(0,0,0,0.4);
        }
        .nav-wrapper {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 74px;
          padding: 0 28px;
          max-width: 1400px;
          margin: 0 auto;
        }

        /* ── LOGO ── */
        .nav-logo { display: flex; align-items: center; text-decoration: none; }
        .nav-logo img { height: 50px; }

        /* ── RIGHT BRAND MARK ── */
        .nav-right-brand {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          flex-shrink: 0;
        }
        .nav-right-brand .rb-name {
          font-family: 'Arial Black', sans-serif;
          font-size: 20px;
          font-weight: 900;
          color: #e85d1a;
          letter-spacing: 2px;
          line-height: 1;
        }
        .nav-right-brand .rb-name span { color: #fff; }
        .nav-right-brand .rb-sub {
          font-size: 9px;
          color: #7a90b0;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-top: 3px;
        }

        /* ── DESKTOP NAV ── */
        .hfe-nav-menu {
          list-style: none;
          display: flex;
          align-items: center;
          gap: 2px;
          margin: 0;
          padding: 0;
        }
        .hfe-nav-menu > li {
          position: relative;
        }
        .hfe-nav-menu > li > a, .hfe-nav-menu > li > .hfe-menu-btn {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 0 10px;
          height: 72px;
          color: #f7f3f3;
          font-size: 0.9rem;
          font-weight: 500;
          background: none;
          border: none;
          cursor: pointer;
          font-family: "Poppins", sans-serif;
          white-space: nowrap;
          transition: color .2s;
          line-height: 1.6em;
        }

        .hfe-menu-item,
        .hfe-menu-btn {
          color: #ffffff;
          text-decoration: none;
          font-size: 12.5px;
          font-weight: 700;
          letter-spacing: 0.9px;
          text-transform: uppercase;
          padding: 10px 16px;
          display: flex;
          align-items: center;
          gap: 6px;
          border-radius: 0;
          background: none;
          border: none;
          border-bottom: 2px solid transparent;
          cursor: pointer;
          transition: color 0.2s, border-color 0.2s;
          white-space: nowrap;
          font-family: inherit;
          line-height: 1;
          height: 74px;
        }
        .hfe-menu-item:hover,
        .hfe-menu-btn:hover,
        .hfe-nav-menu > li:hover > .hfe-menu-btn {
          color: #e85d1a;
          border-bottom-color: #e85d1a;
          background: none;
        }
        .hfe-nav-menu > li.current > .hfe-menu-item {
          color: #e85d1a;
          border-bottom-color: #e85d1a;
        }
        .hfe-menu-btn i {
          font-size: 10px !important;
          color: inherit;
          transition: transform 0.2s;
        }
        .hfe-nav-menu > li:hover .hfe-menu-btn i { transform: rotate(180deg); }

        /* ── DROPDOWN ── */
        .sub-menu {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          background: #ffffff;
          border-top: 3px solid #e85d1a;
          border-radius: 0 0 6px 6px;
          min-width: 230px;
          padding: 8px 0;
          z-index: 200;
          box-shadow: 0 8px 30px rgba(0,0,0,0.18);
          list-style: none;
          margin: 0;
        }
        .hfe-nav-menu > li:hover .sub-menu { display: block; }

        .sub-menu li a {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          color: #2a3550;
          font-size: 13px;
          font-weight: 500;
          text-decoration: none;
          transition: background 0.15s, color 0.15s, padding-left 0.15s;
          white-space: nowrap;
          border-left: 3px solid transparent;
        }
        .sub-menu li a::before {
          content: '›';
          color: #e85d1a;
          font-size: 16px;
          font-weight: 700;
          opacity: 0;
          transition: opacity 0.15s;
        }
        .sub-menu li a:hover {
          background: #fff5f0;
          color: #e85d1a;
          padding-left: 24px;
          border-left-color: #e85d1a;
        }
        .sub-menu li a:hover::before { opacity: 1; }
        .sub-menu li:not(:last-child) { border-bottom: 1px solid #f0f0f0; }
        .products-mega { min-width: 220px; }

        /* ── HAMBURGER ── */
        .nav-hamburger {
          display: none;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          cursor: pointer;
          padding: 6px;
          z-index: 1002;
          flex-shrink: 0;
        }

        /* ── MOBILE OVERLAY ── */
        .mobile-nav-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.6);
          z-index: 1000;
        }
        .mobile-nav-overlay.open { display: block; }

        /* ── MOBILE DRAWER ── */
        .mobile-nav-drawer {
          position: fixed;
          top: 0;
          right: -300px;
          width: 285px;
          max-width: 85vw;
          height: 100vh;
          background: #1a2540;
          z-index: 1001;
          overflow-y: auto;
          transition: right 0.3s ease;
          padding: 0 0 40px;
          box-shadow: -4px 0 20px rgba(0,0,0,0.5);
          visibility: hidden;
        }
        .mobile-nav-drawer.open {
          right: 0;
          visibility: visible;
        }

        .mobile-nav-close {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          width: 100%;
          padding: 14px 16px;
          background: none;
          border: none;
          cursor: pointer;
        }

        .mobile-nav-logo { height: 40px; margin: 0 0 8px 16px; display: block; }

        .mobile-nav-list {
          list-style: none;
          margin: 10px 0 0;
          padding: 0;
          border-top: 1px solid rgba(255,255,255,0.10);
        }
        .mobile-nav-list > li {
          border-bottom: 1px solid rgba(255,255,255,0.07);
        }
        .mobile-nav-list > li > a,
        .mobile-nav-list > li > button {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 14px 20px;
          color: #ffffff;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          text-decoration: none;
          background: none;
          border: none;
          cursor: pointer;
          font-family: inherit;
          transition: color 0.2s, background 0.2s;
          box-sizing: border-box;
        }
        .mobile-nav-list > li > a:hover,
        .mobile-nav-list > li > button:hover {
          color: #e85d1a;
          background: rgba(232,93,26,0.08);
        }

        .mobile-acc-row {
          display: flex;
          align-items: stretch;
          justify-content: space-between;
          width: 100%;
          box-sizing: border-box;
          border-bottom: 1px solid rgba(255,255,255,0.07);
          text-align: left;
          direction: ltr;
        }
        .mobile-nav-list > li:has(.mobile-acc-row) {
          border-bottom: none;
        }
        .mobile-acc-link {
          flex: 1 1 auto;
          display: flex;
          align-items: center;
          padding: 14px 4px 14px 20px;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.2s;
          box-sizing: border-box;
          text-align: left;
          direction: ltr;
        }
        .mobile-nav-list .mobile-acc-link,
        .mobile-nav-list .mobile-acc-link:visited,
        .mobile-nav-list .mobile-acc-link:link {
          color: #ffffff !important;
        }
        .mobile-nav-list .mobile-acc-link:hover { color: #e85d1a !important; }
        .mobile-acc-toggle {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 14px 20px;
          background: none;
          border: none;
          cursor: pointer;
          color: #ffffff;
          font-size: 13px;
          transition: color 0.2s;
          flex-shrink: 0;
          min-width: 44px;
        }
        .mobile-acc-toggle:hover { color: #e85d1a; }

        .mobile-nav-sub {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 8px;
          padding: 11px 20px 11px 30px;
          color: #a0b8d0;
          font-size: 13px;
          text-decoration: none;
          text-align: left;
          direction: ltr;
          border-top: 1px solid rgba(255,255,255,0.04);
          transition: color 0.15s, background 0.15s;
          box-sizing: border-box;
        }
        .mobile-nav-sub::before {
          content: '›';
          color: #e85d1a;
          font-size: 16px;
          font-weight: 700;
        }
        .mobile-nav-sub:hover {
          color: #fff;
          background: rgba(232,93,26,0.10);
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .hfe-nav-menu { display: none; }
          .nav-right-brand { display: none; }
          .nav-hamburger { display: flex; }
          .nav-wrapper { padding: 0 16px; }
        }
      `}</style>

      <header id="masthead">
        <div className="nav-wrapper">

          {/* Logo */}
          <Link to="/" className="nav-logo">
            <img src={fnsproLogo} alt="FNSPRO" />
          </Link>

          {/* Desktop Nav */}
          <ul className="hfe-nav-menu">

            {/* Home */}
            <li className={loc.pathname === '/' ? 'current' : ''}>
              <Link to="/" className="hfe-menu-item">Home</Link>
            </li>

            {/* About Us */}
            <li className={isActive('/about-us') || isActive('/channel-partner') ? 'current' : ''}>
              <button className="hfe-menu-btn" onClick={() => navigate('/about-us')}>
                About Us <i className="fa fa-angle-down"></i>
              </button>
              <ul className="sub-menu">
                <li><Link to="/about-us">About Us</Link></li>
                <li><Link to="/channel-partner">Channel Partner</Link></li>
              </ul>
            </li>

            {/* Products */}
            <li className={isActive('/products') || isActive('/product-category') || isActive('/product') ? 'current' : ''}>
              <button className="hfe-menu-btn" onClick={() => navigate('/products')}>
                Products <i className="fa fa-angle-down"></i>
              </button>
              <ul className="sub-menu products-mega">
                {navCategories.map(cat => (
                  <li key={cat.slug}>
                    <Link to={`/product-category/${cat.slug}`}>{cat.label}</Link>
                  </li>
                ))}
              </ul>
            </li>

            {/* Services */}
            <li className={isActive('/services') ? 'current' : ''}>
              <button className="hfe-menu-btn" onClick={() => navigate('/services')}>
                Services <i className="fa fa-angle-down"></i>
              </button>
              <ul className="sub-menu">
                <li><Link to="/services/training">Training</Link></li>
                <li><Link to="/services/fire-protection">Fire Protection</Link></li>
                <li><Link to="/services/work-at-height">Work at Height</Link></li>
                <li><Link to="/services/consulting">Consulting</Link></li>
              </ul>
            </li>

            {/* Contact */}
            <li className={isActive('/contact') ? 'current' : ''}>
              <Link to="/contact" className="hfe-menu-item">Contact Us</Link>
            </li>

          </ul>

          {/* Hamburger */}
          <button
            className="nav-hamburger"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            type="button"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="26" height="20" viewBox="0 0 26 20">
              <rect y="0" width="26" height="2.5" rx="1.25" fill="#ffffff"/>
              <rect y="8.75" width="20" height="2.5" rx="1.25" fill="#ffffff"/>
              <rect y="17.5" width="26" height="2.5" rx="1.25" fill="#ffffff"/>
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div className={`mobile-nav-overlay ${mobileOpen ? 'open' : ''}`} onClick={closeMenu} />

      {/* Mobile drawer */}
      <div className={`mobile-nav-drawer ${mobileOpen ? 'open' : ''}`}>
        <button className="mobile-nav-close" onClick={closeMenu} aria-label="Close menu" type="button">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <Link to="/" onClick={closeMenu}>
          <img src={fnsproLogo} alt="FNSPRO" className="mobile-nav-logo" />
        </Link>

        <ul className="mobile-nav-list">

          {/* Home */}
          <li>
            <Link to="/" onClick={closeMenu}>Home</Link>
          </li>

          {/* About Us accordion */}
          <li>
            <div className="mobile-acc-row">
              <Link to="/about-us" className="mobile-acc-link" onClick={closeMenu}>About Us</Link>
              <button className="mobile-acc-toggle" onClick={() => setAboutOpen(!aboutOpen)} type="button">
                <i className={`fa fa-angle-${aboutOpen ? 'up' : 'down'}`}></i>
              </button>
            </div>
            {aboutOpen && <>
              <Link to="/about-us" className="mobile-nav-sub" onClick={closeMenu}>About Us</Link>
              <Link to="/channel-partner" className="mobile-nav-sub" onClick={closeMenu}>Channel Partner</Link>
            </>}
          </li>

          {/* Products accordion */}
          <li>
            <div className="mobile-acc-row">
              <Link to="/products" className="mobile-acc-link" onClick={closeMenu}>Products</Link>
              <button className="mobile-acc-toggle" onClick={() => setProdOpen(!prodOpen)} type="button">
                <i className={`fa fa-angle-${prodOpen ? 'up' : 'down'}`}></i>
              </button>
            </div>
            {prodOpen && navCategories.map(cat => (
              <Link
                key={cat.slug}
                to={`/product-category/${cat.slug}`}
                className="mobile-nav-sub"
                onClick={closeMenu}
              >
                {cat.label}
              </Link>
            ))}
          </li>

          {/* Services accordion */}
          <li>
            <div className="mobile-acc-row">
              <Link to="/services" className="mobile-acc-link" onClick={closeMenu}>Services</Link>
              <button className="mobile-acc-toggle" onClick={() => setServicesOpen(!servicesOpen)} type="button">
                <i className={`fa fa-angle-${servicesOpen ? 'up' : 'down'}`}></i>
              </button>
            </div>
            {servicesOpen && <>
              <Link to="/services/training" className="mobile-nav-sub" onClick={closeMenu}>Training</Link>
              <Link to="/services/fire-protection" className="mobile-nav-sub" onClick={closeMenu}>Fire Protection</Link>
              <Link to="/services/work-at-height" className="mobile-nav-sub" onClick={closeMenu}>Work at Height</Link>
              <Link to="/services/consulting" className="mobile-nav-sub" onClick={closeMenu}>Consulting</Link>
            </>}
          </li>

          {/* Contact */}
          <li>
            <Link to="/contact" onClick={closeMenu}>Contact Us</Link>
          </li>

        </ul>
      </div>
    </>
  )
}