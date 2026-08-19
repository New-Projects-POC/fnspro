import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import CategoryPage from './pages/CategoryPage'
import ProductDetailPage from './pages/ProductDetailPage'
import ContactPage from './pages/ContactPage'
import AboutusPage from './pages/AboutusPage'
import ChannelPartnerPage from './pages/ChannelPartnerPage'
import TrainingPage from './pages/services/TrainingPage'
import FireProtectionPage from './pages/services/FireProtectionPage'
import WorkAtHeightPage from './pages/services/WorkAtHeightPage'
import ConsultingPage from './pages/services/ConsultingPage'
import ServicesPage from './pages/ServicesPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/product-category/:categorySlug" element={<CategoryPage />} />
        <Route path="/product/:productSlug" element={<ProductDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about-us" element={<AboutusPage />} />
        <Route path="/channel-partner" element={<ChannelPartnerPage />} />
        <Route path="/services/training" element={<TrainingPage />} />
        <Route path="/services/fire-protection" element={<FireProtectionPage />} />
        <Route path="/services/work-at-height" element={<WorkAtHeightPage />} />
        <Route path="/services/consulting" element={<ConsultingPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="*" element={
          <div className="page-content" style={{ padding:'6rem 2rem', textAlign:'center' }}>
            <h2>Page Not Found</h2>
            <a href="/" style={{ color:'#ef7f1a' }}>← Back to Home</a>
          </div>
        } />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
