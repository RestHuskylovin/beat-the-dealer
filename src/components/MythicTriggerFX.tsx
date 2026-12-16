import React from 'react';
import { GoldIcon } from './GoldIcon';

export interface MythicTriggerEvent {
  id: number;
  slotIndex: number;
  cardId: string;
  mimicGoldId?: string;
}

interface MythicTriggerFXProps {
  event: MythicTriggerEvent;
  fast?: boolean;
}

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
  { dx: -42, dy: -26, color: '#fde047' },
  { dx: 42, dy: -22, color: '#c084fc' },
  { dx: -36, dy: 28, color: '#38bdf8' },
  { dx: 38, dy: 26, color: '#fde047' },
  { dx: 0, dy: -54, color: '#ffffff' },
  { dx: 0, dy: 42, color: '#f472b6' },
];

/**
 * Dedicated 0.35s bespoke pixel trigger FX for each of the 5 Mythic cards!
 * Anchored directly to the triggering 3x3 board slot so it inherits table perspective cleanly.
 */
export const MythicTriggerFX: React.FC<MythicTriggerFXProps> = ({ event, fast = false }) => {
  const { cardId, mimicGoldId } = event;
  const speedClass = fast ? 'mfx-fast' : '';

  return (
    <div key={event.id} className={`mythic-trigger-fx ${speedClass}`} aria-hidden="true">
      {/* 1. 神之发牌手: Vertical prismatic god-pillar + dual expanding crown rings */}
      {cardId === 'pack_god_hand' && (
        <>
          <div className="mfx-god-pillar" />
          <div className="mfx-god-ring r1" />
          <div className="mfx-god-ring r2" />
          <div className="mfx-god-slash" />
        </>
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

      {/* 3. 量子魔镜: Leftward cyan-violet quantum scan wave + twin holographic ghosts */}
      {cardId === 'quantum_mirror' && (
        <>
          <div className="mfx-mirror-wave" />
          <div className="mfx-mirror-ghost g1" />
          <div className="mfx-mirror-ghost g2" />
        </>
      )}

      {/* 4. 超暴新星: Sharp purple-gold pixel lightning bolt from overhead + electric sparks */}
      {cardId === 'overcrit_nova' && (
        <>
          <svg
            viewBox="0 0 24 44"
            className="mfx-nova-bolt"
            shapeRendering="crispEdges"
          >
            <rect x="13" y="0" width="5" height="6" fill="#c084fc" />
            <rect x="14" y="0" width="3" height="6" fill="#ffffff" />
            <rect x="9" y="6" width="6" height="6" fill="#c084fc" />
            <rect x="10" y="6" width="4" height="6" fill="#fde047" />
            <rect x="5" y="12" width="12" height="5" fill="#c084fc" />
            <rect x="7" y="12" width="8" height="5" fill="#ffffff" />
            <rect x="10" y="17" width="7" height="6" fill="#fde047" />
            <rect x="11" y="17" width="4" height="6" fill="#ffffff" />
            <rect x="7" y="23" width="8" height="6" fill="#c084fc" />
            <rect x="9" y="23" width="4" height="6" fill="#fde047" />
            <rect x="9" y="29" width="5" height="8" fill="#ffffff" />
            <rect x="10" y="37" width="3" height="7" fill="#fde047" />
          </svg>
          <div className="mfx-nova-ring" />
          {NOVA_SPARKS.map((s, idx) => (
            <span
              key={idx}
              className="mfx-pixel-dot"
              style={
                {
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
