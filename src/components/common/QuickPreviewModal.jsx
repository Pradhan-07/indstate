import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  X, ChevronLeft, ChevronRight, MapPin,
  ShieldCheck, Heart, ArrowRight
} from 'lucide-react';
import { useProperty } from '../../context/PropertyContext';
import { formatIndianPrice, formatIndianNumber } from '../../utils/currencyFormatter';

export default function QuickPreviewModal() {
  const { quickPreviewProperty, setQuickPreviewProperty, isFavorite, toggleFavorite } = useProperty();
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  if (!quickPreviewProperty) return null;

  const prop = quickPreviewProperty;
  const isFav = isFavorite(prop.id);
  const images = prop.images || [];

  const nextImg = () => {
    if (images.length > 0) {
      setCurrentImgIndex((currentImgIndex + 1) % images.length);
    }
  };

  const prevImg = () => {
    if (images.length > 0) {
      setCurrentImgIndex((currentImgIndex - 1 + images.length) % images.length);
    }
  };

  return (
    <div className="modal-overlay" onClick={() => setQuickPreviewProperty(null)}>
      <div
        className="modal-content quick-preview-modal-box"
        onClick={e => e.stopPropagation()}
        style={{ maxWidth: '820px', padding: 0, overflow: 'hidden', position: 'relative' }}
      >
        <button
          onClick={() => setQuickPreviewProperty(null)}
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'var(--white)',
            color: 'var(--navy)',
            width: '36px',
            height: '36px',
            borderRadius: 'var(--radius-sm)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 20,
            border: '1px solid var(--border-color)',
            boxShadow: 'var(--shadow-sm)'
          }}
          aria-label="Close Preview"
        >
          <X size={18} />
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))' }}>
          {/* Left: Image Slider */}
          <div style={{ position: 'relative', height: 'clamp(220px, 40vw, 360px)', background: 'var(--navy)' }}>
            <img
              src={images[currentImgIndex] || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'}
              alt={prop.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            {images.length > 1 && (
              <>
                <button
                  onClick={prevImg}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '12px',
                    transform: 'translateY(-50%)',
                    background: 'var(--navy)',
                    color: 'var(--white)',
                    border: '1px solid var(--border-brass)',
                    borderRadius: 'var(--radius-sm)',
                    width: '32px',
                    height: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={nextImg}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    right: '12px',
                    transform: 'translateY(-50%)',
                    background: 'var(--navy)',
                    color: 'var(--white)',
                    border: '1px solid var(--border-brass)',
                    borderRadius: 'var(--radius-sm)',
                    width: '32px',
                    height: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <ChevronRight size={18} />
                </button>
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'var(--navy)',
                    color: 'var(--white)',
                    fontSize: '11px',
                    padding: '3px 10px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-brass)'
                  }}
                >
                  {currentImgIndex + 1} / {images.length}
                </div>
              </>
            )}
          </div>

          {/* Right: Quick Details */}
          <div style={{ padding: '26px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
              <span className="badge badge-featured">
                {prop.purpose === 'Buy' ? 'For Sale' : prop.purpose}
              </span>
              {prop.isReraVerified && (
                <span className="badge badge-rera">
                  <ShieldCheck size={12} color="var(--brass)" />
                  <span>RERA Verified</span>
                </span>
              )}
            </div>

            <h3 style={{ fontSize: '21px', marginBottom: '8px', color: 'var(--navy)' }}>{prop.title}</h3>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '13px', marginBottom: '16px' }}>
              <MapPin size={15} color="var(--navy)" />
              <span>{prop.address || `${prop.locality}, ${prop.city}, ${prop.state}`}</span>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <span style={{ fontSize: '26px', fontWeight: 600, color: 'var(--brass)', fontFamily: 'var(--font-display)' }}>
                {formatIndianPrice(prop.price, prop.purpose === 'Rent')}
              </span>
              {prop.pricePerSqFt && (
                <span style={{ fontSize: '13px', color: 'var(--text-muted)', marginLeft: '10px' }}>
                  (₹{formatIndianNumber(prop.pricePerSqFt)} / sq.ft.)
                </span>
              )}
            </div>

            {/* Indian Real Estate Key Specs */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '12px',
                background: 'var(--bg-tint-subtle)',
                border: '1px solid var(--border-color)',
                padding: '14px',
                borderRadius: 'var(--radius-md)',
                marginBottom: '18px',
                fontSize: '13px'
              }}
            >
              <div>
                <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '11px', fontWeight: 600 }}>Configuration</span>
                <strong style={{ color: 'var(--navy)' }}>{prop.bhk} BHK Apartment</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '11px', fontWeight: 600 }}>RERA Carpet Area</span>
                <strong style={{ color: 'var(--navy)' }}>{formatIndianNumber(prop.carpetArea)} sq.ft.</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '11px', fontWeight: 600 }}>Possession</span>
                <strong style={{ color: 'var(--navy)' }}>{prop.possessionStatus}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '11px', fontWeight: 600 }}>Vastu Facing</span>
                <strong style={{ color: 'var(--navy)' }}>{prop.facing || 'East Facing'}</strong>
              </div>
            </div>

            {prop.reraNumber && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                <ShieldCheck size={14} color="var(--navy)" />
                <span><strong>RERA ID:</strong> {prop.reraNumber}</span>
              </div>
            )}

            <div style={{ display: 'flex', gap: '10px', marginTop: 'auto' }}>
              <button
                onClick={() => toggleFavorite(prop.id)}
                className={`btn btn-outline ${isFav ? 'btn-primary' : ''}`}
                style={{ padding: '10px 14px' }}
                title="Save Property"
              >
                <Heart size={18} fill={isFav ? 'var(--brass)' : 'none'} color={isFav ? 'var(--brass)' : 'var(--navy)'} />
              </button>

              <Link
                to={`/property/${prop.id}`}
                onClick={() => setQuickPreviewProperty(null)}
                className="btn btn-primary"
                style={{ flexGrow: 1 }}
              >
                <span>View Full Details & Floor Plans</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
        <style>{`
          @media (max-width: 640px) {
            .quick-preview-modal-box {
              max-height: 90dvh !important;
              overflow-y: auto !important;
              -webkit-overflow-scrolling: touch !important;
            }
          }
        `}</style>
      </div>
    </div>
  );
}
