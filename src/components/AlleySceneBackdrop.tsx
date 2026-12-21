import React from 'react';

interface AlleySceneBackdropProps {
  /** 0 = idle gentle sway, 1..5 = punch impact violent lamp & cable swing */
  shakeTier: number;
  /** Current overdrive tier (0..4) subtly intensifies ambient tension */
  overdriveTier?: number;
  /** Cache-busting version string */
  appVersion?: string;
}

/**
 * Stage 1 "街头扑克局" — Buckshot-Roulette-Inspired Dark Underground Framing:
 * - Pure pitch-dark abyss behind Boss & below the table (zero perspective clash!)
 * - Subtle dark brick texture fading softly into pure darkness at far left/right corners
 * - Overhead dark beam + naturally sagging pixel cables spanning the top
 * - Beat-up, crooked, swinging & flickering industrial hanging lamp + warm volumetric cone + dust motes
 */
export const AlleySceneBackdrop: React.FC<AlleySceneBackdropProps> = ({
  shakeTier,
  overdriveTier = 0,
}) => {
  return (
    <div
      className={`alley-scene-backdrop ${shakeTier > 0 ? 'lamp-hit-swing' : ''} od-ambient-${overdriveTier}`}
      aria-hidden="true"
    >
      {/* 1. Ultra-dark faded weathered brick shadows lurking only at the outermost edges */}
      <div className="alley-corner-brick left" />
      <div className="alley-corner-brick right" />

      {/* 2. Top Underground Ceiling Beam & Naturally Sagging Black Cables */}
      <div className="alley-overhead-rig">
        <div className="alley-ceiling-beam" />
        <svg
          className="alley-cables-svg"
          viewBox="0 0 1200 180"
          preserveAspectRatio="none"
        >
          {/* Left sagging thick cable + thin secondary wire */}
          <path
            d="M -20,16 Q 210,128 588,18"
            fill="none"
            stroke="#06080f"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M -20,16 Q 210,128 588,18"
            fill="none"
            stroke="#1b2132"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M -10,44 Q 170,152 440,20"
            fill="none"
            stroke="#080a12"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Right sagging thick cable + thin secondary wire */}
          <path
            d="M 1220,16 Q 990,128 612,18"
            fill="none"
            stroke="#06080f"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M 1220,16 Q 990,128 612,18"
            fill="none"
            stroke="#1b2132"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 1210,44 Q 1030,152 760,20"
            fill="none"
            stroke="#080a12"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Far-center loose dipping wire behind the lamp */}
          <path
            d="M 320,12 Q 600,92 880,12"
            fill="none"
            stroke="#0b0e18"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.85"
          />
        </svg>
      </div>

      {/* 3. Beat-Up, Slightly Crooked, Swinging & Flickering Industrial Hanging Lamp */}
      <div className="alley-lamp-pivot">
        <div className="alley-lamp-cone" />
        <svg
          className="alley-lamp-svg"
          viewBox="0 0 36 44"
          shapeRendering="crispEdges"
        >
          {/* Rusty ceiling bracket */}
          <rect x="14" y="0" width="8" height="3" fill="#181425" />
          <rect x="15" y="1" width="6" height="1" fill="#3a4466" />
          {/* Slightly frayed hanging cord */}
          <rect x="17" y="3" width="2" height="20" fill="#10121c" />
          <rect x="18" y="3" width="1" height="20" fill="#2d354c" />
          {/* Electrical tape wrap on cord */}
          <rect x="16" y="12" width="4" height="2" fill="#262b44" />
          {/* Socket collar */}
          <rect x="15" y="23" width="6" height="3" fill="#181425" />
          <rect x="16" y="23" width="4" height="2" fill="#526085" />
          {/* Beat-up rusty metal lampshade (slight dent & rust patches!) */}
          <rect x="11" y="26" width="14" height="3" fill="#181425" />
          <rect x="12" y="26" width="12" height="2" fill="#3a4466" />
          <rect x="13" y="26" width="4" height="2" fill="#6b341c" />
          <rect x="7" y="29" width="22" height="4" fill="#181425" />
          <rect x="8" y="29" width="20" height="3" fill="#262b44" />
          {/* Rust & chipped notch on right rim of shade */}
          <rect x="9" y="29" width="14" height="1" fill="#526085" />
          <rect x="22" y="29" width="5" height="2" fill="#7c3a1d" />
          <rect x="27" y="31" width="2" height="2" fill="#04050a" />
          {/* Warm glowing underside of shade */}
          <rect x="9" y="32" width="17" height="2" fill="#e89c2e" className="alley-bulb-glow" />
          {/* Exposed glowing tungsten bulb */}
          <rect x="15" y="33" width="6" height="4" fill="#f7d046" className="alley-bulb-glow" />
          <rect x="16" y="34" width="4" height="3" fill="#fef3a0" className="alley-bulb-glow" />
          <rect x="17" y="35" width="2" height="2" fill="#ffffff" className="alley-bulb-glow" />
        </svg>
      </div>

      {/* 4. Subtle Floating Alley Dust Motes inside the Lamp Cone */}
      <div className="alley-dust-layer">
        <span className="alley-mote m1" />
        <span className="alley-mote m2" />
        <span className="alley-mote m3" />
        <span className="alley-mote m4" />
        <span className="alley-mote m5" />
        <span className="alley-mote m6" />
      </div>

      {/* 5. Deep Atmospheric Vignette */}
      <div className="alley-vignette" />
    </div>
  );
};
