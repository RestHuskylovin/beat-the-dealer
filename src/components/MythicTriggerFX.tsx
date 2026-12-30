import React from 'react';
import { createPortal } from 'react-dom';
import { SlotSymbol } from '../engine/gameLogic';
import { GoldIcon } from './GoldIcon';

export interface MythicTriggerEvent {
  id: number;
  slotIndex: number;
  cardId: string;
  mythicTier?: 'normal' | 'awakened';
  mythicCount?: number;
  mimicGoldId?: string;
  mirrorCardId?: string;
  diceValues?: [number, number];
  slotSymbols?: [SlotSymbol, SlotSymbol, SlotSymbol];
}

const PixelSlotReelIcon: React.FC<{ symbol: SlotSymbol }> = ({ symbol }) => {
  switch (symbol) {
    case 'cherry':
      return (
        <svg viewBox="0 0 12 12" className="mfx-reel-svg" shapeRendering="crispEdges">
          <rect x="5" y="1" width="3" height="1" fill="#22c55e" />
          <rect x="4" y="2" width="1" height="4" fill="#16a34a" />
          <rect x="7" y="2" width="1" height="5" fill="#16a34a" />
          <rect x="2" y="6" width="4" height="4" fill="#0f172a" />
          <rect x="3" y="7" width="2" height="2" fill="#ef4444" />
          <rect x="3" y="7" width="1" height="1" fill="#fca5a5" />
          <rect x="6" y="7" width="4" height="4" fill="#0f172a" />
          <rect x="7" y="8" width="2" height="2" fill="#dc2626" />
          <rect x="7" y="8" width="1" height="1" fill="#fca5a5" />
        </svg>
      );
    case 'bell':
      return (
        <svg viewBox="0 0 12 12" className="mfx-reel-svg" shapeRendering="crispEdges">
          <rect x="5" y="1" width="2" height="2" fill="#0f172a" />
          <rect x="3" y="2" width="6" height="6" fill="#0f172a" />
          <rect x="2" y="7" width="8" height="3" fill="#0f172a" />
          <rect x="5" y="10" width="2" height="1" fill="#0f172a" />
          <rect x="4" y="3" width="4" height="5" fill="#f59e0b" />
          <rect x="3" y="8" width="6" height="1" fill="#fde047" />
          <rect x="5" y="3" width="2" height="4" fill="#fef08a" />
          <rect x="5" y="9" width="2" height="1" fill="#b45309" />
        </svg>
      );
    case 'diamond':
      return (
        <svg viewBox="0 0 12 12" className="mfx-reel-svg" shapeRendering="crispEdges">
          <rect x="3" y="2" width="6" height="1" fill="#0f172a" />
          <rect x="1" y="3" width="10" height="3" fill="#0f172a" />
          <rect x="2" y="6" width="8" height="2" fill="#0f172a" />
          <rect x="4" y="8" width="4" height="2" fill="#0f172a" />
          <rect x="5" y="10" width="2" height="1" fill="#0f172a" />
          <rect x="3" y="3" width="6" height="2" fill="#7dd3fc" />
          <rect x="5" y="3" width="2" height="2" fill="#ffffff" />
          <rect x="2" y="5" width="8" height="1" fill="#38bdf8" />
          <rect x="3" y="6" width="6" height="2" fill="#0284c7" />
          <rect x="5" y="8" width="2" height="2" fill="#38bdf8" />
        </svg>
      );
    case 'seven':
    default:
      return (
        <svg viewBox="0 0 12 12" className="mfx-reel-svg" shapeRendering="crispEdges">
          <rect x="1" y="1" width="10" height="4" fill="#0f172a" />
          <rect x="6" y="5" width="4" height="2" fill="#0f172a" />
          <rect x="5" y="7" width="4" height="2" fill="#0f172a" />
          <rect x="4" y="9" width="4" height="2" fill="#0f172a" />
          <rect x="2" y="2" width="8" height="2" fill="#ef4444" />
          <rect x="2" y="2" width="7" height="1" fill="#fde047" />
          <rect x="7" y="4" width="2" height="2" fill="#dc2626" />
          <rect x="6" y="6" width="2" height="2" fill="#ef4444" />
          <rect x="5" y="8" width="2" height="2" fill="#dc2626" />
        </svg>
      );
  }
};

const DIE_PIPS: Record<number, [number, number][]> = {
  1: [[5, 5]],
  2: [[2, 2], [8, 8]],
  3: [[2, 2], [5, 5], [8, 8]],
  4: [[2, 2], [8, 2], [2, 8], [8, 8]],
  5: [[2, 2], [8, 2], [5, 5], [2, 8], [8, 8]],
  6: [[2, 2], [8, 2], [2, 5], [8, 5], [2, 8], [8, 8]],
};

const PixelDieFace: React.FC<{ value: number; crimson?: boolean }> = ({ value, crimson = false }) => {
  const pips = DIE_PIPS[value] ?? DIE_PIPS[1];
  const bg = crimson ? '#dc2626' : '#f8fafc';
  const shade = crimson ? '#991b1b' : '#cbd5e1';
  const pipColor = crimson ? '#ffffff' : value === 1 || value === 4 ? '#dc2626' : '#111827';
  return (
    <svg viewBox="0 0 12 12" className="mfx-die-svg" shapeRendering="crispEdges">
      <rect x="1" y="0" width="10" height="1" fill="#0f172a" />
      <rect x="0" y="1" width="12" height="10" fill="#0f172a" />
      <rect x="1" y="11" width="10" height="1" fill="#0f172a" />
      <rect x="1" y="1" width="10" height="10" fill={bg} />
      <rect x="1" y="10" width="10" height="1" fill={shade} />
      <rect x="10" y="1" width="1" height="10" fill={shade} />
      {pips.map(([px, py], i) => (
        <rect key={i} x={px} y={py} width="2" height="2" fill={pipColor} />
      ))}
    </svg>
  );
};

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

const CAT_COINS = [
  { dx: -44, dy: -46, delay: 0.0 },
  { dx: 46, dy: -48, delay: 0.03 },
  { dx: -54, dy: -12, delay: 0.06 },
  { dx: 56, dy: -10, delay: 0.04 },
  { dx: -26, dy: -62, delay: 0.08 },
  { dx: 28, dy: -60, delay: 0.02 },
  { dx: -36, dy: 24, delay: 0.07 },
  { dx: 38, dy: 22, delay: 0.05 },
];

/**
 * Dedicated bespoke pixel trigger FX for each of the 5 Mythic cards!
 * Anchored directly to the triggering 3x3 board slot so it inherits table perspective cleanly.
 */
export const MythicTriggerFX: React.FC<MythicTriggerFXProps> = ({ event, fast = false }) => {
  const { cardId, mimicGoldId, mirrorCardId, diceValues, slotSymbols } = event;
  const speedClass = fast ? 'mfx-fast' : '';
  // When Quantum Mirror morphs into a Mythic card, also play that copied Mythic card's bespoke FX!
  const effectiveCardId = cardId === 'quantum_mirror' && mirrorCardId ? mirrorCardId : cardId;

  const flatSurfaceClass =
    effectiveCardId === 'mj_lvyise' ||
    effectiveCardId === 'mj_shisanyao' ||
    effectiveCardId === 'dice_mythic_sixfold' ||
    effectiveCardId === 'dice_gold_split'
      ? 'mfx-flat-surface'
      : '';

  return (
    <div key={event.id} className={`mythic-trigger-fx ${speedClass} ${flatSurfaceClass}`} aria-hidden="true">
      {/* 1. 皇冠: Radiant golden-prismatic shimmer & twinkling pixel sparkles right on the crown! */}
      {effectiveCardId === 'pack_god_hand' && (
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

      {/* 2. 疯狂小丑: Pixel jester head pops up from card, puts on the floating hat, shakes head playfully, then ducks back! */}
      {effectiveCardId === 'crazy_joker' && (
        <>
          <div className="mfx-joker-popup-stage">
            <div className="mfx-joker-rig">
              <svg viewBox="0 0 18 28" className="mfx-joker-svg" shapeRendering="crispEdges">
                {/* Lower Layer: Mischievous Pixel Jester Head rising up into the hat! */}
                <g className="mfx-joker-head-layer">
                  {/* Head dark outline */}
                  <rect x="4" y="13" width="10" height="10" fill="#0f172a" />
                  <rect x="3" y="15" width="12" height="6" fill="#0f172a" />
                  {/* Ruff collar outline */}
                  <rect x="2" y="23" width="14" height="4" fill="#0f172a" />

                  {/* Pale jester face */}
                  <rect x="4" y="14" width="10" height="8" fill="#f8fafc" />
                  <rect x="5" y="22" width="8" height="1" fill="#e2e8f0" />

                  {/* Dramatic clown eye makeup (crimson left / cyan right) + sharp eyes */}
                  <rect x="5" y="15" width="3" height="3" fill="#f43f5e" />
                  <rect x="6" y="16" width="1" height="1" fill="#0f172a" />
                  <rect x="10" y="15" width="3" height="3" fill="#38bdf8" />
                  <rect x="11" y="16" width="1" height="1" fill="#0f172a" />

                  {/* Bright red clown nose */}
                  <rect x="8" y="17" width="2" height="2" fill="#e11d48" />
                  <rect x="8" y="17" width="1" height="1" fill="#fda4af" />

                  {/* Wide mischievous grinning mouth */}
                  <rect x="5" y="19" width="1" height="1" fill="#dc2626" />
                  <rect x="12" y="19" width="1" height="1" fill="#dc2626" />
                  <rect x="6" y="20" width="6" height="2" fill="#dc2626" />
                  <rect x="7" y="20" width="4" height="1" fill="#ffffff" />

                  {/* Classic ruffled jester collar */}
                  <rect x="3" y="24" width="3" height="2" fill="#f472b6" />
                  <rect x="6" y="24" width="3" height="2" fill="#fde047" />
                  <rect x="9" y="24" width="3" height="2" fill="#38bdf8" />
                  <rect x="12" y="24" width="3" height="2" fill="#c084fc" />
                </g>

                {/* Upper Layer: Exact matching 3-horn neon jester hat lifted slightly as head wears it! */}
                <g className="mfx-joker-hat-layer">
                  <rect x="1" y="5" width="3" height="3" fill="#0f172a" />
                  <rect x="7" y="1" width="4" height="3" fill="#0f172a" />
                  <rect x="14" y="5" width="3" height="3" fill="#0f172a" />
                  <rect x="3" y="7" width="12" height="8" fill="#0f172a" />
                  {/* Left horn */}
                  <rect x="2" y="6" width="2" height="2" fill="#fde047" />
                  <rect x="3" y="7" width="3" height="4" fill="#f43f5e" />
                  <rect x="4" y="9" width="3" height="4" fill="#f472b6" />
                  {/* Center horn */}
                  <rect x="8" y="2" width="2" height="2" fill="#fde047" />
                  <rect x="7" y="4" width="4" height="7" fill="#a855f7" />
                  <rect x="8" y="4" width="2" height="5" fill="#c084fc" />
                  {/* Right horn */}
                  <rect x="14" y="6" width="2" height="2" fill="#fde047" />
                  <rect x="12" y="7" width="3" height="4" fill="#0ea5e9" />
                  <rect x="11" y="9" width="3" height="4" fill="#38bdf8" />
                  {/* Jester headband */}
                  <rect x="4" y="12" width="10" height="2" fill="#fef08a" />
                  <rect x="6" y="12" width="2" height="2" fill="#f43f5e" />
                  <rect x="10" y="12" width="2" height="2" fill="#38bdf8" />
                </g>
              </svg>
            </div>
          </div>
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

      {/* 3. 量子魔镜: Initial leftward quantum scan wave, then crisp cyan-violet flicker frame while morphed */}
      {cardId === 'quantum_mirror' &&
        (mirrorCardId ? (
          <div className="mfx-mirror-morph-pulse" />
        ) : (
          <>
            <div className="mfx-mirror-wave" />
            <div className="mfx-mirror-ghost g1" />
            <div className="mfx-mirror-ghost g2" />
          </>
        ))}

      {/* 4. 超暴新星: Full-screen sky-to-card pixel lightning bolt + thunder flash + sparks! */}
      {effectiveCardId === 'overcrit_nova' && (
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
      {effectiveCardId === 'thousand_mask' &&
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

      {/* 6. 招财猫: Golden lucky aura + burst of pixel coins (original floating hologram hops directly with zero swap/flicker!) */}
      {cardId === 'lucky_cat' && (
        <>
          <div className="mfx-cat-aura" />
          {CAT_COINS.map((c, idx) => (
            <svg
              key={idx}
              viewBox="0 0 8 8"
              className="mfx-cat-coin"
              shapeRendering="crispEdges"
              style={
                {
                  animationDelay: `${c.delay}s`,
                  '--dx': `${c.dx}px`,
                  '--dy': `${c.dy}px`,
                } as React.CSSProperties
              }
            >
              <rect x="2" y="0" width="4" height="8" fill="#92400e" />
              <rect x="0" y="2" width="8" height="4" fill="#92400e" />
              <rect x="1" y="1" width="6" height="6" fill="#f59e0b" />
              <rect x="2" y="1" width="4" height="6" fill="#fde047" />
              <rect x="3" y="3" width="2" height="2" fill="#b45309" />
              <rect x="2" y="2" width="1" height="1" fill="#ffffff" />
            </svg>
          ))}
        </>
      )}
      {/* 7. 命运骰子: Twin pixel dice tumble & land showing the actual rolled faces (golden flash on Doubles!) */}
      {cardId === 'fate_dice' && diceValues && (
        <div className={`mfx-dice-stage ${diceValues[0] === diceValues[1] ? 'is-doubles' : ''}`}>
          {diceValues[0] === diceValues[1] && <div className="mfx-dice-doubles-aura" />}
          <div className="mfx-die-wrap d1">
            <PixelDieFace value={diceValues[0]} crimson />
          </div>
          <div className="mfx-die-wrap d2">
            <PixelDieFace value={diceValues[1]} />
          </div>
        </div>
      )}
      {/* 8. 老虎机: 3-reel sequential pixel slot stop animation (golden rainbow jackpot burst on triples!) */}
      {effectiveCardId === 'slot_machine' && slotSymbols && (() => {
        const isJackpot = slotSymbols[0] === slotSymbols[1] && slotSymbols[1] === slotSymbols[2];
        const is777 = isJackpot && slotSymbols[0] === 'seven';
        return (
          <div className={`mfx-slot-stage ${isJackpot ? 'is-jackpot' : ''} ${is777 ? 'is-777' : ''}`}>
            {isJackpot && <div className="mfx-slot-jackpot-aura" />}
            <div className="mfx-slot-cabinet">
              {slotSymbols.map((sym, rIdx) => (
                <div
                  key={rIdx}
                  className="mfx-slot-reel"
                  style={{ animationDelay: `${rIdx * (fast ? 0.05 : 0.09)}s` }}
                >
                  <PixelSlotReelIcon symbol={sym} />
                </div>
              ))}
            </div>
          </div>
        );
      })()}
      {/* 9. 第二关彩卡 · 天胡: 方案 1 蓬松像素云双档特效 (一档: 蓬松白金云轻飘 + 星点; 二档: 蓬松五彩云飘过 + 迷你像素金雷!) */}
      {effectiveCardId === 'mj_tianhu' && (() => {
        const isAwakened = event.mythicTier === 'awakened';
        return (
          <div className={`mfx-tianhu-stage ${isAwakened ? 'is-awakened' : ''}`}>
            <div className="mfx-tianhu-cloud-wrap">
              {/* Gentle breeze streaks trailing behind the drifting cloud */}
              <div className="mfx-tianhu-wind w1" />
              <div className="mfx-tianhu-wind w2" />

              {/* Crisp pixel puffy cloud ☁️ SVG */}
              {isAwakened ? (
                <svg viewBox="0 0 28 16" className="mfx-tianhu-cloud-svg is-rainbow" shapeRendering="crispEdges">
                  {/* Soft purple-ink pixel outline */}
                  <path
                    fill="#362256"
                    d="M12 1h6v1h2v1h1v1h2v1h2v1h1v2h1v3h-1v2h-1v1H3v-1H2v-2H1V8h1V6h2V5h2V4h2V3h2V2h2V1z"
                  />
                  {/* Rainbow pastel fluffy body: cyan -> violet -> pink -> gold */}
                  {/* Left Cyan section */}
                  <rect x="2" y="8" width="6" height="4" fill="#60deff" />
                  <rect x="4" y="6" width="4" height="6" fill="#c4f8ff" />
                  <rect x="3" y="11" width="5" height="2" fill="#3ea2e4" />
                  {/* Mid-left Violet section */}
                  <rect x="8" y="4" width="6" height="8" fill="#b686f8" />
                  <rect x="8" y="11" width="6" height="2" fill="#9a64d8" />
                  {/* Mid-right Pink section */}
                  <rect x="14" y="3" width="6" height="9" fill="#fc98d8" />
                  <rect x="14" y="11" width="6" height="2" fill="#ba62d4" />
                  {/* Right Gold section */}
                  <rect x="20" y="5" width="5" height="7" fill="#fde068" />
                  <rect x="24" y="8" width="2" height="4" fill="#fde068" />
                  <rect x="20" y="11" width="5" height="2" fill="#e8985c" />
                  {/* Fluffy bright white/cream top dome highlights */}
                  <rect x="12" y="2" width="6" height="2" fill="#ffffff" />
                  <rect x="10" y="3" width="3" height="2" fill="#ffffff" />
                  <rect x="18" y="3" width="2" height="2" fill="#fffcd6" />
                  <rect x="6" y="5" width="4" height="2" fill="#ffffff" />
                  <rect x="20" y="5" width="3" height="2" fill="#fffcd6" />
                  <rect x="3" y="7" width="3" height="2" fill="#ffffff" />
                  <rect x="23" y="7" width="2" height="2" fill="#fffcd6" />
                </svg>
              ) : (
                <svg viewBox="0 0 22 13" className="mfx-tianhu-cloud-svg" shapeRendering="crispEdges">
                  {/* Soft warm-brown outline */}
                  <path
                    fill="#4a3a2a"
                    d="M8 1h5v1h2v1h1v1h2v1h2v1h1v3h-1v2h-1v1H3v-1H2V9H1V7h1V5h2V4h2V3h1V2h1V1z"
                  />
                  {/* Warm ivory-gold puffy body */}
                  <rect x="2" y="7" width="18" height="3" fill="#fce8ae" />
                  <rect x="4" y="5" width="14" height="4" fill="#fff8e2" />
                  <rect x="7" y="3" width="8" height="4" fill="#fff8e2" />
                  {/* Fluffy pure-white top dome rim */}
                  <rect x="8" y="2" width="5" height="2" fill="#ffffff" />
                  <rect x="6" y="4" width="3" height="1" fill="#ffffff" />
                  <rect x="13" y="3" width="2" height="2" fill="#ffffff" />
                  <rect x="4" y="5" width="3" height="2" fill="#ffffff" />
                  <rect x="15" y="5" width="3" height="2" fill="#ffffff" />
                  <rect x="2" y="7" width="2" height="1" fill="#ffffff" />
                  {/* Warm soft amber belly shadow */}
                  <rect x="3" y="10" width="16" height="1" fill="#e8c67e" />
                </svg>
              )}

              {/* Awakened Tier 2 only: crisp mini golden pixel lightning bolt from bottom of rainbow cloud */}
              {isAwakened && (
                <svg viewBox="0 0 10 14" className="mfx-tianhu-mini-bolt" shapeRendering="crispEdges">
                  <rect x="5" y="0" width="2" height="2" fill="#ffffff" />
                  <rect x="4" y="2" width="2" height="2" fill="#fde068" />
                  <rect x="2" y="4" width="4" height="2" fill="#ffffff" />
                  <rect x="4" y="6" width="3" height="2" fill="#fde068" />
                  <rect x="6" y="8" width="2" height="2" fill="#ffffff" />
                  <rect x="4" y="10" width="2" height="2" fill="#e8ae30" />
                  <rect x="3" y="12" width="2" height="2" fill="#ffffff" />
                </svg>
              )}
            </div>

            {/* Subtle floating sparkles (no weird circles!) */}
            <span className="mfx-tianhu-star s1" />
            <span className="mfx-tianhu-star s2" />
            <span className="mfx-tianhu-star s3" />
            {isAwakened && <span className="mfx-tianhu-star s4" />}
          </div>
        );
      })()}

      {/* 10. 第二关彩卡 · 海底捞月: 1:1 复原预览图原版像素贴图 (均匀加粗轮廓月亮 + 贴脚浪花!) */}
      {effectiveCardId === 'mj_haidi' && (() => {
        const isAwakened = event.mythicTier === 'awakened';
        return (
          <div className={`mfx-haidi-stage ${isAwakened ? 'is-awakened' : ''}`}>
            <div className="mfx-haidi-moon-wrap">
              <img
                src={`assets/mahjong/${isAwakened ? 'fx_haidi_moon_2' : 'fx_haidi_moon_1'}.png?v=v0.31.5`}
                alt=""
                className={`mfx-haidi-moon-svg ${isAwakened ? 'is-full' : ''}`}
                draggable={false}
              />
            </div>

            <div className="mfx-haidi-wave-wrap">
              <img
                src={`assets/mahjong/${isAwakened ? 'fx_haidi_wave_2' : 'fx_haidi_wave_1'}.png?v=v0.31.5`}
                alt=""
                className="mfx-haidi-wave-svg"
                draggable={false}
              />
            </div>

            <span className="mfx-haidi-drop d1" />
            <span className="mfx-haidi-drop d2" />
            <span className="mfx-haidi-drop d3" />
            {isAwakened && (
              <>
                <span className="mfx-haidi-drop d4" />
                <span className="mfx-haidi-drop d5" />
                <span className="mfx-haidi-drop d6" />
              </>
            )}
          </div>
        );
      })()}

      {/* 11. 第二关彩卡 · 金钩钓: 1:1 像素纯金大钩上挑双档特效 (一档: 纯金钩快挑; 二档: 幻彩金钩挑起璀璨星珠 + 星芒迸射!) */}
      {effectiveCardId === 'mj_jingoudiao' && (() => {
        const isAwakened = event.mythicTier === 'awakened';
        return (
          <div className={`mfx-hook-stage ${isAwakened ? 'is-awakened' : ''}`}>
            <div className="mfx-hook-wrap">
              <img
                src={`assets/mahjong/${isAwakened ? 'fx_jingoudiao_hook_2' : 'fx_jingoudiao_hook_1'}.png?v=v0.31.6`}
                alt=""
                className="mfx-hook-img"
                draggable={false}
              />
            </div>
            <span className="mfx-hook-spark s1" />
            <span className="mfx-hook-spark s2" />
            <span className="mfx-hook-spark s3" />
            {isAwakened && (
              <>
                <span className="mfx-hook-spark s4" />
                <span className="mfx-hook-spark s5" />
              </>
            )}
          </div>
        );
      })()}

      {/* 12. 第二关彩卡 · 十三幺: 牌面同款 1:1 双色像素十三星环贴面微升旋转 (一档: 13星转一圈; 二档国士无双: 大十三星环+白金芯星高速旋转!) */}
      {effectiveCardId === 'mj_shisanyao' && (() => {
        const isAwakened = event.mythicTier === 'awakened';
        return (
          <div className={`mfx-13star-stage ${isAwakened ? 'is-awakened' : ''}`}>
            <div className="mfx-13star-orbit">
              <img
                src={`assets/mahjong/${isAwakened ? 'fx_shisanyao_ring_2' : 'fx_shisanyao_ring_1'}.png?v=v0.31.8`}
                alt=""
                className="mfx-13star-img"
                draggable={false}
              />
            </div>
          </div>
        );
      })()}

      {/* 13. 第二关彩卡 · 九莲宝灯: 动态点灯双档特效 (一档: 按场上最多同门张数居中依次点亮 1~5 盏迷你莲花灯; 二档清一色: 9 盏满弧连闪!) */}
      {effectiveCardId === 'mj_jiulian' && (() => {
        const isAwakened = event.mythicTier === 'awakened';
        const lampCount = isAwakened ? 9 : Math.max(1, Math.min(5, event.mythicCount ?? 1));
        const stepDeg = isAwakened ? 132 / 8 : 18;
        const startDeg = -90 - ((lampCount - 1) * stepDeg) / 2;
        const rx = isAwakened ? 42 : 36;
        const ry = isAwakened ? 32 : 28;
        return (
          <div className={`mfx-jiulian-stage ${isAwakened ? 'is-awakened' : ''}`}>
            <div className="mfx-jiulian-arc">
              {Array.from({ length: lampCount }).map((_, idx) => {
                const deg = startDeg + idx * stepDeg;
                const rad = (deg * Math.PI) / 180;
                const lx = Math.round(Math.cos(rad) * rx);
                const ly = Math.round(Math.sin(rad) * ry);
                return (
                  <img
                    key={idx}
                    src="assets/mahjong/fx_jiulian_lamp_mini.png?v=v0.31.10"
                    alt=""
                    className="mfx-jiulian-mini"
                    draggable={false}
                    style={
                      {
                        '--lx': `${lx}px`,
                        '--ly': `${ly}px`,
                        animationDelay: `${idx * (fast ? 0.018 : 0.036)}s`,
                      } as React.CSSProperties
                    }
                  />
                );
              })}
            </div>
            <span className="mfx-jiulian-ember e1" />
            <span className="mfx-jiulian-ember e2" />
            {isAwakened && <span className="mfx-jiulian-ember e3" />}
          </div>
        );
      })()}

      {/* 14. 第二关彩卡 · 杠上开花: 1:1 像素梅花/花瓣雨双档特效 (一档补杠: 3片朱红花瓣快闪飘散; 二档满3次绽放: 大号朱红金蕊梅花盛开 + 5片花瓣雨!) */}
      {effectiveCardId === 'mj_gangshangkaihua' && (() => {
        const isAwakened = event.mythicTier === 'awakened';
        return (
          <div className={`mfx-gang-stage ${isAwakened ? 'is-awakened' : ''}`}>
            {isAwakened && (
              <div className="mfx-gang-blossom-wrap">
                <img
                  src="assets/mahjong/fx_gang_blossom.png?v=v0.31.11"
                  alt=""
                  className="mfx-gang-blossom-img"
                  draggable={false}
                />
              </div>
            )}
            <img src="assets/mahjong/fx_gang_petal.png?v=v0.31.11" alt="" className="mfx-gang-petal p1" draggable={false} />
            <img src="assets/mahjong/fx_gang_petal.png?v=v0.31.11" alt="" className="mfx-gang-petal p2" draggable={false} />
            <img src="assets/mahjong/fx_gang_petal.png?v=v0.31.11" alt="" className="mfx-gang-petal p3" draggable={false} />
            {isAwakened && (
              <>
                <img src="assets/mahjong/fx_gang_petal.png?v=v0.31.11" alt="" className="mfx-gang-petal p4" draggable={false} />
                <img src="assets/mahjong/fx_gang_petal.png?v=v0.31.11" alt="" className="mfx-gang-petal p5" draggable={false} />
              </>
            )}
          </div>
        );
      })()}

      {/* 15. 第二关彩卡 · 绿一色: 紧贴牌面三段式翡翠反光 (滑入牌中 -> 停留 -> 叮！闪星 -> 滑出离开!) */}
      {effectiveCardId === 'mj_lvyise' && (() => {
        const isAwakened = event.mythicTier === 'awakened';
        return (
          <div className={`mfx-jade-reflect-stage ${isAwakened ? 'is-awakened' : ''}`}>
            <div className="mfx-jade-clip">
              {isAwakened && <div className="mfx-jade-transmute" />}
              <div className="mfx-jade-sweep" />
            </div>
            <div className="mfx-jade-glint g-main" />
            {isAwakened && (
              <>
                <div className="mfx-jade-glint g-sub1" />
                <div className="mfx-jade-glint g-sub2" />
              </>
            )}
          </div>
        );
      })()}
      {/* 16. 第三关彩卡 · 天命六相骰: 精确对齐 48x64 骰心的六色晶面扫光 + 像素八芒星芒 (1白/2红/3绿/4蓝/5紫/6金) */}
      {effectiveCardId === 'dice_mythic_sixfold' && (() => {
        const face = event.mythicCount ?? 6;
        const palette: Record<number, { main: string; light: string; core: string; glow: string }> = {
          1: { main: '#e2e8f0', light: '#ffffff', core: '#ffffff', glow: 'rgba(255,255,255,0.92)' },
          2: { main: '#ff245a', light: '#ff7aa0', core: '#ffe4ec', glow: 'rgba(255,36,90,0.95)' },
          3: { main: '#12e868', light: '#7effb0', core: '#e6ffef', glow: 'rgba(18,232,104,0.92)' },
          4: { main: '#10bfff', light: '#7ce4ff', core: '#e0f7ff', glow: 'rgba(16,191,255,0.95)' },
          5: { main: '#b448ff', light: '#de9eff', core: '#f5e6ff', glow: 'rgba(180,72,255,0.95)' },
          6: { main: '#ffae0c', light: '#ffe066', core: '#fffbe0', glow: 'rgba(255,174,12,0.96)' },
        };
        const p = palette[face] ?? palette[6];
        const clipId = `sf-clip-${event.id}`;
        const gradId = `sf-grad-${event.id}`;
        return (
          <div
            className={`mfx-sixfold-stage face-${face}`}
            style={{ ['--sf-glow' as string]: p.glow }}
          >
            <svg
              viewBox="0 0 48 64"
              preserveAspectRatio="xMidYMid meet"
              className="mfx-sixfold-svg"
              shapeRendering="crispEdges"
            >
              <defs>
                <clipPath id={clipId}>
                  <rect x="6" y="13" width="35" height="35" rx="5" />
                </clipPath>
                <radialGradient id={gradId} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={p.light} stopOpacity="0.92" />
                  <stop offset="52%" stopColor={p.main} stopOpacity="0.58" />
                  <stop offset="100%" stopColor={p.main} stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Layer 1: Clipped rich colored crystal wash + diagonal sheen sweep inside the 35x35 face */}
              <g clipPath={`url(#${clipId})`}>
                <circle cx="23.5" cy="30.5" r="18" fill={`url(#${gradId})`} className="mfx-sf-aura" />
                <polygon
                  points="-10,13 6,13 -8,48 -24,48"
                  fill={p.light}
                  opacity="0.72"
                  className="mfx-sf-sweep"
                />
                <polygon
                  points="6,13 13,13 -1,48 -8,48"
                  fill={p.main}
                  opacity="0.82"
                  className="mfx-sf-sweep"
                />
              </g>

              {/* Layer 2: Exact dead-center (23.5, 30.5) vivid 8-ray pixel starburst */}
              <g className="mfx-sf-star" style={{ transformOrigin: '23.5px 30.5px' }}>
                {/* Vivid colored outer cardinal rays */}
                <rect x="22.5" y="17.5" width="2" height="26" fill={p.main} />
                <rect x="10.5" y="29.5" width="26" height="2" fill={p.main} />
                {/* Vivid colored diagonal diamond rays */}
                <rect x="16.5" y="23.5" width="2" height="2" fill={p.main} />
                <rect x="28.5" y="23.5" width="2" height="2" fill={p.main} />
                <rect x="16.5" y="35.5" width="2" height="2" fill={p.main} />
                <rect x="28.5" y="35.5" width="2" height="2" fill={p.main} />
                <rect x="18.5" y="25.5" width="2" height="2" fill={p.light} />
                <rect x="26.5" y="25.5" width="2" height="2" fill={p.light} />
                <rect x="18.5" y="33.5" width="2" height="2" fill={p.light} />
                <rect x="26.5" y="33.5" width="2" height="2" fill={p.light} />
                {/* Bright inner colored cross */}
                <rect x="23" y="21.5" width="1" height="18" fill={p.light} />
                <rect x="14.5" y="30" width="18" height="1" fill={p.light} />
                {/* Crisp glowing inner diamond + core */}
                <rect x="20.5" y="27.5" width="6" height="6" fill={p.light} />
                <rect x="21.5" y="28.5" width="4" height="4" fill={p.core} />
              </g>
            </svg>
          </div>
        );
      })()}

      {/* 17. 第三关金卡 · 裂变双生骰: 醒目熔金劈裂闪光 + 两颗大号像素子骰沿对角裂开弹射依次亮起！ */}
      {effectiveCardId === 'dice_gold_split' && diceValues && (() => {
        const [a, b] = diceValues;
        const activeHalf = event.mythicCount ?? 1;
        // Crisp 20x20 chunky pixel sub-dice (3x3 pip grid at 4px, 9px, 14px)
        const SUB_PIPS: Record<number, [number, number][]> = {
          1: [[8.5, 8.5]],
          2: [[4.5, 4.5], [12.5, 12.5]],
          3: [[4.5, 4.5], [8.5, 8.5], [12.5, 12.5]],
          4: [[4.5, 4.5], [12.5, 4.5], [4.5, 12.5], [12.5, 12.5]],
          5: [[4.5, 4.5], [12.5, 4.5], [8.5, 8.5], [4.5, 12.5], [12.5, 12.5]],
          6: [[4.5, 4.5], [12.5, 4.5], [4.5, 8.5], [12.5, 8.5], [4.5, 12.5], [12.5, 12.5]],
        };
        const renderChunkySubDie = (val: number, ox: number, oy: number, isLit: boolean, which: 'a' | 'b') => {
          const pips = SUB_PIPS[val] ?? SUB_PIPS[1];
          return (
            <g
              className={`mfx-split-subdie sub-${which} ${isLit ? 'is-lit' : 'is-dim'}`}
              style={{ transformOrigin: `${ox + 10}px ${oy + 10}px` }}
            >
              {/* Crisp dark drop shadow + outer pixel border */}
              <rect x={ox + 1} y={oy + 2} width="18" height="19" rx="2" fill="rgba(0,0,0,0.65)" />
              <rect x={ox + 1} y={oy} width="18" height="20" fill="#181214" />
              <rect x={ox} y={oy + 1} width="20" height="18" fill="#181214" />
              {/* Thick radiant gold bevel frame */}
              <rect x={ox + 1} y={oy + 1} width="18" height="18" fill={isLit ? '#fde047' : '#d99b26'} />
              <rect x={ox + 1} y={oy + 17} width="18" height="2" fill="#9a560c" />
              {/* Deep emerald-teal face */}
              <rect x={ox + 3} y={oy + 3} width="14" height="14" fill={isLit ? '#167a68' : '#0f4d42'} />
              <rect x={ox + 3} y={oy + 3} width="14" height="2" fill={isLit ? '#26a38d' : '#18695a'} />
              {/* Crisp 3x3 ivory-gold pips */}
              {pips.map(([px, py], i) => (
                <g key={i}>
                  <rect x={ox + px} y={oy + py} width="3" height="3" fill={isLit ? '#fffbeb' : '#e2e8f0'} />
                  <rect x={ox + px} y={oy + py} width="1" height="1" fill="#ffffff" />
                </g>
              ))}
            </g>
          );
        };
        return (
          <div className={`mfx-split-stage phase-${activeHalf}`}>
            <svg
              viewBox="0 0 48 64"
              preserveAspectRatio="xMidYMid meet"
              className="mfx-split-svg"
              shapeRendering="crispEdges"
            >
              {/* Darkened crack backdrop so the split fissure & twin dice pop unmistakably! */}
              <rect x="4" y="11" width="40" height="40" rx="6" fill="rgba(10, 6, 16, 0.58)" className="mfx-split-veil" />
              {/* Bold jagged molten-gold Kintsugi lightning crack right across the die */}
              <g className={`mfx-split-slash ${activeHalf === 1 ? 'slash-burst' : 'slash-glow'}`}>
                <polygon points="41,9 44,12 10,49 6,46" fill="#ff9e0b" />
                <polygon points="42,10 43,11 9,48 7,47" fill="#fffbeb" />
                {/* Golden fissure sparks */}
                <rect x="33" y="12" width="3" height="3" fill="#fef08a" />
                <rect x="12" y="42" width="3" height="3" fill="#fef08a" />
                <rect x="23" y="29" width="4" height="4" fill="#ffffff" />
              </g>
              {/* Two chunky 20x20 pixel sub-dice bursting apart along the diagonal! */}
              {renderChunkySubDie(a, 1, 9, activeHalf === 1, 'a')}
              {renderChunkySubDie(b, 27, 33, activeHalf === 2, 'b')}
            </svg>
          </div>
        );
      })()}
    </div>
  );
};
