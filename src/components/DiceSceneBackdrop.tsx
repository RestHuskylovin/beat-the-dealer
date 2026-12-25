import React from 'react';

interface DiceSceneBackdropProps {
  stageIdx?: number;
  shakeTier: number;
  appVersion: string;
  overdriveTier?: number;
}

/**
 * Stage 3: 霓虹骰盅坊 — Pure-Pixel Dark-Center Atmospheric Backdrops
 * Strictly obeys: 两边明、中间暗、底下重压暗 + 100% crispEdges/pixelated!
 * - 3-1 红霓虹骰吧: Dark crimson brick + realistic glass whiskey/gin bottles + flickering vintage neon tubes & cyan 5-pip sign
 */
export const DiceSceneBackdrop: React.FC<DiceSceneBackdropProps> = ({
  stageIdx = 0,
  shakeTier,
  appVersion,
  overdriveTier = 0,
}) => {
  const flankUrl = `assets/dice/bg_stage3_1_alleybar_flank.png?v=${appVersion}`;
  const neonUrl = `assets/dice/bg_stage3_1_neon_overlay.png?v=${appVersion}`;
  const themeClass = stageIdx === 0 ? 'dice-theme-alleybar' : 'dice-theme-alleybar';

  return (
    <div
      className={`dice-scene-backdrop ${themeClass} ${shakeTier > 0 ? 'hit' : ''} od-${overdriveTier}`}
      aria-hidden="true"
    >
      {/* 1. Symmetric pure-pixel architectural flanks + flickering vintage neon tube overlay */}
      <div className="dice-flank dice-flank-left">
        <img src={flankUrl} alt="" className="dice-flank-img" draggable={false} />
        <img src={neonUrl} alt="" className="dice-flank-img dice-neon-overlay" draggable={false} />
      </div>
      <div className="dice-flank dice-flank-right">
        <img src={flankUrl} alt="" className="dice-flank-img" draggable={false} />
        <img src={neonUrl} alt="" className="dice-flank-img dice-neon-overlay dice-neon-delay" draggable={false} />
      </div>

      {/* 2. Strict center-void + heavy bottom grounding vignette */}
      <div className="dice-vignette-mask" />

      {/* 3. Overhead twin neon bar fixture (magenta + cyan pixel tubes) */}
      <div className="dice-overhead-lamp">
        <svg viewBox="0 0 120 34" className="dice-lamp-svg" shapeRendering="crispEdges">
          <rect x="26" y="0" width="2" height="14" fill="#1f1224" />
          <rect x="92" y="0" width="2" height="14" fill="#1f1224" />
          <rect x="14" y="14" width="92" height="5" fill="#1c0d1e" />
          <rect x="16" y="15" width="88" height="2" fill="#3b1634" />
          <rect x="18" y="19" width="84" height="4" fill="#f43f5e" />
          <rect x="20" y="20" width="80" height="2" fill="#ffe4e6" />
          <rect x="30" y="25" width="60" height="2" fill="#38bdf8" />
          <rect x="34" y="25" width="52" height="1" fill="#e0f2fe" />
        </svg>
      </div>
    </div>
  );
};
