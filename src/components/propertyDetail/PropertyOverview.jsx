import React from 'react';
import { Home } from 'lucide-react';
import { formatIndianNumber } from '../../utils/currencyFormatter';

export default function PropertyOverview({ property }) {
  if (!property) return null;

  const specs = [
    {
      label: 'RERA Carpet Area',
      value: `${formatIndianNumber(property.carpetArea)} sq.ft.`,
      sub: 'Net Usable Internal Floor',
      highlight: true
    },
    {
      label: 'Super Built-Up Area',
      value: property.superBuiltUpArea ? `${formatIndianNumber(property.superBuiltUpArea)} sq.ft.` : 'N/A',
      sub: 'Including Common Utilities'
    },
    {
      label: 'Configuration',
      value: `${property.bhk} BHK Residence`,
      sub: `${property.bathrooms} Baths, ${property.balconies || 0} Balconies`
    },
    {
      label: 'Possession Status',
      value: property.possessionStatus,
      sub: property.possessionDate || 'Immediate'
    },
    {
      label: 'Vastu Compliance',
      value: property.facing || 'East Facing',
      sub: 'Verified Entrance Alignment'
    },
    {
      label: 'Floor Position',
      value: property.floor || 'Mid Floor',
      sub: 'Multi-Tier Tower'
    },
    {
      label: 'Furnishing Status',
      value: property.furnishing || 'Semi-Furnished',
      sub: 'Quality Woodwork'
    },
    {
      label: 'Dedicated Parking',
      value: property.parking || '1 Covered Slot',
      sub: 'Allotted Car Bay'
    }
  ];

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
        <Home size={20} color="var(--navy)" />
        <h3 style={{ fontSize: '20px', color: 'var(--navy)' }}>Property Overview & RERA Specifications</h3>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px',
          marginBottom: '24px'
        }}
      >
        {specs.map((spec, i) => (
          <div
            key={i}
            style={{
              padding: '15px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-tint-subtle)',
              border: '1px solid var(--border-color)',
              borderLeft: spec.highlight ? '3px solid var(--brass)' : '1px solid var(--border-color)'
            }}
          >
            <span style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
              {spec.label}
            </span>
            <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--navy)', marginBottom: '2px' }}>
              {spec.value}
            </div>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              {spec.sub}
            </span>
          </div>
        ))}
      </div>

      <div>
        <h4 style={{ fontSize: '16px', color: 'var(--navy)', marginBottom: '8px' }}>About This Property</h4>
        <p style={{ fontSize: '14.5px', lineHeight: 1.7, color: 'var(--text-body)' }}>
          {property.description}
        </p>
      </div>
    </div>
  );
}
