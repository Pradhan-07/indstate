import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { POPULAR_INDIAN_CITIES } from '../../data/indianStatesAndCities';
import ScrollReveal from '../common/ScrollReveal';
import TextReveal from '../common/TextReveal';

export default function PopularCities() {
  const smoothEase = [0.22, 1, 0.36, 1];

  return (
    <section style={{ padding: '76px 0', background: 'var(--white)' }}>
      <div className="container">
        <ScrollReveal y={14} duration={0.5}>
          <div className="section-header">
            <TextReveal
              text="Explore Neighborhoods & Top Metropolitan Hubs"
              className="section-title"
              tag="h2"
            />
            <p className="section-subtitle">
              Find certified homes in India's fastest-growing employment hubs and cultural centers.
            </p>
          </div>
        </ScrollReveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))',
            gap: 'clamp(14px, 3vw, 24px)'
          }}
        >
          {POPULAR_INDIAN_CITIES.map((city, idx) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, ease: smoothEase, delay: idx * 0.06 }}
            >
              <Link
                to={`/properties?city=${encodeURIComponent(city.name)}&state=${encodeURIComponent(city.state)}`}
                className="city-hub-card"
                style={{
                  position: 'relative',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  aspectRatio: '3 / 4',
                  border: '1px solid var(--border-color)',
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  color: 'var(--white)',
                  background: 'var(--navy)'
                }}
              >
                <img
                  src={city.image}
                  alt={city.name}
                  className="city-hub-img"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    zIndex: 0,
                    transition: 'transform 0.45s var(--ease-smooth)'
                  }}
                />

                {/* Soft Translucent Top-to-Bottom Navy Gradient Overlay */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, color-mix(in srgb, var(--navy) 6%, transparent) 0%, color-mix(in srgb, var(--navy) 14%, transparent) 38%, color-mix(in srgb, var(--navy) 64%, transparent) 66%, color-mix(in srgb, var(--navy) 80%, transparent) 100%)',
                    zIndex: 1,
                    pointerEvents: 'none'
                  }}
                />

                {/* Top Tag */}
                <div style={{ position: 'absolute', top: '14px', left: '14px', zIndex: 2 }}>
                  <span
                    style={{
                      background: 'var(--white)',
                      color: 'var(--navy)',
                      fontSize: '11px',
                      fontWeight: 600,
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)',
                      borderLeft: '2.5px solid var(--brass)',
                      display: 'inline-block'
                    }}
                  >
                    {city.tag}
                  </span>
                </div>

                {/* Bottom Info Content Over Translucent Gradient */}
                <div
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    padding: 'clamp(14px, 2.5vw, 20px)'
                  }}
                >
                  <h3 style={{ fontSize: '22px', color: 'var(--white)', marginBottom: '4px' }}>
                    {city.name}
                  </h3>
                  <div style={{ fontSize: '12.5px', color: 'color-mix(in srgb, var(--white) 90%, transparent)', marginBottom: '10px' }}>
                    {city.state} • Starts from <strong style={{ color: 'var(--white)', fontWeight: 600 }}>{city.startingPrice}</strong>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '12px' }}>
                    {city.popularAreas.map(area => (
                      <span
                        key={area}
                        style={{
                          background: 'color-mix(in srgb, var(--white) 18%, transparent)',
                          border: '1px solid color-mix(in srgb, var(--white) 28%, transparent)',
                          color: 'var(--white)',
                          fontSize: '10.5px',
                          fontWeight: 500,
                          padding: '2px 7px',
                          borderRadius: '4px'
                        }}
                      >
                        {area}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12.5px', fontWeight: 600 }}>
                    <span style={{ color: 'color-mix(in srgb, var(--brass) 78%, var(--white))' }}>{city.listingCount} Properties</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'color-mix(in srgb, var(--brass) 78%, var(--white))' }}>
                      View <span className="icon-nudge"><ArrowRight size={14} /></span>
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .city-hub-card:hover .city-hub-img {
          transform: scale(1.05);
        }
        .city-hub-card:hover {
          border-color: var(--brass) !important;
          box-shadow: var(--shadow-md) !important;
        }
      `}</style>
    </section>
  );
}
