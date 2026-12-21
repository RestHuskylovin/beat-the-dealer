import React from 'react';

interface PixelBossProps {
  stageIdx: number;
  isHit: boolean;
  isBroken: boolean;
  overdriveTier?: number;
}

type BossMood = 'idle' | 'panic' | 'hit' | 'broken';

/**
 * Shared dynamic facial reaction overlays (sweat drops on panic, dizzy stars on broken,
 * impact sparks on hit) so every one of the 8 distinct bosses feels alive.
 */
const BossReactionOverlay: React.FC<{ mood: BossMood }> = ({ mood }) => {
  if (mood === 'panic') {
    return (
      <g className="boss-sweat-group">
        {/* Animated pixel sweat drops */}
        <rect x="34" y="9" width="2" height="2" fill="#38bdf8" />
        <rect x="34" y="11" width="3" height="2" fill="#7dd3fc" />
        <rect x="35" y="11" width="1" height="1" fill="#ffffff" />
        <rect x="11" y="13" width="2" height="2" fill="#38bdf8" opacity="0.85" />
        <rect x="11" y="15" width="2" height="1" fill="#bae6fd" opacity="0.85" />
      </g>
    );
  }
  if (mood === 'broken') {
    return (
      <g className="boss-dizzy-stars">
        {/* Dizzy stars above head */}
        <rect x="10" y="3" width="2" height="2" fill="#fde047" />
        <rect x="9" y="4" width="4" height="1" fill="#fef08a" />
        <rect x="23" y="1" width="2" height="2" fill="#fbbf24" />
        <rect x="36" y="4" width="2" height="2" fill="#fde047" />
        <rect x="35" y="5" width="4" height="1" fill="#fef08a" />
      </g>
    );
  }
  return null;
};

/**
 * Helper for standard glowing eyes / reaction eyes positioned at (lx, rx, ey).
 */
const BossEyes: React.FC<{
  mood: BossMood;
  lx: number;
  rx: number;
  ey: number;
  colorL: string;
  colorR?: string;
  eyeW?: number;
  eyeH?: number;
}> = ({ mood, lx, rx, ey, colorL, colorR = colorL, eyeW = 3, eyeH = 2 }) => {
  if (mood === 'hit') {
    // > < wincing impact eyes
    return (
      <>
        <rect x={lx} y={ey} width="2" height="1" fill="#ffffff" />
        <rect x={lx + 1} y={ey + 1} width="2" height="1" fill="#ffffff" />
        <rect x={lx} y={ey + 2} width="2" height="1" fill="#ffffff" />
        <rect x={rx + 1} y={ey} width="2" height="1" fill="#ffffff" />
        <rect x={rx} y={ey + 1} width="2" height="1" fill="#ffffff" />
        <rect x={rx + 1} y={ey + 2} width="2" height="1" fill="#ffffff" />
      </>
    );
  }
  if (mood === 'broken') {
    // X X knocked-out eyes
    return (
      <>
        <rect x={lx} y={ey} width="1" height="1" fill="#e2e8f0" />
        <rect x={lx + 2} y={ey} width="1" height="1" fill="#e2e8f0" />
        <rect x={lx + 1} y={ey + 1} width="1" height="1" fill="#e2e8f0" />
        <rect x={lx} y={ey + 2} width="1" height="1" fill="#e2e8f0" />
        <rect x={lx + 2} y={ey + 2} width="1" height="1" fill="#e2e8f0" />

        <rect x={rx} y={ey} width="1" height="1" fill="#e2e8f0" />
        <rect x={rx + 2} y={ey} width="1" height="1" fill="#e2e8f0" />
        <rect x={rx + 1} y={ey + 1} width="1" height="1" fill="#e2e8f0" />
        <rect x={rx} y={ey + 2} width="1" height="1" fill="#e2e8f0" />
        <rect x={rx + 2} y={ey + 2} width="1" height="1" fill="#e2e8f0" />
      </>
    );
  }
  if (mood === 'panic') {
    // Wide-eyed shocked white sclera + tiny trembling dark pupil
    return (
      <>
        <rect x={lx} y={ey - 1} width={eyeW} height={eyeH + 1} fill="#ffffff" />
        <rect x={lx + 1} y={ey} width="1" height="1" fill="#0f172a" />
        <rect x={rx} y={ey - 1} width={eyeW} height={eyeH + 1} fill="#ffffff" />
        <rect x={rx + 1} y={ey} width="1" height="1" fill="#0f172a" />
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
 * 1. 菜鸟发牌员 (Rookie Dealer)
 * Messy brown hair, classic emerald green dealer visor, white rolled-sleeve
 * shirt, black suspenders, slightly crooked red bowtie, clumsy card stack.
 * ========================================================================== */
const Boss1RookieDealer: React.FC<{ mood: BossMood }> = ({ mood }) => (
  <g>
    {/* Messy brown hair sticking out above visor */}
    <rect x="17" y="5" width="14" height="5" fill="#7c4a2d" />
    <rect x="15" y="7" width="3" height="4" fill="#633820" />
    <rect x="30" y="7" width="3" height="4" fill="#633820" />
    <rect x="19" y="4" width="4" height="2" fill="#9a5e3a" />
    <rect x="25" y="4" width="3" height="2" fill="#9a5e3a" />
    <rect x="22" y="3" width="2" height="2" fill="#7c4a2d" />

    {/* Classic Green Dealer Visor (white strap + translucent emerald brim) */}
    <rect x="15" y="9" width="18" height="2" fill="#e2e8f0" />
    <rect x="15" y="10" width="18" height="1" fill="#94a3b8" />
    <rect x="12" y="11" width="24" height="2" fill="#16a34a" />
    <rect x="13" y="12" width="22" height="1" fill="#4ade80" opacity="0.8" />
    <rect x="14" y="11" width="6" height="1" fill="#86efac" opacity="0.65" />

    {/* Youthful shadowed face */}
    <rect x="16" y="13" width="16" height="11" fill="#181425" />
    <rect x="15" y="14" width="1" height="7" fill="#181425" />
    <rect x="32" y="14" width="1" height="7" fill="#181425" />
    {/* Subtle warm cheek rim light */}
    <rect x="16" y="18" width="2" height="4" fill="#38b764" opacity="0.28" />
    <rect x="30" y="18" width="2" height="4" fill="#38b764" opacity="0.28" />

    <BossEyes mood={mood} lx={19} rx={26} ey={16} colorL="#86efac" />

    {/* Mouth */}
    {mood === 'hit' || mood === 'panic' ? (
      <rect x="22" y="20" width="4" height="3" fill="#e2e8f0" />
    ) : mood === 'broken' ? (
      <rect x="21" y="21" width="6" height="1" fill="#94a3b8" />
    ) : (
      <>
        <rect x="21" y="21" width="5" height="1" fill="#cbd5e1" />
        <rect x="26" y="20" width="1" height="1" fill="#cbd5e1" />
      </>
    )}

    {/* Narrower rookie shoulders — crisp white rolled-sleeve shirt */}
    <rect x="11" y="25" width="26" height="16" fill="#e2e8f0" />
    <rect x="8" y="27" width="3" height="14" fill="#cbd5e1" />
    <rect x="37" y="27" width="3" height="14" fill="#cbd5e1" />
    {/* Shirt shadow folds */}
    <rect x="11" y="25" width="26" height="2" fill="#cbd5e1" />
    <rect x="23" y="28" width="2" height="13" fill="#cbd5e1" opacity="0.6" />

    {/* Black Suspenders */}
    <rect x="16" y="25" width="2" height="16" fill="#1e293b" />
    <rect x="30" y="25" width="2" height="16" fill="#1e293b" />
    <rect x="16" y="34" width="2" height="1" fill="#fbbf24" />
    <rect x="30" y="34" width="2" height="1" fill="#fbbf24" />

    {/* Slightly crooked red bowtie */}
    <rect x="21" y="25" width="2" height="2" fill="#e11d48" />
    <rect x="23" y="26" width="2" height="1" fill="#be123c" />
    <rect x="25" y="26" width="2" height="2" fill="#e11d48" />

    {/* Rookie Nameplate Badge on chest */}
    <rect x="26" y="30" width="4" height="3" fill="#0f172a" />
    <rect x="27" y="31" width="2" height="1" fill="#4ade80" />

    {/* Hands awkwardly holding messy deck + slipping card */}
    <rect x="7" y="36" width="5" height="4" fill="#e4d5b7" />
    <rect x="36" y="36" width="5" height="4" fill="#e4d5b7" />
    {/* Left messy stack */}
    <rect x="4" y="33" width="5" height="6" fill="#fbf5e6" />
    <rect x="5" y="32" width="5" height="6" fill="#e4d5b7" />
    <rect x="6" y="33" width="4" height="5" fill="#ffffff" />
    <rect x="7" y="34" width="2" height="2" fill="#cf2638" />
    {/* Right slipping tilted card */}
    <rect x="38" y="32" width="4" height="6" fill="#fbf5e6" />
    <rect x="39" y="34" width="2" height="2" fill="#181425" />
    <rect x="41" y="30" width="3" height="4" fill="#ffffff" />
  </g>
);

/* ============================================================================
 * 2. 街角记牌手 (Alley Card Counter)
 * Low-pulled newsboy flat cap, glowing emerald magnifying monocle + chain,
 * toothpick in mouth, upturned olive trench coat collar, notepad & pencil.
 * ========================================================================== */
const Boss2CardCounter: React.FC<{ mood: BossMood }> = ({ mood }) => (
  <g>
    {/* Vintage Newsboy Flat Cap (low tilted crown + dark visor brim) */}
    <rect x="13" y="6" width="22" height="4" fill="#5c4033" />
    <rect x="15" y="5" width="18" height="2" fill="#7c5844" />
    <rect x="23" y="4" width="2" height="1" fill="#3e2723" />
    {/* Cap brim tilted low over eyes */}
    <rect x="11" y="10" width="24" height="2" fill="#3e2723" />
    <rect x="12" y="10" width="14" height="1" fill="#8b654e" opacity="0.5" />

    {/* Sharp shadowed face */}
    <rect x="15" y="12" width="18" height="12" fill="#11131e" />
    <rect x="15" y="19" width="2" height="4" fill="#4ade80" opacity="0.22" />
    <rect x="31" y="19" width="2" height="4" fill="#4ade80" opacity="0.22" />

    {/* Left eye: shrewd squinted slit; Right eye: glowing emerald counting monocle */}
    {mood === 'hit' || mood === 'broken' || mood === 'panic' ? (
      <BossEyes mood={mood} lx={18} rx={27} ey={15} colorL="#4ade80" />
    ) : (
      <>
        {/* Shrewd narrowed left eye */}
        <rect x="18" y="16" width="4" height="1" fill="#a7f070" />
        <rect x="19" y="15" width="2" height="1" fill="#19874c" />
        {/* Glowing Emerald Monocle on right eye */}
        <rect x="26" y="13" width="5" height="5" fill="#166534" />
        <rect x="27" y="14" width="3" height="3" fill="#4ade80" />
        <rect x="28" y="14" width="1" height="1" fill="#ffffff" />
        {/* Gold monocle rim & dangling chain */}
        <rect x="26" y="13" width="5" height="1" fill="#facc15" />
        <rect x="26" y="17" width="5" height="1" fill="#facc15" />
        <rect x="31" y="15" width="1" height="4" fill="#e89c2e" />
        <rect x="32" y="19" width="1" height="5" fill="#e89c2e" />
      </>
    )}

    {/* Mouth + Toothpick */}
    {mood === 'hit' || mood === 'panic' ? (
      <rect x="21" y="20" width="5" height="2" fill="#ffffff" />
    ) : (
      <>
        <rect x="20" y="21" width="6" height="1" fill="#cbd5e1" />
        {/* Toothpick jutting out */}
        <rect x="26" y="21" width="4" height="1" fill="#fef3a0" />
        <rect x="30" y="20" width="2" height="1" fill="#fef3a0" />
      </>
    )}

    {/* Upturned Olive Trench Coat */}
    <rect x="9" y="25" width="30" height="16" fill="#2d3b2d" />
    <rect x="6" y="28" width="3" height="13" fill="#233023" />
    <rect x="39" y="28" width="3" height="13" fill="#233023" />
    {/* High upturned collar */}
    <rect x="12" y="22" width="5" height="6" fill="#3f523e" />
    <rect x="31" y="22" width="5" height="6" fill="#3f523e" />
    <rect x="13" y="22" width="3" height="1" fill="#6b8468" />
    <rect x="32" y="22" width="3" height="1" fill="#6b8468" />
    {/* Dark plaid scarf tucked in */}
    <rect x="18" y="25" width="12" height="7" fill="#7c2d12" />
    <rect x="20" y="26" width="8" height="1" fill="#facc15" opacity="0.7" />
    <rect x="20" y="29" width="8" height="1" fill="#facc15" opacity="0.7" />
    <rect x="23" y="25" width="2" height="7" fill="#9a3412" />
    {/* Coat buttons */}
    <rect x="21" y="34" width="2" height="2" fill="#181425" />
    <rect x="26" y="34" width="2" height="2" fill="#181425" />

    {/* Left hand: open card-counting notepad; Right hand: yellow pencil */}
    <rect x="4" y="32" width="8" height="8" fill="#fbf5e6" />
    <rect x="3" y="32" width="1" height="8" fill="#9e5320" />
    <rect x="5" y="34" width="5" height="1" fill="#cf2638" />
    <rect x="5" y="36" width="4" height="1" fill="#1f51b5" />
    <rect x="5" y="38" width="5" height="1" fill="#181425" />
    <rect x="10" y="36" width="3" height="4" fill="#d6c2a1" />

    {/* Right hand holding pencil */}
    <rect x="35" y="36" width="4" height="4" fill="#d6c2a1" />
    <rect x="38" y="31" width="2" height="7" fill="#facc15" />
    <rect x="38" y="30" width="2" height="1" fill="#f43f5e" />
    <rect x="38" y="38" width="2" height="1" fill="#181425" />
  </g>
);

/* ============================================================================
 * 3. 老千荷官 (Card-Sharp Magician Dealer)
 * Tall silk magician top hat with crimson band & tucked Ace card,
 * heterochromatic eyes (cyan/red), sharp handlebar mustache, white gloves
 * fanning floating trick cards out of his sleeves!
 * ========================================================================== */
const Boss3CardSharp: React.FC<{ mood: BossMood }> = ({ mood }) => (
  <g>
    {/* Tall Silk Top Hat */}
    <rect x="16" y="1" width="16" height="9" fill="#15192e" />
    <rect x="17" y="1" width="3" height="8" fill="#262b44" />
    {/* Crimson satin hatband */}
    <rect x="16" y="8" width="16" height="2" fill="#cf2638" />
    <rect x="16" y="8" width="4" height="1" fill="#f04f58" />
    {/* Tucked Ace Card sticking out of hatband */}
    <rect x="28" y="4" width="4" height="5" fill="#fbf5e6" />
    <rect x="29" y="5" width="2" height="2" fill="#cf2638" />
    {/* Wide curled hat brim */}
    <rect x="11" y="10" width="26" height="2" fill="#1e2442" />
    <rect x="10" y="9" width="3" height="2" fill="#262b44" />
    <rect x="35" y="9" width="3" height="2" fill="#262b44" />

    {/* Pale eerie shadowed face */}
    <rect x="16" y="12" width="16" height="12" fill="#121426" />
    <rect x="16" y="16" width="1" height="5" fill="#38bdf8" opacity="0.45" />
    <rect x="31" y="16" width="1" height="5" fill="#f43f5e" opacity="0.45" />

    {/* Heterochromatic trickster eyes (Cyan & Crimson) */}
    <BossEyes mood={mood} lx={18} rx={27} ey={15} colorL="#42c6f5" colorR="#f04f58" />

    {/* Sharp upturned handlebar mustache & sly grin */}
    <rect x="19" y="19" width="4" height="1" fill="#94a3b8" />
    <rect x="25" y="19" width="4" height="1" fill="#94a3b8" />
    <rect x="17" y="18" width="2" height="1" fill="#cbd5e1" />
    <rect x="29" y="18" width="2" height="1" fill="#cbd5e1" />
    {mood === 'hit' || mood === 'panic' ? (
      <rect x="21" y="21" width="6" height="2" fill="#ffffff" />
    ) : (
      <rect x="21" y="21" width="6" height="1" fill="#f8fafc" />
    )}

    {/* Sharp Indigo Tailcoat & Crimson Diamond Vest */}
    <rect x="9" y="25" width="30" height="16" fill="#1e1b4b" />
    <rect x="6" y="28" width="3" height="13" fill="#17143b" />
    <rect x="39" y="28" width="3" height="13" fill="#17143b" />
    {/* Sharp blue satin lapels */}
    <rect x="14" y="25" width="4" height="11" fill="#312e81" />
    <rect x="30" y="25" width="4" height="11" fill="#312e81" />
    {/* Crimson vest + crisp shirt */}
    <rect x="19" y="25" width="10" height="15" fill="#8b1d30" />
    <rect x="21" y="25" width="6" height="6" fill="#f8fafc" />
    <rect x="22" y="26" width="4" height="2" fill="#42c6f5" />
    {/* Gold pocket watch chain */}
    <rect x="18" y="34" width="3" height="1" fill="#f7d046" />
    <rect x="21" y="35" width="6" height="1" fill="#e89c2e" />
    <rect x="27" y="34" width="3" height="1" fill="#f7d046" />

    {/* White Magician Gloves */}
    <rect x="7" y="35" width="5" height="4" fill="#f8fafc" />
    <rect x="36" y="35" width="5" height="4" fill="#f8fafc" />

    {/* Floating fanned trick cards emerging from sleeves */}
    <rect x="2" y="29" width="4" height="5" fill="#fbf5e6" />
    <rect x="3" y="30" width="2" height="2" fill="#cf2638" />
    <rect x="5" y="26" width="4" height="5" fill="#ffffff" />
    <rect x="6" y="27" width="2" height="2" fill="#181425" />

    <rect x="42" y="29" width="4" height="5" fill="#fbf5e6" />
    <rect x="43" y="30" width="2" height="2" fill="#181425" />
    <rect x="39" y="26" width="4" height="5" fill="#ffffff" />
    <rect x="40" y="27" width="2" height="2" fill="#cf2638" />
  </g>
);

/* ============================================================================
 * 4. 红心大亨 (Heart Tycoon)
 * Broad wealthy silhouette, slicked-back hair with silver streaks, rose-gold
 * heart-tinted shades, gold-tooth grin, plush fur-collar crimson velvet coat,
 * chunky gold chain with giant Ruby Heart medallion, cash & gold chips.
 * ========================================================================== */
const Boss4HeartTycoon: React.FC<{ mood: BossMood }> = ({ mood }) => (
  <g>
    {/* Slicked-back tycoon hair with white/silver side streaks */}
    <rect x="15" y="5" width="18" height="6" fill="#2b121c" />
    <rect x="17" y="4" width="14" height="2" fill="#4c1d2e" />
    <rect x="18" y="5" width="5" height="1" fill="#cbd5e1" />
    <rect x="26" y="6" width="4" height="1" fill="#94a3b8" />

    {/* Broader confident face */}
    <rect x="14" y="10" width="20" height="13" fill="#230b16" />
    <rect x="14" y="16" width="2" height="5" fill="#fb7185" opacity="0.35" />
    <rect x="32" y="16" width="2" height="5" fill="#fb7185" opacity="0.35" />

    {/* Rose-Gold Tinted Tycoon Sunglasses (or shocked reaction eyes) */}
    {mood === 'hit' || mood === 'broken' || mood === 'panic' ? (
      <BossEyes mood={mood} lx={17} rx={27} ey={13} colorL="#fb7185" />
    ) : (
      <>
        {/* Gold frame */}
        <rect x="15" y="12" width="18" height="5" fill="#f7d046" />
        {/* Rose-tinted lenses */}
        <rect x="16" y="13" width="6" height="3" fill="#e11d48" />
        <rect x="26" y="13" width="6" height="3" fill="#e11d48" />
        {/* Specular heart gleam */}
        <rect x="17" y="13" width="2" height="1" fill="#fda4af" />
        <rect x="27" y="13" width="2" height="1" fill="#fda4af" />
        <rect x="22" y="13" width="4" height="1" fill="#e89c2e" />
      </>
    )}

    {/* Big flashy grin with shining GOLD TOOTH */}
    {mood === 'hit' || mood === 'panic' ? (
      <rect x="20" y="19" width="8" height="3" fill="#ffffff" />
    ) : (
      <>
        <rect x="19" y="19" width="10" height="2" fill="#fbf5e6" />
        <rect x="25" y="19" width="2" height="2" fill="#f7d046" />
        <rect x="25" y="19" width="1" height="1" fill="#ffffff" />
      </>
    )}

    {/* Broad Plush Crimson Velvet Fur-Collar Coat */}
    <rect x="5" y="24" width="38" height="17" fill="#6b0f26" />
    <rect x="3" y="27" width="3" height="14" fill="#4c0519" />
    <rect x="42" y="27" width="3" height="14" fill="#4c0519" />
    {/* Fluffy ivory/pink fur shawl collar */}
    <rect x="8" y="22" width="9" height="6" fill="#fda4af" />
    <rect x="31" y="22" width="9" height="6" fill="#fda4af" />
    <rect x="10" y="21" width="6" height="2" fill="#ffe4e6" />
    <rect x="32" y="21" width="6" height="2" fill="#ffe4e6" />
    <rect x="13" y="26" width="4" height="5" fill="#fb7185" />
    <rect x="31" y="26" width="4" height="5" fill="#fb7185" />

    {/* Open black silk shirt + chunky gold chain + GIANT RUBY HEART MEDALLION */}
    <rect x="17" y="24" width="14" height="16" fill="#181425" />
    <rect x="18" y="25" width="2" height="5" fill="#f7d046" />
    <rect x="28" y="25" width="2" height="5" fill="#f7d046" />
    <rect x="20" y="29" width="8" height="2" fill="#e89c2e" />
    {/* Giant Heart Emblem */}
    <rect x="21" y="31" width="2" height="2" fill="#f43f5e" />
    <rect x="25" y="31" width="2" height="2" fill="#f43f5e" />
    <rect x="21" y="32" width="6" height="2" fill="#cf2638" />
    <rect x="22" y="34" width="4" height="1" fill="#cf2638" />
    <rect x="23" y="35" width="2" height="1" fill="#8b1d30" />
    <rect x="22" y="31" width="1" height="1" fill="#ffffff" />

    {/* Ring-studded hands holding cash stack & gold coin */}
    <rect x="6" y="36" width="6" height="4" fill="#e4d5b7" />
    <rect x="8" y="37" width="2" height="1" fill="#f7d046" />
    <rect x="2" y="33" width="6" height="4" fill="#19874c" />
    <rect x="3" y="34" width="4" height="2" fill="#38b764" />
    <rect x="4" y="33" width="2" height="4" fill="#f7d046" />

    <rect x="36" y="36" width="6" height="4" fill="#e4d5b7" />
    <rect x="38" y="37" width="2" height="1" fill="#f7d046" />
    {/* Tossed gleaming gold coin */}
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
const Boss5SpadeCaptain: React.FC<{ mood: BossMood }> = ({ mood }) => (
  <g>
    {/* Peaked Security Officer Cap */}
    <rect x="13" y="4" width="22" height="6" fill="#1e1b3a" />
    <rect x="15" y="3" width="18" height="2" fill="#312e59" />
    {/* Silver Spade Cap Badge */}
    <rect x="23" y="5" width="2" height="1" fill="#e2e8f0" />
    <rect x="22" y="6" width="4" height="2" fill="#cbd5e1" />
    <rect x="23" y="8" width="2" height="1" fill="#94a3b8" />
    {/* Glossy black cap visor */}
    <rect x="12" y="10" width="24" height="2" fill="#0f172a" />
    <rect x="14" y="10" width="10" height="1" fill="#64748b" />

    {/* Square-jawed stoic face */}
    <rect x="15" y="12" width="18" height="12" fill="#131624" />
    {/* Comms earpiece */}
    <rect x="33" y="15" width="2" height="4" fill="#64748b" />
    <rect x="33" y="19" width="1" height="5" fill="#38bdf8" opacity="0.7" />

    {/* Cold-blue tactical wraparound shades */}
    {mood === 'hit' || mood === 'broken' || mood === 'panic' ? (
      <BossEyes mood={mood} lx={18} rx={27} ey={15} colorL="#38bdf8" />
    ) : (
      <>
        <rect x="15" y="14" width="18" height="4" fill="#0f172a" />
        <rect x="16" y="15" width="16" height="2" fill="#38bdf8" />
        <rect x="17" y="15" width="5" height="1" fill="#bae6fd" />
        <rect x="27" y="15" width="3" height="1" fill="#e0f2fe" />
      </>
    )}

    {/* Stern flat mouth */}
    {mood === 'hit' || mood === 'panic' ? (
      <rect x="21" y="20" width="6" height="2" fill="#e2e8f0" />
    ) : (
      <rect x="20" y="21" width="8" height="1" fill="#64748b" />
    )}

    {/* Massive Armored Shoulders & Riveted Pauldrons */}
    <rect x="4" y="24" width="40" height="17" fill="#1e2238" />
    {/* Left & Right Steel Shoulder Pauldrons */}
    <rect x="3" y="24" width="10" height="7" fill="#3a4466" />
    <rect x="4" y="24" width="8" height="2" fill="#8b9bb4" />
    <rect x="6" y="28" width="2" height="2" fill="#c084fc" />
    <rect x="35" y="24" width="10" height="7" fill="#3a4466" />
    <rect x="36" y="24" width="8" height="2" fill="#8b9bb4" />
    <rect x="40" y="28" width="2" height="2" fill="#c084fc" />

    {/* Tactical Chest Armor Plate + Diagonal Silver Straps */}
    <rect x="15" y="25" width="18" height="15" fill="#262b44" />
    <rect x="16" y="26" width="2" height="13" fill="#64748b" />
    <rect x="30" y="26" width="2" height="13" fill="#64748b" />
    {/* Center Steel Spade Crest */}
    <rect x="23" y="28" width="2" height="1" fill="#e2e8f0" />
    <rect x="21" y="29" width="6" height="3" fill="#cbd5e1" />
    <rect x="22" y="32" width="4" height="1" fill="#94a3b8" />
    <rect x="23" y="33" width="2" height="2" fill="#e2e8f0" />

    {/* Heavy Riot Shield Rim & Gauntlets on Table Edge */}
    <rect x="6" y="35" width="12" height="6" fill="#334155" />
    <rect x="7" y="35" width="10" height="1" fill="#94a3b8" />
    <rect x="11" y="37" width="2" height="3" fill="#38bdf8" opacity="0.8" />

    <rect x="30" y="35" width="12" height="6" fill="#334155" />
    <rect x="31" y="35" width="10" height="1" fill="#94a3b8" />
    <rect x="35" y="37" width="2" height="3" fill="#38bdf8" opacity="0.8" />
  </g>
);

/* ============================================================================
 * 6. 暗夜庄家 (Night Demon Dealer)
 * Curved obsidian-and-gold demon horns, towering crimson-lined vampire cape
 * collar, glowing molten amber vertical eyes, sharp fanged smirk, shadowy
 * claws hovering over floating arcane golden packs.
 * ========================================================================== */
const Boss6NightDealer: React.FC<{ mood: BossMood }> = ({ mood }) => (
  <g>
    {/* Towering Vampire-Style High Cape Collar behind head */}
    <rect x="8" y="13" width="6" height="15" fill="#2e1042" />
    <rect x="34" y="13" width="6" height="15" fill="#2e1042" />
    <rect x="9" y="11" width="4" height="3" fill="#4a1d6a" />
    <rect x="35" y="11" width="4" height="3" fill="#4a1d6a" />
    <rect x="12" y="15" width="2" height="12" fill="#8b1d30" />
    <rect x="34" y="15" width="2" height="12" fill="#8b1d30" />

    {/* Curved Obsidian Demon Horns with Gold Rings */}
    <rect x="13" y="3" width="3" height="5" fill="#26132b" />
    <rect x="12" y="2" width="2" height="3" fill="#4a246d" />
    <rect x="15" y="6" width="3" height="4" fill="#3b1945" />
    <rect x="14" y="6" width="3" height="1" fill="#f7d046" />

    <rect x="32" y="3" width="3" height="5" fill="#26132b" />
    <rect x="34" y="2" width="2" height="3" fill="#4a246d" />
    <rect x="30" y="6" width="3" height="4" fill="#3b1945" />
    <rect x="31" y="6" width="3" height="1" fill="#f7d046" />

    {/* Dark Hooded / Shadowed Crown & Lean Sinister Face */}
    <rect x="16" y="8" width="16" height="16" fill="#0d0817" />
    <rect x="15" y="11" width="1" height="9" fill="#0d0817" />
    <rect x="32" y="11" width="1" height="9" fill="#0d0817" />
    {/* Golden brow sigil */}
    <rect x="23" y="10" width="2" height="3" fill="#f7d046" opacity="0.85" />

    {/* Burning Molten Gold Demon Eyes */}
    <BossEyes mood={mood} lx={18} rx={27} ey={15} colorL="#facc15" colorR="#facc15" eyeW={3} eyeH={2} />

    {/* Sharp Fanged Grin */}
    {mood === 'hit' || mood === 'panic' ? (
      <rect x="21" y="20" width="6" height="3" fill="#fef08a" />
    ) : (
      <>
        <rect x="19" y="20" width="10" height="1" fill="#e2e8f0" />
        <rect x="20" y="21" width="1" height="2" fill="#ffffff" />
        <rect x="27" y="21" width="1" height="2" fill="#ffffff" />
      </>
    )}

    {/* Black-Gold Embroidered Arcane Robe */}
    <rect x="9" y="25" width="30" height="16" fill="#180d26" />
    <rect x="6" y="28" width="3" height="13" fill="#12091d" />
    <rect x="39" y="28" width="3" height="13" fill="#12091d" />
    {/* Gold Arcane Trim & Eye-Clasp */}
    <rect x="16" y="25" width="2" height="16" fill="#e89c2e" />
    <rect x="30" y="25" width="2" height="16" fill="#e89c2e" />
    <rect x="18" y="25" width="12" height="16" fill="#4c0519" />
    <rect x="21" y="28" width="6" height="4" fill="#f7d046" />
    <rect x="23" y="29" width="2" height="2" fill="#8b1d30" />

    {/* Shadow Claws conjuring glowing golden-violet arcane cards */}
    <rect x="5" y="36" width="5" height="4" fill="#2e1065" />
    <rect x="38" y="36" width="5" height="4" fill="#2e1065" />
    {/* Left hovering arcane flame card */}
    <rect x="3" y="28" width="5" height="6" fill="#f7d046" />
    <rect x="4" y="29" width="3" height="4" fill="#c66ef0" />
    <rect x="5" y="26" width="2" height="2" fill="#fef3a0" opacity="0.85" />
    {/* Right hovering arcane flame card */}
    <rect x="40" y="28" width="5" height="6" fill="#f7d046" />
    <rect x="41" y="29" width="3" height="4" fill="#c66ef0" />
    <rect x="41" y="26" width="2" height="2" fill="#fef3a0" opacity="0.85" />
  </g>
);

/* ============================================================================
 * 7. 霓虹大老板 (Neon Tycoon Lion)
 * Wild golden-orange lion-mane hair, floating holographic neon crown,
 * glowing magenta-cyan cyberpunk visor, crisp white-gold designer blazer
 * with neon piping, neon cocktail glass & holographic chip projection.
 * ========================================================================== */
const Boss7NeonBoss: React.FC<{ mood: BossMood }> = ({ mood }) => (
  <g>
    {/* Floating Holographic Neon Crown */}
    <rect x="17" y="1" width="2" height="3" fill="#42c6f5" />
    <rect x="23" y="0" width="2" height="4" fill="#f7769b" />
    <rect x="29" y="1" width="2" height="3" fill="#42c6f5" />
    <rect x="17" y="3" width="14" height="2" fill="#e03c8a" opacity="0.9" />
    <rect x="19" y="3" width="10" height="1" fill="#b8f2ff" />

    {/* Wild Golden-Orange Lion Mane Hair */}
    <rect x="12" y="6" width="24" height="15" fill="#d97706" />
    <rect x="10" y="9" width="3" height="11" fill="#b45309" />
    <rect x="35" y="9" width="3" height="11" fill="#b45309" />
    <rect x="14" y="5" width="20" height="3" fill="#f59e0b" />
    <rect x="11" y="7" width="3" height="3" fill="#fbbf24" />
    <rect x="34" y="7" width="3" height="3" fill="#fbbf24" />
    <rect x="12" y="19" width="4" height="4" fill="#b45309" />
    <rect x="32" y="19" width="4" height="4" fill="#b45309" />

    {/* Face framed inside mane */}
    <rect x="16" y="11" width="16" height="12" fill="#1b1026" />

    {/* Cyberpunk Neon Gradient Visor */}
    {mood === 'hit' || mood === 'broken' || mood === 'panic' ? (
      <BossEyes mood={mood} lx={18} rx={27} ey={14} colorL="#42c6f5" colorR="#f7769b" />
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
    {mood === 'hit' || mood === 'panic' ? (
      <rect x="20" y="19" width="8" height="2" fill="#ffffff" />
    ) : (
      <>
        <rect x="20" y="19" width="8" height="2" fill="#fbf5e6" />
        <rect x="19" y="18" width="1" height="1" fill="#f7769b" />
        <rect x="28" y="18" width="1" height="1" fill="#42c6f5" />
      </>
    )}

    {/* Crisp White High-Fashion Cyber Blazer with Neon Piping */}
    <rect x="7" y="24" width="34" height="17" fill="#e2e8f0" />
    <rect x="4" y="27" width="3" height="14" fill="#cbd5e1" />
    <rect x="41" y="27" width="3" height="14" fill="#cbd5e1" />
    {/* Glowing Neon Cyan & Magenta Lapel Trim */}
    <rect x="15" y="24" width="3" height="13" fill="#42c6f5" />
    <rect x="30" y="24" width="3" height="13" fill="#e03c8a" />
    {/* Dark chest + neon gold ascot */}
    <rect x="18" y="24" width="12" height="17" fill="#181425" />
    <rect x="21" y="25" width="6" height="8" fill="#f59e0b" />
    <rect x="22" y="26" width="4" height="4" fill="#fde047" />
    {/* Shoulder neon light strips */}
    <rect x="7" y="24" width="7" height="1" fill="#42c6f5" />
    <rect x="34" y="24" width="7" height="1" fill="#e03c8a" />

    {/* Left: Glowing Neon Martini/Cocktail Glass; Right: Hologram Chip */}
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
const Boss8Godfather: React.FC<{ mood: BossMood }> = ({ mood }) => (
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
    {/* Gold & Crimson Hatband */}
    <rect x="14" y="8" width="20" height="2" fill="#cf2638" />
    <rect x="14" y="9" width="20" height="1" fill="#f7d046" />
    {/* Grand sweeping brim casting dark shadow */}
    <rect x="7" y="10" width="34" height="2" fill="#0d0a14" />
    <rect x="9" y="10" width="30" height="1" fill="#e89c2e" opacity="0.5" />

    {/* Deeply shadowed Godfather visage */}
    <rect x="15" y="12" width="18" height="12" fill="#0b0912" />
    <rect x="15" y="17" width="2" height="5" fill="#e89c2e" opacity="0.3" />
    <rect x="31" y="17" width="2" height="5" fill="#e89c2e" opacity="0.3" />

    {/* Fierce Molten-Gold Sovereign Eyes */}
    <BossEyes mood={mood} lx={18} rx={27} ey={15} colorL="#f7d046" colorR="#f7d046" />

    {/* Dignified Silver-White Godfather Mustache */}
    <rect x="18" y="19" width="12" height="2" fill="#cbd5e1" />
    <rect x="17" y="20" width="2" height="2" fill="#94a3b8" />
    <rect x="29" y="20" width="2" height="2" fill="#94a3b8" />
    <rect x="22" y="19" width="4" height="1" fill="#f8fafc" />

    {/* Lit Cigar with glowing red ember + rising smoke pixel */}
    {mood !== 'broken' && (
      <>
        <rect x="27" y="21" width="6" height="2" fill="#78350f" />
        <rect x="33" y="21" width="2" height="2" fill="#ef4444" />
        <rect x="34" y="21" width="1" height="1" fill="#fde047" />
        {/* Smoke wisps */}
        <rect x="35" y="18" width="2" height="2" fill="#cbd5e1" opacity="0.45" />
        <rect x="37" y="15" width="2" height="2" fill="#e2e8f0" opacity="0.3" />
      </>
    )}

    {/* Draped Mafia Overcoat Mantle with Crimson Silk Lining */}
    <rect x="4" y="24" width="40" height="17" fill="#14111d" />
    <rect x="2" y="27" width="3" height="14" fill="#0d0a14" />
    <rect x="43" y="27" width="3" height="14" fill="#0d0a14" />
    {/* Gold Epaulette Trim */}
    <rect x="4" y="24" width="10" height="2" fill="#e89c2e" />
    <rect x="34" y="24" width="10" height="2" fill="#e89c2e" />
    {/* Crimson velvet inner lapel */}
    <rect x="14" y="25" width="4" height="14" fill="#8b1d30" />
    <rect x="30" y="25" width="4" height="14" fill="#8b1d30" />
    {/* Crisp White Shirt + Black-Gold Bowtie & Suit */}
    <rect x="18" y="25" width="12" height="16" fill="#1e192b" />
    <rect x="20" y="25" width="8" height="7" fill="#fbf5e6" />
    <rect x="21" y="26" width="6" height="2" fill="#181425" />
    <rect x="23" y="26" width="2" height="2" fill="#f7d046" />
    {/* Signature Godfather RED ROSE on left lapel */}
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

export const PixelBoss: React.FC<PixelBossProps> = ({
  stageIdx,
  isHit,
  isBroken,
  overdriveTier = 0,
}) => {
  const clampedIdx = Math.max(0, Math.min(stageIdx, 7));
  const mood: BossMood = isBroken
    ? 'broken'
    : isHit
      ? 'hit'
      : overdriveTier >= 3
        ? 'panic'
        : 'idle';

  const renderBoss = () => {
    switch (clampedIdx) {
      case 0:
        return <Boss1RookieDealer mood={mood} />;
      case 1:
        return <Boss2CardCounter mood={mood} />;
      case 2:
        return <Boss3CardSharp mood={mood} />;
      case 3:
        return <Boss4HeartTycoon mood={mood} />;
      case 4:
        return <Boss5SpadeCaptain mood={mood} />;
      case 5:
        return <Boss6NightDealer mood={mood} />;
      case 6:
        return <Boss7NeonBoss mood={mood} />;
      default:
        return <Boss8Godfather mood={mood} />;
    }
  };

  return (
    <div
      className={`pixel-boss-figure boss-stage-${clampedIdx} ${isHit ? 'boss-hit' : ''} ${
        isBroken ? 'boss-broken' : ''
      } ${mood === 'panic' ? 'boss-panic' : ''}`}
    >
      <svg
        viewBox="0 0 48 42"
        className="pixel-boss-svg"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {renderBoss()}
        <BossReactionOverlay mood={mood} />
      </svg>
    </div>
  );
};
