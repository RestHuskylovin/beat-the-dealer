import React from 'react';

interface MythicHologramProps {
  cardId: string;
}

/**
 * Floating 3D-standing Pixel Hologram projected above signature Mythic cards!
 * Currently features bespoke holographic God's Hand + Rainbow Card for `pack_god_hand`.
 */
export const MythicHologram: React.FC<MythicHologramProps> = ({ cardId }) => {
  if (cardId !== 'pack_god_hand') return null;

  return (
    <div className="holo-proj-stage" aria-hidden="true">
      {/* Projection emitter ring on the card surface */}
      <div className="holo-emitter-ring" />
      {/* Upward rainbow hologram light cone */}
      <div className="holo-light-cone" />

      {/* Floating upright pixel-art Holographic God's Hand holding a rainbow card */}
      <div className="holo-float-unit">
        <svg
          viewBox="0 0 28 30"
          className="holo-pixel-svg"
          shapeRendering="crispEdges"
        >
          <defs>
            <linearGradient id="holoRainbow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f472b6" />
              <stop offset="28%" stopColor="#fde047" />
              <stop offset="56%" stopColor="#4ade80" />
              <stop offset="80%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#c084fc" />
            </linearGradient>
            <linearGradient id="holoHandGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="45%" stopColor="#67e8f9" />
              <stop offset="100%" stopColor="#c084fc" />
            </linearGradient>
          </defs>

          {/* Orbiting pixel sparkles */}
          <rect x="2" y="5" width="2" height="2" fill="#fde047" opacity="0.95" />
          <rect x="24" y="3" width="2" height="2" fill="#67e8f9" opacity="0.95" />
          <rect x="25" y="16" width="1" height="2" fill="#f472b6" opacity="0.9" />
          <rect x="1" y="18" width="1" height="1" fill="#4ade80" opacity="0.9" />

          {/* Floating Divine Rainbow Card pinched by the Dealer's Hand */}
          <rect x="9" y="1" width="10" height="13" fill="#ffffff" opacity="0.92" />
          <rect x="10" y="2" width="8" height="11" fill="url(#holoRainbow)" />
          <rect x="13" y="5" width="2" height="5" fill="#ffffff" />
          <rect x="12" y="6" width="4" height="3" fill="#ffffff" />

          {/* Holographic God's Hand (gloved pixel fingers + palm + cuff) */}
          {/* Index & Middle fingers gripping card */}
          <rect x="7" y="9" width="3" height="6" fill="url(#holoHandGrad)" />
          <rect x="18" y="9" width="3" height="6" fill="url(#holoHandGrad)" />
          {/* Thumb & Side fingers */}
          <rect x="5" y="13" width="3" height="5" fill="#a5f3fc" />
          <rect x="20" y="13" width="3" height="5" fill="#f0abfc" />
          {/* Palm */}
          <rect x="7" y="15" width="14" height="7" fill="url(#holoHandGrad)" />
          <rect x="9" y="16" width="10" height="4" fill="#ffffff" opacity="0.45" />
          {/* Glowing Halo Ring around wrist */}
          <rect x="6" y="22" width="16" height="2" fill="url(#holoRainbow)" />
          {/* Wrist / Sleeve base fading into hologram beam */}
          <rect x="9" y="24" width="10" height="3" fill="#38bdf8" opacity="0.72" />
          <rect x="10" y="27" width="8" height="2" fill="#c084fc" opacity="0.4" />

          {/* Hologram horizontal scan-lines across the figure */}
          <rect x="5" y="11" width="18" height="1" fill="#ffffff" opacity="0.28" />
          <rect x="5" y="17" width="18" height="1" fill="#ffffff" opacity="0.25" />
          <rect x="7" y="21" width="14" height="1" fill="#ffffff" opacity="0.22" />
        </svg>
      </div>
    </div>
  );
};
