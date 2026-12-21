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
 * Stage 1 "街头扑克局" — Dark Underground Framing:
 * - Large weathered brick masonry peeking softly from far left/right shadows
 * - Asymmetrical, rough, weathered overhead industrial cables (thin tangled bundles + loose wire end)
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
      {/* 1. Larger weathered dark-red brick masonry softly emerging from far left/right edges */}
      <div className="alley-corner-brick left" />
      <div className="alley-corner-brick right" />

      {/* 2. Natural Overhead Hanging Cables draped from the ceiling (not forced to screen edges) */}
      <div className="alley-overhead-rig">
        <svg
          className="alley-cables-svg"
          viewBox="0 0 1200 180"
          preserveAspectRatio="none"
        >
          {/* Left-side ceiling-to-ceiling loose draping wires */}
          <path
            d="M 185,-4 C 245,86 355,96 455,-4"
            fill="none"
            stroke="#0b0d14"
            strokeWidth="2.8"
          />
          <path
            d="M 185,-4 C 245,86 355,96 455,-4"
            fill="none"
            stroke="#2a2d3a"
            strokeWidth="1"
            strokeDasharray="16 7 10 5"
          />
          <path
            d="M 240,-4 C 310,118 465,104 596,-4"
            fill="none"
            stroke="#12151f"
            strokeWidth="1.8"
          />
          {/* Short loose wire end hanging naturally on left */}
          <path
            d="M 332,68 C 338,94 328,112 336,128"
            fill="none"
            stroke="#1b1f2c"
            strokeWidth="1.5"
          />
          <rect x="328" y="64" width="6" height="4" fill="#3a3f52" transform="rotate(8 331 66)" />

          {/* Right-side ceiling-to-ceiling loose draping wires (asymmetric spacing) */}
          <path
            d="M 604,-4 C 710,92 840,108 935,-4"
            fill="none"
            stroke="#0b0d14"
            strokeWidth="2.8"
          />
          <path
            d="M 604,-4 C 710,92 840,108 935,-4"
            fill="none"
            stroke="#2a2d3a"
            strokeWidth="1"
            strokeDasharray="14 6 20 6"
          />
          <path
            d="M 760,-4 C 835,76 945,88 1025,-4"
            fill="none"
            stroke="#131621"
            strokeWidth="1.6"
          />
          {/* Small hanging loop & loose wire tail on right */}
          <path
            d="M 852,66 C 846,88 858,104 850,118"
            fill="none"
            stroke="#1a1e2b"
            strokeWidth="1.4"
          />
          <rect x="849" y="62" width="6" height="4" fill="#3a3f52" transform="rotate(-12 852 64)" />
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
