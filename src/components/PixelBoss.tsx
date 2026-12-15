import React from 'react';

interface PixelBossProps {
  stageIdx: number;
  isHit: boolean;
  isBroken: boolean;
}

const BOSS_PALETTES = [
  { suit: '#1e293b', trim: '#94a3b8', tie: '#e11d48', eyes: '#38bdf8', hat: '#334155', crown: false }, // 1 菜鸟发牌员
  { suit: '#14532d', trim: '#4ade80', tie: '#facc15', eyes: '#86efac', hat: '#166534', crown: false }, // 2 街角记牌手
  { suit: '#1e1b4b', trim: '#38bdf8', tie: '#f43f5e', eyes: '#7dd3fc', hat: '#0f172a', crown: false }, // 3 老千荷官
  { suit: '#4c0519', trim: '#fb7185', tie: '#fbbf24', eyes: '#fda4af', hat: '#881337', crown: false }, // 4 红心大亨
  { suit: '#2e1065', trim: '#c084fc', tie: '#e2e8f0', eyes: '#d8b4fe', hat: '#3b0764', crown: false }, // 5 黑桃护卫长
  { suit: '#422006', trim: '#fbbf24', tie: '#ef4444', eyes: '#fde047', hat: '#713f12', crown: false }, // 6 暗夜庄家
  { suit: '#431407', trim: '#fb923c', tie: '#fde047', eyes: '#fdba74', hat: '#7c2d12', crown: true },  // 7 霓虹大老板
  { suit: '#3b0764', trim: '#f472b6', tie: '#38bdf8', eyes: '#fde047', hat: '#500724', crown: true },  // 8 街头卡包之神
];

export const PixelBoss: React.FC<PixelBossProps> = ({ stageIdx, isHit, isBroken }) => {
  const pal = BOSS_PALETTES[Math.min(stageIdx, BOSS_PALETTES.length - 1)];

  return (
    <div className={`pixel-boss-figure ${isHit ? 'boss-hit' : ''} ${isBroken ? 'boss-broken' : ''}`}>
      {/* Mysterious dark aura behind the dealer */}
      <div className="boss-aura" style={{ background: `radial-gradient(circle, ${pal.trim}44 0%, transparent 70%)` }} />
      <svg
        viewBox="0 0 32 28"
        className="pixel-boss-svg"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {/* Hat / Crown */}
        {pal.crown ? (
          <>
            <rect x="9" y="1" width="2" height="3" fill="#fbbf24" />
            <rect x="15" y="0" width="2" height="4" fill="#fde047" />
            <rect x="21" y="1" width="2" height="3" fill="#fbbf24" />
            <rect x="9" y="3" width="14" height="3" fill="#f59e0b" />
            <rect x="11" y="4" width="2" height="1" fill="#f43f5e" />
            <rect x="15" y="4" width="2" height="1" fill="#38bdf8" />
            <rect x="19" y="4" width="2" height="1" fill="#f43f5e" />
          </>
        ) : (
          <>
            <rect x="10" y="1" width="12" height="4" fill={pal.hat} />
            <rect x="10" y="4" width="12" height="1" fill={pal.trim} />
            <rect x="7" y="5" width="18" height="2" fill={pal.hat} />
          </>
        )}

        {/* Shadowed Face (Buckshot Roulette ominous silhouette vibe) */}
        <rect x="10" y="7" width="12" height="9" fill="#0b0f19" />
        <rect x="9" y="8" width="1" height="6" fill="#0b0f19" />
        <rect x="22" y="8" width="1" height="6" fill="#0b0f19" />
        {/* Rim light on cheekbones */}
        <rect x="10" y="12" width="1" height="3" fill={pal.trim} opacity="0.45" />
        <rect x="21" y="12" width="1" height="3" fill={pal.trim} opacity="0.45" />

        {/* Glowing Eyes */}
        {isHit ? (
          <>
            <rect x="12" y="10" width="3" height="1" fill="#ffffff" />
            <rect x="17" y="10" width="3" height="1" fill="#ffffff" />
            <rect x="13" y="13" width="6" height="2" fill="#ffffff" />
          </>
        ) : (
          <>
            <rect x="12" y="10" width="3" height="2" fill={pal.eyes} />
            <rect x="17" y="10" width="3" height="2" fill={pal.eyes} />
            <rect x="13" y="10" width="1" height="1" fill="#ffffff" />
            <rect x="18" y="10" width="1" height="1" fill="#ffffff" />
            {/* Sinister Grin */}
            <rect x="13" y="14" width="6" height="1" fill="#e2e8f0" opacity="0.85" />
            <rect x="12" y="13" width="1" height="1" fill="#e2e8f0" opacity="0.6" />
            <rect x="19" y="13" width="1" height="1" fill="#e2e8f0" opacity="0.6" />
          </>
        )}

        {/* Broad Shoulders & Tuxedo Suit */}
        <rect x="5" y="16" width="22" height="12" fill={pal.suit} />
        <rect x="3" y="18" width="2" height="10" fill={pal.suit} />
        <rect x="27" y="18" width="2" height="10" fill={pal.suit} />
        {/* Shoulder Rim Highlights */}
        <rect x="5" y="16" width="5" height="1" fill={pal.trim} opacity="0.55" />
        <rect x="22" y="16" width="5" height="1" fill={pal.trim} opacity="0.55" />

        {/* Crisp Shirt Collar & Tie */}
        <rect x="13" y="16" width="6" height="8" fill="#e2e8f0" />
        <rect x="15" y="17" width="2" height="7" fill={pal.tie} />
        <rect x="14" y="16" width="4" height="2" fill={pal.tie} />

        {/* Lapels */}
        <rect x="11" y="17" width="2" height="7" fill="#0f172a" />
        <rect x="19" y="17" width="2" height="7" fill="#0f172a" />

        {/* Dealer Hands Resting on Table Edge holding glowing cards */}
        <rect x="4" y="24" width="4" height="3" fill="#cbd5e1" />
        <rect x="24" y="24" width="4" height="3" fill="#cbd5e1" />
        <rect x="2" y="22" width="3" height="4" fill="#f8fafc" />
        <rect x="3" y="23" width="1" height="2" fill="#e11d48" />
        <rect x="27" y="22" width="3" height="4" fill="#f8fafc" />
        <rect x="28" y="23" width="1" height="2" fill="#0f172a" />
      </svg>
    </div>
  );
};
