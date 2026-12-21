import React, { useEffect, useState } from 'react';
import { ImpactEvent } from './ImpactFX';

type Archetype = 'gentleman' | 'lady' | 'biker' | 'vip' | 'paparazzi' | 'hoodie';
type RingDepth = 'far' | 'mid' | 'near';

interface SeatDef {
  id: number;
  side: 'left' | 'right';
  leftPct: number;
  topPx: number;
  depth: RingDepth;
  archetype: Archetype;
  coatColor: string;
  shadeColor: string;
  hatColor: string;
  shirtColor: string;
  skinColor: string;
  eyeColor: string;
  accentColor: string;
  swayDelay: number;
  cheerDelay: number;
  bubbleText: string;
  brokenText: string;
  hasFlash?: boolean;
}

/**
 * Curated 7 seats wrapping naturally around the poker table with ZERO face occlusion.
 * Unlock progression by stage:
 *   Stage 1..3: 0 (quiet 1v1 duels)
 *   Stage 4:    1
 *   Stage 5:    2
 *   Stage 6:    4
 *   Stage 7:    5
 *   Stage 8+:   7
 */
const STAGE_CROWD_COUNT = [0, 0, 0, 1, 2, 4, 5, 7] as const;

const CROWD_SEATS: SeatDef[] = [
  // #1 (Stage 4): Mid-left Gentleman leaning in close beside the table rim
  {
    id: 0,
    side: 'left',
    leftPct: 7,
    topPx: 192,
    depth: 'mid',
    archetype: 'gentleman',
    coatColor: '#254e82',
    shadeColor: '#163154',
    hatColor: '#1d3d68',
    shirtColor: '#e2e8f0',
    skinColor: '#8d7163',
    eyeColor: '#7dd3fc',
    accentColor: '#fbbf24',
    swayDelay: 0.0,
    cheerDelay: 0.04,
    bubbleText: '!',
    brokenText: 'KO!',
  },

  // #2 (Stage 5): Mid-right Velvet Lady leaning in close across the table flank
  {
    id: 1,
    side: 'right',
    leftPct: 93,
    topPx: 192,
    depth: 'mid',
    archetype: 'lady',
    coatColor: '#9f1d45',
    shadeColor: '#631029',
    hatColor: '#3f1d38',
    shirtColor: '#f8fafc',
    skinColor: '#997b6d',
    eyeColor: '#fde047',
    accentColor: '#fbbf24',
    swayDelay: 0.45,
    cheerDelay: 0.1,
    bubbleText: '?!',
    brokenText: '!!',
  },

  // #3 (Stage 6): Far-left Leather Biker behind the table rim
  {
    id: 2,
    side: 'left',
    leftPct: 18,
    topPx: 74,
    depth: 'far',
    archetype: 'biker',
    coatColor: '#6b3a24',
    shadeColor: '#422214',
    hatColor: '#2c1810',
    shirtColor: '#cbd5e1',
    skinColor: '#8d7163',
    eyeColor: '#e2e8f0',
    accentColor: '#38bdf8',
    swayDelay: 0.8,
    cheerDelay: 0.02,
    bubbleText: '!!',
    brokenText: 'GG!',
  },

  // #4 (Stage 6): Far-right Burgundy VIP standing clear of Dealer's speech bubble
  {
    id: 3,
    side: 'right',
    leftPct: 83,
    topPx: 74,
    depth: 'far',
    archetype: 'vip',
    coatColor: '#6b2737',
    shadeColor: '#401420',
    hatColor: '#2e1620',
    shirtColor: '#fef3c7',
    skinColor: '#907264',
    eyeColor: '#fde047',
    accentColor: '#fbbf24',
    swayDelay: 0.25,
    cheerDelay: 0.12,
    bubbleText: '★',
    brokenText: '★',
  },

  // #5 (Stage 7): Near-left Paparazzi hugging foreground table corner
  {
    id: 4,
    side: 'left',
    leftPct: 3,
    topPx: 326,
    depth: 'near',
    archetype: 'paparazzi',
    coatColor: '#2c5e6e',
    shadeColor: '#1a3a45',
    hatColor: '#475569',
    shirtColor: '#e2e8f0',
    skinColor: '#8f7466',
    eyeColor: '#7dd3fc',
    accentColor: '#f59e0b',
    swayDelay: 1.05,
    cheerDelay: 0.06,
    bubbleText: '⚡',
    brokenText: '📸',
    hasFlash: true,
  },

  // #6 (Stage 8+): Near-right Emerald Hoodie Gambler hugging foreground corner
  {
    id: 5,
    side: 'right',
    leftPct: 97,
    topPx: 326,
    depth: 'near',
    archetype: 'hoodie',
    coatColor: '#1b6b52',
    shadeColor: '#104232',
    hatColor: '#155440',
    shirtColor: '#d1fae5',
    skinColor: '#7d6459',
    eyeColor: '#4ade80',
    accentColor: '#fbbf24',
    swayDelay: 0.6,
    cheerDelay: 0.08,
    bubbleText: '!!',
    brokenText: 'KO!',
  },

  // #7 (Stage 8+): Outer-left Purple VIP completing the championship ring
  {
    id: 6,
    side: 'left',
    leftPct: 4,
    topPx: 126,
    depth: 'far',
    archetype: 'vip',
    coatColor: '#5b3a78',
    shadeColor: '#36214a',
    hatColor: '#2a1a3b',
    shirtColor: '#fef08a',
    skinColor: '#8c7062',
    eyeColor: '#fbbf24',
    accentColor: '#fde047',
    swayDelay: 0.35,
    cheerDelay: 0.14,
    bubbleText: '★',
    brokenText: 'GG!',
  },
];

/**
 * Detailed 28x38 crisp-pixel casino spectator drawn facing RIGHT (toward center table).
 * Colored clothing & accessories remain crisp while CSS depth dimming keeps the sole center spotlight on Boss + Table.
 */
const SpectatorPixelFigure: React.FC<{
  seat: SeatDef;
  armsUp: boolean;
  flashActive: boolean;
}> = ({ seat, armsUp, flashActive }) => {
  const { coatColor, shadeColor, hatColor, shirtColor, skinColor, eyeColor, accentColor, archetype } = seat;

  return (
    <svg
      viewBox="0 0 28 38"
      className="spectator-svg"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* ==================== HEADGEAR / HAIR ==================== */}
      {archetype === 'gentleman' && (
        <>
          <rect x="8" y="2" width="11" height="4" fill={hatColor} />
          <rect x="9" y="1" width="9" height="1" fill={coatColor} />
          <rect x="8" y="5" width="11" height="1" fill={accentColor} />
          <rect x="5" y="6" width="18" height="2" fill={shadeColor} />
          <rect x="17" y="6" width="6" height="1" fill={coatColor} />
        </>
      )}

      {archetype === 'vip' && (
        <>
          <rect x="8" y="0" width="11" height="6" fill={hatColor} />
          <rect x="17" y="0" width="2" height="5" fill={coatColor} />
          <rect x="8" y="5" width="11" height="1" fill="#fbbf24" />
          <rect x="5" y="6" width="18" height="2" fill={shadeColor} />
        </>
      )}

      {archetype === 'lady' && (
        <>
          <rect x="6" y="4" width="14" height="4" fill={hatColor} />
          <rect x="5" y="7" width="4" height="9" fill={hatColor} />
          <rect x="4" y="11" width="2" height="5" fill={shadeColor} />
          <rect x="7" y="1" width="2" height="3" fill={accentColor} />
          <rect x="6" y="2" width="1" height="2" fill="#fef08a" />
          <rect x="8" y="5" width="11" height="1" fill={accentColor} />
        </>
      )}

      {archetype === 'biker' && (
        <>
          <rect x="7" y="3" width="13" height="4" fill={hatColor} />
          <rect x="12" y="2" width="9" height="2" fill={shadeColor} />
          <rect x="14" y="2" width="6" height="1" fill={accentColor} opacity="0.7" />
        </>
      )}

      {archetype === 'paparazzi' && (
        <>
          <rect x="7" y="3" width="12" height="4" fill={hatColor} />
          <rect x="16" y="5" width="7" height="2" fill={coatColor} />
          <rect x="17" y="5" width="5" height="1" fill={accentColor} />
        </>
      )}

      {archetype === 'hoodie' && (
        <>
          <rect x="6" y="3" width="15" height="4" fill={coatColor} />
          <rect x="5" y="6" width="16" height="10" fill={coatColor} />
          <rect x="19" y="5" width="2" height="10" fill={accentColor} opacity="0.65" />
          <rect x="8" y="7" width="11" height="9" fill="#0b101d" />
        </>
      )}

      {/* ==================== FACE & EXPRESSIVE FEATURES ==================== */}
      {archetype !== 'hoodie' && (
        <>
          <rect x="8" y="8" width="11" height="8" fill={skinColor} />
          <rect x="18" y="9" width="2" height="6" fill={skinColor} />
          <rect x="8" y="8" width="4" height="8" fill="#1e1b26" opacity="0.45" />
          <rect x="19" y="10" width="1" height="5" fill="#fde68a" opacity="0.45" />
        </>
      )}

      {archetype === 'biker' ? (
        <>
          <rect x="10" y="10" width="10" height="3" fill="#0f172a" />
          <rect x="11" y="10" width="3" height="1" fill="#ffffff" />
          <rect x="16" y="10" width="3" height="1" fill="#ffffff" />
          <rect x="12" y="11" width="2" height="1" fill={accentColor} />
          <rect x="17" y="11" width="2" height="1" fill={accentColor} />
        </>
      ) : archetype === 'vip' ? (
        <>
          <rect x="12" y="10" width="2" height="2" fill={eyeColor} className="spectator-eye" />
          <rect x="16" y="10" width="3" height="2" fill="#fef08a" />
          <rect x="16" y="9" width="3" height="1" fill="#fbbf24" />
          <rect x="16" y="12" width="3" height="1" fill="#fbbf24" />
          <rect x="18" y="13" width="1" height="4" fill="#fbbf24" />
        </>
      ) : (
        <>
          <rect x="12" y="10" width="2" height="2" fill={eyeColor} className="spectator-eye" />
          <rect x="16" y="10" width="2" height="2" fill={eyeColor} className="spectator-eye" />
          <rect x="13" y="10" width="1" height="1" fill="#ffffff" />
          <rect x="17" y="10" width="1" height="1" fill="#ffffff" />
          {archetype === 'hoodie' && (
            <>
              <rect x="16" y="14" width="4" height="1" fill="#cbd5e1" />
              <rect x="20" y="14" width="1" height="1" fill="#fb923c" />
            </>
          )}
        </>
      )}

      {/* ==================== NECK, SHOULDERS & TORSO ==================== */}
      <rect x="11" y="16" width="5" height="2" fill={skinColor} />

      <rect x="5" y="18" width="18" height="20" fill={coatColor} />
      <rect x="3" y="20" width="2" height="18" fill={shadeColor} />
      <rect x="5" y="18" width="5" height="20" fill={shadeColor} />
      <rect x="23" y="20" width="2" height="18" fill={coatColor} />

      {/* Center-lamp rim highlight */}
      <rect x="15" y="18" width="8" height="1" fill="#fde68a" opacity="0.38" />
      <rect x="23" y="20" width="1" height="15" fill="#fde68a" opacity="0.28" />

      {(archetype === 'gentleman' || archetype === 'vip') && (
        <>
          <rect x="13" y="18" width="5" height="10" fill={shirtColor} />
          <rect x="11" y="18" width="2" height="11" fill={shadeColor} />
          <rect x="18" y="18" width="2" height="11" fill={shadeColor} />
          <rect x="14" y="19" width="3" height="2" fill={accentColor} />
          <rect x="15" y="21" width="1" height="6" fill={accentColor} />
          <rect x="19" y="24" width="2" height="1" fill={accentColor} />
          {archetype === 'vip' && (
            <rect x="7" y="18" width="14" height="2" fill="#cbd5e1" opacity="0.78" />
          )}
        </>
      )}

      {archetype === 'lady' && (
        <>
          <rect x="10" y="18" width="8" height="4" fill={skinColor} />
          <rect x="11" y="19" width="1" height="1" fill="#fef08a" />
          <rect x="13" y="20" width="2" height="1" fill="#fef08a" />
          <rect x="16" y="19" width="1" height="1" fill="#fef08a" />
          <rect x="9" y="22" width="10" height="1" fill={accentColor} />
          <rect x="13" y="23" width="2" height="2" fill={accentColor} />
        </>
      )}

      {archetype === 'biker' && (
        <>
          <rect x="12" y="18" width="6" height="5" fill={shirtColor} />
          <rect x="9" y="17" width="3" height="4" fill={shadeColor} />
          <rect x="18" y="17" width="3" height="4" fill={shadeColor} />
          <rect x="15" y="22" width="1" height="15" fill="#cbd5e1" />
          <rect x="10" y="24" width="3" height="1" fill={accentColor} />
        </>
      )}

      {archetype === 'hoodie' && (
        <>
          <rect x="13" y="18" width="1" height="7" fill={shirtColor} />
          <rect x="16" y="18" width="1" height="6" fill={shirtColor} />
          <rect x="10" y="28" width="10" height="1" fill={accentColor} opacity="0.75" />
        </>
      )}

      {archetype === 'paparazzi' && (
        <>
          <rect x="9" y="17" width="10" height="3" fill={accentColor} />
          <rect x="10" y="20" width="2" height="8" fill={accentColor} opacity="0.88" />
          <rect x="16" y="24" width="1" height="1" fill={shirtColor} />
          <rect x="16" y="28" width="1" height="1" fill={shirtColor} />
        </>
      )}

      {/* ==================== ARMS, PROPS & CHEERING POSES ==================== */}
      {armsUp ? (
        <>
          <rect x="1" y="11" width="3" height="11" fill={coatColor} />
          <rect x="24" y="10" width="3" height="12" fill={coatColor} />
          <rect x="1" y="9" width="3" height="3" fill={skinColor} />
          <rect x="24" y="8" width="3" height="3" fill={skinColor} />
          {archetype === 'gentleman' && (
            <>
              <rect x="24" y="4" width="3" height="2" fill="#38bdf8" />
              <rect x="25" y="6" width="1" height="2" fill="#e2e8f0" />
            </>
          )}
          {archetype === 'vip' && (
            <rect x="23" y="5" width="4" height="3" fill="#fbbf24" />
          )}
        </>
      ) : archetype === 'paparazzi' ? (
        <>
          <rect x="18" y="13" width="8" height="5" fill="#475569" />
          <rect x="19" y="13" width="6" height="1" fill="#cbd5e1" />
          <rect x="20" y="12" width="3" height="1" fill="#64748b" />
          <rect x="24" y="14" width="3" height="3" fill="#0f172a" />
          <rect x="25" y="15" width="1" height="1" fill="#38bdf8" />
        </>
      ) : archetype === 'gentleman' ? (
        <>
          <rect x="21" y="23" width="3" height="2" fill={skinColor} />
          <rect x="22" y="20" width="1" height="3" fill="#e2e8f0" />
          <rect x="20" y="18" width="5" height="2" fill="#38bdf8" />
        </>
      ) : null}

      {flashActive && (
        <g className="camera-flash-star">
          <rect x="24" y="9" width="2" height="12" fill="#ffffff" />
          <rect x="19" y="14" width="12" height="2" fill="#ffffff" />
          <rect x="22" y="12" width="6" height="6" fill="#fef08a" opacity="0.92" />
        </g>
      )}
    </svg>
  );
};

interface SpectatorCrowdProps {
  stageIdx: number;
  isPunching: boolean;
  bossBroken: boolean;
  impactEvent: ImpactEvent | null;
}

export const SpectatorCrowd: React.FC<SpectatorCrowdProps> = ({
  stageIdx,
  isPunching,
  bossBroken,
  impactEvent,
}) => {
  const [reactTier, setReactTier] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const [reactId, setReactId] = useState(0);
  const [celebrateBurst, setCelebrateBurst] = useState(false);

  useEffect(() => {
    if (!impactEvent) return;
    setReactTier(impactEvent.tier);
    setReactId(impactEvent.id);
    const dur = impactEvent.tier >= 4 ? 1150 : 950;
    const tid = window.setTimeout(() => setReactTier(0), dur);
    return () => window.clearTimeout(tid);
  }, [impactEvent]);

  // Shield-break cheer burst lasts 1.4s then fades out cleanly (no endless blinking!)
  useEffect(() => {
    if (!bossBroken) {
      setCelebrateBurst(false);
      return;
    }
    setCelebrateBurst(true);
    const tid = window.setTimeout(() => setCelebrateBurst(false), 1400);
    return () => window.clearTimeout(tid);
  }, [bossBroken]);

  const clampedIdx = Math.max(0, Math.min(stageIdx, STAGE_CROWD_COUNT.length - 1));
  const visibleCount = STAGE_CROWD_COUNT[clampedIdx];
  if (visibleCount === 0) return null;

  const visibleSeats = CROWD_SEATS.slice(0, visibleCount);
  const isHyped = celebrateBurst || reactTier >= 2;
  const isMegaHype = celebrateBurst || reactTier >= 4;

  const moodClass = celebrateBurst
    ? 'crowd-celebrating'
    : reactTier >= 4
      ? 'crowd-hyped-mega'
      : reactTier >= 2
        ? 'crowd-hyped'
        : isPunching
          ? 'crowd-tense'
          : 'crowd-idle';

  return (
    <div className={`spectator-crowd ${moodClass}`} aria-hidden="true">
      {visibleSeats.map((seat) => {
        const showBubble = celebrateBurst
          ? true
          : reactTier >= 4
            ? true
            : reactTier >= 2
              ? seat.id % 2 === 0
              : false;

        const showFlash = Boolean(seat.hasFlash) && (celebrateBurst || reactTier >= 3);

        return (
          <div
            key={seat.id}
            className={`spectator-slot depth-${seat.depth} side-${seat.side}`}
            style={
              {
                left: `${seat.leftPct}%`,
                top: `${seat.topPx}px`,
                '--sway-delay': `${seat.swayDelay}s`,
                '--cheer-delay': `${seat.cheerDelay}s`,
              } as React.CSSProperties
            }
          >
            {showBubble && (
              <div
                key={`b-${reactId}-${celebrateBurst ? 'brk' : 'hit'}`}
                className={`spectator-bubble ${celebrateBurst ? 'bubble-broken' : isMegaHype ? 'bubble-mega' : ''}`}
              >
                {celebrateBurst ? seat.brokenText : seat.bubbleText}
              </div>
            )}
            <div className="spectator-facing">
              <div className="spectator-actor">
                <SpectatorPixelFigure
                  seat={seat}
                  armsUp={isHyped}
                  flashActive={showFlash}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
