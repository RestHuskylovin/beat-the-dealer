import React, { useMemo } from 'react';
import { createPortal } from 'react-dom';
import { formatNumber } from '../utils/format';

export interface ImpactEvent {
  id: number;
  tier: 1 | 2 | 3 | 4 | 5;
  brokeSeal: boolean;
  isCrit: boolean;
  damage: number;
  overdriveTier: 0 | 1 | 2 | 3 | 4;
  overkillRatio: number;
}

interface ImpactFXProps {
  event: ImpactEvent | null;
}

const TIER_COLORS: Record<1 | 2 | 3 | 4 | 5, { primary: string; secondary: string; spark: string[] }> = {
  1: { primary: '#e2e8f0', secondary: '#38bdf8', spark: ['#ffffff', '#bae6fd', '#94a3b8'] },
  2: { primary: '#fb923c', secondary: '#fde047', spark: ['#fde047', '#fb923c', '#ffffff'] },
  3: { primary: '#f43f5e', secondary: '#fbbf24', spark: ['#fbbf24', '#fb7185', '#ffffff', '#f97316'] },
  4: { primary: '#c084fc', secondary: '#38bdf8', spark: ['#fde047', '#c084fc', '#38bdf8', '#f472b6', '#ffffff'] },
  5: { primary: '#f472b6', secondary: '#fde047', spark: ['#f472b6', '#fde047', '#38bdf8', '#4ade80', '#c084fc', '#ffffff'] },
};

/**
 * 5-Tier Escalating Pixel-Art One-Punch Impact FX System (ZERO goofy emoji!)
 * T1: Crisp pixel spark hit
 * T2: Flame pixel fist strike + shockwave + sparks
 * T3: Crimson-gold double shockwave + manga radial speedlines
 * T4: Purple-gold lightning strike + RGB chromatic split flash
 * T5: Black-and-white Manga Impact Frame -> Prismatic Rainbow Starburst + Cracks!
 */
export const ImpactFX: React.FC<ImpactFXProps> = ({ event }) => {
  const sparks = useMemo(() => {
    if (!event) return [];
    const count = event.tier === 1 ? 8 : event.tier === 2 ? 14 : event.tier === 3 ? 22 : event.tier === 4 ? 28 : 38;
    const palette = TIER_COLORS[event.tier].spark;
    return Array.from({ length: count }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const dist = (55 + Math.random() * 110) * (0.65 + event.tier * 0.22);
      const size = event.tier >= 4 ? 5 + Math.floor(Math.random() * 5) : 4 + Math.floor(Math.random() * 4);
      return {
        dx: Math.round(Math.cos(angle) * dist),
        dy: Math.round(Math.sin(angle) * dist),
        size,
        color: palette[i % palette.length],
        delay: Math.random() * 0.04,
      };
    });
  }, [event]);

  const shards = useMemo(() => {
    if (!event || !event.brokeSeal) return [];
    return Array.from({ length: 12 }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.4;
      const dist = 90 + Math.random() * 120;
      return {
        dx: Math.round(Math.cos(angle) * dist),
        dy: Math.round(Math.sin(angle) * dist - 20),
        rot: Math.round((Math.random() - 0.5) * 260),
      };
    });
  }, [event]);

  if (!event) return null;
  const { tier, brokeSeal, isCrit, damage, overdriveTier, overkillRatio } = event;
  const col = TIER_COLORS[tier];
  const dmgText = formatNumber(damage);
  const showOverkill = overkillRatio >= 2;
  const overkillLabel =
    overkillRatio >= 1000
      ? `碾压 ×${formatNumber(overkillRatio)}`
      : overkillRatio >= 100
        ? `碾压 ×${Math.round(overkillRatio)}`
        : `碾压 ×${overkillRatio.toFixed(1)}`;
  const kickerText =
    overdriveTier >= 4
      ? isCrit
        ? '会心核爆 · 极限过载'
        : '极限过载 · 核爆一拳'
      : overdriveTier === 3
        ? isCrit
          ? '会心过载暴击'
          : '高压电弧重击'
        : isCrit
          ? '会心暴击'
          : null;

  const fullscreenOverlay = (
    <div key={`fs-${event.id}`} className={`impact-fullscreen-portal impact-tier-${tier}`} aria-hidden="true">
      {/* T5 Signature: 130ms Black-and-White Manga "One-Punch" Impact Frame (true 100vw x 100vh!) */}
      {tier === 5 && <div className="impact-comic-bw-frame" />}

      {/* T4 & T5 RGB Chromatic Aberration Tear Flash */}
      {tier >= 4 && (
        <>
          <div className="impact-rgb-flash rgb-red" />
          <div className="impact-rgb-flash rgb-cyan" />
        </>
      )}

      {/* T3+ Radial Manga Speed-Lines */}
      {tier >= 3 && <div className={`impact-speedlines ${tier === 5 ? 'rainbow' : ''}`} />}

      {/* Screen Impact Flash */}
      <div
        className="impact-screen-flash"
        style={{
          background:
            tier === 5
              ? 'radial-gradient(circle at 50% 24%, rgba(255,255,255,0.92), rgba(244,114,182,0.45) 38%, rgba(56,189,248,0.25) 65%, transparent 82%)'
              : `radial-gradient(circle at 50% 24%, ${col.primary}aa, ${col.secondary}44 45%, transparent 74%)`,
        }}
      />
    </div>
  );

  return (
    <>
      {typeof document !== 'undefined' && createPortal(fullscreenOverlay, document.body)}
      <div key={event.id} className={`impact-fx-root impact-tier-${tier}`} aria-hidden="true">
        {/* Centered Impact Origin right on the Boss's chest across the table */}
        <div className="impact-origin">
        {/* Expanding Shockwave Rings */}
        <div
          className="impact-ring ring-1"
          style={{ borderColor: col.primary, boxShadow: `0 0 22px ${col.primary}` }}
        />
        {tier >= 3 && (
          <div
            className="impact-ring ring-2"
            style={{ borderColor: col.secondary, boxShadow: `0 0 28px ${col.secondary}` }}
          />
        )}

        {/* Sharp Pixel-Art Impact Strike Graphic (scales from crisp cross -> pixel fist -> rainbow starburst!) */}
        <svg viewBox="0 0 32 32" className={`impact-strike-svg tier-${tier}`} shapeRendering="crispEdges">
          {tier === 1 && (
            <>
              <rect x="15" y="4" width="2" height="24" fill="#ffffff" />
              <rect x="4" y="15" width="24" height="2" fill="#38bdf8" />
              <rect x="12" y="12" width="8" height="8" fill="#ffffff" />
            </>
          )}
          {tier === 2 && (
            <>
              {/* Crisp pixel energy fist silhouette */}
              <rect x="7" y="9" width="18" height="14" fill="#7c2d12" />
              <rect x="8" y="10" width="16" height="12" fill="#fb923c" />
              <rect x="9" y="10" width="3" height="5" fill="#fef08a" />
              <rect x="13" y="9" width="3" height="6" fill="#ffffff" />
              <rect x="17" y="10" width="3" height="5" fill="#fef08a" />
              <rect x="21" y="11" width="3" height="4" fill="#fde047" />
              <rect x="10" y="16" width="12" height="4" fill="#fde047" />
              {/* Diagonal impact slash */}
              <rect x="3" y="5" width="4" height="2" fill="#ffffff" />
              <rect x="25" y="24" width="4" height="2" fill="#fde047" />
            </>
          )}
          {tier === 3 && (
            <>
              {/* Blazing Crimson-Gold Burst Star + Fist Core */}
              <rect x="14" y="1" width="4" height="30" fill="#fbbf24" />
              <rect x="1" y="14" width="30" height="4" fill="#f43f5e" />
              <rect x="6" y="6" width="20" height="20" fill="#f43f5e" opacity="0.85" />
              <rect x="9" y="9" width="14" height="14" fill="#fbbf24" />
              <rect x="12" y="12" width="8" height="8" fill="#ffffff" />
            </>
          )}
          {tier === 4 && (
            <>
              {/* Purple-Gold Nuclear Lightning Pillar + Impact X */}
              <rect x="13" y="0" width="6" height="32" fill="#c084fc" />
              <rect x="15" y="0" width="2" height="32" fill="#ffffff" />
              <rect x="0" y="13" width="32" height="6" fill="#38bdf8" />
              <rect x="5" y="5" width="4" height="4" fill="#fde047" />
              <rect x="23" y="5" width="4" height="4" fill="#fde047" />
              <rect x="5" y="23" width="4" height="4" fill="#f472b6" />
              <rect x="23" y="23" width="4" height="4" fill="#f472b6" />
              <rect x="10" y="10" width="12" height="12" fill="#ffffff" />
            </>
          )}
          {tier === 5 && (
            <>
              {/* God-Slayer Prismatic Starburst + Lightning Cracks */}
              <rect x="14" y="0" width="4" height="32" fill="#fde047" />
              <rect x="0" y="14" width="32" height="4" fill="#38bdf8" />
              <rect x="3" y="3" width="4" height="4" fill="#f472b6" />
              <rect x="7" y="7" width="4" height="4" fill="#c084fc" />
              <rect x="25" y="3" width="4" height="4" fill="#4ade80" />
              <rect x="21" y="7" width="4" height="4" fill="#38bdf8" />
              <rect x="3" y="25" width="4" height="4" fill="#fde047" />
              <rect x="7" y="21" width="4" height="4" fill="#f472b6" />
              <rect x="25" y="25" width="4" height="4" fill="#c084fc" />
              <rect x="21" y="21" width="4" height="4" fill="#4ade80" />
              <rect x="9" y="9" width="14" height="14" fill="#ffffff" />
            </>
          )}
        </svg>

        {/* Flying Pixel Sparks */}
        {sparks.map((s, i) => (
          <span
            key={i}
            className="impact-pixel-spark"
            style={
              {
                width: s.size,
                height: s.size,
                backgroundColor: s.color,
                '--dx': `${s.dx}px`,
                '--dy': `${s.dy}px`,
                animationDelay: `${s.delay}s`,
              } as React.CSSProperties
            }
          />
        ))}

        {/* Shield-Shatter Pixel Glass Shards when Boss shield breaks! */}
        {brokeSeal &&
          shards.map((sh, i) => (
            <span
              key={`sh-${i}`}
              className="impact-shield-shard"
              style={
                {
                  '--dx': `${sh.dx}px`,
                  '--dy': `${sh.dy}px`,
                  '--rot': `${sh.rot}deg`,
                } as React.CSSProperties
              }
            />
          ))}

        {/* Giant 3D Pixel Impact Damage Display + Slanted 「碾压 ×N」 Stamp */}
        <div
          className={`impact-dmg-stage od-t${overdriveTier} ${isCrit ? 'is-crit' : ''} ${
            dmgText.length >= 8 ? 'is-long' : ''
          }`}
        >
          {kickerText && <div className="impact-dmg-kicker">{kickerText}</div>}
          <div className="impact-dmg-number" data-text={dmgText}>
            {dmgText}
          </div>
          {showOverkill && (
            <div className={`impact-overkill-stamp ${overdriveTier >= 4 ? 'rainbow' : ''}`}>
              {overkillLabel}
            </div>
          )}
        </div>
        </div>
      </div>
    </>
  );
};
