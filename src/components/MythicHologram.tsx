import React from 'react';

interface MythicHologramProps {
  cardId: string;
}

/**
 * Floating 3D-standing Pixel Hologram projected above signature Mythic cards!
 * `pack_god_hand`: Crisp 16x16 iconic Rainbow Divine Crown + floating prism star.
 */
export const MythicHologram: React.FC<MythicHologramProps> = ({ cardId }) => {
  if (cardId !== 'pack_god_hand') return null;

  return (
    <div className="holo-proj-stage" aria-hidden="true">
      {/* Projection emitter ring on the card surface */}
      <div className="holo-emitter-ring" />
      {/* Upward rainbow hologram light cone */}
      <div className="holo-light-cone" />

      {/* Floating upright iconic 16x16 Pixel Rainbow Crown */}
      <div className="holo-float-unit">
        <svg
          viewBox="0 0 18 18"
          className="holo-pixel-svg"
          shapeRendering="crispEdges"
        >
          <defs>
            <linearGradient id="holoCrownGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="35%" stopColor="#f472b6" />
              <stop offset="70%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#4ade80" />
            </linearGradient>
          </defs>

          {/* Floating diamond star above crown */}
          <rect x="8" y="1" width="2" height="1" fill="#ffffff" />
          <rect x="7" y="2" width="4" height="1" fill="#67e8f9" />
          <rect x="8" y="3" width="2" height="1" fill="#ffffff" />

          {/* Tiny side sparkles */}
          <rect x="1" y="4" width="1" height="1" fill="#fde047" />
          <rect x="16" y="3" width="1" height="1" fill="#f472b6" />

          {/* Crisp dark 1px outline around the 3-peak Crown silhouette */}
          <rect x="2" y="6" width="2" height="1" fill="#0f172a" />
          <rect x="8" y="5" width="2" height="1" fill="#0f172a" />
          <rect x="14" y="6" width="2" height="1" fill="#0f172a" />
          <rect x="1" y="7" width="1" height="7" fill="#0f172a" />
          <rect x="16" y="7" width="1" height="7" fill="#0f172a" />
          <rect x="2" y="14" width="14" height="1" fill="#0f172a" />

          {/* Crown 3 sharp peaks & body (vivid rainbow hologram gradient) */}
          <rect x="2" y="7" width="2" height="7" fill="url(#holoCrownGrad)" />
          <rect x="4" y="9" width="2" height="5" fill="url(#holoCrownGrad)" />
          <rect x="6" y="8" width="1" height="6" fill="url(#holoCrownGrad)" />
          <rect x="7" y="6" width="4" height="8" fill="url(#holoCrownGrad)" />
          <rect x="11" y="8" width="1" height="6" fill="url(#holoCrownGrad)" />
          <rect x="12" y="9" width="2" height="5" fill="url(#holoCrownGrad)" />
          <rect x="14" y="7" width="2" height="7" fill="url(#holoCrownGrad)" />

          {/* Bright top specular edge */}
          <rect x="8" y="6" width="2" height="1" fill="#ffffff" />
          <rect x="2" y="7" width="1" height="1" fill="#ffffff" />
          <rect x="15" y="7" width="1" height="1" fill="#ffffff" />

          {/* 3 Glowing Crown Jewels */}
          <rect x="4" y="11" width="2" height="2" fill="#38bdf8" />
          <rect x="8" y="10" width="2" height="2" fill="#ffffff" />
          <rect x="12" y="11" width="2" height="2" fill="#f43f5e" />

          {/* Solid gold-white bottom band */}
          <rect x="2" y="13" width="14" height="1" fill="#fef08a" />
        </svg>
      </div>
    </div>
  );
};
