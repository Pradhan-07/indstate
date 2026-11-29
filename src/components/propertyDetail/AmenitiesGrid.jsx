import React from 'react';
import { CheckCircle, CheckSquare } from 'lucide-react';

export default function AmenitiesGrid({ amenities = [] }) {
  if (!amenities || amenities.length === 0) return null;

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
        <CheckSquare size={20} color="var(--navy)" />
        <h3 style={{ fontSize: '20px', color: 'var(--navy)' }}>Amenities & Lifestyle Features</h3>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '12px'
        }}
      >
        {amenities.map((item, idx) => (
          <div
            key={idx}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 14px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-tint-subtle)',
              border: '1px solid var(--border-light)',
              fontSize: '13.5px',
              fontWeight: 500,
              color: 'var(--navy)'
            }}
          >
            <CheckCircle size={15} color="var(--brass)" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
