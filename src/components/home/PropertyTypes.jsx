import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ScrollReveal from '../common/ScrollReveal';

export function PropertyTypeCard({ type, innerRef, cardWidth = 360, cardHeight = 270 }) {
  return (
    <div
      ref={innerRef}
      className="property-type-card"
      style={{
        width: `${cardWidth}px`,
        height: `${cardHeight}px`,
        borderRadius: 'var(--radius-lg)',
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--navy)',
        flexShrink: 0,
        boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-color)',
        userSelect: 'none',
        transition: 'border-color 0.22s ease, box-shadow 0.22s ease',
      }}
    >
      <Link
        to={type.url}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          position: 'relative',
          textDecoration: 'none',
        }}
      >
        <img
          src={type.image}
          alt={type.name}
          loading="lazy"
          className="property-type-img"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            display: 'block',
            transition: 'transform 0.4s var(--ease-smooth)'
          }}
        />

        {/* Full-Card Soft Translucent Navy Gradient Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, color-mix(in srgb, var(--navy) 4%, transparent) 0%, color-mix(in srgb, var(--navy) 14%, transparent) 52%, color-mix(in srgb, var(--navy) 78%, transparent) 100%)',
            pointerEvents: 'none'
          }}
        />

        {/* Caption Over Gradient */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '16px 18px',
            pointerEvents: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <span
            style={{
              color: 'var(--white)',
              fontFamily: 'var(--font-display)',
              fontSize: '17px',
              fontWeight: 600,
              lineHeight: 1.3,
            }}
          >
            {type.name}
          </span>
          <span
            style={{
              width: '18px',
              height: '2px',
              background: 'var(--brass)',
              flexShrink: 0
            }}
          />
        </div>
      </Link>
    </div>
  );
}

export default function PropertyTypes() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const cardsRef = useRef([]);
  const scrollPosRef = useRef(0);
  const isPausedRef = useRef(false);
  const animFrameRef = useRef(null);

  const types = [
    {
      id: 'apartments',
      name: 'Apartments & Flats',
      url: '/properties?type=Apartment',
      image: '/categories/apartments.jpg'
    },
    {
      id: 'villas',
      name: 'Luxury Independent Villas',
      url: '/properties?type=Independent+Villa',
      image: '/categories/villas.jpg'
    },
    {
      id: 'penthouses',
      name: 'Sky Penthouses',
      url: '/properties?type=Penthouse',
      image: '/categories/penthouses.jpg'
    },
    {
      id: 'builder-floors',
      name: 'Builder Floors',
      url: '/properties?type=Builder+Floor',
      image: '/categories/builder_floors.jpg'
    },
    {
      id: 'commercial',
      name: 'Commercial Offices',
      url: '/properties?type=Commercial+Office',
      image: '/categories/commercial.jpg'
    },
    {
      id: 'farm-plots',
      name: 'Residential & Farm Plots',
      url: '/properties?type=Residential+Plot',
      image: '/categories/farm_plots.jpg'
    },
    {
      id: 'pg-coliving',
      name: 'PG & Co-Living Suites',
      url: '/properties?type=PG+/+Shared+Living',
      image: '/categories/pg_coliving.jpg'
    }
  ];

  const [dim, setDim] = useState(() => {
    if (typeof window !== 'undefined') {
      const w = window.innerWidth;
      if (w <= 480) return { width: Math.min(275, Math.floor(w * 0.72)), height: 210, gap: 16, paddingLeft: 20 };
      if (w <= 768) return { width: 290, height: 225, gap: 18, paddingLeft: 24 };
      if (w <= 1024) return { width: 320, height: 245, gap: 22, paddingLeft: 32 };
    }
    return { width: 360, height: 270, gap: 24, paddingLeft: 48 };
  });

  const CARD_WIDTH = dim.width;
  const CARD_GAP = dim.gap;
  const CARD_HEIGHT = dim.height;
  const PADDING_LEFT = dim.paddingLeft;
  const SINGLE_SET_WIDTH = types.length * (CARD_WIDTH + CARD_GAP);

  const carouselItems = [
    ...types.map(t => ({ ...t, setKey: 's1' })),
    ...types.map(t => ({ ...t, setKey: 's2' })),
    ...types.map(t => ({ ...t, setKey: 's3' })),
    ...types.map(t => ({ ...t, setKey: 's4' }))
  ];

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w <= 480) {
        setDim({ width: Math.min(275, Math.floor(w * 0.72)), height: 210, gap: 16, paddingLeft: 20 });
      } else if (w <= 768) {
        setDim({ width: 290, height: 225, gap: 18, paddingLeft: 24 });
      } else if (w <= 1024) {
        setDim({ width: 320, height: 245, gap: 22, paddingLeft: 32 });
      } else {
        setDim({ width: 360, height: 270, gap: 24, paddingLeft: 48 });
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    let lastTime = performance.now();
    const SPEED_PPS = 48;

    const updateMarquee = (currentTime) => {
      const dt = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      if (!isPausedRef.current) {
        if (dt > 0 && dt < 0.1) {
          scrollPosRef.current += SPEED_PPS * dt;
          if (scrollPosRef.current >= SINGLE_SET_WIDTH) {
            scrollPosRef.current -= SINGLE_SET_WIDTH;
          }
        }
      }

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(-${scrollPosRef.current}px, 0, 0)`;
      }

      animFrameRef.current = requestAnimationFrame(updateMarquee);
    };

    animFrameRef.current = requestAnimationFrame(updateMarquee);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [SINGLE_SET_WIDTH]);

  const handleManualScroll = (direction) => {
    const delta = (CARD_WIDTH + CARD_GAP) * direction;
    let newPos = scrollPosRef.current + delta;
    if (newPos < 0) newPos += SINGLE_SET_WIDTH;
    if (newPos >= SINGLE_SET_WIDTH) newPos -= SINGLE_SET_WIDTH;
    scrollPosRef.current = newPos;
  };

  return (
    <section style={{ padding: '76px 0 96px', background: 'var(--bg-tint-subtle)', overflow: 'hidden' }}>
      <div className="container" style={{ position: 'relative' }}>
        <ScrollReveal y={14} duration={0.5}>
          <div className="section-header" style={{ marginBottom: '32px' }}>
            <h2 className="section-title">Discover By Property Type</h2>
            <p className="section-subtitle">
              Find the right format of residential and commercial real estate tailored to your lifestyle and budget.
            </p>
          </div>
        </ScrollReveal>

        <div
          className="property-types-nav-btns"
          style={{
            position: 'absolute',
            right: '20px',
            top: '20px',
            display: 'flex',
            gap: '8px',
            zIndex: 10
          }}
        >
          <button
            onClick={() => handleManualScroll(-1)}
            aria-label="Previous Category"
            className="btn btn-outline"
            style={{
              width: '40px',
              height: '40px',
              padding: 0,
              borderRadius: 'var(--radius-md)'
            }}
          >
            <ChevronLeft size={19} color="var(--navy)" />
          </button>
          <button
            onClick={() => handleManualScroll(1)}
            aria-label="Next Category"
            className="btn btn-outline"
            style={{
              width: '40px',
              height: '40px',
              padding: 0,
              borderRadius: 'var(--radius-md)'
            }}
          >
            <ChevronRight size={19} color="var(--navy)" />
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        onMouseEnter={() => { isPausedRef.current = true; }}
        onMouseLeave={() => { isPausedRef.current = false; }}
        style={{
          width: '100%',
          overflow: 'hidden',
          padding: '16px 0 28px',
        }}
      >
        <div
          ref={trackRef}
          style={{
            display: 'flex',
            gap: `${CARD_GAP}px`,
            width: 'max-content',
            paddingLeft: `${PADDING_LEFT}px`,
            willChange: 'transform',
          }}
        >
          {carouselItems.map((t, idx) => (
            <PropertyTypeCard
              key={`${t.setKey}-${t.id}`}
              type={t}
              innerRef={(el) => (cardsRef.current[idx] = el)}
              cardWidth={CARD_WIDTH}
              cardHeight={CARD_HEIGHT}
            />
          ))}
        </div>
      </div>
      <style>{`
        .property-type-card:hover {
          border-color: var(--brass) !important;
          box-shadow: var(--shadow-md) !important;
        }
        .property-type-card:hover .property-type-img {
          transform: scale(1.04);
        }
        @media (max-width: 768px) {
          .property-types-nav-btns {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
