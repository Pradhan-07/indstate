import React, { useState } from 'react';
import { Layers } from 'lucide-react';

export default function FloorPlans({ floorPlans = [], property }) {
  const defaultPlans = [
    {
      title: `${property.bhk} BHK Architectural Layout`,
      size: `${property.carpetArea} sq.ft. Carpet`,
      image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1000&q=80',
      rooms: [
        { name: 'Living & Dining Room', dimensions: '24\'0" x 14\'6"' },
        { name: 'Master Bedroom', dimensions: '16\'0" x 13\'0"' },
        { name: 'Bedroom 2', dimensions: '13\'0" x 12\'0"' },
        { name: 'Modular Kitchen', dimensions: '10\'0" x 8\'6"' },
        { name: 'Balcony / Deck', dimensions: '12\'0" x 5\'0"' }
      ]
    }
  ];

  const plans = floorPlans.length > 0 ? floorPlans : defaultPlans;
  const [activePlan, setActivePlan] = useState(0);

  return (
    <div
      style={{
        background: 'var(--white)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        padding: '26px',
        marginBottom: '28px',
        boxShadow: 'var(--shadow-xs)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
        <Layers size={20} color="var(--navy)" />
        <h3 style={{ fontSize: '20px', color: 'var(--navy)' }}>Architectural Floor Plans</h3>
      </div>

      {/* Plan Tabs */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-light)', paddingBottom: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {plans.map((p, idx) => {
          const isActive = activePlan === idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setActivePlan(idx)}
              style={{
                padding: '8px 16px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '13px',
                fontWeight: 500,
                background: isActive ? 'var(--navy)' : 'var(--bg-tint-subtle)',
                color: isActive ? 'var(--white)' : 'var(--navy)',
                borderBottom: isActive ? '2px solid var(--brass)' : '2px solid transparent',
                transition: 'var(--transition)'
              }}
            >
              {p.title} ({p.size})
            </button>
          );
        })}
      </div>

      {/* Active Plan Display */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '24px', alignItems: 'center' }}>
        <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
          <img
            src={plans[activePlan].image}
            alt={plans[activePlan].title}
            style={{ width: '100%', height: '320px', objectFit: 'cover' }}
          />
        </div>

        <div>
          <h4 style={{ fontSize: '18px', color: 'var(--navy)', marginBottom: '8px' }}>
            {plans[activePlan].title}
          </h4>
          <span style={{ fontSize: '13.5px', color: 'var(--navy)', fontWeight: 600, display: 'inline-block', borderBottom: '1.5px solid var(--brass)', marginBottom: '16px' }}>
            Verified Carpet Area: {plans[activePlan].size}
          </span>

          <h5 style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '10px', fontFamily: 'var(--font-body)' }}>
            Room Dimensions Breakdown
          </h5>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {(plans[activePlan].rooms || defaultPlans[0].rooms).map((r, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '8px 12px',
                  background: 'var(--bg-tint-subtle)',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '13px'
                }}
              >
                <span>{r.name}</span>
                <strong style={{ color: 'var(--navy)' }}>{r.dimensions}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
