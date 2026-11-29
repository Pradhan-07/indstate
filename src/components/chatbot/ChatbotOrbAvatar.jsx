import React from 'react';

/**
 * Glossy Chrome Orb Chat Avatar Component
 * Styled strictly in Deep Navy (--navy), Muted Brass (--brass), and White
 * while preserving the glossy chrome 3D orb style.
 */
export default function ChatbotOrbAvatar({
  size = 58,
  unreadCount = 0,
  className = '',
  style = {}
}) {
  return (
    <div
      className={`chatbot-orb-wrap ${className}`}
      style={{
        position: 'relative',
        width: `${size}px`,
        height: `${size}px`,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        userSelect: 'none',
        ...style
      }}
      aria-label="INDSTATE Assistant Avatar"
    >
      <svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        style={{
          width: '100%',
          height: '100%',
          overflow: 'visible',
          display: 'block'
        }}
      >
        <defs>
          {/* Ground Ambient Drop Shadow */}
          <radialGradient id="groundShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--navy)" stopOpacity="0.35" />
            <stop offset="60%" stopColor="var(--navy)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="var(--navy)" stopOpacity="0" />
          </radialGradient>

          {/* 3D Pearlescent Chrome Outer Orb Shading (White & Navy tints) */}
          <radialGradient id="outerOrbGrad" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="var(--white)" />
            <stop offset="45%" stopColor="color-mix(in srgb, var(--navy) 6%, var(--white))" />
            <stop offset="78%" stopColor="color-mix(in srgb, var(--navy) 16%, var(--white))" />
            <stop offset="92%" stopColor="color-mix(in srgb, var(--navy) 28%, var(--white))" />
            <stop offset="100%" stopColor="color-mix(in srgb, var(--navy) 38%, var(--white))" />
          </radialGradient>

          {/* Outer Orb Specular Rim Highlight */}
          <linearGradient id="orbRimHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--white)" stopOpacity="0.95" />
            <stop offset="50%" stopColor="var(--white)" stopOpacity="0.2" />
            <stop offset="100%" stopColor="var(--brass)" stopOpacity="0.55" />
          </linearGradient>

          {/* Inset Screen Bezel Shadow */}
          <radialGradient id="screenBezel" cx="48%" cy="46%" r="55%">
            <stop offset="82%" stopColor="var(--navy)" stopOpacity="0" />
            <stop offset="95%" stopColor="var(--navy)" stopOpacity="0.7" />
            <stop offset="100%" stopColor="var(--navy)" stopOpacity="1" />
          </radialGradient>

          {/* Deep Navy Glossy Face Interior */}
          <radialGradient id="screenInterior" cx="42%" cy="38%" r="62%">
            <stop offset="0%" stopColor="color-mix(in srgb, var(--navy) 86%, var(--white))" />
            <stop offset="55%" stopColor="var(--navy)" />
            <stop offset="100%" stopColor="var(--navy)" />
          </radialGradient>

          {/* Curved Glass Specular Highlight Streak */}
          <linearGradient id="glassStreak" x1="15%" y1="5%" x2="85%" y2="95%">
            <stop offset="0%" stopColor="var(--white)" stopOpacity="0.4" />
            <stop offset="35%" stopColor="var(--white)" stopOpacity="0.14" />
            <stop offset="70%" stopColor="var(--brass)" stopOpacity="0.08" />
            <stop offset="100%" stopColor="var(--white)" stopOpacity="0" />
          </linearGradient>

          {/* Muted Brass Capsule Eyes Gradient */}
          <linearGradient id="eyeBrassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="color-mix(in srgb, var(--brass) 65%, var(--white))" />
            <stop offset="55%" stopColor="var(--brass)" />
            <stop offset="100%" stopColor="var(--brass)" />
          </linearGradient>
        </defs>

        {/* 1. Ground Ambient Drop Shadow */}
        <ellipse
          cx="100"
          cy="188"
          rx="68"
          ry="11"
          fill="url(#groundShadow)"
        />

        {/* 2. Main 3D Spherical Chrome Orb Shell */}
        <circle
          cx="100"
          cy="92"
          r="84"
          fill="url(#outerOrbGrad)"
        />
        <circle
          cx="100"
          cy="92"
          r="83.5"
          fill="none"
          stroke="url(#orbRimHighlight)"
          strokeWidth="1.75"
        />

        {/* 3. Subtle Orb Bottom Ambient Reflection */}
        <path
          d="M 38 132 C 60 166, 140 166, 162 132 C 145 158, 55 158, 38 132 Z"
          fill="var(--white)"
          opacity="0.3"
        />

        {/* 4. Speech-Bubble Shaped Inset Navy Glass Screen */}
        <g id="speech-screen-group">
          <path
            d="
              M 98 28
              C 142 28, 172 58, 172 94
              C 172 130, 140 156, 102 156
              C 74 156, 52 144, 42 128
              L 26 138
              C 23 140, 20 137, 22 134
              L 29 116
              C 25 108, 24 101, 24 94
              C 24 58, 56 28, 98 28
              Z
            "
            fill="url(#screenInterior)"
          />

          <path
            d="
              M 98 28
              C 142 28, 172 58, 172 94
              C 172 130, 140 156, 102 156
              C 74 156, 52 144, 42 128
              L 26 138
              C 23 140, 20 137, 22 134
              L 29 116
              C 25 108, 24 101, 24 94
              C 24 58, 56 28, 98 28
              Z
            "
            fill="url(#screenBezel)"
          />

          {/* Crisp Chrome Lip Border */}
          <path
            d="
              M 98 28
              C 142 28, 172 58, 172 94
              C 172 130, 140 156, 102 156
              C 74 156, 52 144, 42 128
              L 26 138
              C 23 140, 20 137, 22 134
              L 29 116
              C 25 108, 24 101, 24 94
              C 24 58, 56 28, 98 28
              Z
            "
            fill="none"
            stroke="color-mix(in srgb, var(--navy) 24%, var(--white))"
            strokeWidth="2"
            opacity="0.9"
          />

          {/* 5. Curved Glass Specular Highlight Streak */}
          <path
            d="
              M 48 48
              C 78 34, 134 36, 158 60
              C 166 70, 168 82, 164 94
              C 152 74, 115 56, 68 54
              Z
            "
            fill="url(#glassStreak)"
            opacity="0.88"
          />
          <ellipse
            cx="142"
            cy="60"
            rx="18"
            ry="9"
            transform="rotate(-28 142 60)"
            fill="var(--white)"
            opacity="0.25"
          />

          {/* 6. Muted Brass Eyes */}
          <g>
            <rect
              x="62"
              y="66"
              width="19"
              height="38"
              rx="9.5"
              transform="rotate(16 71.5 85)"
              fill="url(#eyeBrassGrad)"
            />
            <circle
              cx="70"
              cy="76"
              r="3.5"
              fill="var(--white)"
              opacity="0.7"
            />

            <rect
              x="100"
              y="82"
              width="19"
              height="38"
              rx="9.5"
              transform="rotate(16 109.5 101)"
              fill="url(#eyeBrassGrad)"
            />
            <circle
              cx="108"
              cy="92"
              r="3.5"
              fill="var(--white)"
              opacity="0.7"
            />
          </g>
        </g>
      </svg>

      {unreadCount > 0 && (
        <span
          style={{
            position: 'absolute',
            top: '-2px',
            right: '-2px',
            background: 'var(--navy)',
            color: 'var(--white)',
            fontSize: '11px',
            fontWeight: 600,
            width: '22px',
            height: '22px',
            borderRadius: '50%',
            border: '2px solid var(--brass)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-sm)',
            zIndex: 10,
            lineHeight: 1
          }}
        >
          {unreadCount > 9 ? '9+' : unreadCount}
        </span>
      )}
    </div>
  );
}
