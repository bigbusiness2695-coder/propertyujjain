import React from 'react';

/**
 * PropertyUjjain  -  Elite Luxury Identity
 * Featuring a bespoke interlocking geometric monogram and perfectly tracked typography.
 */
export default function Logo({ light = false, size = 'md' }) {
  const scale = { sm: 0.95, md: 1.15, lg: 1.4 }[size] || 1.15;

  // Ultra-premium solid gold tones
  const gold = '#D4AF37';
  const lightGold = '#FBF5B7';

  return (
    <div
      className="pu-logo-container"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        cursor: 'pointer',
        userSelect: 'none',
        textDecoration: 'none',
        padding: '6px 0',
        transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
        transformOrigin: 'left center',
        transform: `scale(${scale})`
      }}
      onMouseEnter={(e) => {
        e.currentTarget.querySelector('.pu-icon-svg').style.transform = 'scale(1.06)';
        e.currentTarget.querySelector('.pu-logo-text').style.transform = 'translateX(2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.querySelector('.pu-icon-svg').style.transform = 'scale(1)';
        e.currentTarget.querySelector('.pu-logo-text').style.transform = 'translateX(0)';
      }}
    >

      {/* ── ELITE GEOMETRIC MONOGRAM ── */}
      <div
        className="pu-icon"
        style={{
          width: '46px',
          height: '46px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg
          className="pu-icon-svg"
          width="46"
          height="46"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ transition: 'transform 0.5s cubic-bezier(0.165, 0.84, 0.44, 1)' }}
        >
          {/* Outer fine-line Hexagon */}
          <polygon points="50,4 90,27 90,73 50,96 10,73 10,27" stroke={gold} strokeWidth="1.5" />

          {/* Inner accent Hexagon */}
          <polygon points="50,11 84,31 84,69 50,89 16,69 16,31" stroke={lightGold} strokeWidth="0.5" opacity="0.6" />

          {/* Interlocking Monogram - P & U */}
          <g>
            {/* The P */}
            {/* Stem */}
            <path d="M 36 28 V 72" stroke={gold} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            {/* Loop */}
            <path d="M 36 28 H 54 C 67 28 67 48 54 48 H 36" stroke={gold} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

            {/* The U - Intentionally overlapping the P for architectural structure */}
            <path d="M 48 42 V 62 C 48 76 68 76 68 62 V 34" stroke={lightGold} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
          </g>
        </svg>
      </div>

      {/* ── HIGH-FASHION WORDMARK ── */}
      <div className="pu-logo-text" style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        transition: 'transform 0.4s ease'
      }}>
        {/* Main Brand Name */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
          <span style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: '300',
            fontSize: '1.45rem',
            letterSpacing: '0.15em',
            color: '#FFFFFF',
            lineHeight: 1
          }}>PROPERTY</span>
          <span style={{
            fontFamily: "'Cinzel', serif",
            fontWeight: '600',
            fontSize: '1.45rem',
            letterSpacing: '0.04em',
            color: gold,
            lineHeight: 1
          }}>UJJAIN</span>
        </div>

        {/* Elegant Subtitle */}
        <div style={{ display: 'flex', alignItems: 'center', marginTop: '6px', opacity: 0.85 }}>
          <span style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: '300',
            fontSize: '0.62rem',
            letterSpacing: '0.65em',
            color: lightGold,
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            paddingLeft: '2px'
          }}>Exclusive Real Estate</span>
        </div>
      </div>

    </div>
  );
}

