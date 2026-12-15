import React, { useEffect, useState } from 'react';
import { ImpactEvent } from './ImpactFX';

type Archetype = 'gentleman' | 'lady' | 'biker' | 'vip' | 'paparazzi' | 'hoodie';
type RingDepth = 'far' | 'mid' | 'near';

interface SeatDef {
  id: number;
  side: 'left' | 'right';
  /** Horizontal position relative to .first-person-room (720px wide). Negative/over-100 extends cleanly into the dark casino wings. */
  leftPct: number;
  /** Vertical top offset in px inside .first-person-room, wrapping from Dealer flanks down along the poker table sides. */
  topPx: number;
  depth: RingDepth;
  archetype: Archetype;
  coatColor: string;
  shadeColor: string;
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
 * Never overlaps the central Dealer (28%..72% top) or the 3x3 poker table (10%..90% mid-bottom).
 */
const CROWD_SEATS: SeatDef[] = [
  // Stage 2 (2 spectators): first curious onlookers leaning in beside the mid-table edges
  {
    id: 0,
    side: 'left',
    leftPct: -1,
    topPx: 148,
    depth: 'mid',
    archetype: 'gentleman',
    coatColor: '#131c31',
    shadeColor: '#0b101d',
    eyeColor: '#38bdf8',
    accentColor: '#38bdf8',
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
    coatColor: '#1f1229',
    shadeColor: '#100918',
    eyeColor: '#f472b6',
    accentColor: '#fb7185',
    swayDelay: 0.45,
    cheerDelay: 0.1,
    bubbleText: '?!',
    brokenText: '!!',
  },

  // Stage 3 (4 spectators): Dealer's back flanks fill in
  {
    id: 2,
    side: 'left',
    leftPct: 15,
    topPx: 62,
    depth: 'far',
    archetype: 'biker',
    coatColor: '#151926',
    shadeColor: '#0a0d16',
    eyeColor: '#e2e8f0',
    accentColor: '#fbbf24',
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
    coatColor: '#101d29',
    shadeColor: '#081018',
    eyeColor: '#4ade80',
    accentColor: '#4ade80',
    swayDelay: 0.2,
    cheerDelay: 0.14,
    bubbleText: '★',
    brokenText: '★',
  },

  // Stage 4 (6 spectators): Lower mid-table sides + first paparazzi flash
  {
    id: 4,
    side: 'left',
    leftPct: -8,
    topPx: 256,
    depth: 'mid',
    archetype: 'paparazzi',
    coatColor: '#171e2e',
    shadeColor: '#0b0f19',
    eyeColor: '#7dd3fc',
    accentColor: '#f8fafc',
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
    coatColor: '#211811',
    shadeColor: '#110c08',
    eyeColor: '#fde047',
    accentColor: '#fbbf24',
    swayDelay: 0.65,
    cheerDelay: 0.12,
    bubbleText: '!',
    brokenText: 'KO!',
  },

  // Stage 5 (8 spectators): Foreground table corners! Tall immersive silhouettes!
  {
    id: 6,
    side: 'left',
    leftPct: -11,
    topPx: 368,
    depth: 'near',
    archetype: 'biker',
    coatColor: '#121827',
    shadeColor: '#090c15',
    eyeColor: '#c084fc',
    accentColor: '#c084fc',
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
    coatColor: '#181426',
    shadeColor: '#0b0913',
    eyeColor: '#fb7185',
    accentColor: '#fbbf24',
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
    coatColor: '#1c1528',
    shadeColor: '#0d0a14',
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
    coatColor: '#121b2b',
    shadeColor: '#080e18',
    eyeColor: '#38bdf8',
    accentColor: '#f8fafc',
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
    coatColor: '#221327',
    shadeColor: '#100814',
    eyeColor: '#38bdf8',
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
    coatColor: '#101b24',
    shadeColor: '#070d12',
    eyeColor: '#fb923c',
    accentColor: '#fb923c',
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
    coatColor: '#151c2e',
    shadeColor: '#090d17',
    eyeColor: '#fde047',
    accentColor: '#f8fafc',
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
    coatColor: '#241226',
    shadeColor: '#110814',
    eyeColor: '#c084fc',
    accentColor: '#fbbf24',
    swayDelay: 0.4,
    cheerDelay: 0.02,
    bubbleText: '!!',
    brokenText: 'KO!',
  },
];

/**
 * Detailed 28x38 crisp-pixel casino spectator drawn facing RIGHT (toward center table).
 * Right-side spectators are mirrored via CSS scaleX(-1) so everyone naturally faces the table!
 */
const SpectatorPixelFigure: React.FC<{
  seat: SeatDef;
  armsUp: boolean;
  flashActive: boolean;
}> = ({ seat, armsUp, flashActive }) => {
  const { coatColor, shadeColor, eyeColor, accentColor, archetype } = seat;
  const rimOp = seat.depth === 'near' ? 0.62 : seat.depth === 'mid' ? 0.5 : 0.38;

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
          {/* Tilted Fedora Hat */}
          <rect x="8" y="2" width="11" height="4" fill={coatColor} />
          <rect x="9" y="1" width="9" height="1" fill={coatColor} />
          <rect x="8" y="5" width="11" height="1" fill={accentColor} opacity={rimOp + 0.25} />
          <rect x="5" y="6" width="18" height="2" fill={shadeColor} />
          <rect x="18" y="6" width="5" height="1" fill={accentColor} opacity={rimOp} />
        </>
      )}

      {archetype === 'vip' && (
        <>
          {/* Tall Aristocrat Top Hat */}
          <rect x="8" y="0" width="11" height="6" fill={coatColor} />
          <rect x="18" y="0" width="1" height="6" fill={accentColor} opacity={rimOp} />
          <rect x="8" y="5" width="11" height="1" fill="#fbbf24" opacity="0.85" />
          <rect x="5" y="6" width="18" height="2" fill={shadeColor} />
        </>
      )}

      {archetype === 'lady' && (
        <>
          {/* Retro Wavy Bob Hair + Feather Plume */}
          <rect x="6" y="4" width="14" height="4" fill={coatColor} />
          <rect x="5" y="7" width="4" height="9" fill={coatColor} />
          <rect x="4" y="11" width="2" height="5" fill={shadeColor} />
          {/* Feather ornament */}
          <rect x="7" y="1" width="2" height="3" fill={accentColor} opacity="0.85" />
          <rect x="6" y="2" width="1" height="2" fill="#fef08a" opacity="0.7" />
          <rect x="8" y="4" width="11" height="1" fill={accentColor} opacity={rimOp} />
        </>
      )}

      {archetype === 'biker' && (
        <>
          {/* Slick Pompadour Hair */}
          <rect x="7" y="3" width="13" height="4" fill={shadeColor} />
          <rect x="12" y="2" width="9" height="2" fill={coatColor} />
          <rect x="14" y="2" width="6" height="1" fill={accentColor} opacity={rimOp} />
        </>
      )}

      {archetype === 'paparazzi' && (
        <>
          {/* Street Cap facing right */}
          <rect x="7" y="3" width="12" height="4" fill={coatColor} />
          <rect x="16" y="5" width="7" height="2" fill={shadeColor} />
          <rect x="17" y="5" width="5" height="1" fill={accentColor} opacity={rimOp + 0.15} />
        </>
      )}

      {archetype === 'hoodie' && (
        <>
          {/* Deep Mysterious Hood */}
          <rect x="6" y="3" width="15" height="4" fill={coatColor} />
          <rect x="5" y="6" width="16" height="10" fill={coatColor} />
          <rect x="19" y="5" width="2" height="10" fill={accentColor} opacity={rimOp} />
          <rect x="8" y="7" width="11" height="9" fill="#04060c" />
        </>
      )}

      {/* ==================== FACE & EXPRESSIVE FEATURES ==================== */}
      {archetype !== 'hoodie' && (
        <>
          {/* Shadowed 3/4 Profile Face */}
          <rect x="8" y="8" width="11" height="8" fill="#060912" />
          <rect x="18" y="9" width="2" height="6" fill="#060912" />
          {/* Jaw & cheek rim light from poker table lamp */}
          <rect x="19" y="10" width="1" height="5" fill={accentColor} opacity={rimOp} />
          <rect x="15" y="15" width="4" height="1" fill={accentColor} opacity={rimOp * 0.7} />
        </>
      )}

      {/* Eyes / Shades / Monocle */}
      {archetype === 'biker' ? (
        <>
          {/* Reflective Cyber-Shades */}
          <rect x="10" y="10" width="10" height="3" fill="#020617" />
          <rect x="11" y="10" width="3" height="1" fill="#ffffff" opacity="0.92" />
          <rect x="16" y="10" width="3" height="1" fill="#ffffff" opacity="0.92" />
          <rect x="12" y="11" width="2" height="1" fill={accentColor} opacity="0.7" />
          <rect x="17" y="11" width="2" height="1" fill={accentColor} opacity="0.7" />
        </>
      ) : archetype === 'vip' ? (
        <>
          {/* Glowing Eye + Golden Monocle */}
          <rect x="12" y="10" width="2" height="2" fill={eyeColor} className="spectator-eye" />
          <rect x="16" y="10" width="3" height="2" fill="#fef08a" opacity="0.95" />
          <rect x="16" y="9" width="3" height="1" fill="#fbbf24" />
          <rect x="16" y="12" width="3" height="1" fill="#fbbf24" />
          <rect x="18" y="13" width="1" height="4" fill="#fbbf24" opacity="0.65" />
        </>
      ) : (
        <>
          {/* Sharp Glowing Eyes looking toward center */}
          <rect x="12" y="10" width="2" height="2" fill={eyeColor} className="spectator-eye" />
          <rect x="16" y="10" width="2" height="2" fill={eyeColor} className="spectator-eye" />
          <rect x="13" y="10" width="1" height="1" fill="#ffffff" opacity="0.85" />
          <rect x="17" y="10" width="1" height="1" fill="#ffffff" opacity="0.85" />
          {/* Subtle smirk or glowing ember for hoodie */}
          {archetype === 'hoodie' && (
            <>
              <rect x="16" y="14" width="4" height="1" fill="#94a3b8" opacity="0.7" />
              <rect x="20" y="14" width="1" height="1" fill="#fb923c" />
            </>
          )}
        </>
      )}

      {/* ==================== NECK, SHOULDERS & TORSO ==================== */}
      {/* Neck */}
      <rect x="11" y="16" width="5" height="2" fill={shadeColor} />

      {/* Main Coat / Dress Body */}
      <rect x="5" y="18" width="18" height="20" fill={coatColor} />
      <rect x="3" y="20" width="2" height="18" fill={shadeColor} />
      <rect x="23" y="20" width="2" height="18" fill={coatColor} />

      {/* Spotlight Shoulder & Right-Edge Rim Light */}
      <rect x="15" y="18" width="8" height="1" fill={accentColor} opacity={rimOp} />
      <rect x="23" y="20" width="1" height="14" fill={accentColor} opacity={rimOp * 0.75} />

      {/* Outfit Details by Archetype */}
      {(archetype === 'gentleman' || archetype === 'vip') && (
        <>
          {/* Tuxedo V-shirt, lapels & bow tie */}
          <rect x="13" y="18" width="5" height="9" fill="#cbd5e1" opacity="0.85" />
          <rect x="11" y="18" width="2" height="10" fill={shadeColor} />
          <rect x="18" y="18" width="2" height="10" fill={shadeColor} />
          <rect x="14" y="19" width="3" height="2" fill={accentColor} />
          <rect x="15" y="21" width="1" height="5" fill={accentColor} opacity="0.85" />
          {archetype === 'vip' && (
            /* Fur collar trim */
            <rect x="7" y="18" width="14" height="2" fill="#475569" opacity="0.65" />
          )}
        </>
      )}

      {archetype === 'lady' && (
        <>
          {/* Evening Gown Neckline & Pearl Necklace */}
          <rect x="10" y="18" width="8" height="4" fill="#090d18" />
          <rect x="11" y="19" width="1" height="1" fill="#fde047" />
          <rect x="13" y="20" width="2" height="1" fill="#fde047" />
          <rect x="16" y="19" width="1" height="1" fill="#fde047" />
          <rect x="9" y="22" width="10" height="1" fill={accentColor} opacity="0.7" />
        </>
      )}

      {archetype === 'biker' && (
        <>
          {/* Leather Jacket Collar & Zipper */}
          <rect x="9" y="17" width="3" height="3" fill={shadeColor} />
          <rect x="17" y="17" width="3" height="3" fill={shadeColor} />
          <rect x="15" y="19" width="1" height="17" fill="#94a3b8" opacity="0.55" />
          <rect x="10" y="23" width="3" height="1" fill={accentColor} opacity="0.6" />
        </>
      )}

      {archetype === 'hoodie' && (
        <>
          {/* Hoodie Drawstrings */}
          <rect x="13" y="18" width="1" height="6" fill="#cbd5e1" opacity="0.65" />
          <rect x="16" y="18" width="1" height="5" fill="#cbd5e1" opacity="0.65" />
        </>
      )}

      {archetype === 'paparazzi' && (
        <>
          {/* Scarf & Camera Strap */}
          <rect x="9" y="17" width="10" height="3" fill={accentColor} opacity="0.45" />
          <rect x="10" y="20" width="2" height="7" fill={accentColor} opacity="0.38" />
        </>
      )}

      {/* ==================== ARMS, PROPS & CHEERING POSES ==================== */}
      {armsUp ? (
        <>
          {/* Raised Cheering Arms! */}
          <rect x="1" y="11" width="3" height="11" fill={coatColor} />
          <rect x="24" y="10" width="3" height="12" fill={coatColor} />
          <rect x="1" y="9" width="3" height="3" fill="#cbd5e1" opacity="0.82" />
          <rect x="24" y="8" width="3" height="3" fill="#cbd5e1" opacity="0.82" />
          {/* Raised prop highlight (wine glass / poker chip / glow stick) */}
          {archetype === 'gentleman' && (
            <>
              <rect x="24" y="4" width="3" height="2" fill="#38bdf8" opacity="0.85" />
              <rect x="25" y="6" width="1" height="2" fill="#e2e8f0" />
            </>
          )}
          {archetype === 'vip' && (
            <rect x="23" y="5" width="4" height="3" fill="#fbbf24" />
          )}
        </>
      ) : archetype === 'paparazzi' ? (
        <>
          {/* Holding Detailed Pixel DSLR Camera */}
          <rect x="18" y="13" width="8" height="5" fill="#334155" />
          <rect x="20" y="12" width="3" height="1" fill="#475569" />
          <rect x="24" y="14" width="3" height="3" fill="#0f172a" />
          <rect x="25" y="15" width="1" height="1" fill="#38bdf8" />
        </>
      ) : archetype === 'gentleman' ? (
        <>
          {/* Holding a Martini Glass casually */}
          <rect x="21" y="23" width="3" height="2" fill="#cbd5e1" opacity="0.7" />
          <rect x="22" y="20" width="1" height="3" fill="#e2e8f0" opacity="0.8" />
          <rect x="20" y="18" width="5" height="2" fill="#38bdf8" opacity="0.65" />
        </>
      ) : null}

      {/* Camera Flash Starburst */}
      {flashActive && (
        <g className="camera-flash-star">
          <rect x="24" y="9" width="2" height="12" fill="#ffffff" />
          <rect x="19" y="14" width="12" height="2" fill="#ffffff" />
          <rect x="22" y="12" width="6" height="6" fill="#fef08a" opacity="0.9" />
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
