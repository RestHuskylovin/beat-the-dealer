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

      {/* 2. Rough, Asymmetrical Tangled Overhead Industrial Wires (NO ceiling beam overlapping topbar!) */}
      <div className="alley-overhead-rig">
        <svg
          className="alley-cables-svg"
          viewBox="0 0 1200 180"
          preserveAspectRatio="none"
        >
          {/* Left uneven saggy wire bundle (kinked & taped, asymmetric anchor) */}
          <path
            d="M -10,56 C 95,92 185,112 290,94 C 385,78 470,48 594,14"
            fill="none"
            stroke="#0b0d14"
            strokeWidth="3.2"
          />
          <path
            d="M -10,56 C 95,92 185,112 290,94 C 385,78 470,48 594,14"
            fill="none"
            stroke="#2a3145"
            strokeWidth="1.2"
            strokeDasharray="18 6 9 4"
          />
          {/* Secondary thinner slack wire drooping lower & crossing over */}
          <path
            d="M -10,74 C 110,136 230,148 345,102 C 425,70 505,54 596,18"
            fill="none"
            stroke="#131724"
            strokeWidth="1.8"
          />
          {/* Tiny snapped / dangling frayed wire end on left */}
          <path
            d="M 218,104 C 224,122 216,136 226,148"
            fill="none"
            stroke="#1d2233"
            strokeWidth="1.5"
          />
          {/* Small electrical tape wraps holding the left wire bundle */}
          <rect x="148" y="96" width="6" height="4" fill="#3a4466" transform="rotate(14 151 98)" />
          <rect x="336" y="83" width="6" height="4" fill="#3a4466" transform="rotate(-18 339 85)" />

          {/* Right uneven drooping cable (different curve & height for natural lived-in look) */}
          <path
            d="M 1210,44 C 1095,88 995,126 870,104 C 770,86 690,46 606,14"
            fill="none"
            stroke="#0b0d14"
            strokeWidth="3"
          />
          <path
            d="M 1210,44 C 1095,88 995,126 870,104 C 770,86 690,46 606,14"
            fill="none"
            stroke="#282f42"
            strokeWidth="1.1"
            strokeDasharray="14 5 22 6"
          />
          {/* Tighter upper feeder wire on right */}
          <path
            d="M 1210,68 C 1080,102 975,92 840,78 C 755,69 685,40 605,18"
            fill="none"
            stroke="#141826"
            strokeWidth="1.6"
          />
          {/* Small sagging loop + tape clip on right */}
          <path
            d="M 948,108 C 962,126 984,124 996,104"
            fill="none"
            stroke="#1a2030"
            strokeWidth="1.5"
          />
          <rect x="868" y="101" width="6" height="4" fill="#3a4466" transform="rotate(11 871 103)" />
          <rect x="1032" y="85" width="6" height="4" fill="#3a4466" transform="rotate(-14 1035 87)" />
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
