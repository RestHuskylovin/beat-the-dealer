import React from 'react';
import { createPortal } from 'react-dom';
import { GoldIcon } from './GoldIcon';

export interface MythicTriggerEvent {
  id: number;
  slotIndex: number;
  cardId: string;
  mimicGoldId?: string;
  mirrorCardId?: string;
}

interface MythicTriggerFXProps {
  event: MythicTriggerEvent;
  fast?: boolean;
}

const CROWN_SPARKLES = [
  { x: 14, y: 18, size: 16, delay: 0.0, color: '#ffffff' },
  { x: 50, y: 6, size: 20, delay: 0.05, color: '#fef08a' },
  { x: 86, y: 18, size: 16, delay: 0.1, color: '#ffffff' },
  { x: 26, y: 46, size: 13, delay: 0.14, color: '#f472b6' },
  { x: 74, y: 44, size: 13, delay: 0.08, color: '#67e8f9' },
  { x: 50, y: 34, size: 18, delay: 0.18, color: '#ffffff' },
];

const JOKER_BURST_DOTS = [
  { dx: -44, dy: -36, color: '#f43f5e' },
  { dx: 44, dy: -34, color: '#fde047' },
  { dx: -50, dy: 8, color: '#38bdf8' },
  { dx: 50, dy: 10, color: '#c084fc' },
  { dx: -28, dy: -52, color: '#4ade80' },
  { dx: 30, dy: -50, color: '#f472b6' },
  { dx: -34, dy: 38, color: '#fde047' },
  { dx: 36, dy: 36, color: '#38bdf8' },
];

const NOVA_SPARKS = [
  { dx: -95, dy: -52, color: '#fde047', sz: 7 },
  { dx: 98, dy: -46, color: '#c084fc', sz: 6 },
  { dx: -108, dy: 12, color: '#ffffff', sz: 6 },
  { dx: 106, dy: 18, color: '#38bdf8', sz: 7 },
  { dx: -76, dy: 64, color: '#fde047', sz: 6 },
  { dx: 82, dy: 62, color: '#f472b6', sz: 7 },
  { dx: -44, dy: -82, color: '#ffffff', sz: 5 },
  { dx: 48, dy: -78, color: '#fde047', sz: 6 },
  { dx: -52, dy: 42, color: '#c084fc', sz: 5 },
  { dx: 54, dy: 44, color: '#ffffff', sz: 5 },
  { dx: -18, dy: 76, color: '#38bdf8', sz: 6 },
  { dx: 22, dy: 78, color: '#fde047', sz: 5 },
];

/**
 * Dedicated bespoke pixel trigger FX for each of the 5 Mythic cards!
 * Anchored directly to the triggering 3x3 board slot so it inherits table perspective cleanly.
 */
export const MythicTriggerFX: React.FC<MythicTriggerFXProps> = ({ event, fast = false }) => {
  const { cardId, mimicGoldId, mirrorCardId } = event;
  const speedClass = fast ? 'mfx-fast' : '';

  return (
    <div key={event.id} className={`mythic-trigger-fx ${speedClass}`} aria-hidden="true">
      {/* 1. 皇冠: Radiant golden-prismatic shimmer & twinkling pixel sparkles right on the crown! */}
      {cardId === 'pack_god_hand' && (
        <div className="mfx-crown-shine-stage">
          <div className="mfx-crown-radiance" />
          {CROWN_SPARKLES.map((sp, idx) => (
            <svg
              key={idx}
              viewBox="0 0 9 9"
              className="mfx-crown-sparkle"
              shapeRendering="crispEdges"
              style={{
                left: `${sp.x}%`,
                top: `${sp.y}%`,
                width: sp.size,
                height: sp.size,
                animationDelay: `${sp.delay}s`,
              }}
            >
              <rect x="4" y="0" width="1" height="9" fill={sp.color} />
              <rect x="0" y="4" width="9" height="1" fill={sp.color} />
              <rect x="3" y="3" width="3" height="3" fill="#ffffff" />
            </svg>
          ))}
        </div>
      )}

      {/* 2. 疯狂小丑: Neon carnival burst dots + spinning diamond shockwave */}
      {cardId === 'crazy_joker' && (
        <>
          <div className="mfx-joker-diamond" />
          {JOKER_BURST_DOTS.map((d, idx) => (
            <span
              key={idx}
              className="mfx-pixel-dot"
              style={
                {
                  backgroundColor: d.color,
                  '--dx': `${d.dx}px`,
                  '--dy': `${d.dy}px`,
                } as React.CSSProperties
              }
            />
          ))}
        </>
      )}

      {/* 3. 量子魔镜: Initial leftward quantum scan wave, then crisp cyan-violet flicker frame while morphed (supports deep-copying Thousand-Face Dancer!) */}
      {cardId === 'quantum_mirror' &&
        (mirrorCardId ? (
          <>
            <div className="mfx-mirror-morph-pulse" />
            {mimicGoldId && (
              <div className="mfx-mask-mimic">
                <div className="mfx-mask-aura" />
                <div className="mfx-mask-gold-wrap">
                  <GoldIcon cardId={mimicGoldId} />
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="mfx-mirror-wave" />
            <div className="mfx-mirror-ghost g1" />
            <div className="mfx-mirror-ghost g2" />
          </>
        ))}

      {/* 4. 超暴新星: Full-screen sky-to-card pixel lightning bolt + thunder flash + sparks! */}
      {cardId === 'overcrit_nova' && (
        <>
          {/* Brief crisp full-screen thunder flash via body portal (zero clipping!) */}
          {typeof document !== 'undefined' &&
            createPortal(<div key={`nflash-${event.id}`} className="mfx-nova-sky-flash" />, document.body)}

          {/* Giant Sky-to-Card Pixel Lightning Bolt extending all the way past the top of the screen! */}
          <svg
            viewBox="0 0 64 260"
            preserveAspectRatio="none"
            className="mfx-nova-sky-bolt"
            shapeRendering="crispEdges"
          >
            {/* Outer violet plasma halo */}
            <rect x="28" y="0" width="10" height="34" fill="#a855f7" opacity="0.85" />
            <rect x="22" y="30" width="14" height="32" fill="#a855f7" opacity="0.85" />
            <rect x="30" y="58" width="14" height="34" fill="#a855f7" opacity="0.85" />
            <rect x="20" y="88" width="16" height="34" fill="#a855f7" opacity="0.85" />
            <rect x="28" y="118" width="14" height="36" fill="#a855f7" opacity="0.85" />
            <rect x="22" y="150" width="15" height="34" fill="#a855f7" opacity="0.85" />
            <rect x="28" y="180" width="13" height="38" fill="#a855f7" opacity="0.85" />
            <rect x="26" y="214" width="12" height="46" fill="#a855f7" opacity="0.85" />

            {/* Side forked lightning branches */}
            <rect x="14" y="42" width="10" height="4" fill="#c084fc" />
            <rect x="8" y="46" width="8" height="4" fill="#fde047" />
            <rect x="4" y="50" width="5" height="3" fill="#ffffff" />

            <rect x="42" y="74" width="10" height="4" fill="#c084fc" />
            <rect x="50" y="78" width="8" height="4" fill="#fde047" />
            <rect x="56" y="82" width="5" height="3" fill="#ffffff" />

            <rect x="12" y="138" width="12" height="4" fill="#38bdf8" />
            <rect x="6" y="142" width="8" height="4" fill="#fde047" />

            <rect x="40" y="168" width="11" height="4" fill="#c084fc" />
            <rect x="48" y="172" width="8" height="4" fill="#38bdf8" />

            {/* Mid bright gold electric core */}
            <rect x="30" y="0" width="6" height="32" fill="#fde047" />
            <rect x="25" y="30" width="8" height="30" fill="#fde047" />
            <rect x="32" y="58" width="8" height="32" fill="#fde047" />
            <rect x="24" y="88" width="10" height="32" fill="#fde047" />
            <rect x="30" y="118" width="8" height="34" fill="#fde047" />
            <rect x="25" y="150" width="9" height="32" fill="#fde047" />
            <rect x="30" y="180" width="7" height="36" fill="#fde047" />
            <rect x="29" y="214" width="6" height="46" fill="#fde047" />

            {/* Blinding white inner bolt spine */}
            <rect x="32" y="0" width="2" height="32" fill="#ffffff" />
            <rect x="28" y="30" width="3" height="30" fill="#ffffff" />
            <rect x="35" y="58" width="3" height="32" fill="#ffffff" />
            <rect x="27" y="88" width="4" height="32" fill="#ffffff" />
            <rect x="33" y="118" width="3" height="34" fill="#ffffff" />
            <rect x="28" y="150" width="3" height="32" fill="#ffffff" />
            <rect x="32" y="180" width="3" height="36" fill="#ffffff" />
            <rect x="31" y="214" width="2" height="46" fill="#ffffff" />
          </svg>

          {/* Expanding electric shock ring + wide-scattering pixel sparks */}
          <div className="mfx-nova-ring" />
          {NOVA_SPARKS.map((s, idx) => (
            <span
              key={idx}
              className="mfx-pixel-dot mfx-nova-spark"
              style={
                {
                  width: s.sz,
                  height: s.sz,
                  backgroundColor: s.color,
                  '--dx': `${s.dx}px`,
                  '--dy': `${s.dy}px`,
                } as React.CSSProperties
              }
            />
          ))}
        </>
      )}

      {/* 5. 千面舞者: Prismatic spin ring OR flashing phantom Gold card icon per mimic! */}
      {cardId === 'thousand_mask' &&
        (mimicGoldId ? (
          <div className="mfx-mask-mimic">
            <div className="mfx-mask-aura" />
            <div className="mfx-mask-gold-wrap">
              <GoldIcon cardId={mimicGoldId} />
            </div>
          </div>
        ) : (
          <>
            <div className="mfx-mask-burst-ring" />
            <div className="mfx-mask-burst-ring r2" />
          </>
        ))}
    </div>
  );
};
