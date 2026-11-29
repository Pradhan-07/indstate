import React from 'react';
import { Navigation, Clock } from 'lucide-react';

export default function NearbyPlaces({ nearby = [] }) {
  if (!nearby || nearby.length === 0) return null;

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
        <Navigation size={20} color="var(--navy)" />
        <h3 style={{ fontSize: '20px', color: 'var(--navy)' }}>Nearby Connectivity & Infrastructure</h3>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '14px'
        }}
      >
        {nearby.map((place, idx) => (
          <div
            key={idx}
            style={{
              padding: '15px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-tint-subtle)',
              border: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px'
            }}
          >
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--navy)' }}>
                {place.landmark}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                <Clock size={12} color="var(--navy)" />
                <span>{place.time || 'Short drive'}</span>
              </div>
            </div>

            <div
              style={{
                fontSize: '12.5px',
                fontWeight: 600,
                color: 'var(--navy)',
                background: 'var(--white)',
                border: '1px solid var(--border-color)',
                borderBottom: '2px solid var(--brass)',
                padding: '4px 10px',
                borderRadius: 'var(--radius-sm)',
                flexShrink: 0
              }}
            >
              {place.distance}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
