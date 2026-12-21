import React from 'react';

interface AlleySceneBackdropProps {
  /** 0 = idle gentle sway, 1..5 = punch impact violent lamp swing */
  shakeTier: number;
  /** Current overdrive tier (0..4) subtly intensifies alley ambient tension */
  overdriveTier?: number;
  /** Cache-busting version string */
  appVersion?: string;
}

/**
 * Stage 1-1 "街头巷尾" (Back-Alley Concrete Room)
 * High-detail 16-bit pixel-art one-point perspective backdrop layered with
 * real-time animated swinging/flickering industrial lamp, volumetric cone,
 * subtle arcade/neon ambient pulse, and drifting dust motes.
 */
export const AlleySceneBackdrop: React.FC<AlleySceneBackdropProps> = ({
  shakeTier,
  overdriveTier = 0,
  appVersion = 'v0.25.1',
}) => {
  return (
    <div
      className={`alley-scene-backdrop ${shakeTier > 0 ? 'lamp-hit-swing' : ''} od-ambient-${overdriveTier}`}
      aria-hidden="true"
    >
      {/* 1. True One-Point Perspective 16-bit Pixel Art Alley Backdrop */}
      <img
        className="alley-bg-img"
        src={`assets/scenes/stage1_alley.webp?v=${appVersion}`}
        alt=""
        draggable={false}
      />

      {/* 2. Subtle Live Ambient Glow Pulses over the Arcade CRT & OPEN Neon Sign */}
      <div className="alley-ambient-arcade-glow" />
      <div className="alley-ambient-neon-glow" />

      {/* 3. Swinging, Flickering Industrial Hanging Lamp at Top Center */}
      <div className="alley-lamp-pivot">
        <div className="alley-lamp-cone" />
        <svg
          className="alley-lamp-svg"
          viewBox="0 0 36 42"
          shapeRendering="crispEdges"
        >
          {/* Ceiling mount */}
          <rect x="15" y="0" width="6" height="2" fill="#262b44" />
          {/* Hanging electrical cord */}
          <rect x="17" y="2" width="2" height="20" fill="#181425" />
          <rect x="18" y="2" width="1" height="20" fill="#3a4466" />
          {/* Socket collar */}
          <rect x="15" y="22" width="6" height="3" fill="#262b44" />
          <rect x="16" y="22" width="4" height="2" fill="#8b9bb4" />
          {/* Industrial metal lampshade */}
          <rect x="11" y="25" width="14" height="3" fill="#181425" />
          <rect x="12" y="25" width="12" height="2" fill="#3a4466" />
          <rect x="7" y="28" width="22" height="4" fill="#181425" />
          <rect x="8" y="28" width="20" height="3" fill="#262b44" />
          <rect x="9" y="28" width="18" height="1" fill="#526085" />
          {/* Bright inner underside of shade */}
          <rect x="9" y="31" width="18" height="2" fill="#e89c2e" className="alley-bulb-glow" />
          {/* Exposed glowing tungsten bulb */}
          <rect x="15" y="32" width="6" height="4" fill="#f7d046" className="alley-bulb-glow" />
          <rect x="16" y="33" width="4" height="3" fill="#fef3a0" className="alley-bulb-glow" />
          <rect x="17" y="34" width="2" height="2" fill="#ffffff" className="alley-bulb-glow" />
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

      {/* 5. Soft Edge Vignette to keep foreground Boss & 3x3 Board crisp */}
      <div className="alley-vignette" />
    </div>
  );
};
