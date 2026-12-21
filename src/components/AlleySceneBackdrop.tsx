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
 * Stage 1-1 "街头巷尾" (Dark Concrete Alley — Minimalist 3D Perspective Walls + Swinging Lamp)
 * True CSS 3D left & right concrete walls receding along the exact same one-point perspective
 * as the 3D poker table, matching UI pixel precision, kept dark & understated for pure atmosphere.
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
      {/* 1. True CSS 3D Perspective Concrete Alley Walls (receding cleanly into deep darkness) */}
      <div className="alley-3d-stage">
        {/* Left Concrete Wall receding toward center vanishing point */}
        <div className="alley-3d-wall alley-wall-left">
          <div className="alley-wall-texture" />
          {/* Subtle dark drainpipe & wall grime receding in perspective */}
          <div className="alley-wall-pipe" />
          <div className="alley-wall-depth-fog" />
        </div>

        {/* Right Brick Wall receding toward center vanishing point */}
        <div className="alley-3d-wall alley-wall-right">
          <div className="alley-wall-texture" />
          <div className="alley-wall-pipe" />
          <div className="alley-wall-depth-fog" />
        </div>

        {/* Weathered Pixel Asphalt Alley Road grounding Boss & Table (fades seamlessly into dark horizon) */}
        <div className="alley-3d-road">
          <div className="alley-road-texture" />
        </div>
      </div>

      {/* 2. Swinging, Flickering Industrial Hanging Lamp at Top Center */}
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

      {/* 3. Subtle Floating Alley Dust Motes inside the Lamp Cone */}
      <div className="alley-dust-layer">
        <span className="alley-mote m1" />
        <span className="alley-mote m2" />
        <span className="alley-mote m3" />
        <span className="alley-mote m4" />
        <span className="alley-mote m5" />
        <span className="alley-mote m6" />
      </div>

      {/* 4. Deep Atmospheric Vignette */}
      <div className="alley-vignette" />
    </div>
  );
};
