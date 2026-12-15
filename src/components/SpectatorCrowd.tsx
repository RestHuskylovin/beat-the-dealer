import React, { useEffect, useState } from 'react';
import { ImpactEvent } from './ImpactFX';

type Archetype = 'fedora' | 'shades' | 'hoodie' | 'tophat' | 'cap' | 'camera';
type DepthRow = 'front' | 'mid' | 'back';

interface SeatDef {
  id: number;
  side: 'left' | 'right';
  /** Percentage from left edge of crowd stage (0..100). Center 34..66 is reserved for the Dealer. */
  xPct: number;
  /** Offset from bottom of crowd stage in px */
  bottomPx: number;
  row: DepthRow;
  archetype: Archetype;
  eyeColor: string;
  accentColor: string;
  swayDelay: number;
  cheerDelay: number;
  bubbleText: string;
  brokenText: string;
  hasFlash?: boolean;
}

/**
 * 14 hand-placed seats unlocked 2 per stage (Stage 1 = 0, Stage 2 = 2, ..., Stage 8+ = 14).
 * Left flank occupies 4%..31%, right flank occupies 69%..96%, leaving the central Dealer completely clear.
 */
const CROWD_SEATS: SeatDef[] = [
  // Stage 2 (2 spectators): first curious onlookers on inner flanks
  {
    id: 0,
    side: 'left',
    xPct: 26,
    bottomPx: 14,
    row: 'front',
    archetype: 'fedora',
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
    xPct: 74,
    bottomPx: 14,
    row: 'front',
    archetype: 'hoodie',
    eyeColor: '#fbbf24',
    accentColor: '#fbbf24',
    swayDelay: 0.45,
    cheerDelay: 0.1,
    bubbleText: '?!',
    brokenText: '!!',
  },

  // Stage 3 (4 spectators): street regulars pull up
  {
    id: 2,
    side: 'left',
    xPct: 16,
    bottomPx: 10,
    row: 'front',
    archetype: 'shades',
    eyeColor: '#e2e8f0',
    accentColor: '#fb7185',
    swayDelay: 0.8,
    cheerDelay: 0.02,
    bubbleText: '!!',
    brokenText: 'GG!',
  },
  {
    id: 3,
    side: 'right',
    xPct: 84,
    bottomPx: 10,
    row: 'front',
    archetype: 'cap',
    eyeColor: '#4ade80',
    accentColor: '#4ade80',
    swayDelay: 0.2,
    cheerDelay: 0.14,
    bubbleText: '★',
    brokenText: '★',
  },

  // Stage 4 (6 spectators): second row + first camera flash
  {
    id: 4,
    side: 'left',
    xPct: 21,
    bottomPx: 44,
    row: 'mid',
    archetype: 'camera',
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
    xPct: 79,
    bottomPx: 44,
    row: 'mid',
    archetype: 'tophat',
    eyeColor: '#fde047',
    accentColor: '#fbbf24',
    swayDelay: 0.65,
    cheerDelay: 0.12,
    bubbleText: '!',
    brokenText: 'KO!',
  },

  // Stage 5 (8 spectators): mid-outer flanks fill in
  {
    id: 6,
    side: 'left',
    xPct: 10,
    bottomPx: 38,
    row: 'mid',
    archetype: 'hoodie',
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
    xPct: 90,
    bottomPx: 38,
    row: 'mid',
    archetype: 'camera',
    eyeColor: '#fb7185',
    accentColor: '#f8fafc',
    swayDelay: 0.95,
    cheerDelay: 0.03,
    bubbleText: '!!',
    brokenText: 'GG!',
    hasFlash: true,
  },

  // Stage 6 (10 spectators): deep back row & VIP silhouettes arrive
  {
    id: 8,
    side: 'left',
    xPct: 30,
    bottomPx: 66,
    row: 'back',
    archetype: 'tophat',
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
    xPct: 70,
    bottomPx: 66,
    row: 'back',
    archetype: 'shades',
    eyeColor: '#f8fafc',
    accentColor: '#38bdf8',
    swayDelay: 1.3,
    cheerDelay: 0.07,
    bubbleText: '⚡',
    brokenText: 'KO!',
  },

  // Stage 7 (12 spectators): packed casino walls
  {
    id: 10,
    side: 'left',
    xPct: 5,
    bottomPx: 14,
    row: 'front',
    archetype: 'cap',
    eyeColor: '#38bdf8',
    accentColor: '#fb923c',
    swayDelay: 0.72,
    cheerDelay: 0.05,
    bubbleText: '!!',
    brokenText: '!!',
  },
  {
    id: 11,
    side: 'right',
    xPct: 95,
    bottomPx: 14,
    row: 'front',
    archetype: 'fedora',
    eyeColor: '#f472b6',
    accentColor: '#f472b6',
    swayDelay: 0.15,
    cheerDelay: 0.11,
    bubbleText: '!',
    brokenText: '★',
    hasFlash: true,
  },

  // Stage 8+ (14 spectators): full house legend crowd!
  {
    id: 12,
    side: 'left',
    xPct: 14,
    bottomPx: 68,
    row: 'back',
    archetype: 'camera',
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
    xPct: 86,
    bottomPx: 68,
    row: 'back',
    archetype: 'tophat',
    eyeColor: '#c084fc',
    accentColor: '#f472b6',
    swayDelay: 0.4,
    cheerDelay: 0.02,
    bubbleText: '!!',
    brokenText: 'KO!',
  },
];

const ROW_BODY_FILL: Record<DepthRow, string> = {
  front: '#111827',
  mid: '#0b101e',
  back: '#070b15',
};

const ROW_RIM_OPACITY: Record<DepthRow, number> = {
  front: 0.42,
  mid: 0.28,
  back: 0.18,
};

const CONFETTI_PIECES = [
  { x: 9, color: '#fbbf24', delay: 0.0, dur: 1.35, drift: -14 },
  { x: 16, color: '#f43f5e', delay: 0.18, dur: 1.5, drift: 12 },
  { x: 23, color: '#38bdf8', delay: 0.08, dur: 1.28, drift: -10 },
  { x: 29, color: '#c084fc', delay: 0.32, dur: 1.45, drift: 16 },
  { x: 13, color: '#4ade80', delay: 0.48, dur: 1.4, drift: 8 },
  { x: 26, color: '#fde047', delay: 0.25, dur: 1.55, drift: -12 },
  { x: 71, color: '#fbbf24', delay: 0.05, dur: 1.32, drift: 14 },
  { x: 77, color: '#f43f5e', delay: 0.22, dur: 1.48, drift: -12 },
  { x: 84, color: '#38bdf8', delay: 0.12, dur: 1.38, drift: 10 },
  { x: 91, color: '#c084fc', delay: 0.36, dur: 1.52, drift: -16 },
  { x: 74, color: '#4ade80', delay: 0.44, dur: 1.3, drift: -8 },
  { x: 87, color: '#fde047', delay: 0.28, dur: 1.42, drift: 12 },
];

const SpectatorPixelFigure: React.FC<{
  seat: SeatDef;
  armsUp: boolean;
  flashActive: boolean;
}> = ({ seat, armsUp, flashActive }) => {
  const fill = ROW_BODY_FILL[seat.row];
  const rimOp = ROW_RIM_OPACITY[seat.row];
  const isLeft = seat.side === 'left';

  return (
    <svg
      viewBox="0 0 18 22"
      className="spectator-svg"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Archetype Headgear */}
      {seat.archetype === 'fedora' && (
        <>
          <rect x="5" y="2" width="8" height="3" fill={fill} />
          <rect x="5" y="4" width="8" height="1" fill={seat.accentColor} opacity={rimOp + 0.2} />
          <rect x="3" y="5" width="12" height="1" fill={fill} />
        </>
      )}
      {seat.archetype === 'tophat' && (
        <>
          <rect x="5" y="0" width="8" height="5" fill={fill} />
          <rect x="5" y="4" width="8" height="1" fill={seat.accentColor} opacity={rimOp + 0.3} />
          <rect x="3" y="5" width="12" height="1" fill={fill} />
        </>
      )}
      {seat.archetype === 'hoodie' && (
        <>
          <rect x="5" y="3" width="8" height="2" fill={fill} />
          <rect x="4" y="5" width="10" height="7" fill={fill} />
          <rect x="5" y="3" width="8" height="1" fill={seat.accentColor} opacity={rimOp} />
        </>
      )}
      {seat.archetype === 'cap' && (
        <>
          <rect x="5" y="3" width="8" height="3" fill={fill} />
          <rect x={isLeft ? 10 : 3} y="5" width="5" height="1" fill={seat.accentColor} opacity={rimOp + 0.18} />
        </>
      )}
      {(seat.archetype === 'shades' || seat.archetype === 'camera') && (
        <>
          <rect x="5" y="3" width="8" height="3" fill={fill} />
          <rect x="6" y="3" width="6" height="1" fill={seat.accentColor} opacity={rimOp} />
        </>
      )}

      {/* Shadow Head */}
      <rect x="5" y="6" width="8" height="6" fill={fill} />
      {/* Rim highlight facing center spotlight */}
      <rect
        x={isLeft ? 12 : 5}
        y="6"
        width="1"
        height="5"
        fill={seat.accentColor}
        opacity={rimOp}
      />

      {/* Eyes / Shades */}
      {seat.archetype === 'shades' ? (
        <>
          <rect x="5" y="8" width="8" height="2" fill="#020617" />
          <rect x="6" y="8" width="2" height="1" fill="#ffffff" opacity="0.88" />
          <rect x="10" y="8" width="2" height="1" fill="#ffffff" opacity="0.88" />
        </>
      ) : (
        <>
          <rect
            x={isLeft ? 7 : 6}
            y="8"
            width="2"
            height="1"
            fill={seat.eyeColor}
            className="spectator-eye"
          />
          <rect
            x={isLeft ? 10 : 9}
            y="8"
            width="2"
            height="1"
            fill={seat.eyeColor}
            className="spectator-eye"
          />
        </>
      )}

      {/* Torso & Shoulders */}
      <rect x="3" y="12" width="12" height="10" fill={fill} />
      <rect x="2" y="14" width="1" height="8" fill={fill} />
      <rect x="15" y="14" width="1" height="8" fill={fill} />
      {/* Shoulder spotlight rim */}
      <rect
        x={isLeft ? 11 : 3}
        y="12"
        width="4"
        height="1"
        fill={seat.accentColor}
        opacity={rimOp}
      />

      {/* Cheering Raised Arms OR Camera */}
      {armsUp ? (
        <>
          <rect x="1" y="7" width="2" height="7" fill={fill} />
          <rect x="15" y="7" width="2" height="7" fill={fill} />
          <rect x="1" y="6" width="2" height="2" fill={seat.accentColor} opacity="0.72" />
          <rect x="15" y="6" width="2" height="2" fill={seat.accentColor} opacity="0.72" />
        </>
      ) : seat.archetype === 'camera' ? (
        <>
          <rect x={isLeft ? 12 : 2} y="10" width="4" height="3" fill="#334155" />
          <rect x={isLeft ? 13 : 3} y="11" width="2" height="1" fill="#38bdf8" />
        </>
      ) : null}

      {/* Camera Flash Starburst */}
      {flashActive && (
        <g className="camera-flash-star">
          <rect x={isLeft ? 13 : 3} y="8" width="2" height="6" fill="#ffffff" />
          <rect x={isLeft ? 11 : 1} y="10" width="6" height="2" fill="#ffffff" />
          <rect x={isLeft ? 12 : 2} y="9" width="4" height="4" fill="#fef08a" opacity="0.85" />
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
      {/* Ambient neon crowd rim-glow that intensifies at higher stages */}
      {visibleCount >= 6 && (
        <>
          <div className="crowd-side-glow left" />
          <div className="crowd-side-glow right" />
        </>
      )}

      {/* Shield-Break Pixel Confetti Shower over both crowd flanks */}
      {bossBroken && (
        <div className="crowd-confetti-layer">
          {CONFETTI_PIECES.map((c, idx) => (
            <span
              key={idx}
              className="crowd-confetti-bit"
              style={
                {
                  left: `${c.x}%`,
                  background: c.color,
                  animationDelay: `${c.delay}s`,
                  animationDuration: `${c.dur}s`,
                  '--drift': `${c.drift}px`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      {visibleSeats.map((seat) => {
        // Show exclamation bubbles selectively on medium punches, or broadly on mega punches / shield breaks
        const showBubble =
          bossBroken
            ? seat.id % 2 === 0 || seat.row === 'front'
            : reactTier >= 4
              ? seat.id % 2 === 0 || seat.row === 'front'
              : reactTier >= 2
                ? seat.id % 3 === 0
                : false;

        const showFlash =
          Boolean(seat.hasFlash) && (bossBroken || reactTier >= 3);

        return (
          <div
            key={seat.id}
            className={`spectator-slot row-${seat.row} side-${seat.side}`}
            style={
              {
                left: `${seat.xPct}%`,
                bottom: `${seat.bottomPx}px`,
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
            <div className="spectator-actor">
              <SpectatorPixelFigure
                seat={seat}
                armsUp={isHyped}
                flashActive={showFlash}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
