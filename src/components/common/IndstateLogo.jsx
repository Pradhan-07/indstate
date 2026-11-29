import React from 'react';

/**
 * Official INDSTATE Logo Component
 * Navy wordmark with a subtle muted brass trajectory arc and tagline.
 */
export default function IndstateLogo({
  height = 42,
  isDark = false,
  showTagline = true,
  className = '',
  style = {}
}) {
  const textColor = isDark ? 'var(--white)' : 'var(--navy)';
  const curveColor = 'var(--brass)';
  const nodeColor = 'var(--brass)';

  return (
    <div
      className={`indstate-logo-wrap ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        lineHeight: 1,
        ...style
      }}
    >
      <svg
        viewBox="0 0 460 180"
        height={height}
        width="auto"
        style={{ height: `${height}px`, width: 'auto', display: 'block' }}
        aria-label="INDSTATE - India's Trusted Property Marketplace"
      >
        {/* Upward Growth / Market Trajectory Arc with Node Dots */}
        <g id="growth-arc">
          <path
            d="M 85 142 C 145 136, 210 110, 365 24"
            fill="none"
            stroke={curveColor}
            strokeWidth="5.5"
            strokeLinecap="round"
            opacity={isDark ? '0.8' : '0.72'}
          />
          <circle cx="85" cy="142" r="4.5" fill={nodeColor} />
          <circle cx="365" cy="24" r="5" fill={nodeColor} />
        </g>

        {/* Main INDSTATE Typography */}
        <text
          x="225"
          y="98"
          fontFamily="'Source Serif 4', Georgia, serif"
          fontSize="54"
          fontWeight="600"
          fill={textColor}
          letterSpacing="0.5"
          textAnchor="middle"
        >
          INDSTATE
        </text>

        {/* Tagline */}
        {showTagline && (
          <text
            x="225"
            y="126"
            fontFamily="'Public Sans', system-ui, sans-serif"
            fontSize="10"
            fontWeight="600"
            fill={isDark ? 'color-mix(in srgb, white 82%, var(--navy))' : 'var(--text-muted)'}
            letterSpacing="2"
            textAnchor="middle"
          >
            INDIA'S TRUSTED PROPERTY MARKETPLACE
          </text>
        )}
      </svg>
    </div>
  );
}
