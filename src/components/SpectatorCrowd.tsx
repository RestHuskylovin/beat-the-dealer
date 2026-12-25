import React, { useEffect, useRef, useState } from 'react';
import { VenueKey } from '../types';
import { ImpactEvent } from './ImpactFX';

type Archetype =
  | 'gentleman'
  | 'lady'
  | 'biker'
  | 'vip'
  | 'paparazzi'
  | 'hoodie'
  | 'mj_elder'
  | 'mj_qipao'
  | 'mj_ronin'
  | 'mj_merchant'
  | 'mj_keeper'
  | 'mj_scholar';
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
  // #1 (Stage 4): Mid-left Gentleman leaning in beside the table
  {
    id: 0,
    side: 'left',
    leftPct: 0,
    topPx: 178,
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

  // #2 (Stage 5): Mid-right Velvet Lady across the table flank
  {
    id: 1,
    side: 'right',
    leftPct: 100,
    topPx: 178,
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

  // #3 (Stage 6): Far-left Leather Biker behind the table rim (head & chest 100% clear)
  {
    id: 2,
    side: 'left',
    leftPct: 13,
    topPx: 54,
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
    leftPct: 89,
    topPx: 54,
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

  // #5 (Stage 7): Near-left Paparazzi in foreground table corner
  {
    id: 4,
    side: 'left',
    leftPct: -5,
    topPx: 322,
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

  // #6 (Stage 8+): Near-right Emerald Hoodie Gambler in foreground corner
  {
    id: 5,
    side: 'right',
    leftPct: 105,
    topPx: 322,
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
    leftPct: -9,
    topPx: 112,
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

const MAHJONG_CROWD_SEATS: SeatDef[] = [
  // #1 (Stage 2-4): Mid-left Melon-Cap Tea Elder
  {
    id: 0,
    side: 'left',
    leftPct: 0,
    topPx: 178,
    depth: 'mid',
    archetype: 'mj_elder',
    coatColor: '#23446b',
    shadeColor: '#142942',
    hatColor: '#1e293b',
    shirtColor: '#e2e8f0',
    skinColor: '#c69a7b',
    eyeColor: '#1e293b',
    accentColor: '#eab308',
    swayDelay: 0.0,
    cheerDelay: 0.04,
    bubbleText: '好!',
    brokenText: '胡!',
  },
  // #2 (Stage 2-5): Mid-right Qipao Hairpin Lady
  {
    id: 1,
    side: 'right',
    leftPct: 100,
    topPx: 178,
    depth: 'mid',
    archetype: 'mj_qipao',
    coatColor: '#9f1d45',
    shadeColor: '#631029',
    hatColor: '#18181b',
    shirtColor: '#fef3c7',
    skinColor: '#d4a98c',
    eyeColor: '#18181b',
    accentColor: '#fbbf24',
    swayDelay: 0.45,
    cheerDelay: 0.1,
    bubbleText: '绝!',
    brokenText: '役满!',
  },
  // #3 (Stage 2-6): Far-left Bamboo-Hat Martial Ronin
  {
    id: 2,
    side: 'left',
    leftPct: 13,
    topPx: 54,
    depth: 'far',
    archetype: 'mj_ronin',
    coatColor: '#5c3824',
    shadeColor: '#382014',
    hatColor: '#c29b58',
    shirtColor: '#e2e8f0',
    skinColor: '#b88b6d',
    eyeColor: '#fbbf24',
    accentColor: '#dc2626',
    swayDelay: 0.8,
    cheerDelay: 0.02,
    bubbleText: '碰!',
    brokenText: '炸!',
  },
  // #4 (Stage 2-6): Far-right Plum Brocade Merchant with Folding Fan
  {
    id: 3,
    side: 'right',
    leftPct: 89,
    topPx: 54,
    depth: 'far',
    archetype: 'mj_merchant',
    coatColor: '#6b2747',
    shadeColor: '#3f1429',
    hatColor: '#1e3a3a',
    shirtColor: '#fef9c3',
    skinColor: '#c99c7e',
    eyeColor: '#1e1b26',
    accentColor: '#fbbf24',
    swayDelay: 0.25,
    cheerDelay: 0.12,
    bubbleText: '妙!',
    brokenText: '神!',
  },
  // #5 (Stage 2-7): Near-left Teahouse Keeper with Spectacles & Tea Towel
  {
    id: 4,
    side: 'left',
    leftPct: -5,
    topPx: 322,
    depth: 'near',
    archetype: 'mj_keeper',
    coatColor: '#2d5a63',
    shadeColor: '#19363d',
    hatColor: '#1e293b',
    shirtColor: '#e2e8f0',
    skinColor: '#c2977a',
    eyeColor: '#e0f2fe',
    accentColor: '#d97706',
    swayDelay: 1.05,
    cheerDelay: 0.06,
    bubbleText: '杠!',
    brokenText: '爆!',
  },
  // #6 (Stage 2-8): Near-right Jade-Ribbon Topknot Scholar
  {
    id: 5,
    side: 'right',
    leftPct: 105,
    topPx: 322,
    depth: 'near',
    archetype: 'mj_scholar',
    coatColor: '#1b6b52',
    shadeColor: '#0f4232',
    hatColor: '#18181b',
    shirtColor: '#fef3c7',
    skinColor: '#cca084',
    eyeColor: '#18181b',
    accentColor: '#34d399',
    swayDelay: 0.6,
    cheerDelay: 0.08,
    bubbleText: '清!',
    brokenText: '绝!',
  },
  // #7 (Stage 2-8): Outer-left Indigo-Gold Senior Merchant completing the Mahjong Hall ring
  {
    id: 6,
    side: 'left',
    leftPct: -9,
    topPx: 112,
    depth: 'far',
    archetype: 'mj_merchant',
    coatColor: '#37306b',
    shadeColor: '#201c42',
    hatColor: '#1e3a3a',
    shirtColor: '#fef9c3',
    skinColor: '#c69a7b',
    eyeColor: '#1e1b26',
    accentColor: '#fde047',
    swayDelay: 0.35,
    cheerDelay: 0.14,
    bubbleText: '番!',
    brokenText: '胡!',
  },
];

const MahjongSpectatorFigure: React.FC<{
  seat: SeatDef;
  armsUp: boolean;
}> = ({ seat, armsUp }) => {
  const { coatColor, shadeColor, hatColor, shirtColor, skinColor, accentColor, archetype } = seat;

  return (
    <svg
      viewBox="0 0 28 38"
      className="spectator-svg"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* ==================== HEADGEAR & FACE ==================== */}
      {archetype === 'mj_elder' && (
        <>
          <rect x="13" y="3" width="2" height="1" fill="#fbbf24" />
          <rect x="9" y="4" width="9" height="2" fill={hatColor} />
          <rect x="8" y="6" width="11" height="2" fill={hatColor} />
          <rect x="8" y="7" width="11" height="1" fill="#b91c1c" />
          <rect x="8" y="8" width="11" height="8" fill={skinColor} />
          <rect x="18" y="9" width="2" height="6" fill={skinColor} />
          <rect x="8" y="8" width="3" height="8" fill="#18121c" opacity="0.38" />
          <rect x="12" y="10" width="2" height="2" fill="#1e293b" />
          <rect x="16" y="10" width="2" height="2" fill="#1e293b" />
          <rect x="13" y="10" width="1" height="1" fill="#ffffff" />
          <rect x="17" y="10" width="1" height="1" fill="#ffffff" />
          <rect x="12" y="13" width="7" height="1" fill="#e2e8f0" />
          <rect x="14" y="14" width="4" height="3" fill="#cbd5e1" />
          <rect x="15" y="17" width="2" height="1" fill="#94a3b8" />
          <rect x="11" y="16" width="4" height="2" fill={skinColor} />
          <rect x="5" y="18" width="18" height="20" fill={coatColor} />
          <rect x="3" y="20" width="2" height="18" fill={shadeColor} />
          <rect x="5" y="18" width="5" height="20" fill={shadeColor} />
          <rect x="23" y="20" width="2" height="18" fill={coatColor} />
          <rect x="10" y="17" width="8" height="2" fill={shadeColor} />
          <rect x="15" y="19" width="1" height="16" fill={shadeColor} />
          <rect x="14" y="21" width="3" height="1" fill={accentColor} />
          <rect x="14" y="25" width="3" height="1" fill={accentColor} />
          <rect x="14" y="29" width="3" height="1" fill={accentColor} />
          <rect x="16" y="18" width="7" height="1" fill="#fde68a" opacity="0.35" />
          <rect x="24" y="20" width="1" height="15" fill="#fde68a" opacity="0.28" />
        </>
      )}

      {archetype === 'mj_qipao' && (
        <>
          <rect x="9" y="1" width="6" height="3" fill={hatColor} />
          <rect x="10" y="0" width="4" height="1" fill="#27272a" />
          <rect x="6" y="3" width="12" height="1" fill={accentColor} />
          <rect x="5" y="2" width="2" height="2" fill="#f43f5e" />
          <rect x="7" y="4" width="12" height="4" fill={hatColor} />
          <rect x="6" y="7" width="3" height="7" fill={hatColor} />
          <rect x="9" y="8" width="10" height="8" fill={skinColor} />
          <rect x="18" y="9" width="2" height="5" fill={skinColor} />
          <rect x="9" y="8" width="2" height="8" fill="#18121c" opacity="0.3" />
          <rect x="12" y="10" width="2" height="2" fill="#18181b" />
          <rect x="16" y="10" width="2" height="2" fill="#18181b" />
          <rect x="13" y="10" width="1" height="1" fill="#ffffff" />
          <rect x="17" y="10" width="1" height="1" fill="#ffffff" />
          <rect x="15" y="14" width="2" height="1" fill="#e11d48" />
          <rect x="11" y="16" width="5" height="2" fill={skinColor} />
          <rect x="11" y="17" width="6" height="2" fill={coatColor} />
          <rect x="11" y="17" width="6" height="1" fill={accentColor} />
          <rect x="6" y="19" width="16" height="19" fill={coatColor} />
          <rect x="4" y="21" width="2" height="17" fill={shadeColor} />
          <rect x="6" y="19" width="4" height="19" fill={shadeColor} />
          <rect x="22" y="21" width="2" height="17" fill={coatColor} />
          <rect x="16" y="19" width="3" height="1" fill={accentColor} />
          <rect x="18" y="20" width="2" height="1" fill={accentColor} />
          <rect x="19" y="21" width="1" height="12" fill={accentColor} />
          {!armsUp && (
            <>
              <rect x="20" y="27" width="6" height="5" fill={shirtColor} />
              <rect x="21" y="28" width="4" height="3" fill="#fda4af" />
              <rect x="22" y="32" width="2" height="2" fill="#78350f" />
            </>
          )}
          <rect x="16" y="19" width="6" height="1" fill="#fde68a" opacity="0.32" />
        </>
      )}

      {archetype === 'mj_ronin' && (
        <>
          <rect x="11" y="1" width="6" height="1" fill="#d6b26e" />
          <rect x="8" y="2" width="12" height="2" fill={hatColor} />
          <rect x="4" y="4" width="20" height="2" fill="#a67f40" />
          <rect x="2" y="6" width="24" height="2" fill="#7c5b2b" />
          <rect x="5" y="4" width="18" height="1" fill="#e5c687" />
          <rect x="8" y="8" width="11" height="8" fill={skinColor} />
          <rect x="18" y="9" width="2" height="5" fill={skinColor} />
          <rect x="8" y="8" width="12" height="3" fill="#0f0c12" opacity="0.56" />
          <rect x="12" y="10" width="2" height="2" fill="#fbbf24" className="spectator-eye" />
          <rect x="16" y="10" width="2" height="2" fill="#fbbf24" className="spectator-eye" />
          <rect x="13" y="10" width="1" height="1" fill="#fef9c3" />
          <rect x="17" y="10" width="1" height="1" fill="#fef9c3" />
          <rect x="11" y="16" width="5" height="2" fill={skinColor} />
          <rect x="5" y="18" width="18" height="20" fill={coatColor} />
          <rect x="3" y="20" width="2" height="18" fill={shadeColor} />
          <rect x="5" y="18" width="5" height="20" fill={shadeColor} />
          <rect x="23" y="20" width="2" height="18" fill={coatColor} />
          <rect x="11" y="18" width="2" height="7" fill={shirtColor} />
          <rect x="17" y="18" width="2" height="5" fill={shirtColor} />
          <rect x="13" y="22" width="4" height="2" fill="#cbd5e1" />
          <rect x="5" y="31" width="18" height="3" fill={accentColor} />
          <rect x="17" y="34" width="2" height="4" fill="#991b1b" />
        </>
      )}

      {archetype === 'mj_merchant' && (
        <>
          <rect x="8" y="2" width="11" height="5" fill={hatColor} />
          <rect x="7" y="5" width="13" height="2" fill="#132626" />
          <rect x="15" y="4" width="3" height="2" fill="#34d399" />
          <rect x="16" y="4" width="1" height="1" fill="#a7f3d0" />
          <rect x="8" y="7" width="11" height="9" fill={skinColor} />
          <rect x="18" y="9" width="2" height="6" fill={skinColor} />
          <rect x="8" y="7" width="3" height="9" fill="#18121c" opacity="0.33" />
          <rect x="12" y="10" width="2" height="2" fill="#1e1b26" />
          <rect x="16" y="10" width="2" height="2" fill="#1e1b26" />
          <rect x="13" y="10" width="1" height="1" fill="#ffffff" />
          <rect x="17" y="10" width="1" height="1" fill="#ffffff" />
          <rect x="13" y="13" width="6" height="1" fill="#1e1b26" />
          <rect x="11" y="16" width="5" height="2" fill={skinColor} />
          <rect x="5" y="18" width="18" height="20" fill={coatColor} />
          <rect x="3" y="20" width="2" height="18" fill={shadeColor} />
          <rect x="5" y="18" width="5" height="20" fill={shadeColor} />
          <rect x="23" y="20" width="2" height="18" fill={coatColor} />
          <rect x="10" y="18" width="8" height="1" fill={accentColor} />
          <rect x="15" y="19" width="1" height="19" fill={accentColor} />
          <rect x="14" y="22" width="3" height="1" fill="#fde047" />
          <rect x="14" y="27" width="3" height="1" fill="#fde047" />
          <rect x="14" y="32" width="3" height="1" fill="#fde047" />
          {!armsUp && (
            <>
              <rect x="20" y="22" width="7" height="6" fill={shirtColor} />
              <rect x="21" y="23" width="5" height="4" fill="#fde68a" />
              <rect x="23" y="28" width="2" height="3" fill="#92400e" />
            </>
          )}
        </>
      )}

      {archetype === 'mj_keeper' && (
        <>
          <rect x="8" y="3" width="11" height="4" fill={hatColor} />
          <rect x="7" y="5" width="3" height="4" fill={hatColor} />
          <rect x="15" y="3" width="2" height="2" fill="#475569" />
          <rect x="8" y="7" width="11" height="9" fill={skinColor} />
          <rect x="18" y="9" width="2" height="5" fill={skinColor} />
          <rect x="8" y="7" width="3" height="9" fill="#18121c" opacity="0.31" />
          <rect x="11" y="9" width="4" height="4" fill={accentColor} />
          <rect x="12" y="10" width="2" height="2" fill="#e0f2fe" />
          <rect x="15" y="10" width="1" height="1" fill={accentColor} />
          <rect x="16" y="9" width="4" height="4" fill={accentColor} />
          <rect x="17" y="10" width="2" height="2" fill="#e0f2fe" />
          <rect x="11" y="16" width="5" height="2" fill={skinColor} />
          <rect x="5" y="18" width="18" height="20" fill={coatColor} />
          <rect x="3" y="20" width="2" height="18" fill={shadeColor} />
          <rect x="5" y="18" width="5" height="20" fill={shadeColor} />
          <rect x="23" y="20" width="2" height="18" fill={coatColor} />
          <rect x="6" y="18" width="4" height="11" fill={shirtColor} />
          <rect x="6" y="27" width="4" height="2" fill="#94a3b8" />
          <rect x="15" y="18" width="1" height="19" fill={shadeColor} />
          <rect x="14" y="21" width="3" height="1" fill="#cbd5e1" />
          <rect x="14" y="25" width="3" height="1" fill="#cbd5e1" />
          <rect x="14" y="29" width="3" height="1" fill="#cbd5e1" />
        </>
      )}

      {archetype === 'mj_scholar' && (
        <>
          <rect x="11" y="1" width="4" height="3" fill={hatColor} />
          <rect x="10" y="3" width="6" height="1" fill={accentColor} />
          <rect x="7" y="4" width="12" height="4" fill={hatColor} />
          <rect x="6" y="7" width="3" height="9" fill={hatColor} />
          <rect x="9" y="8" width="10" height="8" fill={skinColor} />
          <rect x="18" y="9" width="2" height="5" fill={skinColor} />
          <rect x="9" y="8" width="2" height="8" fill="#18121c" opacity="0.28" />
          <rect x="12" y="10" width="2" height="2" fill="#18181b" />
          <rect x="16" y="10" width="2" height="2" fill="#18181b" />
          <rect x="13" y="10" width="1" height="1" fill="#ffffff" />
          <rect x="17" y="10" width="1" height="1" fill="#ffffff" />
          <rect x="11" y="16" width="5" height="2" fill={skinColor} />
          <rect x="5" y="18" width="18" height="20" fill={coatColor} />
          <rect x="3" y="20" width="2" height="18" fill={shadeColor} />
          <rect x="5" y="18" width="5" height="20" fill={shadeColor} />
          <rect x="23" y="20" width="2" height="18" fill={coatColor} />
          <rect x="11" y="18" width="2" height="6" fill={shirtColor} />
          <rect x="13" y="21" width="3" height="3" fill={shirtColor} />
          <rect x="16" y="18" width="2" height="5" fill={shirtColor} />
          <rect x="15" y="23" width="2" height="5" fill={shirtColor} />
          <rect x="5" y="30" width="18" height="2" fill="#064e3b" />
          <rect x="14" y="29" width="3" height="4" fill={accentColor} />
        </>
      )}

      {/* ==================== CHEERING ARMS UP ==================== */}
      {armsUp && (
        <>
          <rect x="1" y="11" width="3" height="11" fill={coatColor} />
          <rect x="24" y="10" width="3" height="12" fill={coatColor} />
          <rect x="1" y="9" width="3" height="3" fill={skinColor} />
          <rect x="24" y="8" width="3" height="3" fill={skinColor} />
          {(archetype === 'mj_merchant' || archetype === 'mj_qipao') && (
            <>
              <rect x="22" y="3" width="6" height="5" fill={shirtColor} />
              <rect x="23" y="4" width="4" height="3" fill={archetype === 'mj_qipao' ? '#fda4af' : '#fde68a'} />
            </>
          )}
        </>
      )}
    </svg>
  );
};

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
  venue?: VenueKey;
}

export const SpectatorCrowd: React.FC<SpectatorCrowdProps> = ({
  stageIdx,
  isPunching,
  bossBroken,
  impactEvent,
  venue = 'poker',
}) => {
  const [reactTier, setReactTier] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const [reactId, setReactId] = useState(0);
  const [celebrateBurst, setCelebrateBurst] = useState(false);
  const reactTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!impactEvent) return;
    setReactTier(impactEvent.tier);
    setReactId(impactEvent.id);
    if (reactTimerRef.current !== null) {
      window.clearTimeout(reactTimerRef.current);
    }
    const dur = impactEvent.tier >= 4 ? 1150 : 950;
    reactTimerRef.current = window.setTimeout(() => {
      setReactTier(0);
      reactTimerRef.current = null;
    }, dur);
  }, [impactEvent]);

  useEffect(() => {
    return () => {
      if (reactTimerRef.current !== null) {
        window.clearTimeout(reactTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    setReactTier(0);
    setCelebrateBurst(false);
  }, [stageIdx, venue]);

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

  const seatSource = venue === 'mahjong' ? MAHJONG_CROWD_SEATS : CROWD_SEATS;
  const visibleSeats = seatSource.slice(0, visibleCount);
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
                {venue === 'mahjong' ? (
                  <MahjongSpectatorFigure seat={seat} armsUp={celebrateBurst} />
                ) : (
                  <SpectatorPixelFigure
                    seat={seat}
                    armsUp={celebrateBurst}
                    flashActive={showFlash}
                  />
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
