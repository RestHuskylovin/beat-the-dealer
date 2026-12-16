import React from 'react';
import { createPortal } from 'react-dom';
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

      {/* 4. 超暴新星: Full-screen sky-to-card pixel lightning bolt + spreading glowing table cracks! */}
      {cardId === 'overcrit_nova' && (
        <>
          {/* Brief crisp full-screen thunder flash via body portal (zero clipping!) */}
          {typeof document !== 'undefined' &&
            createPortal(<div key={`nflash-${event.id}`} className="mfx-nova-sky-flash" />, document.body)}

          {/* Spreading Pixel Table Cracks radiating outward across the poker felt then fading out */}
          <svg
            viewBox="0 0 140 110"
            className="mfx-nova-cracks"
            shapeRendering="crispEdges"
          >
            {/* Dark charred crater core */}
            <rect x="64" y="49" width="12" height="12" fill="#05070d" />
            <rect x="62" y="51" width="16" height="8" fill="#05070d" />

            {/* Branch 1: Upper-Left jagged fissure */}
            <rect x="56" y="46" width="8" height="3" fill="#05070d" />
            <rect x="46" y="40" width="11" height="3" fill="#05070d" />
            <rect x="34" y="34" width="13" height="2" fill="#05070d" />
            <rect x="22" y="26" width="13" height="2" fill="#05070d" />
            <rect x="11" y="21" width="12" height="2" fill="#05070d" />
            <rect x="38" y="27" width="3" height="7" fill="#05070d" />
            <rect x="34" y="22" width="5" height="5" fill="#05070d" />
            {/* Electric glow inside Branch 1 */}
            <rect x="57" y="47" width="7" height="1" fill="#fde047" />
            <rect x="47" y="41" width="10" height="1" fill="#c084fc" />
            <rect x="35" y="34" width="11" height="1" fill="#fde047" />
            <rect x="23" y="26" width="11" height="1" fill="#c084fc" />
            <rect x="13" y="21" width="9" height="1" fill="#38bdf8" />

            {/* Branch 2: Upper-Right jagged fissure */}
            <rect x="76" y="46" width="9" height="3" fill="#05070d" />
            <rect x="84" y="39" width="12" height="3" fill="#05070d" />
            <rect x="95" y="32" width="13" height="2" fill="#05070d" />
            <rect x="107" y="24" width="14" height="2" fill="#05070d" />
            <rect x="119" y="18" width="11" height="2" fill="#05070d" />
            <rect x="96" y="24" width="3" height="8" fill="#05070d" />
            {/* Electric glow inside Branch 2 */}
            <rect x="76" y="47" width="8" height="1" fill="#fde047" />
            <rect x="85" y="40" width="10" height="1" fill="#c084fc" />
            <rect x="96" y="32" width="11" height="1" fill="#fde047" />
            <rect x="108" y="24" width="12" height="1" fill="#38bdf8" />

            {/* Branch 3: Far-Left horizontal split */}
            <rect x="48" y="54" width="14" height="3" fill="#05070d" />
            <rect x="32" y="56" width="17" height="2" fill="#05070d" />
            <rect x="16" y="53" width="17" height="2" fill="#05070d" />
            <rect x="4" y="55" width="13" height="2" fill="#05070d" />
            <rect x="26" y="58" width="3" height="8" fill="#05070d" />
            {/* Glow */}
            <rect x="49" y="55" width="12" height="1" fill="#fde047" />
            <rect x="33" y="56" width="15" height="1" fill="#c084fc" />
            <rect x="17" y="53" width="15" height="1" fill="#38bdf8" />

            {/* Branch 4: Far-Right horizontal split */}
            <rect x="78" y="54" width="14" height="3" fill="#05070d" />
            <rect x="91" y="57" width="17" height="2" fill="#05070d" />
            <rect x="107" y="54" width="17" height="2" fill="#05070d" />
            <rect x="123" y="56" width="13" height="2" fill="#05070d" />
            <rect x="109" y="56" width="3" height="9" fill="#05070d" />
            {/* Glow */}
            <rect x="79" y="55" width="12" height="1" fill="#fde047" />
            <rect x="92" y="57" width="15" height="1" fill="#c084fc" />
            <rect x="108" y="54" width="15" height="1" fill="#38bdf8" />

            {/* Branch 5: Lower-Left jagged fissure */}
            <rect x="57" y="61" width="8" height="3" fill="#05070d" />
            <rect x="48" y="64" width="10" height="3" fill="#05070d" />
            <rect x="37" y="71" width="12" height="3" fill="#05070d" />
            <rect x="25" y="79" width="13" height="2" fill="#05070d" />
            <rect x="14" y="88" width="12" height="2" fill="#05070d" />
            <rect x="44" y="74" width="3" height="10" fill="#05070d" />
            {/* Glow */}
            <rect x="58" y="62" width="6" height="1" fill="#fde047" />
            <rect x="49" y="65" width="8" height="1" fill="#c084fc" />
            <rect x="38" y="72" width="10" height="1" fill="#fde047" />
            <rect x="26" y="79" width="11" height="1" fill="#c084fc" />

            {/* Branch 6: Lower-Right jagged fissure */}
            <rect x="75" y="61" width="9" height="3" fill="#05070d" />
            <rect x="83" y="65" width="11" height="3" fill="#05070d" />
            <rect x="93" y="73" width="12" height="3" fill="#05070d" />
            <rect x="104" y="82" width="13" height="2" fill="#05070d" />
            <rect x="116" y="90" width="12" height="2" fill="#05070d" />
            <rect x="90" y="76" width="3" height="11" fill="#05070d" />
            {/* Glow */}
            <rect x="76" y="62" width="7" height="1" fill="#fde047" />
            <rect x="84" y="66" width="9" height="1" fill="#c084fc" />
            <rect x="94" y="74" width="10" height="1" fill="#fde047" />
            <rect x="105" y="82" width="11" height="1" fill="#38bdf8" />

            {/* White-hot impact center */}
            <rect x="66" y="51" width="8" height="8" fill="#c084fc" />
            <rect x="68" y="53" width="4" height="4" fill="#ffffff" />
          </svg>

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
