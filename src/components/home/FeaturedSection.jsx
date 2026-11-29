import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useProperty } from '../../context/PropertyContext';
import PropertyCard from '../common/PropertyCard';
import ScrollReveal from '../common/ScrollReveal';
import TextReveal from '../common/TextReveal';

export default function FeaturedSection() {
  const { properties } = useProperty();
  const [filterPurpose, setFilterPurpose] = useState('All');

  const filtered = properties.filter(p => {
    if (filterPurpose === 'All') return true;
    return p.purpose === filterPurpose;
  });

  const displayList = filtered.slice(0, 6);
  const smoothEase = [0.22, 1, 0.36, 1];

  return (
    <section style={{ padding: '76px 0', background: 'var(--bg-tint-subtle)' }}>
      <div className="container">
        <ScrollReveal y={14} duration={0.5}>
          <div className="section-header">
            <TextReveal
              text="Our Featured Exclusives Across India"
              className="section-title"
              tag="h2"
            />
            <p className="section-subtitle">
              Handpicked premium residences, luxury penthouses, and high-yield commercial assets across India with verified RERA documentation.
            </p>

            {/* Quick Filter Tabs */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '24px', flexWrap: 'wrap' }}>
              {['All', 'Buy', 'Rent', 'PG-Co-living', 'Commercial'].map(purpose => {
                const isActive = filterPurpose === purpose;
                return (
                  <button
                    key={purpose}
                    onClick={() => setFilterPurpose(purpose)}
                    style={{
                      padding: '8px 18px',
                      borderRadius: 'var(--radius-md)',
                      fontSize: '13.5px',
                      fontWeight: isActive ? 600 : 500,
                      border: isActive ? '1.5px solid var(--navy)' : '1px solid var(--border-color)',
                      borderBottom: isActive ? '2px solid var(--brass)' : '1px solid var(--border-color)',
                      background: isActive ? 'var(--navy)' : 'var(--white)',
                      color: isActive ? 'var(--white)' : 'var(--navy)',
                      boxShadow: isActive ? 'var(--shadow-xs)' : 'none',
                      transition: 'all 0.2s var(--ease-smooth)',
                      cursor: 'pointer'
                    }}
                  >
                    {purpose === 'All' ? 'All Properties' : purpose === 'Buy' ? 'For Sale' : purpose === 'Rent' ? 'For Rent' : purpose}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={filterPurpose}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.26, ease: smoothEase }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
              gap: '26px',
              marginBottom: '40px'
            }}
          >
            {displayList.map((property, idx) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: smoothEase, delay: idx * 0.05 }}
              >
                <PropertyCard property={property} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <ScrollReveal y={12} duration={0.45} delay={0.12}>
          <div style={{ textAlign: 'center' }}>
            <Link to="/properties" className="btn btn-navy btn-lg">
              <span>Explore All Indian Listings ({properties.length})</span>
              <span className="icon-nudge"><ArrowRight size={17} color="var(--white)" /></span>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
