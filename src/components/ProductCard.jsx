import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div className="col-md-6 col-xl-4 mt-0 mb-3">
      <div className="prod_box h-100 overflow-hidden">
        <div
          className="prod_box_inner h-100"
          onClick={() => navigate(`/product/${product.slug}`)}
          style={{ cursor: 'pointer' }}
        >
          {/* Image + overlay buttons */}
          <div className="prod_box_img_links position-relative">
            <img
              src={product.image}
              alt={product.name}
              className="prod_img"
              onError={e => { e.target.style.opacity = '0.3'; }}
            />

            {/* Video / PDF floating buttons */}
            <div
              className="d-flex flex-column gap-2 dwnld_vidbox position-absolute"
              onClick={e => e.stopPropagation()}
            >
              {product.videoUrl && (
                <a
                  href={product.videoUrl}
                  className="btn_dwnld vid d-inline-block rounded-1 px-2 py-1"
                  target="_blank"
                  rel="noreferrer"
                  title="Watch Video"
                >
                  <i className="bi bi-play-btn"></i>
                </a>
              )}
              {product.pdfUrl && (
                <a
                  href={product.pdfUrl}
                  className="btn_dwnld d-inline-block rounded-1 px-2 py-1"
                  target="_blank"
                  rel="noreferrer"
                  title="Download PDF"
                >
                  <i className="bi bi-download"></i>
                </a>
              )}
            </div>
          </div>

          {/* Product name */}
          <div className="prod_box_name mt-3 fw-bold h5 text-center capitalize-words">
            {product.name}
          </div>
        </div>
      </div>
    </div>
  );
}
