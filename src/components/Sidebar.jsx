import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { navCategories } from '../data/productsData'

export default function Sidebar() {
  const { categorySlug } = useParams()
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
              <li key={cat.slug} className={cat.slug === categorySlug ? 'active' : ''}>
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
