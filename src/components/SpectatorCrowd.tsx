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
  /** Rich casino outfit palette (dimmed cleanly by CSS depth filter so Boss stays the brightest focal point) */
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
 * 14 seats wrapping around the entire poker table in a U-shape (left & right flanks from back to foreground).
 * Unlocks 2 per stage: Stage 1 = 0, Stage 2 = 2, ..., Stage 8+ = 14!
 */
const CROWD_SEATS: SeatDef[] = [
  // Stage 2 (2 spectators): Royal Cobalt Gentleman & Crimson Velvet Lady
  {
    id: 0,
    side: 'left',
    leftPct: -1,
    topPx: 148,
    depth: 'mid',
    archetype: 'gentleman',
    coatColor: '#254e82',
    shadeColor: '#163154',
    hatColor: '#1d3d68',
    shirtColor: '#e2e8f0',
    skinColor: '#7c655a',
    eyeColor: '#7dd3fc',
    accentColor: '#fbbf24',
    swayDelay: 0.0,
    cheerDelay: 0.04,
    bubbleText: '!',
    brokenText: 'KO!',
  },
  {
    id: 1,
    side: 'right',
    leftPct: 101,
    topPx: 148,
    depth: 'mid',
    archetype: 'lady',
    coatColor: '#9f1d45',
    shadeColor: '#631029',
    hatColor: '#3f1d38',
    shirtColor: '#f8fafc',
    skinColor: '#8d7063',
    eyeColor: '#fde047',
    accentColor: '#fbbf24',
    swayDelay: 0.45,
    cheerDelay: 0.1,
    bubbleText: '?!',
    brokenText: '!!',
  },

  // Stage 3 (4 spectators): Leather Biker & Emerald Hoodie Gambler behind Dealer
  {
    id: 2,
    side: 'left',
    leftPct: 15,
    topPx: 62,
    depth: 'far',
    archetype: 'biker',
    coatColor: '#6b3a24',
    shadeColor: '#422214',
    hatColor: '#2c1810',
    shirtColor: '#cbd5e1',
    skinColor: '#806457',
    eyeColor: '#e2e8f0',
    accentColor: '#38bdf8',
    swayDelay: 0.8,
    cheerDelay: 0.02,
    bubbleText: '!!',
    brokenText: 'GG!',
  },
  {
    id: 3,
    side: 'right',
    leftPct: 85,
    topPx: 62,
    depth: 'far',
    archetype: 'hoodie',
    coatColor: '#1b6b52',
    shadeColor: '#104232',
    hatColor: '#155440',
    shirtColor: '#d1fae5',
    skinColor: '#6d574d',
    eyeColor: '#4ade80',
    accentColor: '#fbbf24',
    swayDelay: 0.2,
    cheerDelay: 0.14,
    bubbleText: '★',
    brokenText: '★',
  },

  // Stage 4 (6 spectators): Teal Trench Paparazzi & Burgundy-Gold VIP
  {
    id: 4,
    side: 'left',
    leftPct: -8,
    topPx: 256,
    depth: 'mid',
    archetype: 'paparazzi',
    coatColor: '#2c5e6e',
    shadeColor: '#1a3a45',
    hatColor: '#475569',
    shirtColor: '#e2e8f0',
    skinColor: '#856b5e',
    eyeColor: '#7dd3fc',
    accentColor: '#f59e0b',
    swayDelay: 1.1,
    cheerDelay: 0.06,
    bubbleText: '⚡',
    brokenText: '📸',
    hasFlash: true,
  },
  {
    id: 5,
    side: 'right',
    leftPct: 108,
    topPx: 256,
    depth: 'mid',
    archetype: 'vip',
    coatColor: '#6b2737',
    shadeColor: '#401420',
    hatColor: '#2e1620',
    shirtColor: '#fef3c7',
    skinColor: '#876b5d',
    eyeColor: '#fde047',
    accentColor: '#fbbf24',
    swayDelay: 0.65,
    cheerDelay: 0.12,
    bubbleText: '!',
    brokenText: 'KO!',
  },

  // Stage 5 (8 spectators): Foreground table wings! Purple Neon Biker & Plum-Gold Gentleman
  {
    id: 6,
    side: 'left',
    leftPct: -11,
    topPx: 368,
    depth: 'near',
    archetype: 'biker',
    coatColor: '#4c2d73',
    shadeColor: '#2e1a4a',
    hatColor: '#25153b',
    shirtColor: '#e2e8f0',
    skinColor: '#84685b',
    eyeColor: '#f472b6',
    accentColor: '#38bdf8',
    swayDelay: 0.3,
    cheerDelay: 0.09,
    bubbleText: '?!',
    brokenText: '!!',
  },
  {
    id: 7,
    side: 'right',
    leftPct: 111,
    topPx: 368,
    depth: 'near',
    archetype: 'gentleman',
    coatColor: '#1f5c4d',
    shadeColor: '#12382f',
    hatColor: '#19473c',
    shirtColor: '#f8fafc',
    skinColor: '#806457',
    eyeColor: '#fde047',
    accentColor: '#f43f5e',
    swayDelay: 0.95,
    cheerDelay: 0.03,
    bubbleText: '!!',
    brokenText: 'GG!',
  },

  // Stage 6 (10 spectators): Outer upper flanks + second paparazzi
  {
    id: 8,
    side: 'left',
    leftPct: 2,
    topPx: 54,
    depth: 'far',
    archetype: 'vip',
    coatColor: '#5b3a78',
    shadeColor: '#36214a',
    hatColor: '#2a1a3b',
    shirtColor: '#fef08a',
    skinColor: '#84695c',
    eyeColor: '#fbbf24',
    accentColor: '#fde047',
    swayDelay: 0.5,
    cheerDelay: 0.15,
    bubbleText: '★',
    brokenText: '★',
  },
  {
    id: 9,
    side: 'right',
    leftPct: 98,
    topPx: 54,
    depth: 'far',
    archetype: 'paparazzi',
    coatColor: '#7c4d2b',
    shadeColor: '#4d2e18',
    hatColor: '#334155',
    shirtColor: '#e2e8f0',
    skinColor: '#826759',
    eyeColor: '#38bdf8',
    accentColor: '#fb7185',
    swayDelay: 1.3,
    cheerDelay: 0.07,
    bubbleText: '⚡',
    brokenText: 'KO!',
    hasFlash: true,
  },

  // Stage 7 (12 spectators): Second-row wing crowd behind mid-table
  {
    id: 10,
    side: 'left',
    leftPct: -14,
    topPx: 170,
    depth: 'mid',
    archetype: 'lady',
    coatColor: '#245c7a',
    shadeColor: '#15384c',
    hatColor: '#1e293b',
    shirtColor: '#f8fafc',
    skinColor: '#8b6f62',
    eyeColor: '#7dd3fc',
    accentColor: '#f472b6',
    swayDelay: 0.72,
    cheerDelay: 0.05,
    bubbleText: '!!',
    brokenText: '!!',
  },
  {
    id: 11,
    side: 'right',
    leftPct: 114,
    topPx: 170,
    depth: 'mid',
    archetype: 'hoodie',
    coatColor: '#8c2d3b',
    shadeColor: '#541922',
    hatColor: '#70222e',
    shirtColor: '#fde68a',
    skinColor: '#785e52',
    eyeColor: '#fb923c',
    accentColor: '#fbbf24',
    swayDelay: 0.15,
    cheerDelay: 0.11,
    bubbleText: '!',
    brokenText: '★',
  },

  // Stage 8+ (14 spectators): Full house packed around the lower foreground table wings!
  {
    id: 12,
    side: 'left',
    leftPct: -19,
    topPx: 295,
    depth: 'near',
    archetype: 'paparazzi',
    coatColor: '#364d75',
    shadeColor: '#202f4a',
    hatColor: '#475569',
    shirtColor: '#f8fafc',
    skinColor: '#856b5e',
    eyeColor: '#fde047',
    accentColor: '#38bdf8',
    swayDelay: 1.05,
    cheerDelay: 0.08,
    bubbleText: '⚡',
    brokenText: 'GG!',
    hasFlash: true,
  },
  {
    id: 13,
    side: 'right',
    leftPct: 119,
    topPx: 295,
    depth: 'near',
    archetype: 'lady',
    coatColor: '#6d2875',
    shadeColor: '#411647',
    hatColor: '#2e1036',
    shirtColor: '#fef08a',
    skinColor: '#8f7264',
    eyeColor: '#f472b6',
    accentColor: '#fbbf24',
    swayDelay: 0.4,
    cheerDelay: 0.02,
    bubbleText: '!!',
    brokenText: 'KO!',
  },
];

/**
 * Detailed 28x38 crisp-pixel casino spectator drawn facing RIGHT (toward center table).
 * Styled with distinct retro-casino outfit colors & accessories, then softly dimmed via CSS depth filter
 * so they remain crisp & readable while keeping the main spotlight firmly on the central Boss.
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
          {/* Retro Wavy Bob Hair + Bright Feather Plume */}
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
          <rect x="19" y="5" width="2" height="10" fill={accentColor} opacity="0.75" />
          <rect x="8" y="7" width="11" height="9" fill="#0b101d" />
        </>
      )}

      {/* ==================== FACE & EXPRESSIVE FEATURES ==================== */}
      {archetype !== 'hoodie' && (
        <>
          {/* Shaded 3/4 Profile Face (readable warm shadow tone, not pitch black) */}
          <rect x="8" y="8" width="11" height="8" fill={skinColor} />
          <rect x="18" y="9" width="2" height="6" fill={skinColor} />
          {/* Shadow side of face */}
          <rect x="8" y="8" width="4" height="8" fill="#1e1b26" opacity="0.45" />
          {/* Rim light on front cheek */}
          <rect x="19" y="10" width="1" height="5" fill="#fde68a" opacity="0.55" />
        </>
      )}

      {/* Eyes / Shades / Monocle */}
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

      {/* Main Colored Coat / Gown Body */}
      <rect x="5" y="18" width="18" height="20" fill={coatColor} />
      <rect x="3" y="20" width="2" height="18" fill={shadeColor} />
      <rect x="5" y="18" width="5" height="20" fill={shadeColor} />
      <rect x="23" y="20" width="2" height="18" fill={coatColor} />

      {/* Warm spotlight rim facing center table */}
      <rect x="15" y="18" width="8" height="1" fill="#fde68a" opacity="0.45" />
      <rect x="23" y="20" width="1" height="15" fill="#fde68a" opacity="0.35" />

      {/* Outfit Details by Archetype */}
      {(archetype === 'gentleman' || archetype === 'vip') && (
        <>
          {/* Crisp V-shirt, contrasting lapels & tie */}
          <rect x="13" y="18" width="5" height="10" fill={shirtColor} />
          <rect x="11" y="18" width="2" height="11" fill={shadeColor} />
          <rect x="18" y="18" width="2" height="11" fill={shadeColor} />
          <rect x="14" y="19" width="3" height="2" fill={accentColor} />
          <rect x="15" y="21" width="1" height="6" fill={accentColor} />
          {/* Pocket square */}
          <rect x="19" y="24" width="2" height="1" fill={accentColor} />
          {archetype === 'vip' && (
            /* Plush light fur collar */
            <rect x="7" y="18" width="14" height="2" fill="#cbd5e1" opacity="0.78" />
          )}
        </>
      )}

      {archetype === 'lady' && (
        <>
          {/* Evening Gown Neckline & Bright Pearl Necklace */}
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
          {/* Jacket Lapels, Tee & Metallic Zipper */}
          <rect x="12" y="18" width="6" height="5" fill={shirtColor} />
          <rect x="9" y="17" width="3" height="4" fill={shadeColor} />
          <rect x="18" y="17" width="3" height="4" fill={shadeColor} />
          <rect x="15" y="22" width="1" height="15" fill="#cbd5e1" />
          <rect x="10" y="24" width="3" height="1" fill={accentColor} />
        </>
      )}

      {archetype === 'hoodie' && (
        <>
          {/* Bright Drawstrings & Front Pocket Trim */}
          <rect x="13" y="18" width="1" height="7" fill={shirtColor} />
          <rect x="16" y="18" width="1" height="6" fill={shirtColor} />
          <rect x="10" y="28" width="10" height="1" fill={accentColor} opacity="0.75" />
        </>
      )}

      {archetype === 'paparazzi' && (
        <>
          {/* Bright Scarf & Trench Buttons */}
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
          {/* Silver/Dark Pixel DSLR Camera */}
          <rect x="18" y="13" width="8" height="5" fill="#475569" />
          <rect x="19" y="13" width="6" height="1" fill="#cbd5e1" />
          <rect x="20" y="12" width="3" height="1" fill="#64748b" />
          <rect x="24" y="14" width="3" height="3" fill="#0f172a" />
          <rect x="25" y="15" width="1" height="1" fill="#38bdf8" />
        </>
      ) : archetype === 'gentleman' ? (
        <>
          {/* Martini Glass */}
          <rect x="21" y="23" width="3" height="2" fill={skinColor} />
          <rect x="22" y="20" width="1" height="3" fill="#e2e8f0" />
          <rect x="20" y="18" width="5" height="2" fill="#38bdf8" />
        </>
      ) : null}

      {/* Camera Flash Starburst */}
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

  useEffect(() => {
    if (!impactEvent) return;
    setReactTier(impactEvent.tier);
    setReactId(impactEvent.id);
    const dur = impactEvent.tier >= 4 ? 1350 : 1050;
    const tid = window.setTimeout(() => setReactTier(0), dur);
    return () => window.clearTimeout(tid);
  }, [impactEvent]);

  const visibleCount = Math.min(CROWD_SEATS.length, Math.max(0, stageIdx * 2));
  if (visibleCount === 0) return null;

  const visibleSeats = CROWD_SEATS.slice(0, visibleCount);
  const isHyped = bossBroken || reactTier >= 2;
  const isMegaHype = bossBroken || reactTier >= 4;

  const moodClass = bossBroken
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
        const showBubble = bossBroken
          ? seat.id % 2 === 0 || seat.depth === 'near'
          : reactTier >= 4
            ? seat.id % 2 === 0 || seat.depth === 'near'
            : reactTier >= 2
              ? seat.id % 3 === 0
              : false;

        const showFlash = Boolean(seat.hasFlash) && (bossBroken || reactTier >= 3);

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
                key={`b-${reactId}-${bossBroken ? 'brk' : 'hit'}`}
                className={`spectator-bubble ${bossBroken ? 'bubble-broken' : isMegaHype ? 'bubble-mega' : ''}`}
              >
                {bossBroken ? seat.brokenText : seat.bubbleText}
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
