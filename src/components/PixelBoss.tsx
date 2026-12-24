import React from 'react';
import { VenueKey } from '../types';

interface PixelBossProps {
  stageIdx: number;
  isHit: boolean;
  isBroken: boolean;
  venue?: VenueKey;
}

/**
 * Helper for crisp glowing eyes (clean white flash on hit, steady menacing gaze otherwise).
 */
const BossEyes: React.FC<{
  isHit: boolean;
  lx: number;
  rx: number;
  ey: number;
  colorL: string;
  colorR?: string;
  eyeW?: number;
  eyeH?: number;
}> = ({ isHit, lx, rx, ey, colorL, colorR = colorL, eyeW = 3, eyeH = 2 }) => {
  if (isHit) {
    return (
      <>
        <rect x={lx} y={ey} width={eyeW} height="1" fill="#ffffff" />
        <rect x={rx} y={ey} width={eyeW} height="1" fill="#ffffff" />
      </>
    );
  }
  return (
    <>
      <rect x={lx} y={ey} width={eyeW} height={eyeH} fill={colorL} />
      <rect x={lx + 1} y={ey} width="1" height="1" fill="#ffffff" />
      <rect x={rx} y={ey} width={eyeW} height={eyeH} fill={colorR} />
      <rect x={rx + 1} y={ey} width="1" height="1" fill="#ffffff" />
    </>
  );
};

/* ============================================================================
 * 1. 菜鸟发牌员 (Rookie Dealer — Plan A: Classic Charcoal Dealer Vest)
 * Messy brown hair, classic emerald green dealer visor, charcoal-slate dealer
 * vest over crisp white shirt collar & rolled sleeves, slightly crooked red
 * bowtie, clean card stack resting at table edge.
 * ========================================================================== */
const Boss1RookieDealer: React.FC<{ isHit: boolean }> = ({ isHit }) => (
  <g>
    {/* Clean, crisp compact charcoal pork-pie dealer hat with thin emerald band */}
    <rect x="16" y="5" width="16" height="5" fill="#1e2436" />
    <rect x="17" y="5" width="6" height="4" fill="#2d364d" />
    <rect x="16" y="9" width="16" height="1" fill="#38b764" />
    <rect x="12" y="10" width="24" height="2" fill="#141826" />
    <rect x="13" y="10" width="22" height="1" fill="#334155" />
    {/* Neat dark hair edge under hat */}
    <rect x="15" y="12" width="1" height="3" fill="#4a3122" />
    <rect x="32" y="12" width="1" height="3" fill="#4a3122" />

    {/* Shadowed face */}
    <rect x="16" y="13" width="16" height="11" fill="#181425" />
    <rect x="15" y="14" width="1" height="7" fill="#181425" />
    <rect x="32" y="14" width="1" height="7" fill="#181425" />
    <rect x="16" y="18" width="2" height="4" fill="#38b764" opacity="0.28" />
    <rect x="30" y="18" width="2" height="4" fill="#38b764" opacity="0.28" />

    <BossEyes isHit={isHit} lx={19} rx={26} ey={16} colorL="#86efac" />

    {/* Subtle smirk */}
    <rect x="21" y="21" width="5" height="1" fill="#cbd5e1" />
    <rect x="26" y="20" width="1" height="1" fill="#cbd5e1" />

    {/* Rolled-sleeve light-gray shirt sleeves on outer arms */}
    <rect x="8" y="26" width="5" height="15" fill="#cbd5e1" />
    <rect x="9" y="26" width="3" height="2" fill="#e2e8f0" />
    <rect x="35" y="26" width="5" height="15" fill="#cbd5e1" />
    <rect x="36" y="26" width="3" height="2" fill="#e2e8f0" />
    {/* Arm sleeve garter bands (classic casino dealer detail) */}
    <rect x="8" y="32" width="5" height="1" fill="#1e293b" />
    <rect x="35" y="32" width="5" height="1" fill="#1e293b" />

    {/* Classic Charcoal Casino Dealer Vest */}
    <rect x="12" y="25" width="24" height="16" fill="#262b44" />
    <rect x="13" y="25" width="4" height="16" fill="#323957" />
    <rect x="31" y="25" width="4" height="16" fill="#323957" />
    {/* Vest subtle emerald trim line */}
    <rect x="12" y="25" width="5" height="1" fill="#38b764" opacity="0.7" />
    <rect x="31" y="25" width="5" height="1" fill="#38b764" opacity="0.7" />

    {/* Crisp White Shirt V-Neck Collar inside vest */}
    <rect x="19" y="25" width="10" height="6" fill="#f1f5f9" />
    <rect x="21" y="31" width="6" height="2" fill="#e2e8f0" />

    {/* Slightly crooked red bowtie */}
    <rect x="21" y="25" width="2" height="2" fill="#e11d48" />
    <rect x="23" y="26" width="2" height="1" fill="#be123c" />
    <rect x="25" y="26" width="2" height="2" fill="#e11d48" />

    {/* Neat Vest Buttons & Rookie Green Badge */}
    <rect x="23" y="34" width="2" height="1" fill="#94a3b8" />
    <rect x="23" y="37" width="2" height="1" fill="#94a3b8" />
    <rect x="28" y="29" width="4" height="3" fill="#0f172a" />
    <rect x="29" y="30" width="2" height="1" fill="#4ade80" />

    {/* Clean hands resting at table edge with neat small poker deck */}
    <rect x="8" y="37" width="5" height="4" fill="#e4d5b7" />
    <rect x="35" y="37" width="5" height="4" fill="#e4d5b7" />
    <rect x="11" y="37" width="5" height="4" fill="#fbf5e6" />
    <rect x="12" y="38" width="2" height="2" fill="#cf2638" />
  </g>
);

/* ============================================================================
 * 2. 街角记牌手 (Alley Card Counter — Redesigned in crisp Boss 4/5/6 style!)
 * Sleek tailored charcoal-brown flat cap with gold clasp, sharp silver-gold
 * glowing emerald counting monocle + chain, crisp warm-amber upturned trench
 * coat over white shirt & jade tie, holding bright tally notepad & fanned cards.
 * ========================================================================== */
const Boss2CardCounter: React.FC<{ isHit: boolean }> = ({ isHit }) => (
  <g>
    {/* Crisp Tailored Flat Cap with clean silhouette & amber highlight */}
    <rect x="13" y="5" width="22" height="5" fill="#4a3122" />
    <rect x="15" y="4" width="18" height="2" fill="#7c5238" />
    <rect x="16" y="4" width="8" height="1" fill="#a8734d" />
    {/* Cap brim + gold side clasp */}
    <rect x="10" y="10" width="26" height="2" fill="#261810" />
    <rect x="12" y="10" width="14" height="1" fill="#8b5e3c" />
    <rect x="33" y="8" width="2" height="2" fill="#f7d046" />
    {/* Neat dark sideburns under cap */}
    <rect x="14" y="12" width="2" height="4" fill="#3a2519" />
    <rect x="32" y="12" width="2" height="4" fill="#3a2519" />

    {/* Clean Shadowed Face */}
    <rect x="16" y="12" width="16" height="11" fill="#141624" />
    <rect x="16" y="18" width="2" height="4" fill="#38b764" opacity="0.32" />
    <rect x="30" y="18" width="2" height="4" fill="#f7d046" opacity="0.28" />

    {/* Left eye: sharp emerald glint; Right eye: crisp gold-rimmed glowing monocle */}
    {isHit ? (
      <BossEyes isHit={true} lx={18} rx={26} ey={15} colorL="#4ade80" />
    ) : (
      <>
        <rect x="18" y="15" width="3" height="2" fill="#38b764" />
        <rect x="19" y="15" width="1" height="1" fill="#ffffff" />
        {/* Crisp Gold-Rimmed Emerald Analyzer Monocle */}
        <rect x="25" y="13" width="6" height="6" fill="#f7d046" />
        <rect x="26" y="14" width="4" height="4" fill="#166534" />
        <rect x="26" y="14" width="3" height="3" fill="#4ade80" />
        <rect x="27" y="14" width="1" height="1" fill="#ffffff" />
        {/* Dangling monocle chain */}
        <rect x="31" y="16" width="1" height="3" fill="#e89c2e" />
        <rect x="32" y="19" width="1" height="5" fill="#f7d046" />
      </>
    )}

    {/* Confident sly smirk */}
    <rect x="20" y="20" width="6" height="1" fill="#e2e8f0" />
    <rect x="26" y="19" width="1" height="1" fill="#a7f070" />

    {/* Structured Warm-Amber Brown Detective Trench Coat */}
    <rect x="6" y="24" width="36" height="17" fill="#7c4a26" />
    <rect x="3" y="27" width="3" height="14" fill="#593318" />
    <rect x="42" y="27" width="3" height="14" fill="#593318" />
    {/* Crisp shoulder epaulettes */}
    <rect x="6" y="24" width="9" height="2" fill="#b47542" />
    <rect x="33" y="24" width="9" height="2" fill="#b47542" />
    <rect x="13" y="24" width="2" height="2" fill="#f7d046" />
    <rect x="33" y="24" width="2" height="2" fill="#f7d046" />
    {/* Sharp upturned dark-brown coat lapels */}
    <rect x="13" y="22" width="4" height="6" fill="#9e6234" />
    <rect x="31" y="22" width="4" height="6" fill="#9e6234" />
    <rect x="15" y="25" width="4" height="15" fill="#4a2a14" />
    <rect x="29" y="25" width="4" height="15" fill="#4a2a14" />

    {/* Crisp White Shirt + Emerald Tie + Gold Tie Clip */}
    <rect x="19" y="24" width="10" height="16" fill="#f1f5f9" />
    <rect x="23" y="25" width="2" height="14" fill="#19874c" />
    <rect x="22" y="24" width="4" height="2" fill="#38b764" />
    <rect x="22" y="31" width="4" height="1" fill="#f7d046" />

    {/* Left hand: Crisp White Card-Counting Notepad; Right hand: Fanned Marked Cards */}
    <rect x="3" y="31" width="8" height="9" fill="#fbf5e6" />
    <rect x="2" y="31" width="1" height="9" fill="#4a2a14" />
    <rect x="4" y="33" width="5" height="1" fill="#cf2638" />
    <rect x="4" y="35" width="4" height="1" fill="#19874c" />
    <rect x="4" y="37" width="5" height="1" fill="#181425" />
    <rect x="9" y="36" width="4" height="4" fill="#e4d5b7" />

    <rect x="35" y="36" width="4" height="4" fill="#e4d5b7" />
    <rect x="38" y="30" width="4" height="6" fill="#fbf5e6" />
    <rect x="39" y="31" width="2" height="2" fill="#cf2638" />
    <rect x="41" y="28" width="4" height="6" fill="#ffffff" />
    <rect x="42" y="29" width="2" height="2" fill="#19874c" />
  </g>
);

/* ============================================================================
 * 3. 老千荷官 (Card-Sharp Magician Dealer)
 * Tall silk magician top hat with crimson band & tucked Ace card,
 * heterochromatic eyes (cyan/red), sharp handlebar mustache, white gloves
 * fanning floating trick cards out of his sleeves!
 * ========================================================================== */
const Boss3CardSharp: React.FC<{ isHit: boolean }> = ({ isHit }) => (
  <g>
    {/* Tall Silk Top Hat */}
    <rect x="16" y="1" width="16" height="9" fill="#15192e" />
    <rect x="17" y="1" width="3" height="8" fill="#262b44" />
    <rect x="16" y="8" width="16" height="2" fill="#cf2638" />
    <rect x="16" y="8" width="4" height="1" fill="#f04f58" />
    <rect x="28" y="4" width="4" height="5" fill="#fbf5e6" />
    <rect x="29" y="5" width="2" height="2" fill="#cf2638" />
    <rect x="11" y="10" width="26" height="2" fill="#1e2442" />
    <rect x="10" y="9" width="3" height="2" fill="#262b44" />
    <rect x="35" y="9" width="3" height="2" fill="#262b44" />

    {/* Pale eerie shadowed face */}
    <rect x="16" y="12" width="16" height="12" fill="#121426" />
    <rect x="16" y="16" width="1" height="5" fill="#38bdf8" opacity="0.45" />
    <rect x="31" y="16" width="1" height="5" fill="#f43f5e" opacity="0.45" />

    <BossEyes isHit={isHit} lx={18} rx={27} ey={15} colorL="#42c6f5" colorR="#f04f58" />

    {/* Sharp upturned handlebar mustache & sly grin */}
    <rect x="19" y="19" width="4" height="1" fill="#94a3b8" />
    <rect x="25" y="19" width="4" height="1" fill="#94a3b8" />
    <rect x="17" y="18" width="2" height="1" fill="#cbd5e1" />
    <rect x="29" y="18" width="2" height="1" fill="#cbd5e1" />
    <rect x="21" y="21" width="6" height="1" fill="#f8fafc" />

    {/* Indigo Tailcoat & Crimson Vest */}
    <rect x="9" y="25" width="30" height="16" fill="#1e1b4b" />
    <rect x="6" y="28" width="3" height="13" fill="#17143b" />
    <rect x="39" y="28" width="3" height="13" fill="#17143b" />
    <rect x="14" y="25" width="4" height="11" fill="#312e81" />
    <rect x="30" y="25" width="4" height="11" fill="#312e81" />
    <rect x="19" y="25" width="10" height="15" fill="#8b1d30" />
    <rect x="21" y="25" width="6" height="6" fill="#f8fafc" />
    <rect x="22" y="26" width="4" height="2" fill="#42c6f5" />
    <rect x="18" y="34" width="3" height="1" fill="#f7d046" />
    <rect x="21" y="35" width="6" height="1" fill="#e89c2e" />
    <rect x="27" y="34" width="3" height="1" fill="#f7d046" />

    {/* Clean White Magician Gloves resting at table edge holding crisp Ace */}
    <rect x="7" y="37" width="6" height="4" fill="#f8fafc" />
    <rect x="35" y="37" width="6" height="4" fill="#f8fafc" />
    <rect x="11" y="36" width="5" height="5" fill="#fbf5e6" />
    <rect x="13" y="37" width="2" height="2" fill="#cf2638" />
    <rect x="32" y="36" width="5" height="5" fill="#fbf5e6" />
    <rect x="33" y="37" width="2" height="2" fill="#181425" />
  </g>
);

/* ============================================================================
 * 4. 红心大亨 (Heart Tycoon)
 * Broad wealthy silhouette, slicked-back hair with silver streaks, rose-gold
 * tinted shades, gold-tooth grin, plush fur-collar crimson velvet coat,
 * chunky gold chain with giant Ruby Heart medallion, cash & gold chips.
 * ========================================================================== */
const Boss4HeartTycoon: React.FC<{ isHit: boolean }> = ({ isHit }) => (
  <g>
    <rect x="15" y="5" width="18" height="6" fill="#2b121c" />
    <rect x="17" y="4" width="14" height="2" fill="#4c1d2e" />
    <rect x="18" y="5" width="5" height="1" fill="#cbd5e1" />
    <rect x="26" y="6" width="4" height="1" fill="#94a3b8" />

    <rect x="14" y="10" width="20" height="13" fill="#230b16" />
    <rect x="14" y="16" width="2" height="5" fill="#fb7185" opacity="0.35" />
    <rect x="32" y="16" width="2" height="5" fill="#fb7185" opacity="0.35" />

    {isHit ? (
      <BossEyes isHit={true} lx={17} rx={27} ey={13} colorL="#fb7185" />
    ) : (
      <>
        <rect x="15" y="12" width="18" height="5" fill="#f7d046" />
        <rect x="16" y="13" width="6" height="3" fill="#e11d48" />
        <rect x="26" y="13" width="6" height="3" fill="#e11d48" />
        <rect x="17" y="13" width="2" height="1" fill="#fda4af" />
        <rect x="27" y="13" width="2" height="1" fill="#fda4af" />
        <rect x="22" y="13" width="4" height="1" fill="#e89c2e" />
      </>
    )}

    <rect x="19" y="19" width="10" height="2" fill="#fbf5e6" />
    <rect x="25" y="19" width="2" height="2" fill="#f7d046" />
    <rect x="25" y="19" width="1" height="1" fill="#ffffff" />

    <rect x="5" y="24" width="38" height="17" fill="#6b0f26" />
    <rect x="3" y="27" width="3" height="14" fill="#4c0519" />
    <rect x="42" y="27" width="3" height="14" fill="#4c0519" />
    <rect x="8" y="22" width="9" height="6" fill="#fda4af" />
    <rect x="31" y="22" width="9" height="6" fill="#fda4af" />
    <rect x="10" y="21" width="6" height="2" fill="#ffe4e6" />
    <rect x="32" y="21" width="6" height="2" fill="#ffe4e6" />
    <rect x="13" y="26" width="4" height="5" fill="#fb7185" />
    <rect x="31" y="26" width="4" height="5" fill="#fb7185" />

    <rect x="17" y="24" width="14" height="16" fill="#181425" />
    <rect x="18" y="25" width="2" height="5" fill="#f7d046" />
    <rect x="28" y="25" width="2" height="5" fill="#f7d046" />
    <rect x="20" y="29" width="8" height="2" fill="#e89c2e" />
    <rect x="21" y="31" width="2" height="2" fill="#f43f5e" />
    <rect x="25" y="31" width="2" height="2" fill="#f43f5e" />
    <rect x="21" y="32" width="6" height="2" fill="#cf2638" />
    <rect x="22" y="34" width="4" height="1" fill="#cf2638" />
    <rect x="23" y="35" width="2" height="1" fill="#8b1d30" />
    <rect x="22" y="31" width="1" height="1" fill="#ffffff" />

    <rect x="6" y="36" width="6" height="4" fill="#e4d5b7" />
    <rect x="8" y="37" width="2" height="1" fill="#f7d046" />
    <rect x="2" y="33" width="6" height="4" fill="#19874c" />
    <rect x="3" y="34" width="4" height="2" fill="#38b764" />
    <rect x="4" y="33" width="2" height="4" fill="#f7d046" />

    <rect x="36" y="36" width="6" height="4" fill="#e4d5b7" />
    <rect x="38" y="37" width="2" height="1" fill="#f7d046" />
    <rect x="40" y="29" width="4" height="4" fill="#f7d046" />
    <rect x="41" y="30" width="2" height="2" fill="#fef3a0" />
  </g>
);

/* ============================================================================
 * 5. 黑桃护卫长 (Spade Captain of the Guard)
 * Heavy armored VIP security commander: peaked guard cap with silver Spade
 * emblem, ice-blue tactical visor shades, broad riveted pauldrons, armored
 * chest harness, and steel Spade riot shield rim resting on the table.
 * ========================================================================== */
const Boss5SpadeCaptain: React.FC<{ isHit: boolean }> = ({ isHit }) => (
  <g>
    <rect x="13" y="4" width="22" height="6" fill="#1e1b3a" />
    <rect x="15" y="3" width="18" height="2" fill="#312e59" />
    <rect x="23" y="5" width="2" height="1" fill="#e2e8f0" />
    <rect x="22" y="6" width="4" height="2" fill="#cbd5e1" />
    <rect x="23" y="8" width="2" height="1" fill="#94a3b8" />
    <rect x="12" y="10" width="24" height="2" fill="#0f172a" />
    <rect x="14" y="10" width="10" height="1" fill="#64748b" />

    <rect x="15" y="12" width="18" height="12" fill="#131624" />
    <rect x="33" y="15" width="2" height="4" fill="#64748b" />
    <rect x="33" y="19" width="1" height="5" fill="#38bdf8" opacity="0.7" />

    {isHit ? (
      <BossEyes isHit={true} lx={18} rx={27} ey={15} colorL="#38bdf8" />
    ) : (
      <>
        <rect x="15" y="14" width="18" height="4" fill="#0f172a" />
        <rect x="16" y="15" width="16" height="2" fill="#38bdf8" />
        <rect x="17" y="15" width="5" height="1" fill="#bae6fd" />
        <rect x="27" y="15" width="3" height="1" fill="#e0f2fe" />
      </>
    )}

    <rect x="20" y="21" width="8" height="1" fill="#64748b" />

    <rect x="4" y="24" width="40" height="17" fill="#1e2238" />
    <rect x="3" y="24" width="10" height="7" fill="#3a4466" />
    <rect x="4" y="24" width="8" height="2" fill="#8b9bb4" />
    <rect x="6" y="28" width="2" height="2" fill="#c084fc" />
    <rect x="35" y="24" width="10" height="7" fill="#3a4466" />
    <rect x="36" y="24" width="8" height="2" fill="#8b9bb4" />
    <rect x="40" y="28" width="2" height="2" fill="#c084fc" />

    <rect x="15" y="25" width="18" height="15" fill="#262b44" />
    <rect x="16" y="26" width="2" height="13" fill="#64748b" />
    <rect x="30" y="26" width="2" height="13" fill="#64748b" />
    <rect x="23" y="28" width="2" height="1" fill="#e2e8f0" />
    <rect x="21" y="29" width="6" height="3" fill="#cbd5e1" />
    <rect x="22" y="32" width="4" height="1" fill="#94a3b8" />
    <rect x="23" y="33" width="2" height="2" fill="#e2e8f0" />

    <rect x="6" y="35" width="12" height="6" fill="#334155" />
    <rect x="7" y="35" width="10" height="1" fill="#94a3b8" />
    <rect x="11" y="37" width="2" height="3" fill="#38bdf8" opacity="0.8" />

    <rect x="30" y="35" width="12" height="6" fill="#334155" />
    <rect x="31" y="35" width="10" height="1" fill="#94a3b8" />
    <rect x="35" y="37" width="2" height="3" fill="#38bdf8" opacity="0.8" />
  </g>
);

/* ============================================================================
 * 6. 暗夜庄家 (Phantom Night Dealer — Redesigned in crisp Boss 4/5 style!)
 * Sleek silver-white swept bangs, ornate half-face golden phantom masquerade
 * mask (glowing gold eye slit on left, cold violet eye on right), crisp royal
 * indigo-black gold-trimmed high-collar coat, golden crescent broach, gloved
 * hands hovering over twin glowing gold-foil cards.
 * ========================================================================== */
const Boss6NightDealer: React.FC<{ isHit: boolean }> = ({ isHit }) => (
  <g>
    {/* Crisp Swept Silver-White Aristocrat Hair */}
    <rect x="15" y="4" width="18" height="6" fill="#cbd5e1" />
    <rect x="17" y="3" width="14" height="2" fill="#f1f5f9" />
    <rect x="13" y="7" width="3" height="7" fill="#94a3b8" />
    <rect x="32" y="7" width="3" height="7" fill="#94a3b8" />
    {/* Sharp swept bang over forehead */}
    <rect x="20" y="9" width="9" height="2" fill="#e2e8f0" />
    <rect x="26" y="10" width="5" height="2" fill="#cbd5e1" />

    {/* Clean Face Silhouette */}
    <rect x="15" y="11" width="18" height="12" fill="#171326" />
    {/* Left Half-Face Ornate Golden Phantom Masquerade Mask */}
    <rect x="15" y="11" width="9" height="8" fill="#e89c2e" />
    <rect x="16" y="11" width="7" height="2" fill="#f7d046" />
    <rect x="15" y="18" width="6" height="2" fill="#b46918" />
    {/* Mask cheek bevel & sculpted eye cutout */}
    <rect x="17" y="14" width="5" height="3" fill="#0f0b1a" />
    <rect x="16" y="13" width="1" height="4" fill="#fef3a0" />

    {/* Eyes: Glowing Gold behind Mask (left) + Cold Royal Violet (right) */}
    <BossEyes isHit={isHit} lx={18} rx={27} ey={15} colorL="#fef08a" colorR="#c084fc" />

    {/* Cool composed smirk */}
    <rect x="21" y="20" width="6" height="1" fill="#e2e8f0" />
    <rect x="27" y="19" width="1" height="1" fill="#c084fc" />

    {/* Crisp Tailored Midnight-Purple & Gold-Trimmed High-Collar Coat */}
    <rect x="6" y="24" width="36" height="17" fill="#23163d" />
    <rect x="3" y="27" width="3" height="14" fill="#180e2b" />
    <rect x="42" y="27" width="3" height="14" fill="#180e2b" />
    {/* Sharp structured gold-piped shoulders */}
    <rect x="6" y="24" width="10" height="2" fill="#f7d046" />
    <rect x="32" y="24" width="10" height="2" fill="#f7d046" />
    {/* Sleek Gold-Edged High Collar */}
    <rect x="13" y="21" width="4" height="6" fill="#3b1f6b" />
    <rect x="31" y="21" width="4" height="6" fill="#3b1f6b" />
    <rect x="13" y="21" width="4" height="1" fill="#f7d046" />
    <rect x="31" y="21" width="4" height="1" fill="#f7d046" />

    {/* Deep Indigo Lapels + White Cravat + Golden Crescent Brooch */}
    <rect x="16" y="25" width="16" height="16" fill="#110b1f" />
    <rect x="19" y="25" width="10" height="9" fill="#e2e8f0" />
    <rect x="21" y="26" width="6" height="7" fill="#f8fafc" />
    {/* Golden Crescent Moon Clasp */}
    <rect x="22" y="27" width="4" height="4" fill="#f7d046" />
    <rect x="24" y="28" width="2" height="2" fill="#110b1f" />
    {/* Gold lapel piping */}
    <rect x="16" y="25" width="2" height="15" fill="#e89c2e" />
    <rect x="30" y="25" width="2" height="15" fill="#e89c2e" />

    {/* Clean Black-Gold Gloved Hands resting smoothly at table edge */}
    <rect x="7" y="37" width="6" height="4" fill="#181425" />
    <rect x="7" y="37" width="6" height="1" fill="#f7d046" />
    <rect x="9" y="39" width="2" height="1" fill="#c084fc" />
    <rect x="35" y="37" width="6" height="4" fill="#181425" />
    <rect x="35" y="37" width="6" height="1" fill="#f7d046" />
    <rect x="37" y="39" width="2" height="1" fill="#c084fc" />
  </g>
);

/* ============================================================================
 * 7. 霓虹大老板 (Neon Tycoon Boss — Sharp Cyber Swept-Back Hair!)
 * Sleek spiky swept-back cyber-boss hair with magenta/gold streaks (no more
 * mushroom mane!), floating holographic neon crown, glowing cyan-magenta
 * wide cyberpunk visor, crisp white designer blazer with neon piping,
 * neon cocktail glass & holographic chip projection.
 * ========================================================================== */
const Boss7NeonBoss: React.FC<{ isHit: boolean }> = ({ isHit }) => (
  <g>
    {/* Floating Holographic Neon Crown */}
    <rect x="18" y="1" width="2" height="3" fill="#42c6f5" />
    <rect x="23" y="0" width="2" height="4" fill="#f7769b" />
    <rect x="28" y="1" width="2" height="3" fill="#42c6f5" />
    <rect x="18" y="3" width="12" height="2" fill="#e03c8a" opacity="0.9" />
    <rect x="20" y="3" width="8" height="1" fill="#b8f2ff" />

    {/* Sharp Spiky Swept-Back Cyber Hair (clean jawline, bold spikes) */}
    <rect x="15" y="6" width="18" height="5" fill="#1e1538" />
    <rect x="17" y="5" width="14" height="2" fill="#312059" />
    {/* Dynamic swept-up front spikes with cyber gold & magenta highlights */}
    <rect x="14" y="7" width="3" height="4" fill="#2e1a54" />
    <rect x="31" y="7" width="3" height="4" fill="#2e1a54" />
    <rect x="16" y="4" width="3" height="3" fill="#f59e0b" />
    <rect x="22" y="5" width="5" height="2" fill="#e03c8a" />
    <rect x="29" y="4" width="3" height="3" fill="#42c6f5" />
    {/* Sharp temple fades */}
    <rect x="14" y="11" width="2" height="3" fill="#1e1538" />
    <rect x="32" y="11" width="2" height="3" fill="#1e1538" />

    {/* Clean Chiseled Face */}
    <rect x="16" y="11" width="16" height="12" fill="#1b1026" />
    <rect x="16" y="18" width="2" height="4" fill="#42c6f5" opacity="0.28" />
    <rect x="30" y="18" width="2" height="4" fill="#e03c8a" opacity="0.28" />

    {/* Cyberpunk Neon Gradient Visor */}
    {isHit ? (
      <BossEyes isHit={true} lx={18} rx={27} ey={14} colorL="#42c6f5" colorR="#f7769b" />
    ) : (
      <>
        <rect x="15" y="13" width="18" height="4" fill="#0f172a" />
        <rect x="16" y="14" width="8" height="2" fill="#42c6f5" />
        <rect x="24" y="14" width="8" height="2" fill="#e03c8a" />
        <rect x="17" y="14" width="4" height="1" fill="#ffffff" />
        <rect x="28" y="14" width="3" height="1" fill="#fbcfe8" />
      </>
    )}

    {/* Confident Boss Grin */}
    <rect x="20" y="19" width="8" height="2" fill="#fbf5e6" />
    <rect x="19" y="18" width="1" height="1" fill="#f7769b" />
    <rect x="28" y="18" width="1" height="1" fill="#42c6f5" />

    {/* Crisp White High-Fashion Cyber Blazer with Neon Piping */}
    <rect x="7" y="24" width="34" height="17" fill="#e2e8f0" />
    <rect x="4" y="27" width="3" height="14" fill="#cbd5e1" />
    <rect x="41" y="27" width="3" height="14" fill="#cbd5e1" />
    <rect x="15" y="24" width="3" height="13" fill="#42c6f5" />
    <rect x="30" y="24" width="3" height="13" fill="#e03c8a" />
    <rect x="18" y="24" width="12" height="17" fill="#181425" />
    <rect x="21" y="25" width="6" height="8" fill="#f59e0b" />
    <rect x="22" y="26" width="4" height="4" fill="#fde047" />
    <rect x="7" y="24" width="7" height="1" fill="#42c6f5" />
    <rect x="34" y="24" width="7" height="1" fill="#e03c8a" />

    {/* Left: Glowing Neon Cocktail Glass; Right: Hologram Chip */}
    <rect x="3" y="30" width="6" height="2" fill="#b8f2ff" />
    <rect x="4" y="32" width="4" height="2" fill="#e03c8a" />
    <rect x="5" y="34" width="2" height="4" fill="#cbd5e1" />
    <rect x="4" y="38" width="4" height="1" fill="#cbd5e1" />

    <rect x="39" y="29" width="6" height="6" fill="#42c6f5" opacity="0.85" />
    <rect x="40" y="30" width="4" height="4" fill="#181425" />
    <rect x="41" y="31" width="2" height="2" fill="#f7d046" />
  </g>
);

/* ============================================================================
 * 8. 街头扑克教父 (The Street Poker Godfather)
 * Iconic wide-brim black-gold Godfather Fedora topped with mini ruby crown
 * crest, dignified silver mustache, burning molten-gold eyes under shadow,
 * glowing lit cigar with rising smoke wisp, draped crimson-lined mafia cape
 * coat, signature fresh RED ROSE lapel pin, golden ruby-topped cane & mythic Ace.
 * ========================================================================== */
const Boss8Godfather: React.FC<{ isHit: boolean }> = ({ isHit }) => (
  <g>
    {/* Mini Imperial Ruby Crown Crest perched on Fedora */}
    <rect x="21" y="0" width="2" height="2" fill="#f7d046" />
    <rect x="25" y="0" width="2" height="2" fill="#f7d046" />
    <rect x="23" y="0" width="2" height="3" fill="#fef3a0" />
    <rect x="20" y="2" width="8" height="2" fill="#e89c2e" />
    <rect x="23" y="2" width="2" height="1" fill="#cf2638" />

    {/* Wide-Brim Black-Gold Godfather Fedora */}
    <rect x="14" y="4" width="20" height="5" fill="#14111d" />
    <rect x="15" y="4" width="5" height="4" fill="#262033" />
    <rect x="14" y="8" width="20" height="2" fill="#cf2638" />
    <rect x="14" y="9" width="20" height="1" fill="#f7d046" />
    <rect x="7" y="10" width="34" height="2" fill="#0d0a14" />
    <rect x="9" y="10" width="30" height="1" fill="#e89c2e" opacity="0.5" />

    {/* Deeply shadowed Godfather visage */}
    <rect x="15" y="12" width="18" height="12" fill="#0b0912" />
    <rect x="15" y="17" width="2" height="5" fill="#e89c2e" opacity="0.3" />
    <rect x="31" y="17" width="2" height="5" fill="#e89c2e" opacity="0.3" />

    <BossEyes isHit={isHit} lx={18} rx={27} ey={15} colorL="#f7d046" colorR="#f7d046" />

    {/* Dignified Silver-White Godfather Mustache */}
    <rect x="18" y="19" width="12" height="2" fill="#cbd5e1" />
    <rect x="17" y="20" width="2" height="2" fill="#94a3b8" />
    <rect x="29" y="20" width="2" height="2" fill="#94a3b8" />
    <rect x="22" y="19" width="4" height="1" fill="#f8fafc" />

    {/* Lit Cigar with glowing red ember + rising smoke pixel */}
    <rect x="27" y="21" width="6" height="2" fill="#78350f" />
    <rect x="33" y="21" width="2" height="2" fill="#ef4444" />
    <rect x="34" y="21" width="1" height="1" fill="#fde047" />
    <rect x="35" y="18" width="2" height="2" fill="#cbd5e1" opacity="0.45" />
    <rect x="37" y="15" width="2" height="2" fill="#e2e8f0" opacity="0.3" />

    {/* Draped Mafia Overcoat Mantle with Crimson Silk Lining */}
    <rect x="4" y="24" width="40" height="17" fill="#14111d" />
    <rect x="2" y="27" width="3" height="14" fill="#0d0a14" />
    <rect x="43" y="27" width="3" height="14" fill="#0d0a14" />
    <rect x="4" y="24" width="10" height="2" fill="#e89c2e" />
    <rect x="34" y="24" width="10" height="2" fill="#e89c2e" />
    <rect x="14" y="25" width="4" height="14" fill="#8b1d30" />
    <rect x="30" y="25" width="4" height="14" fill="#8b1d30" />
    <rect x="18" y="25" width="12" height="16" fill="#1e192b" />
    <rect x="20" y="25" width="8" height="7" fill="#fbf5e6" />
    <rect x="21" y="26" width="6" height="2" fill="#181425" />
    <rect x="23" y="26" width="2" height="2" fill="#f7d046" />
    <rect x="31" y="27" width="3" height="3" fill="#cf2638" />
    <rect x="32" y="27" width="1" height="1" fill="#f04f58" />
    <rect x="31" y="30" width="2" height="1" fill="#19874c" />

    {/* Left: Ruby-Topped Golden Godfather Cane; Right: Glowing Mythic Ace */}
    <rect x="5" y="29" width="4" height="4" fill="#f7d046" />
    <rect x="6" y="30" width="2" height="2" fill="#cf2638" />
    <rect x="6" y="33" width="2" height="8" fill="#e89c2e" />
    <rect x="5" y="35" width="4" height="3" fill="#d6c2a1" />

    <rect x="38" y="35" width="5" height="4" fill="#d6c2a1" />
    <rect x="40" y="27" width="5" height="7" fill="#fbf5e6" />
    <rect x="40" y="27" width="5" height="1" fill="#f7d046" />
    <rect x="40" y="33" width="5" height="1" fill="#c66ef0" />
    <rect x="42" y="29" width="1" height="3" fill="#181425" />
    <rect x="41" y="30" width="3" height="1" fill="#181425" />
  </g>
);

/* ============================================================================
 * Stage 2-1. 茶楼搓牌童 (Tea House Tile Boy — Plan A: Melon Cap & Shoulder Towel)
 * Clean crisp silhouette: indigo-jade melon cap with crimson top bead & gold band,
 * shadowed face with glowing emerald eyes & confident smirk, dark teal Mandarin
 * jacket with 3 gold frogs, crisp white shoulder towel, mini mahjong tile at table edge.
 * ========================================================================== */
const Boss2_1TeaBoy: React.FC<{ isHit: boolean }> = ({ isHit }) => (
  <g>
    {/* Crisp Melon Cap (瓜皮帽) with crimson top bead & gold band */}
    <rect x="22" y="4" width="4" height="2" fill="#e11d48" />
    <rect x="23" y="4" width="2" height="1" fill="#fda4af" />
    <rect x="17" y="6" width="14" height="2" fill="#1e3a34" />
    <rect x="15" y="8" width="18" height="4" fill="#132925" />
    <rect x="17" y="7" width="5" height="3" fill="#2a5248" />
    <rect x="15" y="11" width="18" height="1" fill="#e8b448" />

    {/* Shadowed face */}
    <rect x="16" y="12" width="16" height="12" fill="#131722" />
    <rect x="15" y="14" width="1" height="7" fill="#131722" />
    <rect x="32" y="14" width="1" height="7" fill="#131722" />
    <rect x="16" y="17" width="1" height="4" fill="#2d5e4e" />
    <rect x="31" y="17" width="1" height="4" fill="#2d5e4e" />

    <BossEyes isHit={isHit} lx={19} rx={26} ey={15} colorL="#4ade80" />

    {/* Confident smirk */}
    <rect x="21" y="20" width="5" height="1" fill="#e2e8f0" />
    <rect x="26" y="19" width="1" height="1" fill="#e2e8f0" />

    {/* Mandarin jacket (青布盘扣褂) */}
    <rect x="8" y="25" width="32" height="16" fill="#183630" />
    <rect x="6" y="28" width="3" height="13" fill="#102622" />
    <rect x="39" y="28" width="3" height="13" fill="#102622" />
    {/* Standing collar & gold trim */}
    <rect x="17" y="24" width="14" height="3" fill="#102622" />
    <rect x="18" y="24" width="12" height="1" fill="#e8b448" />
    {/* Center placket + 3 crisp gold frogs (盘扣) */}
    <rect x="23" y="27" width="2" height="14" fill="#0d1d1a" />
    <rect x="21" y="29" width="6" height="1" fill="#f5c451" />
    <rect x="23" y="29" width="2" height="1" fill="#fef08a" />
    <rect x="21" y="33" width="6" height="1" fill="#f5c451" />
    <rect x="23" y="33" width="2" height="1" fill="#fef08a" />
    <rect x="21" y="37" width="6" height="1" fill="#f5c451" />
    <rect x="23" y="37" width="2" height="1" fill="#fef08a" />

    {/* Signature crisp WHITE tea-house shoulder towel (搭肩白毛巾) */}
    <rect x="10" y="24" width="7" height="15" fill="#f1f5f9" />
    <rect x="11" y="24" width="5" height="2" fill="#ffffff" />
    <rect x="10" y="36" width="7" height="2" fill="#cbd5e1" />
    <rect x="11" y="35" width="5" height="1" fill="#38b764" />
    <rect x="16" y="25" width="1" height="14" fill="#94a3b8" />

    {/* Mini ivory mahjong tile resting on table edge */}
    <rect x="33" y="36" width="5" height="5" fill="#f5f0dc" />
    <rect x="33" y="39" width="5" height="2" fill="#22c55e" />
    <rect x="35" y="37" width="2" height="1" fill="#e11d48" />
  </g>
);

/* ============================================================================
 * Stage 2-2. 摸牌盲侠 (Blind Tile Swordsman — Plan A: Bamboo Hat & White Blindfold)
 * Wide warm bamboo conical hat, shadowed stoic face with crisp white silk blindfold
 * & wind-blown ribbon tails, deep indigo V-overlap swordsman robe & ice-jade pendant.
 * ========================================================================== */
const Boss2_2BlindSwordsman: React.FC<{ isHit: boolean }> = ({ isHit }) => (
  <g>
    {/* Wide Bamboo Conical Hat (竹编斗笠) */}
    <rect x="21" y="3" width="6" height="2" fill="#d4a259" />
    <rect x="17" y="5" width="14" height="2" fill="#c28c42" />
    <rect x="12" y="7" width="24" height="2" fill="#a97432" />
    <rect x="7" y="9" width="34" height="3" fill="#8f5e24" />
    {/* Crisp left slope highlight */}
    <rect x="21" y="3" width="3" height="1" fill="#f3cf8a" />
    <rect x="17" y="5" width="5" height="1" fill="#e6b86a" />
    <rect x="12" y="7" width="7" height="1" fill="#d4a259" />
    <rect x="8" y="9" width="10" height="1" fill="#c28c42" />
    {/* Dark underside rim */}
    <rect x="9" y="12" width="30" height="2" fill="#3b2410" />

    {/* Shadowed face */}
    <rect x="16" y="14" width="16" height="10" fill="#0f1420" />
    <rect x="15" y="15" width="1" height="6" fill="#0f1420" />
    <rect x="32" y="15" width="1" height="6" fill="#0f1420" />

    {/* Crisp WHITE Silk Blindfold (素白缠目布) + wind-blown ribbon tails */}
    <rect x="15" y="15" width="18" height="4" fill={isHit ? '#ffffff' : '#e2e8f0'} />
    <rect x="16" y="15" width="16" height="1" fill="#ffffff" />
    <rect x="16" y="18" width="16" height="1" fill={isHit ? '#e0f2fe' : '#94a3b8'} />
    <rect x="33" y="16" width="2" height="2" fill="#cbd5e1" />
    <rect x="35" y="17" width="3" height="2" fill="#e2e8f0" />
    <rect x="37" y="19" width="3" height="2" fill="#94a3b8" />
    <rect x="34" y="19" width="2" height="4" fill="#cbd5e1" />
    <rect x="35" y="22" width="2" height="2" fill="#94a3b8" />

    {/* Calm stoic mouth */}
    <rect x="21" y="21" width="6" height="1" fill="#64748b" />

    {/* Deep Indigo-Slate Swordsman Robe (靛青交领劲装) */}
    <rect x="8" y="25" width="32" height="16" fill="#162636" />
    <rect x="5" y="28" width="4" height="13" fill="#0e1a26" />
    <rect x="39" y="28" width="4" height="13" fill="#0e1a26" />
    {/* Clean silver-cyan V-overlap lapel (交领右衽) */}
    <rect x="16" y="24" width="16" height="3" fill="#0d1824" />
    <rect x="17" y="25" width="3" height="2" fill="#cbd5e1" />
    <rect x="18" y="26" width="3" height="2" fill="#cbd5e1" />
    <rect x="19" y="27" width="3" height="2" fill="#cbd5e1" />
    <rect x="20" y="28" width="3" height="2" fill="#cbd5e1" />
    <rect x="21" y="29" width="3" height="2" fill="#cbd5e1" />
    <rect x="22" y="30" width="3" height="2" fill="#cbd5e1" />
    <rect x="23" y="31" width="3" height="2" fill="#cbd5e1" />
    <rect x="24" y="32" width="3" height="2" fill="#cbd5e1" />
    <rect x="25" y="33" width="3" height="2" fill="#cbd5e1" />
    <rect x="29" y="25" width="2" height="2" fill="#38bdf8" />
    <rect x="28" y="26" width="2" height="2" fill="#38bdf8" />
    <rect x="27" y="27" width="2" height="2" fill="#38bdf8" />
    <rect x="26" y="28" width="2" height="2" fill="#38bdf8" />
    <rect x="25" y="29" width="2" height="2" fill="#38bdf8" />
    <rect x="24" y="30" width="2" height="2" fill="#38bdf8" />
    {/* Inner dark collar */}
    <rect x="21" y="24" width="6" height="4" fill="#0a111a" />
    {/* Crisp ice-jade pendant on chest */}
    <rect x="28" y="34" width="4" height="4" fill="#7dd3fc" />
    <rect x="29" y="35" width="2" height="2" fill="#ffffff" />
    <rect x="29" y="38" width="2" height="3" fill="#38bdf8" />
  </g>
);

/* ============================================================================
 * Stage 2-3. 杠精老板娘 (Kong Madam — Plan C: Vintage Crimson Velvet Hat & Pearls)
 * Wide crimson-black vintage velvet hat with gold-crimson plume, shadowed face
 * with glowing amber eyes & crimson smirk, wine velvet coat with gold lapels & pearls.
 * ========================================================================== */
const Boss2_3KongMadam: React.FC<{ isHit: boolean }> = ({ isHit }) => (
  <g>
    {/* Wide Vintage Crimson-Black Velvet Hat + Gold Plume */}
    <rect x="16" y="4" width="16" height="5" fill="#3b0a18" />
    <rect x="18" y="4" width="6" height="3" fill="#6b132b" />
    <rect x="16" y="8" width="16" height="1" fill="#f5c451" />
    <rect x="8" y="9" width="32" height="3" fill="#260610" />
    <rect x="10" y="9" width="28" height="1" fill="#881337" />
    {/* Crisp gold & crimson feather plume */}
    <rect x="30" y="2" width="4" height="3" fill="#f5c451" />
    <rect x="32" y="4" width="4" height="3" fill="#e11d48" />
    <rect x="34" y="6" width="3" height="3" fill="#fef08a" />

    {/* Shadowed face under brim */}
    <rect x="16" y="12" width="16" height="12" fill="#140b18" />
    <rect x="15" y="14" width="1" height="6" fill="#140b18" />
    <rect x="32" y="14" width="1" height="6" fill="#140b18" />
    {/* Tiny crisp gold stud earrings */}
    <rect x="15" y="17" width="1" height="1" fill="#f5c451" />
    <rect x="32" y="17" width="1" height="1" fill="#f5c451" />

    <BossEyes isHit={isHit} lx={18} rx={26} ey={15} colorL="#fbbf24" eyeW={4} />

    {/* Crimson smirk */}
    <rect x="22" y="20" width="5" height="2" fill="#e11d48" />
    <rect x="23" y="20" width="2" height="1" fill="#fda4af" />

    {/* Wine-Crimson Velvet Coat + Gold Lapels & Pearls */}
    <rect x="8" y="25" width="32" height="16" fill="#580c20" />
    <rect x="5" y="28" width="4" height="13" fill="#3b0715" />
    <rect x="39" y="28" width="4" height="13" fill="#3b0715" />
    <rect x="16" y="24" width="16" height="4" fill="#3b0715" />
    <rect x="16" y="24" width="4" height="10" fill="#9f1239" />
    <rect x="28" y="24" width="4" height="10" fill="#9f1239" />
    <rect x="19" y="24" width="1" height="10" fill="#f5c451" />
    <rect x="28" y="24" width="1" height="10" fill="#f5c451" />
    {/* Crisp white pearl necklace */}
    <rect x="19" y="27" width="2" height="2" fill="#f8fafc" />
    <rect x="21" y="28" width="2" height="2" fill="#f8fafc" />
    <rect x="23" y="29" width="2" height="2" fill="#f8fafc" />
    <rect x="25" y="28" width="2" height="2" fill="#f8fafc" />
    <rect x="27" y="27" width="2" height="2" fill="#f8fafc" />
    {/* Mini ivory mahjong tile resting on table edge */}
    <rect x="32" y="36" width="5" height="5" fill="#f5f0dc" />
    <rect x="32" y="39" width="5" height="2" fill="#22c55e" />
    <rect x="34" y="37" width="2" height="1" fill="#e11d48" />
  </g>
);

/* ============================================================================
 * Stage 2-4. 清一色大师 (Pure Flush Master — Minimalist White-Bearded Sage v2)
 * Pale ink-wash conical straw hat, drooping long white sage eyebrows, serene
 * squinting emerald eyes, unified flowing silky white beard, clean collarless
 * slate-gray sage robe.
 * ========================================================================== */
const Boss2_4PureFlushMaster: React.FC<{ isHit: boolean }> = ({ isHit }) => (
  <g>
    {/* Minimalist Pale Ink-Wash Straw Hat (素雅浅灰白竹笠) */}
    <rect x="20" y="4" width="8" height="2" fill="#e2e8f0" />
    <rect x="15" y="6" width="18" height="2" fill="#cbd5e1" />
    <rect x="9" y="8" width="30" height="2" fill="#94a3b8" />
    <rect x="5" y="10" width="38" height="2" fill="#64748b" />
    <rect x="18" y="5" width="6" height="1" fill="#ffffff" />
    <rect x="11" y="8" width="8" height="1" fill="#e2e8f0" />
    <rect x="8" y="12" width="32" height="1" fill="#334155" />

    {/* Long white hair wisps draping behind ears */}
    <rect x="14" y="12" width="2" height="13" fill="#cbd5e1" />
    <rect x="32" y="12" width="2" height="13" fill="#cbd5e1" />
    <rect x="13" y="18" width="2" height="7" fill="#94a3b8" />
    <rect x="33" y="18" width="2" height="7" fill="#94a3b8" />

    {/* Clean shadowed face */}
    <rect x="16" y="12" width="16" height="11" fill="#121722" />
    {/* Iconic drooping long white sage eyebrows (长垂寿眉) */}
    <rect x="17" y="14" width="5" height="1" fill="#f8fafc" />
    <rect x="16" y="15" width="2" height="2" fill="#e2e8f0" />
    <rect x="26" y="14" width="5" height="1" fill="#f8fafc" />
    <rect x="30" y="15" width="2" height="2" fill="#e2e8f0" />
    {/* Serene squinting smiling eyes */}
    <rect x="19" y="16" width="3" height="1" fill={isHit ? '#ffffff' : '#6ee7b7'} />
    <rect x="26" y="16" width="3" height="1" fill={isHit ? '#ffffff' : '#6ee7b7'} />

    {/* Ultra-clean collarless slate-blue sage robe (无领青灰素袍) */}
    <rect x="8" y="25" width="32" height="16" fill="#475569" />
    <rect x="5" y="28" width="4" height="13" fill="#283344" />
    <rect x="39" y="28" width="4" height="13" fill="#283344" />
    <rect x="10" y="25" width="28" height="1" fill="#64748b" />

    {/* Unified flowing silky white sage beard (合拢长须) */}
    <rect x="19" y="19" width="10" height="2" fill="#ffffff" />
    <rect x="22" y="20" width="4" height="1" fill="#cbd5e1" />
    <rect x="18" y="21" width="12" height="4" fill="#f8fafc" />
    <rect x="19" y="25" width="10" height="4" fill="#f1f5f9" />
    <rect x="20" y="29" width="8" height="4" fill="#e2e8f0" />
    <rect x="21" y="33" width="6" height="3" fill="#cbd5e1" />
    <rect x="22" y="36" width="4" height="2" fill="#94a3b8" />
    {/* Subtle vertical silky sheen */}
    <rect x="20" y="22" width="2" height="7" fill="#ffffff" />
    <rect x="26" y="22" width="1" height="9" fill="#cbd5e1" />
    <rect x="23" y="25" width="2" height="8" fill="#f8fafc" />
  </g>
);

/* ============================================================================
 * Stage 2-5. 大三元护法 (Three Dragons Warden — Option 1: Masked Night-Ferry Cloak)
 * Crisp Feiyu-style tall dark-lacquer hat with gold emblem, narrowed amber eyes
 * above a crimson-trimmed face scarf, flowing obsidian mantle with diagonal gold
 * sash, and a warm night-ferry lantern snugly tucked behind his right shoulder.
 * ========================================================================== */
const Boss2_5ThreeDragonsWarden: React.FC<{ isHit: boolean }> = ({ isHit }) => (
  <g>
    {/* Tall crisp Feiyu / Night-Warden Hat (玄黑飞鱼高冠帽) */}
    <rect x="18" y="3" width="12" height="6" fill="#141923" />
    <rect x="19" y="3" width="4" height="4" fill="#242e40" />
    {/* Gold emblem on front of crown */}
    <rect x="22" y="5" width="4" height="3" fill="#d99b26" />
    <rect x="23" y="5" width="2" height="2" fill="#fef08a" />
    {/* Gold hatband */}
    <rect x="17" y="9" width="14" height="1" fill="#e8b448" />
    {/* Wide sharp flat brim */}
    <rect x="9" y="10" width="30" height="3" fill="#0c1018" />
    <rect x="11" y="10" width="26" height="1" fill="#2a3548" />
    <rect x="11" y="12" width="26" height="1" fill="#7f1d1d" />

    {/* Upper shadowed face */}
    <rect x="16" y="13" width="16" height="7" fill="#0f141e" />
    <rect x="15" y="15" width="1" height="5" fill="#0f141e" />
    <rect x="32" y="15" width="1" height="5" fill="#0f141e" />

    {/* Piercing 3x2 amber-gold eyes with crisp specular glint */}
    <BossEyes isHit={isHit} lx={19} rx={26} ey={15} colorL="#f59e0b" />

    {/* High-collar charcoal & crimson-trimmed face scarf (蒙面高领围巾) */}
    <rect x="15" y="19" width="18" height="5" fill="#1e293b" />
    <rect x="16" y="19" width="16" height="1" fill="#334155" />
    <rect x="16" y="22" width="16" height="2" fill="#131b29" />
    <rect x="16" y="23" width="16" height="1" fill="#991b1b" />
    {/* Trailing scarf tail on left shoulder */}
    <rect x="12" y="24" width="5" height="9" fill="#1e293b" />
    <rect x="13" y="25" width="3" height="7" fill="#283548" />
    <rect x="12" y="32" width="4" height="2" fill="#991b1b" />

    {/* Flowing obsidian cloak / mantle (极简玄黑大氅) */}
    <rect x="8" y="25" width="32" height="16" fill="#111827" />
    <rect x="5" y="28" width="4" height="13" fill="#0b101b" />
    <rect x="39" y="28" width="4" height="13" fill="#0b101b" />
    <rect x="9" y="25" width="30" height="2" fill="#1b2436" />
    <rect x="17" y="25" width="14" height="16" fill="#0c111c" />

    {/* Diagonal thin gold sash cord across chest */}
    <rect x="28" y="26" width="2" height="1" fill="#c9932c" />
    <rect x="27" y="27" width="2" height="1" fill="#c9932c" />
    <rect x="26" y="28" width="2" height="1" fill="#c9932c" />
    <rect x="25" y="29" width="2" height="1" fill="#c9932c" />
    <rect x="24" y="30" width="2" height="1" fill="#c9932c" />
    <rect x="23" y="31" width="2" height="1" fill="#c9932c" />
    <rect x="22" y="32" width="2" height="1" fill="#c9932c" />
    <rect x="21" y="33" width="2" height="1" fill="#c9932c" />
    <rect x="20" y="34" width="2" height="1" fill="#c9932c" />
    <rect x="19" y="35" width="2" height="1" fill="#c9932c" />
    <rect x="18" y="36" width="2" height="1" fill="#c9932c" />

    {/* Crisp gold cloak clasp under scarf */}
    <rect x="22" y="25" width="4" height="2" fill="#e8b448" />
    <rect x="23" y="25" width="2" height="1" fill="#fef08a" />

    {/* Foreground night-ferry lantern staff held in front of Boss */}
    <rect x="41" y="5" width="2" height="36" fill="#1e293b" />
    <rect x="41" y="5" width="1" height="36" fill="#475569" />
    <rect x="38" y="5" width="5" height="2" fill="#64748b" />
    {/* Gloved hand gripping staff in front of right coat edge */}
    <rect x="39" y="34" width="5" height="4" fill="#1e293b" />
    <rect x="40" y="34" width="3" height="1" fill="#475569" />
    <rect x="39" y="37" width="5" height="1" fill="#0f172a" />
    {/* Warm glowing pixel lantern in foreground */}
    <rect x="39" y="7" width="1" height="2" fill="#cbd5e1" />
    <rect x="37" y="9" width="5" height="1" fill="#b45309" />
    <rect x="37" y="10" width="5" height="5" fill="#f59e0b" />
    <rect x="38" y="11" width="3" height="3" fill="#fef08a" />
    <rect x="39" y="12" width="1" height="1" fill="#ffffff" />
    <rect x="37" y="15" width="5" height="1" fill="#b45309" />
    <rect x="39" y="16" width="1" height="2" fill="#e11d48" />
  </g>
);

/* ============================================================================
 * Stage 2-6. 琉璃阁主 (Glazed Pavilion Mistress — Option 1: Silver Hair & Violet Coat)
 * Hatless flowing silver-white long hair with a single minimalist gold-cyan
 * horizontal hairpin, crisp contrast against her deep obsidian-violet coat,
 * shadowed face with luminous ice-cyan eyes & minimal crimson lip accent.
 * ========================================================================== */
const Boss2_6GlazedMistress: React.FC<{ isHit: boolean }> = ({ isHit }) => (
  <g>
    {/* Back flowing silver hair shadow behind neck/shoulders for depth */}
    <rect x="13" y="12" width="22" height="16" fill="#94a3b8" />
    <rect x="11" y="21" width="26" height="13" fill="#64748b" />
    <rect x="10" y="27" width="28" height="9" fill="#475569" />

    {/* Deep obsidian-violet coat */}
    <rect x="8" y="25" width="32" height="16" fill="#241540" />
    <rect x="5" y="28" width="4" height="13" fill="#150c26" />
    <rect x="39" y="28" width="4" height="13" fill="#150c26" />
    <rect x="9" y="25" width="30" height="1" fill="#3b2266" />
    {/* Clean dark inner collar + minimal cyan glazed brooch */}
    <rect x="18" y="24" width="12" height="3" fill="#120a21" />
    <rect x="20" y="25" width="8" height="1" fill="#d9a441" />
    <rect x="23" y="28" width="2" height="3" fill="#2dd4bf" />
    <rect x="23" y="28" width="2" height="1" fill="#ccfbf1" />

    {/* Clean shadowed face */}
    <rect x="17" y="12" width="14" height="12" fill="#131024" />
    <BossEyes isHit={isHit} lx={19} rx={26} ey={15} colorL="#14b8a6" />
    {/* Minimal crimson lip accent */}
    <rect x="22" y="20" width="4" height="1" fill="#e11d48" />

    {/* Minimalist single horizontal gold-cyan hairpin */}
    <rect x="15" y="6" width="18" height="1" fill="#e8b448" />
    <rect x="14" y="6" width="1" height="1" fill="#fef08a" />
    <rect x="33" y="6" width="1" height="1" fill="#5eead4" />

    {/* Softly rounded top bun & crown with multi-tone silky sheen */}
    <rect x="20" y="3" width="8" height="4" fill="#e2e8f0" />
    <rect x="21" y="3" width="5" height="2" fill="#ffffff" />
    <rect x="22" y="2" width="4" height="1" fill="#f8fafc" />
    <rect x="16" y="7" width="16" height="4" fill="#f1f5f9" />
    <rect x="18" y="7" width="9" height="2" fill="#ffffff" />
    <rect x="14" y="9" width="20" height="3" fill="#e2e8f0" />
    {/* Soft curved parted bangs framing forehead */}
    <rect x="16" y="11" width="6" height="2" fill="#f8fafc" />
    <rect x="16" y="13" width="3" height="1" fill="#cbd5e1" />
    <rect x="26" y="11" width="6" height="2" fill="#f8fafc" />
    <rect x="29" y="13" width="3" height="1" fill="#cbd5e1" />

    {/* Left silky wavy flowing lock over shoulder with tapered wispy tips */}
    <rect x="13" y="11" width="4" height="6" fill="#f1f5f9" />
    <rect x="14" y="12" width="2" height="5" fill="#ffffff" />
    <rect x="13" y="17" width="4" height="5" fill="#e2e8f0" />
    <rect x="14" y="17" width="2" height="5" fill="#f8fafc" />
    <rect x="12" y="22" width="5" height="5" fill="#e2e8f0" />
    <rect x="13" y="22" width="2" height="5" fill="#ffffff" />
    <rect x="11" y="27" width="5" height="5" fill="#cbd5e1" />
    <rect x="12" y="27" width="2" height="4" fill="#f1f5f9" />
    <rect x="14" y="28" width="1" height="5" fill="#94a3b8" />
    <rect x="10" y="32" width="4" height="4" fill="#cbd5e1" />
    <rect x="11" y="32" width="2" height="3" fill="#e2e8f0" />
    <rect x="10" y="36" width="3" height="2" fill="#94a3b8" />
    <rect x="11" y="38" width="1" height="2" fill="#64748b" />
    <rect x="16" y="25" width="2" height="4" fill="#cbd5e1" />
    <rect x="17" y="29" width="1" height="3" fill="#94a3b8" />

    {/* Right silky wavy flowing lock over shoulder with tapered wispy tips */}
    <rect x="31" y="11" width="4" height="6" fill="#f1f5f9" />
    <rect x="32" y="12" width="2" height="5" fill="#ffffff" />
    <rect x="31" y="17" width="4" height="5" fill="#e2e8f0" />
    <rect x="32" y="17" width="2" height="5" fill="#f8fafc" />
    <rect x="31" y="22" width="5" height="5" fill="#e2e8f0" />
    <rect x="33" y="22" width="2" height="5" fill="#ffffff" />
    <rect x="32" y="27" width="5" height="5" fill="#cbd5e1" />
    <rect x="34" y="27" width="2" height="4" fill="#f1f5f9" />
    <rect x="33" y="28" width="1" height="5" fill="#94a3b8" />
    <rect x="34" y="32" width="4" height="4" fill="#cbd5e1" />
    <rect x="35" y="32" width="2" height="3" fill="#e2e8f0" />
    <rect x="35" y="36" width="3" height="2" fill="#94a3b8" />
    <rect x="36" y="38" width="1" height="2" fill="#64748b" />
    <rect x="30" y="25" width="2" height="4" fill="#cbd5e1" />
    <rect x="30" y="29" width="1" height="3" fill="#94a3b8" />
  </g>
);

/* ============================================================================
 * Stage 2-7. 观星雀圣 (Celestial Stargazer — Option 1: Moon-White Cloak & Levitating Circular Star Ring)
 * Larger true-circular golden armillary halo gently floating vertically behind
 * his head, jet-black topknot with minimal gold band, piercing starlight-blue
 * eyes, and a moon-white cloak over a starry royal-blue chest panel.
 * ========================================================================== */
const Boss2_7CelestialStargazer: React.FC<{ isHit: boolean }> = ({ isHit }) => (
  <g>
    {/* Gently levitating true-circular golden star-ring halo (exact cx=23.5 matching Boss symmetry, cy=15 eyes) */}
    <g className="boss-stargazer-halo">
      {/* Bright top arc (exact symmetric pairs: x_left + x_right === 47) */}
      <rect x="21" y="-2" width="6" height="1" fill="#f5d37a" />
      <rect x="18" y="-1" width="3" height="1" fill="#f5d37a" />
      <rect x="27" y="-1" width="3" height="1" fill="#f5d37a" />
      <rect x="16" y="0" width="2" height="1" fill="#f5d37a" />
      <rect x="30" y="0" width="2" height="1" fill="#f5d37a" />
      <rect x="14" y="1" width="2" height="1" fill="#e8b448" />
      <rect x="32" y="1" width="2" height="1" fill="#e8b448" />
      {/* Upper-mid golden arc */}
      <rect x="13" y="2" width="1" height="1" fill="#d9a441" />
      <rect x="34" y="2" width="1" height="1" fill="#d9a441" />
      <rect x="12" y="3" width="1" height="1" fill="#d9a441" />
      <rect x="35" y="3" width="1" height="1" fill="#d9a441" />
      <rect x="11" y="4" width="1" height="1" fill="#d9a441" />
      <rect x="36" y="4" width="1" height="1" fill="#d9a441" />
      <rect x="10" y="5" width="1" height="2" fill="#c9952c" />
      <rect x="37" y="5" width="1" height="2" fill="#c9952c" />
      <rect x="9" y="7" width="1" height="2" fill="#c9952c" />
      <rect x="38" y="7" width="1" height="2" fill="#c9952c" />
      {/* Side & lower bronze-gold arc tucking cleanly behind shoulders */}
      <rect x="8" y="9" width="1" height="3" fill="#a67c2e" />
      <rect x="39" y="9" width="1" height="3" fill="#a67c2e" />
      <rect x="7" y="12" width="1" height="7" fill="#a67c2e" />
      <rect x="40" y="12" width="1" height="7" fill="#a67c2e" />
      <rect x="8" y="19" width="1" height="3" fill="#8f6824" />
      <rect x="39" y="19" width="1" height="3" fill="#8f6824" />
      <rect x="9" y="22" width="1" height="2" fill="#8f6824" />
      <rect x="38" y="22" width="1" height="2" fill="#8f6824" />
      <rect x="10" y="24" width="1" height="2" fill="#8f6824" />
      <rect x="37" y="24" width="1" height="2" fill="#8f6824" />
      {/* Cardinal starlight glints centered on cx=23.5 & cy=15 */}
      <rect x="23" y="-2" width="2" height="1" fill="#bae6fd" />
      <rect x="7" y="15" width="1" height="1" fill="#bae6fd" />
      <rect x="40" y="15" width="1" height="1" fill="#bae6fd" />
    </g>

    {/* Moon-White & Royal-Blue Celestial Star Cloak (月白大氅配深蓝星河内衬) */}
    <rect x="8" y="25" width="32" height="16" fill="#dbeafe" />
    <rect x="5" y="28" width="4" height="13" fill="#93c5fd" />
    <rect x="39" y="28" width="4" height="13" fill="#93c5fd" />
    <rect x="9" y="25" width="30" height="2" fill="#f8fafc" />
    {/* Thin gold shoulder border */}
    <rect x="8" y="25" width="9" height="1" fill="#d9a441" />
    <rect x="31" y="25" width="9" height="1" fill="#d9a441" />
    {/* Deep starry royal-blue inner chest panel */}
    <rect x="18" y="24" width="12" height="17" fill="#172554" />
    <rect x="17" y="25" width="1" height="16" fill="#d9a441" />
    <rect x="30" y="25" width="1" height="16" fill="#d9a441" />
    {/* Constellation dots on starry panel */}
    <rect x="20" y="29" width="1" height="1" fill="#fef08a" />
    <rect x="23" y="32" width="2" height="2" fill="#fbbf24" />
    <rect x="23" y="32" width="1" height="1" fill="#ffffff" />
    <rect x="27" y="35" width="1" height="1" fill="#7dd3fc" />
    <rect x="21" y="38" width="1" height="1" fill="#fef08a" />

    {/* Sleek Jet-Black Hair with clean topknot & minimal gold hairband */}
    <rect x="20" y="4" width="8" height="4" fill="#0f172a" />
    <rect x="21" y="4" width="4" height="2" fill="#24304a" />
    <rect x="19" y="7" width="10" height="1" fill="#e8b448" />
    <rect x="15" y="8" width="18" height="5" fill="#0d1322" />
    {/* Soft side locks framing shadowed face */}
    <rect x="14" y="11" width="3" height="10" fill="#0f172a" />
    <rect x="15" y="21" width="2" height="3" fill="#1e293b" />
    <rect x="31" y="11" width="3" height="10" fill="#0f172a" />
    <rect x="31" y="21" width="2" height="3" fill="#1e293b" />

    {/* Clean shadowed face */}
    <rect x="17" y="12" width="14" height="12" fill="#101626" />
    <BossEyes isHit={isHit} lx={19} rx={26} ey={15} colorL="#38bdf8" />
    {/* Calm serene mouth */}
    <rect x="21" y="20" width="6" height="1" fill="#64748b" />
  </g>
);

/* ============================================================================
 * Stage 2-8. 东方雀神 (Oriental Mahjong God — Akagi-Inspired V1: Ice-Silver Eyes)
 * Natural right-swept silver-white jagged hair, sharp V-tapered face with
 * piercing ice-silver eyes & confident smile, and a sleek open-collar black
 * dress shirt with crisp silver collar rim highlights.
 * ========================================================================== */
const Boss2_8MahjongGod: React.FC<{ isHit: boolean }> = ({ isHit }) => (
  <g>
    {/* Open-Collar BLACK Dress Shirt (敞领黑衬衫) */}
    <rect x="8" y="27" width="32" height="14" fill="#11131c" />
    <rect x="5" y="30" width="4" height="11" fill="#090a10" />
    <rect x="39" y="30" width="4" height="11" fill="#090a10" />
    <rect x="9" y="27" width="30" height="1" fill="#2a3042" />
    {/* Crisp upturned open collar flaps with silver rim */}
    <rect x="15" y="25" width="4" height="7" fill="#181b26" />
    <rect x="14" y="26" width="1" height="6" fill="#cbd5e1" />
    <rect x="15" y="25" width="3" height="1" fill="#cbd5e1" />
    <rect x="17" y="29" width="3" height="4" fill="#252938" />
    <rect x="29" y="25" width="4" height="7" fill="#181b26" />
    <rect x="33" y="26" width="1" height="6" fill="#cbd5e1" />
    <rect x="30" y="25" width="3" height="1" fill="#cbd5e1" />
    <rect x="28" y="29" width="3" height="4" fill="#252938" />
    {/* Open V-neck showing shadowed neck */}
    <rect x="19" y="24" width="10" height="6" fill="#090b12" />
    <rect x="20" y="30" width="8" height="3" fill="#090b12" />
    <rect x="22" y="33" width="4" height="2" fill="#141824" />
    {/* Subtle shirt front placket & buttons */}
    <rect x="23" y="35" width="2" height="6" fill="#1d2230" />
    <rect x="23" y="37" width="2" height="1" fill="#475569" />
    <rect x="23" y="40" width="2" height="1" fill="#475569" />

    {/* Sharp V-Tapered Akagi Face */}
    <rect x="16" y="12" width="16" height="7" fill="#10131e" />
    <rect x="17" y="19" width="14" height="2" fill="#10131e" />
    <rect x="18" y="21" width="12" height="2" fill="#10131e" />
    <rect x="20" y="23" width="8" height="2" fill="#10131e" />
    <rect x="22" y="25" width="4" height="1" fill="#10131e" />
    <rect x="15" y="15" width="1" height="4" fill="#1a1f30" />
    <rect x="32" y="15" width="1" height="4" fill="#1a1f30" />

    {/* Piercing Ice-Silver Eyes (crisp white flash on hit) */}
    {isHit ? (
      <>
        <rect x="18" y="15" width="4" height="1" fill="#ffffff" />
        <rect x="26" y="15" width="4" height="1" fill="#ffffff" />
      </>
    ) : (
      <>
        <rect x="18" y="15" width="4" height="2" fill="#7dd3fc" />
        <rect x="19" y="15" width="2" height="2" fill="#e2e8f0" />
        <rect x="20" y="15" width="1" height="1" fill="#ffffff" />
        <rect x="26" y="15" width="4" height="2" fill="#7dd3fc" />
        <rect x="27" y="15" width="2" height="2" fill="#e2e8f0" />
        <rect x="27" y="15" width="1" height="1" fill="#ffffff" />
      </>
    )}

    {/* Confident Akagi Smile (从容微笑) */}
    <rect x="21" y="21" width="5" height="1" fill="#e2e8f0" />
    <rect x="26" y="20" width="2" height="1" fill="#ffffff" />
    <rect x="20" y="20" width="1" height="1" fill="#94a3b8" />

    {/* Natural Sleek Right-Swept Silver Hair (左侧服帖、向右斜垂的利落银碎发) */}
    <rect x="17" y="4" width="14" height="3" fill="#f1f5f9" />
    <rect x="19" y="3" width="10" height="2" fill="#ffffff" />
    <rect x="22" y="2" width="3" height="1" fill="#ffffff" />
    <rect x="15" y="6" width="18" height="5" fill="#f1f5f9" />
    <rect x="17" y="5" width="11" height="3" fill="#ffffff" />
    {/* Neat left side hugging head */}
    <rect x="14" y="8" width="3" height="6" fill="#cbd5e1" />
    <rect x="15" y="9" width="2" height="4" fill="#f1f5f9" />
    <rect x="14" y="13" width="2" height="2" fill="#94a3b8" />
    {/* Crisp jagged bangs across forehead */}
    <rect x="16" y="10" width="3" height="3" fill="#f1f5f9" />
    <rect x="17" y="13" width="1" height="1" fill="#94a3b8" />
    <rect x="20" y="10" width="2" height="3" fill="#ffffff" />
    <rect x="21" y="13" width="1" height="1" fill="#cbd5e1" />
    <rect x="24" y="10" width="3" height="3" fill="#f1f5f9" />
    <rect x="25" y="13" width="1" height="1" fill="#94a3b8" />
    <rect x="28" y="10" width="3" height="3" fill="#ffffff" />
    {/* Compact natural right-swept downward locks */}
    <rect x="32" y="7" width="3" height="4" fill="#f1f5f9" />
    <rect x="34" y="9" width="2" height="4" fill="#cbd5e1" />
    <rect x="35" y="12" width="1" height="3" fill="#94a3b8" />
    <rect x="31" y="11" width="3" height="6" fill="#f1f5f9" />
    <rect x="32" y="12" width="2" height="4" fill="#ffffff" />
    <rect x="32" y="17" width="2" height="2" fill="#cbd5e1" />
    <rect x="33" y="19" width="1" height="1" fill="#94a3b8" />
    {/* Subtle hair strand shading */}
    <rect x="19" y="7" width="1" height="2" fill="#94a3b8" />
    <rect x="26" y="6" width="1" height="2" fill="#94a3b8" />
    <rect x="30" y="8" width="1" height="2" fill="#94a3b8" />
  </g>
);

export const PixelBoss: React.FC<PixelBossProps> = ({
  stageIdx,
  isHit,
  isBroken,
  venue = 'poker',
}) => {
  const clampedIdx = Math.max(0, Math.min(stageIdx, 7));

  const renderBoss = () => {
    if (venue === 'mahjong') {
      switch (clampedIdx) {
        case 0:
          return <Boss2_1TeaBoy isHit={isHit} />;
        case 1:
          return <Boss2_2BlindSwordsman isHit={isHit} />;
        case 2:
          return <Boss2_3KongMadam isHit={isHit} />;
        case 3:
          return <Boss2_4PureFlushMaster isHit={isHit} />;
        case 4:
          return <Boss2_5ThreeDragonsWarden isHit={isHit} />;
        case 5:
          return <Boss2_6GlazedMistress isHit={isHit} />;
        case 6:
          return <Boss2_7CelestialStargazer isHit={isHit} />;
        default:
          return <Boss2_8MahjongGod isHit={isHit} />;
      }
    }
    switch (clampedIdx) {
      case 0:
        return <Boss1RookieDealer isHit={isHit} />;
      case 1:
        return <Boss2CardCounter isHit={isHit} />;
      case 2:
        return <Boss3CardSharp isHit={isHit} />;
      case 3:
        return <Boss4HeartTycoon isHit={isHit} />;
      case 4:
        return <Boss5SpadeCaptain isHit={isHit} />;
      case 5:
        return <Boss6NightDealer isHit={isHit} />;
      case 6:
        return <Boss7NeonBoss isHit={isHit} />;
      default:
        return <Boss8Godfather isHit={isHit} />;
    }
  };

  return (
    <div
      className={`pixel-boss-figure boss-stage-${clampedIdx} ${isHit ? 'boss-hit' : ''} ${
        isBroken ? 'boss-broken' : ''
      }`}
    >
      <svg
        viewBox="0 0 48 42"
        className="pixel-boss-svg"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {renderBoss()}
      </svg>
    </div>
  );
};
