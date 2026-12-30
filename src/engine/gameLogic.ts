import { CARD_MAP, STAGE1_CARDS } from '../data/cards';
import { DexBonusSummary } from '../data/dexMilestones';
import { STAGE2_CARDS } from '../data/mahjong';
import { STAGE3_CARDS, getDiceBigSmallThreshold, getDiceGuessMultiplier } from '../data/dice';
import { DiceGuess, MahjongSuit, OwnedCard, PackTier, PokerSynergy, Rarity, StickerId, Suit, VenueKey, WagerRule } from '../types';
import { formatNumber } from '../utils/format';

const MAHJONG_LINES: number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
];

function getSlotMahjongSuit(cid: string): MahjongSuit {
  const def = CARD_MAP[cid];
  if (def?.mjSuit) return def.mjSuit;
  switch (def?.suit) {
    case 'heart':
      return 'wan';
    case 'club':
      return 'tiao';
    case 'diamond':
      return 'tong';
    default:
      return 'zi';
  }
}

export interface MahjongMeldSummary {
  meldCount: number;
  meldSlots: Set<number>;
  slotMeldCounts: number[];
  wanOrTriColorMelds: number;
  hasBigThreeDragons: boolean;
}

/** Evaluates all 3 horizontal rows + 3 vertical columns for 3-tile Mahjong melds (same suit or Wan+Tiao+Tong)! */
function getMahjongRank(cardId: string): number | null {
  const m = cardId.match(/^mj_(?:wan|tiao|tong)_([1-9])$/);
  return m ? Number(m[1]) : null;
}

export function evaluateMahjongMelds(
  board: (string | null)[],
  boardStickers?: (StickerId | null)[],
  wagerRule?: WagerRule
): MahjongMeldSummary {
  const { effectiveBoard } = getEffectiveBoardForWager(board, wagerRule);
  const activeStickers = wagerRule === 'disable_stickers' ? undefined : boardStickers;
  const meldSlots = new Set<number>();
  const slotMeldCounts = Array(9).fill(0);
  let meldCount = 0;
  let wanOrTriColorMelds = 0;

  for (const line of MAHJONG_LINES) {
    if (line.some((idx) => !effectiveBoard[idx])) continue;
    let wilds = 0;
    let hasZi = false;
    const concreteSuits: MahjongSuit[] = [];
    const concreteRanks: number[] = [];

    for (const idx of line) {
      const st = activeStickers?.[idx];
      if (st === 'mj_wild' || st === 'wild_suit') {
        wilds += 1;
      } else {
        const cid = effectiveBoard[idx]!;
        const s = getSlotMahjongSuit(cid);
        const r = getMahjongRank(cid);
        if (s === 'zi' || r === null) {
          hasZi = true;
          break;
        }
        concreteSuits.push(s);
        concreteRanks.push(r);
      }
    }

    if (hasZi) continue;

    const distinctSuits = new Set(concreteSuits);
    const distinctRanks = new Set(concreteRanks);

    // 1. 同门顺子: same numeric suit + 3 consecutive ranks (order doesn't matter; wilds can fill gaps)
    let isSequenceMeld = false;
    if (distinctSuits.size <= 1 && distinctRanks.size === concreteRanks.length) {
      if (concreteRanks.length <= 1) {
        isSequenceMeld = true;
      } else {
        const minR = Math.min(...concreteRanks);
        const maxR = Math.max(...concreteRanks);
        isSequenceMeld = maxR - minR <= 2;
      }
    }

    // 2. 三色同刻: distinct numeric suits (wan + tiao + tong) + same rank (wilds can fill missing suit)
    const isTriColorSameRankMeld =
      distinctSuits.size === concreteSuits.length &&
      distinctRanks.size <= 1 &&
      concreteSuits.length + wilds === 3;

    if (isSequenceMeld || isTriColorSameRankMeld) {
      meldCount += 1;
      if (isTriColorSameRankMeld || (isSequenceMeld && distinctSuits.has('wan'))) {
        wanOrTriColorMelds += 1;
      }
      for (const idx of line) {
        meldSlots.add(idx);
        slotMeldCounts[idx] += 1;
      }
    }
  }

  const dragonSet = new Set<string>();
  let totalWildSlots = 0;
  for (let i = 0; i < effectiveBoard.length; i++) {
    const cid = effectiveBoard[i];
    if (!cid) continue;
    const st = activeStickers?.[i];
    if (st === 'mj_wild' || st === 'wild_suit') {
      totalWildSlots += 1;
    } else if (cid === 'mj_zhong' || cid === 'mj_fa' || cid === 'mj_bai') {
      dragonSet.add(cid);
    }
  }
  const hasBigThreeDragons = dragonSet.size + totalWildSlots >= 3;

  return { meldCount, meldSlots, slotMeldCounts, wanOrTriColorMelds, hasBigThreeDragons };
}

export interface SynergyTierInfo {
  name: string;
  condition: string;
  multiplier: number;
}

export const POKER_SYNERGY_TIERS: SynergyTierInfo[] = [
  { name: '同花大顺', condition: '场上 ≥5 张同花色', multiplier: 6.5 },
  { name: '四海一家', condition: '集齐 ♠ ♥ ♦ ♣ 四种花色', multiplier: 4.5 },
  { name: '同花三条', condition: '场上 ≥3 张同花色', multiplier: 3.0 },
  { name: '霓虹两对', condition: '两种花色各 ≥2 张', multiplier: 2.2 },
  { name: '街头对子', condition: '场上 ≥2 张同花色', multiplier: 1.4 },
  { name: '散牌高牌', condition: '未达成以上牌型', multiplier: 1.0 },
];

export const MAHJONG_SYNERGY_TIERS: SynergyTierInfo[] = [
  { name: '大四喜役满', condition: '场上齐聚 东 / 南 / 西 / 北', multiplier: 8.0 },
  { name: '天胡大满贯', condition: '横竖凑成 ≥4 组面子', multiplier: 7.2 },
  { name: '大三元役满', condition: '场上齐聚 中 / 發 / 白', multiplier: 6.8 },
  { name: '清一色', condition: '场上 ≥6 张同门（全万 / 全条 / 全筒）', multiplier: 5.8 },
  { name: '混老头', condition: '场上 ≥5 张且全为幺九牌或字牌', multiplier: 5.0 },
  { name: '三排满贯', condition: '横竖凑成 3 组面子', multiplier: 4.0 },
  { name: '双排连胡', condition: '横竖凑成 2 组面子', multiplier: 2.8 },
  { name: '成排平胡', condition: '横竖凑成 1 组面子', multiplier: 1.8 },
  { name: '听牌起势', condition: '场上 ≥3 张同门牌', multiplier: 1.3 },
  { name: '散牌未听', condition: '未达成以上役种', multiplier: 1.0 },
];

const TERMINAL_OR_HONOR_IDS = new Set([
  'mj_wan_1', 'mj_wan_9',
  'mj_tiao_1', 'mj_tiao_9',
  'mj_tong_1', 'mj_tong_9',
  'mj_east', 'mj_south', 'mj_west', 'mj_north',
  'mj_zhong', 'mj_fa', 'mj_bai',
]);

export function evaluateMahjongSynergy(
  board: (string | null)[],
  boardStickers?: (StickerId | null)[],
  wagerRule?: WagerRule
): PokerSynergy {
  const { effectiveBoard } = getEffectiveBoardForWager(board, wagerRule);
  const activeStickers = wagerRule === 'disable_stickers' ? undefined : boardStickers;
  const occupiedIndices: number[] = [];
  for (let i = 0; i < effectiveBoard.length; i++) {
    if (effectiveBoard[i]) occupiedIndices.push(i);
  }
  const total = occupiedIndices.length;
  if (total === 0) {
    return { name: '空麻将桌', desc: '请从右侧牌库放牌到九宫格中组排', multiplier: 1.0 };
  }
  const melds = evaluateMahjongMelds(board, boardStickers, wagerRule);

  const suitCounts: Record<MahjongSuit, number> = { wan: 0, tiao: 0, tong: 0, zi: 0 };
  const windSet = new Set<string>();
  let wildCount = 0;
  for (const idx of occupiedIndices) {
    const st = activeStickers?.[idx];
    const cid = effectiveBoard[idx]!;
    if (st === 'mj_wild' || st === 'wild_suit') {
      wildCount += 1;
    } else {
      suitCounts[getSlotMahjongSuit(cid)] += 1;
      if (cid === 'mj_east' || cid === 'mj_south' || cid === 'mj_west' || cid === 'mj_north') {
        windSet.add(cid);
      }
    }
  }

  if (windSet.size + wildCount >= 4) {
    return {
      name: '大四喜役满',
      desc: `东/南/西/北四风齐聚（已成 ${melds.meldCount} 组面子），出拳倍率 ×8.0`,
      multiplier: 8.0,
    };
  }
  if (melds.meldCount >= 4) {
    return {
      name: '天胡大满贯',
      desc: `横竖凑成 ${melds.meldCount} 组面子，出拳倍率 ×7.2`,
      multiplier: 7.2,
    };
  }
  if (melds.hasBigThreeDragons) {
    return {
      name: '大三元役满',
      desc: `中/發/白齐聚（已成 ${melds.meldCount} 组面子），出拳倍率 ×6.8`,
      multiplier: 6.8,
    };
  }

  const maxNumericSuit = Math.max(suitCounts.wan, suitCounts.tiao, suitCounts.tong) + wildCount;
  if (maxNumericSuit >= 6 && total === maxNumericSuit) {
    return {
      name: '清一色',
      desc: `场上 ${total} 张牌全为同一种类，出拳倍率 ×5.8`,
      multiplier: 5.8,
    };
  }

  if (
    total >= 5 &&
    occupiedIndices.every((idx) => {
      const st = activeStickers?.[idx];
      return st === 'mj_wild' || st === 'wild_suit' || TERMINAL_OR_HONOR_IDS.has(effectiveBoard[idx]!);
    })
  ) {
    return {
      name: '混老头',
      desc: `场上 ${total} 张牌全为幺九牌与字牌，出拳倍率 ×5.0`,
      multiplier: 5.0,
    };
  }

  if (melds.meldCount >= 3) {
    return {
      name: '三排满贯',
      desc: `横竖凑成 ${melds.meldCount} 组面子，出拳倍率 ×4.0`,
      multiplier: 4.0,
    };
  }
  if (melds.meldCount >= 2) {
    return {
      name: '双排连胡',
      desc: `横竖凑成 2 组面子，出拳倍率 ×2.8`,
      multiplier: 2.8,
    };
  }
  if (melds.meldCount === 1) {
    return {
      name: '成排平胡',
      desc: '横竖凑成 1 组同门顺子或三色同刻，出拳倍率 ×1.8',
      multiplier: 1.8,
    };
  }
  const maxSuit = Math.max(suitCounts.wan, suitCounts.tiao, suitCounts.tong, suitCounts.zi) + wildCount;
  if (maxSuit >= 3) {
    return { name: '听牌起势', desc: '场上 ≥3 张同门牌（凑同门顺子或三色同刻即可成面子），倍率 ×1.3', multiplier: 1.3 };
  }
  return { name: '散牌未听', desc: '横竖 3 格凑成同门顺子或三色同刻即可成面子胡牌', multiplier: 1.0 };
}

export const DICE_SYNERGY_TIERS: { name: string; multiplier: number; condition: string }[] = [
  { name: '至尊豹子', multiplier: 8.0, condition: '≥6 颗同系霓虹骰' },
  { name: '满顺连骰', multiplier: 5.0, condition: '红/蓝/绿/金四系齐聚' },
  { name: '三豹子', multiplier: 2.4, condition: '≥3 颗同系霓虹骰' },
  { name: '对子起势', multiplier: 1.4, condition: '≥2 颗同系霓虹骰' },
];

function evaluateDiceSynergy(
  board: (string | null)[],
  _boardStickers?: (StickerId | null)[],
  wagerRule?: WagerRule
): PokerSynergy {
  const { effectiveBoard } = getEffectiveBoardForWager(board, wagerRule);
  const diceCards = effectiveBoard
    .map((cid) => (cid ? CARD_MAP[cid] : null))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));
  if (diceCards.length === 0) {
    return { name: '空盅未摇', desc: '放上霓虹骰子即可自动摇点结算', multiplier: 1.0 };
  }
  const counts = { red: 0, blue: 0, green: 0, gold: 0 };
  for (const d of diceCards) {
    if (d.diceSuit && d.diceSuit in counts) counts[d.diceSuit] += 1;
  }
  const maxSame = Math.max(counts.red, counts.blue, counts.green, counts.gold);
  const distinctSuits = Object.values(counts).filter((n) => n > 0).length;
  if (maxSame >= 6) {
    return { name: '至尊豹子', desc: '≥6 颗同系骰共鸣，出拳总倍率 ×8.0', multiplier: 8.0 };
  }
  if (distinctSuits >= 4) {
    return { name: '满顺连骰', desc: '红/蓝/绿/金四系齐聚，出拳总倍率 ×5.0', multiplier: 5.0 };
  }
  if (maxSame >= 3) {
    return { name: '三豹子', desc: '≥3 颗同系骰共鸣，出拳总倍率 ×2.4', multiplier: 2.4 };
  }
  if (maxSame >= 2) {
    return { name: '对子起势', desc: '≥2 颗同系骰呼应，出拳总倍率 ×1.4', multiplier: 1.4 };
  }
  return { name: '散点摇骰', desc: '搭配同系骰或集齐四系可触发高倍骰型', multiplier: 1.0 };
}

export function evaluateVenueSynergy(
  venue: VenueKey,
  board: (string | null)[],
  boardStickers?: (StickerId | null)[],
  wagerRule?: WagerRule
): PokerSynergy {
  if (venue === 'mahjong') return evaluateMahjongSynergy(board, boardStickers, wagerRule);
  if (venue === 'dice') return evaluateDiceSynergy(board, boardStickers, wagerRule);
  return evaluatePokerSynergy(board, boardStickers, wagerRule);
}

/** Computes which board slots are active vs disabled under the current Boss Wager rule. */
export function getEffectiveBoardForWager(
  board: (string | null)[],
  wagerRule?: WagerRule
): { effectiveBoard: (string | null)[]; disabledSlots: Set<number> } {
  const disabledSlots = new Set<number>();
  if (!wagerRule || wagerRule === 'none' || wagerRule === 'no_crit' || wagerRule === 'disable_stickers') {
    return { effectiveBoard: board, disabledSlots };
  }
  let keptCards = 0;
  const effectiveBoard = board.map((cid, idx) => {
    if (wagerRule === 'ban_front_row' && idx <= 2) {
      disabledSlots.add(idx);
      return null;
    }
    if (!cid) return null;
    if (wagerRule === 'ban_mythic_3x' && CARD_MAP[cid]?.rarity === 'mythic') {
      disabledSlots.add(idx);
      return null;
    }
    if (wagerRule === 'max_5_cards') {
      keptCards += 1;
      if (keptCards > 5) {
        disabledSlots.add(idx);
        return null;
      }
    }
    return cid;
  });
  return { effectiveBoard, disabledSlots };
}

export function getOrthogonalNeighbors(index: number): number[] {
  const row = Math.floor(index / 3);
  const col = index % 3;
  const res: number[] = [];
  if (row > 0) res.push((row - 1) * 3 + col);
  if (row < 2) res.push((row + 1) * 3 + col);
  if (col > 0) res.push(row * 3 + (col - 1));
  if (col < 2) res.push(row * 3 + (col + 1));
  return res;
}

export function getDiagonalNeighbors(index: number): number[] {
  const row = Math.floor(index / 3);
  const col = index % 3;
  const res: number[] = [];
  for (const dr of [-1, 1]) {
    for (const dc of [-1, 1]) {
      const nr = row + dr;
      const nc = col + dc;
      if (nr >= 0 && nr <= 2 && nc >= 0 && nc <= 2) {
        res.push(nr * 3 + nc);
      }
    }
  }
  return res;
}

export function getLeftRightNeighbors(index: number): number[] {
  const col = index % 3;
  const res: number[] = [];
  if (col > 0) res.push(index - 1);
  if (col < 2) res.push(index + 1);
  return res;
}

export function getUpDownNeighbors(index: number): number[] {
  const row = Math.floor(index / 3);
  const res: number[] = [];
  if (row > 0) res.push(index - 3);
  if (row < 2) res.push(index + 3);
  return res;
}

export function getSameRowColIndices(index: number): number[] {
  const row = Math.floor(index / 3);
  const col = index % 3;
  const res: number[] = [];
  for (let i = 0; i < 9; i++) {
    if (i === index) continue;
    if (Math.floor(i / 3) === row || i % 3 === col) res.push(i);
  }
  return res;
}

export function evaluatePokerSynergy(
  board: (string | null)[],
  boardStickers?: (StickerId | null)[],
  wagerRule?: WagerRule
): PokerSynergy {
  const { effectiveBoard } = getEffectiveBoardForWager(board, wagerRule);
  const activeStickers = wagerRule === 'disable_stickers' ? undefined : boardStickers;
  const suits: Record<Suit, number> = { spade: 0, heart: 0, diamond: 0, club: 0, joker: 0 };
  const coreSuits: Suit[] = ['spade', 'heart', 'diamond', 'club'];
  let total = 0;
  for (let i = 0; i < effectiveBoard.length; i++) {
    const cid = effectiveBoard[i];
    if (!cid) continue;
    const def = CARD_MAP[cid];
    if (!def) continue;
    if (activeStickers?.[i] === 'wild_suit') {
      for (const s of coreSuits) suits[s]++;
    } else {
      suits[def.suit]++;
    }
    total++;
  }
  const counts = coreSuits.map((s) => suits[s]).sort((a, b) => b - a);
  const distinctCore = coreSuits.filter((s) => suits[s] > 0).length;

  if (counts[0] >= 5) {
    return { name: '同花大顺', desc: '场上 ≥5 张同花色，出拳倍率 ×6.5', multiplier: 6.5 };
  }
  if (distinctCore === 4) {
    return { name: '四海一家', desc: '集齐 ♠♥♦♣ 四种花色，出拳倍率 ×4.5', multiplier: 4.5 };
  }
  if (counts[0] >= 3) {
    return { name: '同花三条', desc: '场上 ≥3 张同花色，出拳倍率 ×3.0', multiplier: 3.0 };
  }
  if (counts[0] >= 2 && counts[1] >= 2) {
    return { name: '霓虹两对', desc: '两种花色各 ≥2 张，出拳倍率 ×2.2', multiplier: 2.2 };
  }
  if (counts[0] >= 2) {
    return { name: '街头对子', desc: '场上 ≥2 张同花色，出拳倍率 ×1.4', multiplier: 1.4 };
  }
  if (total === 0) {
    return { name: '空牌桌', desc: '请从右侧卡库放牌到九宫格中', multiplier: 1.0 };
  }
  return { name: '散牌高牌', desc: '凑齐同花色或四种花色可激活牌型乘区', multiplier: 1.0 };
}

export function getCardLevelMult(_level: number): number {
  return 1;
}

export function copiesNeededForNextLevel(_level: number): number {
  return 0;
}

export type SlotSymbol = 'cherry' | 'bell' | 'diamond' | 'seven';

export interface CascadeStep {
  slotIndex: number | null;
  linkedSlots?: number[];
  kind: 'base' | 'mult' | 'engine' | 'mythic' | 'synergy';
  mythicFxCardId?: string;
  mythicTier?: 'normal' | 'awakened';
  mythicCount?: number;
  mimicGoldId?: string;
  mirrorCardId?: string;
  diceValues?: [number, number];
  rolledFace?: number;
  syncedFaces?: Record<number, number>;
  slotSymbols?: [SlotSymbol, SlotSymbol, SlotSymbol];
  badge: string;
  logText: string;
  baseAfter: number;
  multAfter: number;
  critChanceAfter: number;
  critMultAfter: number;
}

export interface PunchPlan {
  steps: CascadeStep[];
  finalBase: number;
  finalMult: number;
  isCrit: boolean;
  finalCritMult: number;
  finalDamage: number;
}

const CORNERS = new Set([0, 2, 6, 8]);

/**
 * Precomputes the exact slot-by-slot Balatro-style cascade for all 39 cards!
 */
export function buildOnePunchPlan(
  rawBoard: (string | null)[],
  owned: Record<string, OwnedCard>,
  talents: Record<string, number>,
  unlockedSlotCount = 3,
  dexBonus?: DexBonusSummary,
  rawBoardStickers?: (StickerId | null)[],
  wagerRule?: WagerRule,
  venue: VenueKey = 'poker',
  isLastPunch = false,
  isFirstPunch = false,
  doraCardId?: string | null,
  diceGuess: DiceGuess = 'big',
  stageIdx = 0,
  wishDiceFace = 6
): PunchPlan {
  const { effectiveBoard: board } = getEffectiveBoardForWager(rawBoard, wagerRule);
  const boardStickers = wagerRule === 'disable_stickers' ? undefined : rawBoardStickers;
  const mjMelds = evaluateMahjongMelds(rawBoard, rawBoardStickers, wagerRule);
  const steps: CascadeStep[] = [];
  let base = dexBonus?.flatBaseBonus ?? 0;
  let mult = 1;
  let critChance =
    wagerRule === 'no_crit'
      ? 0
      : 0.1 + (talents.crit_mastery ?? 0) * 0.1 + (dexBonus?.critChanceBonus ?? 0); // intentionally uncapped for Overcrit Nova!
  let critMult = 2.0 + (talents.crit_mastery ?? 0) * 0.6 + (dexBonus?.critMultBonus ?? 0);
  let hasOvercritNova = false;

  const triggerCounts = Array(9).fill(0);
  const rolledFacesBySlot: Record<number, number> = {};
  const forcedFacesBySlot: Record<number, number> = {};
  const occupiedIndices = board.map((c, i) => (c ? i : -1)).filter((i) => i !== -1);
  // Only count UNLOCKED empty slots (locked slots don't count as free empty multipliers!)
  const emptyCount = Math.max(0, unlockedSlotCount - occupiedIndices.length);

  const distinctSuits = new Set<Suit>();
  let damageCardCount = 0;
  let heartCount = 0;
  let clubCount = 0;
  let redBlackCount = 0;
  let allRedBlack = occupiedIndices.length > 0;

  for (const cid of board) {
    if (!cid) continue;
    const def = CARD_MAP[cid];
    if (!def) continue;
    distinctSuits.add(def.suit);
    if (def.role === 'damage') damageCardCount++;
    if (def.suit === 'heart') heartCount++;
    if (def.suit === 'club') clubCount++;
    if (def.suit === 'heart' || def.suit === 'spade') {
      redBlackCount++;
    } else {
      allRedBlack = false;
    }
  }

  const MAX_STEPS = 96;

  // Detect all passive Mascot actors on board, including Quantum Mirrors directly to the right of any Mascot!
  const luckyCatActors: { slotIndex: number; isMirror: boolean }[] = [];
  const fateDiceActors: { slotIndex: number; isMirror: boolean }[] = [];
  const gangBloomActors: { slotIndex: number; isMirror: boolean; count: number; bonusTriggered: number }[] = [];
  const sixfoldActors: { slotIndex: number; face1Triggers: number }[] = [];
  const morphedMascotMirrors: { slotIndex: number; leftIdx: number; targetId: string }[] = [];
  const morphedMascotMirrorSlots = new Set<number>();
  for (let i = 0; i < 9; i++) {
    const cid = board[i];
    if (cid === 'lucky_cat') {
      luckyCatActors.push({ slotIndex: i, isMirror: false });
    } else if (cid === 'fate_dice') {
      fateDiceActors.push({ slotIndex: i, isMirror: false });
    } else if (cid === 'mj_gangshangkaihua') {
      gangBloomActors.push({ slotIndex: i, isMirror: false, count: 0, bonusTriggered: 0 });
    } else if (cid === 'dice_mythic_sixfold') {
      sixfoldActors.push({ slotIndex: i, face1Triggers: 0 });
    } else if (cid === 'quantum_mirror' && i % 3 > 0) {
      const leftId = board[i - 1];
      if (leftId && CARD_MAP[leftId]?.role === 'mascot') {
        morphedMascotMirrors.push({ slotIndex: i, leftIdx: i - 1, targetId: leftId });
        morphedMascotMirrorSlots.add(i);
        if (leftId === 'lucky_cat') luckyCatActors.push({ slotIndex: i, isMirror: true });
        if (leftId === 'fate_dice') fateDiceActors.push({ slotIndex: i, isMirror: true });
        if (leftId === 'mj_gangshangkaihua') {
          gangBloomActors.push({ slotIndex: i, isMirror: true, count: 0, bonusTriggered: 0 });
        }
      }
    }
  }
  let activeBounceCount = 0;

  const isNonTriggerableRole = (cid: string | null) => {
    if (!cid) return true;
    const role = CARD_MAP[cid]?.role;
    return role === 'engine' || role === 'mascot';
  };

  const triggerLuckyCatsIfReady = () => {
    if (luckyCatActors.length === 0 || activeBounceCount === 0 || activeBounceCount % 3 !== 0) return;
    for (const actor of luckyCatActors) {
      if (steps.length >= MAX_STEPS) break;
      const pick = Math.floor(Math.random() * 3); // 0: base x2, 1: mult x2, 2: critMult x2
      let badge = '';
      let logLabel = '';
      let stepKind: CascadeStep['kind'] = 'mythic';
      if (pick === 0) {
        if (base <= 0) base = 50;
        base *= 2;
        badge = '🐱 蓄力 ×2!';
        logLabel = '基础蓄力翻倍 (×2)';
        stepKind = 'base';
      } else if (pick === 1) {
        mult *= 2;
        badge = '🐱 倍率 ×2!';
        logLabel = '总倍率翻倍 (×2)';
        stepKind = 'mythic';
      } else {
        critMult *= 2;
        badge = '🐱 爆伤 ×2!';
        logLabel = '爆伤翻倍 (×2)';
        stepKind = 'mythic';
      }
      steps.push({
        slotIndex: actor.slotIndex,
        kind: stepKind,
        mythicFxCardId: 'lucky_cat',
        mirrorCardId: actor.isMirror ? 'lucky_cat' : undefined,
        badge,
        logText: `${actor.isMirror ? '🪞 化形·' : ''}🐱 招财猫挥爪（累计第 ${activeBounceCount} 跳）→ ${logLabel}！`,
        baseAfter: base,
        multAfter: mult,
        critChanceAfter: critChance,
        critMultAfter: critMult,
      });
    }
  };

  const resolveSlot = (
    idx: number,
    depth = 0,
    isEcho = false,
    overrideCardId?: string,
    viaMaskMimic = false,
    forcedAbsorbFace?: number
  ) => {
    if (steps.length >= MAX_STEPS || depth > 5) return;
    const cid = overrideCardId ?? board[idx];
    if (!cid) return;
    const def = CARD_MAP[cid];
    if (!def) return;

    const lv = owned[cid]?.level ?? 1;
    const lvScale = getCardLevelMult(lv);
    const multLvScale = 1 + (lv - 1) * 0.18;
    triggerCounts[idx] += 1;

    const prefix = isEcho ? '回响 ' : overrideCardId ? '镜像 ' : depth > 0 ? '连携 ' : '';

    const pushStep = (
      kind: CascadeStep['kind'],
      badge: string,
      logText: string,
      linkedSlots?: number[],
      countAsBounce = true,
      slotSymbols?: [SlotSymbol, SlotSymbol, SlotSymbol],
      mythicTier?: 'normal' | 'awakened',
      mythicCount?: number
    ) => {
      const isMaskMimic = viaMaskMimic && Boolean(overrideCardId);
      const isMirrorSlot = board[idx] === 'quantum_mirror';
      const isMirrorCopy = Boolean(overrideCardId && isMirrorSlot);
      steps.push({
        slotIndex: idx,
        linkedSlots,
        kind,
        mythicFxCardId: isMirrorCopy
          ? 'quantum_mirror'
          : isMaskMimic
            ? 'thousand_mask'
            : def.rarity === 'mythic'
              ? def.id
              : undefined,
        mythicTier,
        mythicCount,
        mimicGoldId: isMaskMimic ? overrideCardId : undefined,
        // If Quantum Mirror is deep-copying Thousand-Face Dancer, keep the morphed card face as 'thousand_mask'!
        mirrorCardId: isMirrorCopy ? (isMaskMimic ? 'thousand_mask' : overrideCardId) : undefined,
        slotSymbols,
        badge,
        logText,
        baseAfter: base,
        multAfter: mult,
        critChanceAfter: critChance,
        critMultAfter: critMult,
      });
      if (countAsBounce) {
        const slotSticker = boardStickers?.[idx];
        if (slotSticker && steps.length < MAX_STEPS) {
          if (slotSticker === 'mult_boost') {
            mult *= 2;
            steps.push({
              slotIndex: idx,
              kind: 'mult',
              badge: '倍增格 ×2',
              logText: `贴纸【倍增格】触发 → 总倍率额外 ×2！`,
              baseAfter: base,
              multAfter: mult,
              critChanceAfter: critChance,
              critMultAfter: critMult,
            });
          } else if (slotSticker === 'spotlight_crit') {
            critChance += 0.25;
            critMult += 1.5;
            steps.push({
              slotIndex: idx,
              kind: 'mult',
              badge: '聚光 暴+25%',
              logText: `贴纸【聚光灯格】触发 → 暴击率 +25%、暴击倍率 +1.5！`,
              baseAfter: base,
              multAfter: mult,
              critChanceAfter: critChance,
              critMultAfter: critMult,
            });
          } else if (slotSticker === 'charge_base') {
            if (base <= 0) base = 50;
            base *= 1.5;
            steps.push({
              slotIndex: idx,
              kind: 'base',
              badge: '充能 蓄×1.5',
              logText: `贴纸【充能格】触发 → 基础蓄力 ×1.5！`,
              baseAfter: base,
              multAfter: mult,
              critChanceAfter: critChance,
              critMultAfter: critMult,
            });
          } else if (slotSticker === 'mj_dora') {
            const row = Math.floor(idx / 3);
            const rowCount = [0, 1, 2].filter((c) => Boolean(board[row * 3 + c])).length;
            const f = Math.pow(1.4, Math.max(1, rowCount));
            mult *= f;
            steps.push({
              slotIndex: idx,
              kind: 'mult',
              badge: `宝牌 ×${f.toFixed(1)}`,
              logText: `贴纸【宝牌格】触发（同横行 ${rowCount} 张）→ 总倍率 ×${f.toFixed(1)}！`,
              baseAfter: base,
              multAfter: mult,
              critChanceAfter: critChance,
              critMultAfter: critMult,
            });
          } else if (slotSticker === 'mj_riichi') {
            const isDoubleRiichi = cid === 'mj_riichi_stick';
            if (isDoubleRiichi) {
              critChance += 0.4;
              critMult += 2.4;
              mult *= 2.5;
              steps.push({
                slotIndex: idx,
                kind: 'mult',
                badge: '双立直！×2.5',
                logText: '彩蛋【双立直！】触发 → 暴击率 +40%、爆伤 +2.4，无视最后一拳限制，总倍率 ×2.5！',
                baseAfter: base,
                multAfter: mult,
                critChanceAfter: critChance,
                critMultAfter: critMult,
              });
            } else {
              critChance += 0.3;
              critMult += 1.6;
              if (isLastPunch) mult *= 2.5;
              steps.push({
                slotIndex: idx,
                kind: 'mult',
                badge: isLastPunch ? '立直绝杀 ×2.5' : '立直 暴+30%',
                logText: `贴纸【立直格】触发 → 暴击率 +30%、爆伤 +1.6${isLastPunch ? '，最后一拳总倍率 ×2.5' : ''}！`,
                baseAfter: base,
                multAfter: mult,
                critChanceAfter: critChance,
                critMultAfter: critMult,
              });
            }
          } else if (slotSticker === 'mj_wind') {
            const cnt = mjMelds.slotMeldCounts[idx] ?? 0;
            if (cnt > 0) {
              if (base <= 0) base = 50;
              const f = Math.pow(1.8, cnt);
              base *= f;
              steps.push({
                slotIndex: idx,
                kind: 'base',
                badge: `清风 蓄×${f.toFixed(1)}`,
                logText: `贴纸【清风格】触发（位于 ${cnt} 组面子中）→ 基础蓄力 ×${f.toFixed(1)}！`,
                baseAfter: base,
                multAfter: mult,
                critChanceAfter: critChance,
                critMultAfter: critMult,
              });
            }
          }
        }
        activeBounceCount += 1;
        triggerLuckyCatsIfReady();
        // Passive Mascot "杠上开花": reacts to every extra retrigger (depth > 0 or isEcho)!
        if ((depth > 0 || isEcho) && gangBloomActors.length > 0 && steps.length < MAX_STEPS) {
          for (const actor of gangBloomActors) {
            if (steps.length >= MAX_STEPS) break;
            actor.count += 1;
            mult *= 1.32;
            const shouldBonus = actor.count % 3 === 0 && actor.bonusTriggered < 3;
            const bonusPool = shouldBonus
              ? occupiedIndices.filter(
                  (i) => i !== actor.slotIndex && !isNonTriggerableRole(board[i]) && board[i] !== 'quantum_mirror'
                )
              : [];
            const bonusPick =
              bonusPool.length > 0 ? bonusPool[Math.floor(Math.random() * bonusPool.length)] : null;
            if (bonusPick !== null) {
              actor.bonusTriggered += 1;
            }
            steps.push({
              slotIndex: actor.slotIndex,
              linkedSlots: bonusPick !== null ? [bonusPick] : undefined,
              kind: bonusPick !== null ? 'mythic' : 'mult',
              mythicFxCardId: 'mj_gangshangkaihua',
              mythicTier: bonusPick !== null ? 'awakened' : 'normal',
              mirrorCardId: actor.isMirror ? 'mj_gangshangkaihua' : undefined,
              badge: bonusPick !== null ? '杠上开花 ×1.32 +再亮!' : `补杠 ×1.32 (${actor.count})`,
              logText: `${actor.isMirror ? '化形·' : ''}杠上开花补杠（第 ${actor.count} 次）→ 总倍率 ×1.32${
                bonusPick !== null ? `，并盛放随机点亮 1 张牌（${actor.bonusTriggered}/3）` : ''
              }！`,
              baseAfter: base,
              multAfter: mult,
              critChanceAfter: critChance,
              critMultAfter: critMult,
            });
            if (bonusPick !== null && steps.length < MAX_STEPS) {
              resolveSlot(bonusPick, depth + 1);
            }
          }
        }
      }
    };

    if (def.venue === 'dice') {
      if (def.role === 'mascot') return;
      const faces = def.diceFaces && def.diceFaces.length > 0 ? def.diceFaces : [1, 2, 3, 4, 5, 6];
      const slotSticker = boardStickers?.[idx] ?? null;
      const rollOnce = () => faces[Math.floor(Math.random() * faces.length)] ?? 6;
      const pickBestForGuess = (a: number, b: number) =>
        diceGuess === 'small' ? Math.min(a, b) : Math.max(a, b);

      let rolled = rollOnce();
      const col = idx % 3;
      const leftIdx = col > 0 ? idx - 1 : -1;
      const rightIdx = col < 2 ? idx + 1 : -1;
      const syncedFaces: Record<number, number> = {};
      const linked: number[] = [];

      if (typeof forcedAbsorbFace === 'number') {
        rolled = Math.min(6, Math.max(1, forcedAbsorbFace));
      } else if (def.id === 'dice_gold_wish') {
        // 心想事成骰: strictly locked to player-chosen 1..6 face!
        rolled = Math.min(6, Math.max(1, Math.round(wishDiceFace)));
      } else if (forcedFacesBySlot[idx] !== undefined) {
        // Locked by 心想事成骰 to its left!
        rolled = forcedFacesBySlot[idx];
      } else {
        // Sticker: 双摇贴 (roll twice, pick better for current Big/Small guess)
        // Card: 四叶幸运骰 (also rolls twice, picking better for current guess)
        if (slotSticker === 'dice_reroll' || def.id === 'dice_green_clover') {
          rolled = pickBestForGuess(rolled, rollOnce());
        }
        // Card: 霜华借点骰 copies left neighbor's already-rolled face if present
        if (def.id === 'dice_blue_left' && leftIdx >= 0 && rolledFacesBySlot[leftIdx] !== undefined) {
          rolled = rolledFacesBySlot[leftIdx];
        }
        // Card: 老千翻面骰 flips face (7 - rolled) if unfavorable to current guess
        if (def.id === 'dice_purple_flip') {
          if ((diceGuess === 'big' && rolled <= 3) || (diceGuess === 'small' && rolled >= 4)) {
            rolled = 7 - rolled;
          }
        }
        // Sticker: 灌铅贴 (+1 pip, capped at 6)
        if (slotSticker === 'dice_loaded') {
          rolled = Math.min(6, rolled + 1);
        }
      }

      rolledFacesBySlot[idx] = rolled;

      const triggerSixfoldForRoll = (faceVal: number, allowFace2: boolean) => {
        if (sixfoldActors.length === 0 || steps.length >= MAX_STEPS) return;
        for (const actor of sixfoldActors) {
          if (steps.length >= MAX_STEPS) break;
          if (faceVal === 1) {
            if (actor.face1Triggers < 20) {
              const pool = occupiedIndices.filter(
                (i) => i !== idx && i !== actor.slotIndex && !isNonTriggerableRole(board[i])
              );
              if (pool.length > 0) {
                const pick = pool[Math.floor(Math.random() * pool.length)];
                actor.face1Triggers += 1;
                steps.push({
                  slotIndex: actor.slotIndex,
                  linkedSlots: [pick],
                  kind: 'mythic',
                  mythicFxCardId: 'dice_mythic_sixfold',
                  mythicCount: 1,
                  badge: `一相·再摇 (${actor.face1Triggers}/20)`,
                  logText: `天命六相骰【1点·白相】响应 → 随机再触发 1 颗骰子（${actor.face1Triggers}/20）！`,
                  baseAfter: base,
                  multAfter: mult,
                  critChanceAfter: critChance,
                  critMultAfter: critMult,
                });
                if (steps.length < MAX_STEPS) {
                  resolveSlot(pick, depth + 1);
                }
              }
            }
          } else if (faceVal === 2 && allowFace2) {
            const adj = getOrthogonalNeighbors(idx).filter((n) => board[n] !== null);
            for (let k = adj.length - 1; k > 0; k--) {
              const j = Math.floor(Math.random() * (k + 1));
              [adj[k], adj[j]] = [adj[j], adj[k]];
            }
            const picks = adj.slice(0, 2);
            let absorbedFace = faceVal;
            for (const nIdx of picks) {
              if (steps.length >= MAX_STEPS) break;
              const nCid = board[nIdx]!;
              const nDef = CARD_MAP[nCid];
              const nFace =
                rolledFacesBySlot[nIdx] !== undefined
                  ? rolledFacesBySlot[nIdx]
                  : nCid === 'dice_gold_wish'
                    ? Math.min(6, Math.max(1, Math.round(wishDiceFace)))
                    : (nDef?.diceDisplayFace ?? 6);
              absorbedFace = Math.min(6, absorbedFace + nFace);
              rolledFacesBySlot[idx] = absorbedFace;
              steps.push({
                slotIndex: actor.slotIndex,
                linkedSlots: [idx, nIdx],
                kind: 'mythic',
                mythicFxCardId: 'dice_mythic_sixfold',
                mythicCount: 2,
                syncedFaces: { [idx]: absorbedFace },
                badge: `二相·吸${nFace}→${absorbedFace}点`,
                logText: `天命六相骰【2点·红相】吸收相邻点数 ${nFace} → 变为 ${absorbedFace} 点并重触发！`,
                baseAfter: base,
                multAfter: mult,
                critChanceAfter: critChance,
                critMultAfter: critMult,
              });
              if (steps.length < MAX_STEPS) {
                resolveSlot(idx, depth + 1, true, undefined, false, absorbedFace);
              }
            }
          } else if (faceVal === 3) {
            base += 3333;
            steps.push({
              slotIndex: actor.slotIndex,
              kind: 'mythic',
              mythicFxCardId: 'dice_mythic_sixfold',
              mythicCount: 3,
              badge: '三相 +3333',
              logText: '天命六相骰【3点·绿相】响应 → 基础蓄力 +3,333！',
              baseAfter: base,
              multAfter: mult,
              critChanceAfter: critChance,
              critMultAfter: critMult,
            });
          } else if (faceVal === 4) {
            critChance = Math.min(1, critChance * 2);
            steps.push({
              slotIndex: actor.slotIndex,
              kind: 'mythic',
              mythicFxCardId: 'dice_mythic_sixfold',
              mythicCount: 4,
              badge: `四相 暴${Math.round(critChance * 100)}%`,
              logText: `天命六相骰【4点·蓝相】响应 → 当前暴击率翻倍至 ${Math.round(critChance * 100)}%！`,
              baseAfter: base,
              multAfter: mult,
              critChanceAfter: critChance,
              critMultAfter: critMult,
            });
          } else if (faceVal === 5) {
            mult *= 5.5;
            steps.push({
              slotIndex: actor.slotIndex,
              kind: 'mythic',
              mythicFxCardId: 'dice_mythic_sixfold',
              mythicCount: 5,
              badge: '五相 ×5.5',
              logText: '天命六相骰【5点·紫相】响应 → 总倍率额外 ×5.5！',
              baseAfter: base,
              multAfter: mult,
              critChanceAfter: critChance,
              critMultAfter: critMult,
            });
          } else if (faceVal === 6) {
            const sixNow = Math.max(1, Object.values(rolledFacesBySlot).filter((v) => v === 6).length);
            for (let k = 0; k < sixNow; k++) {
              mult = Math.pow(Math.max(1, mult), 1.006);
            }
            steps.push({
              slotIndex: actor.slotIndex,
              kind: 'mythic',
              mythicFxCardId: 'dice_mythic_sixfold',
              mythicCount: 6,
              badge: `六相 ^1.006×${sixNow}`,
              logText: `天命六相骰【6点·金相】响应（场上 ${sixNow} 颗 6 点）→ 总倍率连续升幂 ^1.006 × ${sixNow}！`,
              baseAfter: base,
              multAfter: mult,
              critChanceAfter: critChance,
              critMultAfter: critMult,
            });
          }
        }
      };

      // Special Gold Legendary: 「裂变双生骰」 — rolls 2..6, splits into two sub-dice (a, b) with a+b=rolled!
      // If an external lock (e.g. 心想事成骰 set to 1) forces 1, floor splitTotal to 2 (1+1) so it NEVER skips splitting!
      if (def.id === 'dice_gold_split' && typeof forcedAbsorbFace !== 'number') {
        const splitTotal = Math.max(2, rolled);
        const a = 1 + Math.floor(Math.random() * (splitTotal - 1));
        const b = splitTotal - a;
        const levelMultScale = 1 + (lv - 1) * 0.08;
        const sameSuitCount = occupiedIndices.filter((i) => {
          const d2 = board[i] ? CARD_MAP[board[i]!] : null;
          return d2?.diceSuit === def.diceSuit;
        }).length;
        if (def.baseCritChance > 0) critChance += def.baseCritChance;

        const runSubDie = (subFace: number, phase: 1 | 2) => {
          if (steps.length >= MAX_STEPS) return;
          rolledFacesBySlot[idx] = subFace;
          let subBase = Math.round(100 * subFace * lvScale);
          if (slotSticker === 'dice_neon_color' && sameSuitCount > 0) {
            subBase = Math.round(subBase * (1 + sameSuitCount * 0.45));
          }
          base += subBase;
          let subFactor = 2.0 * levelMultScale;
          let sNote = '';
          if (slotSticker === 'dice_resonance') {
            const hasSameAdj = getOrthogonalNeighbors(idx).some((n) => rolledFacesBySlot[n] === subFace);
            if (hasSameAdj) {
              subFactor *= 1.6;
              sNote += ' [共鸣×1.6]';
            }
          }
          if (slotSticker === 'dice_six_crown') {
            if (subFace === 6 || (diceGuess === 'small' && subFace === 1)) {
              subFactor *= 1.8;
              sNote += ' [至尊×1.8]';
            }
          }
          mult *= subFactor;
          steps.push({
            slotIndex: idx,
            kind: 'mult',
            mythicFxCardId: 'dice_gold_split',
            diceValues: [a, b],
            mythicCount: phase,
            rolledFace: phase === 1 ? splitTotal : undefined,
            badge:
              phase === 1
                ? `裂 ${a}+${b} · 子骰${a} ×${subFactor.toFixed(1)}`
                : `子骰${b} · +${formatNumber(subBase)} ×${subFactor.toFixed(1)}`,
            logText:
              phase === 1
                ? `${prefix}${def.name} 摇出 ${splitTotal} 点并裂成【${a} + ${b}】！先结子骰 ${a}${sNote} → +${formatNumber(subBase)}，总倍率 ×${subFactor.toFixed(2)}`
                : `${prefix}${def.name} 续结子骰 ${b}${sNote} → +${formatNumber(subBase)}，总倍率 ×${subFactor.toFixed(2)}`,
            baseAfter: base,
            multAfter: mult,
            critChanceAfter: critChance,
            critMultAfter: critMult,
          });
          triggerSixfoldForRoll(subFace, true);
        };

        runSubDie(a, 1);
        runSubDie(b, 2);
        // Restore total rolled value (a + b) for Pass 4.6 Big/Small total sum accuracy!
        rolledFacesBySlot[idx] = splitTotal;
        if (slotSticker === 'dice_echo' && depth === 0 && !isEcho && Math.random() < 0.35 && steps.length < MAX_STEPS) {
          resolveSlot(idx, depth + 1, true);
        }
        return;
      }

      // Helper counts from already-rolled dice on board (including self)
      const rolledEntries = Object.entries(rolledFacesBySlot).map(([k, v]) => [Number(k), v] as [number, number]);
      const rolledVals = rolledEntries.map(([, v]) => v);
      const evenCount = rolledVals.filter((v) => v % 2 === 0).length;
      const oddCount = rolledVals.filter((v) => v % 2 === 1).length;
      const smallCount = rolledVals.filter((v) => v <= 2).length;
      const sixCount = rolledVals.filter((v) => v === 6).length;
      const sameFaceOtherCount = rolledEntries.filter(([k, v]) => k !== idx && v === rolled).length;
      const distinctFacesCount = new Set(rolledVals).size;
      const sameSuitCount = occupiedIndices.filter((i) => {
        const d2 = board[i] ? CARD_MAP[board[i]!] : null;
        return d2?.diceSuit === def.diceSuit;
      }).length;

      // Per-pip base scaling
      const perPipBase =
        def.id === 'dice_red_4'
          ? 110
          : def.id === 'dice_red_5'
            ? 105
            : def.id === 'dice_red_heavy'
              ? 90
              : def.id === 'dice_red_6' || def.id === 'dice_blue_6' || def.id === 'dice_green_3'
                ? 75
                : def.id === 'dice_red_3' || def.id === 'dice_blue_2'
                  ? 70
                  : 65;

      let addBase = Math.round((def.baseDamage + rolled * perPipBase) * lvScale);
      if (def.id === 'dice_red_3' && idx <= 2) {
        addBase += Math.round(240 * lvScale);
      }
      if (def.id === 'dice_red_sum') {
        const runningSum = rolledVals.reduce((s, v) => s + v, 0);
        addBase += Math.round(runningSum * 48 * lvScale);
      }
      // Sticker: 霓虹贴 (+45% base per same-suit die on board)
      if (slotSticker === 'dice_neon_color' && sameSuitCount > 0) {
        addBase = Math.round(addBase * (1 + sameSuitCount * 0.45));
      }

      base += addBase;
      if (def.baseCritChance > 0) critChance += def.baseCritChance;

      let factor = 1;
      let extraLog = '';
      let retriggerTarget: number | null = null;
      const levelMultScale = 1 + (lv - 1) * 0.08;

      switch (def.id) {
        // --- RED ---
        case 'dice_red_6':
          if (rolled === 6) factor = 1.55 * levelMultScale;
          break;
        case 'dice_red_4':
          if (rolled >= 4) factor = 1.35 * levelMultScale;
          break;
        case 'dice_red_5':
          if (diceGuess === 'big') factor = 1.45 * levelMultScale;
          break;
        case 'dice_red_heavy':
          factor = Math.pow(1.16, Math.max(1, sameSuitCount)) * levelMultScale;
          break;
        case 'dice_red_burst':
          if (rolled === 6) {
            factor = 2.2 * levelMultScale;
            critMult += 0.8;
          } else {
            factor = 1.4 * levelMultScale;
          }
          break;
        case 'dice_red_sum':
          factor = 1.65 * levelMultScale;
          break;
        case 'dice_red_crit':
          critMult += 1.0;
          if (rolled >= 5) factor = 1.85 * levelMultScale;
          break;

        // --- BLUE ---
        case 'dice_blue_2':
          factor = Math.pow(1.12, Math.max(1, evenCount));
          break;
        case 'dice_blue_6':
          if (rolled === 6) critChance += 0.2;
          break;
        case 'dice_blue_small':
          if (rolled <= 2) factor = 1.5 * levelMultScale;
          break;
        case 'dice_blue_twin':
          factor = (sameFaceOtherCount > 0 ? 1.9 : 1.25) * levelMultScale;
          break;
        case 'dice_blue_even_mult':
          factor = Math.pow(1.18, Math.max(1, sameSuitCount)) * levelMultScale;
          break;
        case 'dice_blue_left':
          factor = 1.6 * levelMultScale;
          if (leftIdx >= 0 && rolledFacesBySlot[leftIdx] !== undefined) {
            extraLog = '（复制左侧点数）';
          }
          break;
        case 'dice_blue_4': {
          const matchesLeft = leftIdx >= 0 && rolledFacesBySlot[leftIdx] === rolled;
          factor = (matchesLeft ? 2.8 : 1.85) * levelMultScale;
          if (matchesLeft) extraLog = '（镜像命中！）';
          break;
        }
        case 'dice_blue_echo':
          factor = 1.55 * levelMultScale;
          if (rightIdx >= 0 && board[rightIdx] && depth < 2 && Math.random() < 0.5) {
            retriggerTarget = rightIdx;
            extraLog = '（折射右侧再摇！）';
          }
          break;
        case 'dice_blue_freeze':
          if (diceGuess === 'small') {
            factor = 2.4 * Math.pow(1.18, Math.max(0, smallCount - 1)) * levelMultScale;
            extraLog = '（押小极寒爆发！）';
          } else {
            factor = 1.4 * levelMultScale;
          }
          break;

        // --- GREEN ---
        case 'dice_green_3':
          if (rolled === 5) factor = 1.45 * levelMultScale;
          break;
        case 'dice_green_1':
          if (rolled === 1) factor = 1.65 * levelMultScale;
          break;
        case 'dice_green_step':
          if (leftIdx >= 0 && rolledFacesBySlot[leftIdx] !== undefined && Math.abs(rolledFacesBySlot[leftIdx] - rolled) === 1) {
            factor = 1.65 * levelMultScale;
            extraLog = '（连号顺阶！）';
          }
          break;
        case 'dice_green_5':
          factor = (1 + rolled * 0.16) * levelMultScale;
          break;
        case 'dice_green_odd_crit':
          critChance += oddCount * 0.08;
          factor = Math.pow(1.14, Math.max(1, oddCount)) * levelMultScale;
          break;
        case 'dice_green_row': {
          const row = Math.floor(idx / 3);
          const rowCount = [0, 1, 2].filter((c) => Boolean(board[row * 3 + c])).length;
          factor = Math.pow(1.28, Math.max(1, rowCount)) * levelMultScale;
          break;
        }
        case 'dice_green_straight':
          factor = Math.pow(1.24, Math.max(1, distinctFacesCount)) * levelMultScale;
          extraLog = `（${distinctFacesCount}种点数）`;
          break;
        case 'dice_green_small_king':
          factor = (rolled <= 2 ? 2.15 : 1.3) * (sameFaceOtherCount > 0 ? 1.45 : 1) * levelMultScale;
          break;
        case 'dice_green_clover':
          factor = 1.95 * levelMultScale;
          break;

        // --- PURPLE (EPIC) ---
        case 'dice_purple_loaded':
          factor = 2.4 * levelMultScale;
          break;
        case 'dice_purple_tiny':
          factor = 2.4 * Math.pow(1.26, Math.max(0, smallCount - 1)) * levelMultScale;
          break;
        case 'dice_purple_sync': {
          const row = Math.floor(idx / 3);
          let synced = 0;
          for (let c = 0; c < 3; c++) {
            const sIdx = row * 3 + c;
            if (sIdx !== idx && rolledFacesBySlot[sIdx] !== undefined && rolledFacesBySlot[sIdx] !== rolled) {
              rolledFacesBySlot[sIdx] = rolled;
              synced += 1;
            }
          }
          factor = Math.pow(1.65, Math.max(1, synced)) * levelMultScale;
          if (synced > 0) extraLog = `（同调同行 ${synced} 颗！）`;
          break;
        }
        case 'dice_purple_flip':
          factor = 2.65 * levelMultScale;
          break;
        case 'dice_purple_pair': {
          const freq: Record<number, number> = {};
          for (const v of Object.values(rolledFacesBySlot)) freq[v] = (freq[v] ?? 0) + 1;
          const pairGroups = Object.values(freq).filter((n) => n >= 2).length;
          factor = (pairGroups > 0 ? Math.pow(1.65, pairGroups) : 1.8) * levelMultScale;
          break;
        }
        case 'dice_purple_double': {
          factor = 2.1 * levelMultScale;
          const target = rightIdx >= 0 && board[rightIdx] ? rightIdx : leftIdx >= 0 && board[leftIdx] ? leftIdx : null;
          if (target !== null && depth < 2) {
            retriggerTarget = target;
            extraLog = '（连摇相邻骰！）';
          }
          break;
        }
        case 'dice_purple_gambler': {
          const hitExtreme = (diceGuess === 'big' && rolled >= 5) || (diceGuess === 'small' && rolled <= 2);
          factor = (hitExtreme ? 3.4 : 1.6) * levelMultScale;
          if (hitExtreme) extraLog = '（豪赌命中极点！）';
          break;
        }

        // --- LEGENDARY & MYTHIC ---
        case 'dice_gold_666':
          factor = 4.2 * Math.pow(1.4, Math.max(0, sixCount - 1)) * levelMultScale;
          break;
        case 'dice_gold_wish': {
          factor = 2.5 * levelMultScale;
          let syncedCount = 0;
          if (leftIdx >= 0 && board[leftIdx]) {
            rolledFacesBySlot[leftIdx] = rolled;
            syncedFaces[leftIdx] = rolled;
            linked.push(leftIdx);
            syncedCount += 1;
          }
          if (rightIdx >= 0 && board[rightIdx]) {
            forcedFacesBySlot[rightIdx] = rolled;
            linked.push(rightIdx);
            syncedCount += 1;
          }
          extraLog = syncedCount > 0 ? `（锁定左右 ${syncedCount} 颗同点！）` : '（心想事成锁定）';
          break;
        }
        case 'dice_gold_obsidian':
          factor = 2.4 * levelMultScale;
          if (typeof forcedAbsorbFace === 'number') {
            extraLog = `（顺势化为全场最多 ${rolled} 点再触发！）`;
          }
          break;
        case 'dice_gold_split':
          factor = 2.0 * levelMultScale;
          break;
        case 'dice_mythic_prism': {
          mult *= 6.5;
          mult = Math.pow(Math.max(1, mult), 1.18);
          pushStep(
            'mythic',
            `摇出 ${rolled} · ×6.5 ^1.18`,
            `${prefix}${def.name} 摇出 ${rolled} 点 → +${formatNumber(addBase)}，倍率 ×6.5 并升至 ^1.18！`
          );
          if (steps.length > 0) steps[steps.length - 1].rolledFace = rolled;
          return;
        }
      }

      // Sticker: 共鸣贴 (x1.6 if any orthogonal neighbor already rolled the same face)
      if (slotSticker === 'dice_resonance') {
        const hasSameAdj = getOrthogonalNeighbors(idx).some((n) => rolledFacesBySlot[n] === rolled);
        if (hasSameAdj) {
          factor *= 1.6;
          extraLog += ' [共鸣×1.6]';
        }
      }
      // Sticker: 至尊贴 (x1.8 on 6, or on 1 when guessing small)
      if (slotSticker === 'dice_six_crown') {
        if (rolled === 6 || (diceGuess === 'small' && rolled === 1)) {
          factor *= 1.8;
          extraLog += ' [至尊×1.8]';
        }
      }

      if (factor > 1.001) {
        mult *= factor;
        pushStep(
          'mult',
          def.id === 'dice_gold_wish'
            ? `定 ${rolled} 点 · ×${factor.toFixed(2)}`
            : `摇出 ${rolled} · ×${factor.toFixed(2)}`,
          `${prefix}${def.name} ${def.id === 'dice_gold_wish' ? '锁定' : '摇出'} ${rolled} 点${extraLog} → +${formatNumber(addBase)}，总倍率 ×${factor.toFixed(2)}`,
          linked.length > 0 ? linked : undefined
        );
      } else {
        pushStep(
          'base',
          `摇出 ${rolled} · +${formatNumber(addBase)}`,
          `${prefix}${def.name} 摇出 ${rolled} 点${extraLog} → 基础蓄力 +${formatNumber(addBase)}`,
          linked.length > 0 ? linked : undefined
        );
      }
      if (steps.length > 0) {
        steps[steps.length - 1].rolledFace = rolled;
        if (Object.keys(syncedFaces).length > 0) {
          steps[steps.length - 1].syncedFaces = syncedFaces;
        }
      }

      // Passive Mythic Mascot: 「天命六相骰」 responds to every dice roll by its face (1..6)!
      triggerSixfoldForRoll(rolled, typeof forcedAbsorbFace !== 'number');

      // Sticker: 连发贴 (35% chance to retrigger self once on first trigger)
      if (slotSticker === 'dice_echo' && depth === 0 && !isEcho && Math.random() < 0.35 && steps.length < MAX_STEPS) {
        resolveSlot(idx, depth + 1, true);
      }
      // Card-driven neighbor retrigger (折射回响骰 / 暗影连摇骰)
      if (retriggerTarget !== null && steps.length < MAX_STEPS) {
        resolveSlot(retriggerTarget, depth + 1);
      }
      return;
    }

    switch (def.id) {
      // ---------- COMMON (6) ----------
      case 'spade_2': {
        const isFront = idx <= 2;
        const add = (210 + (isFront ? 110 : 0)) * lvScale;
        base += add;
        pushStep(
          'base',
          `+${formatNumber(add)}${isFront ? ' 前排' : ''}`,
          `${prefix}${def.name} 蓄力 +${formatNumber(add)}${isFront ? '（前排加成！）' : ''}`
        );
        return;
      }
      case 'heart_3': {
        const add = 165 * lvScale;
        base += add;
        critChance += 0.16;
        pushStep('base', `+${formatNumber(add)} 暴+16%`, `${prefix}${def.name} +${formatNumber(add)}，暴击率 +16%`);
        return;
      }
      case 'club_4': {
        const neighbors = getOrthogonalNeighbors(idx).filter((n) => board[n] !== null);
        const factor = 1 + neighbors.length * 0.30 * (1 + (lv - 1) * 0.12);
        mult *= factor;
        pushStep(
          'mult',
          neighbors.length > 0 ? `×${factor.toFixed(2)}` : '无相邻',
          `${prefix}${def.name} 增幅 ${neighbors.length} 张相邻卡 → 倍率 ×${factor.toFixed(2)}`,
          neighbors
        );
        return;
      }
      case 'diamond_2': {
        const add = 150 * lvScale;
        base += add;
        critMult += 0.55;
        pushStep('base', `+${formatNumber(add)} 爆伤+0.55×`, `${prefix}${def.name} +${formatNumber(add)}，暴击倍率 +0.55×`);
        return;
      }
      case 'spade_4': {
        const add = (160 + emptyCount * 85) * lvScale;
        base += add;
        pushStep(
          'base',
          `+${formatNumber(add)} (${emptyCount}空)`,
          `${prefix}${def.name} 借 ${emptyCount} 个已解锁空位蓄力 +${formatNumber(add)}`
        );
        return;
      }
      case 'club_3': {
        const factor = 1.65 * (1 + (lv - 1) * 0.1);
        mult *= factor;
        pushStep('mult', `×${factor.toFixed(2)}`, `${prefix}${def.name} 稳定乘区 → 总倍率 ×${factor.toFixed(2)}`);
        return;
      }

      // ---------- UNCOMMON (6) ----------
      case 'diamond_5': {
        const isCorner = CORNERS.has(idx);
        const add = (250 + (isCorner ? 150 : 0)) * lvScale;
        base += add;
        pushStep(
          'base',
          `+${formatNumber(add)}${isCorner ? ' 四角!' : ''}`,
          `${prefix}${def.name} +${formatNumber(add)}${isCorner ? '（四角重拳！）' : ''}`
        );
        return;
      }
      case 'spade_7': {
        const add = 240 * lvScale;
        base += add;
        critChance += 0.18;
        critMult += 0.4;
        pushStep('base', `+${formatNumber(add)} 暴+18%`, `${prefix}${def.name} +${formatNumber(add)}，暴击 +18%、爆伤 +0.4×`);
        return;
      }
      case 'heart_8': {
        const neighbors = getOrthogonalNeighbors(idx).filter((n) => board[n] !== null);
        const factor = 1 + neighbors.length * 0.35 * multLvScale;
        mult *= factor;
        pushStep(
          'mult',
          neighbors.length > 0 ? `×${factor.toFixed(2)}` : '无相邻',
          `${prefix}${def.name} 增幅 ${neighbors.length} 张相邻卡 → 倍率 ×${factor.toFixed(2)}`,
          neighbors
        );
        return;
      }
      case 'club_6': {
        const factor = 1 + damageCardCount * 0.28 * (1 + (lv - 1) * 0.14);
        mult *= factor;
        pushStep(
          'mult',
          `×${factor.toFixed(2)}`,
          `${prefix}${def.name} 场上 ${damageCardCount} 张蓄力卡 → 倍率 ×${factor.toFixed(2)}`
        );
        return;
      }
      case 'heart_5': {
        const add = 185 * lvScale;
        const bonusCrit = heartCount * 0.11;
        base += add;
        critChance += bonusCrit;
        pushStep(
          'base',
          `+${formatNumber(add)} 暴+${Math.round(bonusCrit * 100)}%`,
          `${prefix}${def.name} +${formatNumber(add)}，${heartCount} 张红桃 → 暴击 +${Math.round(bonusCrit * 100)}%`
        );
        return;
      }
      case 'diamond_6': {
        const neighbors = getOrthogonalNeighbors(idx).filter((n) => board[n] !== null);
        const add = (260 + neighbors.length * 55) * lvScale;
        base += add;
        pushStep(
          'base',
          `+${formatNumber(add)}`,
          `${prefix}${def.name}（${neighbors.length} 张相邻）蓄力 +${formatNumber(add)}`
        );
        return;
      }

      // ---------- RARE (8) ----------
      case 'club_9': {
        const add = 620 * lvScale * (1 + clubCount * 0.75);
        base += add;
        pushStep(
          'base',
          `+${formatNumber(add)}`,
          `${prefix}${def.name}（${clubCount} 张梅花）蓄力 +${formatNumber(add)}`
        );
        return;
      }
      case 'heart_q': {
        const neighbors = getOrthogonalNeighbors(idx).filter((n) => board[n] !== null);
        const factor = 1 + neighbors.length * 0.68 * multLvScale;
        mult *= factor;
        if (neighbors.length > 0) critChance += 0.12 * neighbors.length;
        pushStep(
          'mult',
          neighbors.length > 0 ? `×${formatNumber(factor)}` : '无相邻',
          `${prefix}${def.name} 增幅 ${neighbors.length} 张相邻卡 → 倍率 ×${factor.toFixed(2)}`,
          neighbors
        );
        return;
      }
      case 'diamond_j': {
        const col = idx % 3;
        const rightIdx = col < 2 ? idx + 1 : -1;
        const hasTarget = rightIdx !== -1 && !isNonTriggerableRole(board[rightIdx]);
        const factor = 1.5 * (1 + (lv - 1) * 0.1);
        mult *= factor;
        pushStep(
          'engine',
          hasTarget ? `×${factor.toFixed(2)} 右卡再亮!` : `×${factor.toFixed(2)} 右侧空`,
          hasTarget
            ? `${prefix}${def.name} 总倍率 ×${factor.toFixed(2)}，并令右侧卡牌再次点亮！`
            : `${prefix}${def.name} 总倍率 ×${factor.toFixed(2)}（右侧无可连携卡）`,
          hasTarget ? [rightIdx] : undefined
        );
        if (hasTarget) resolveSlot(rightIdx, depth + 1);
        return;
      }
      case 'spade_k': {
        const add = 1250 * lvScale;
        base += add;
        critMult += 1.2;
        pushStep('base', `+${formatNumber(add)} 爆伤+1.2×`, `${prefix}${def.name} +${formatNumber(add)}，暴击倍率 +1.2×`);
        return;
      }
      case 'diamond_8': {
        const diag = getDiagonalNeighbors(idx).filter((n) => board[n] !== null);
        const factor = 1 + diag.length * 0.78 * multLvScale;
        mult *= factor;
        pushStep(
          'mult',
          diag.length > 0 ? `斜角×${formatNumber(factor)}` : '无斜角',
          `${prefix}${def.name} 斜角连携 ${diag.length} 张卡 → 倍率 ×${factor.toFixed(2)}`,
          diag
        );
        return;
      }
      case 'spade_9': {
        const isBack = idx >= 6;
        const add = (isBack ? 1750 : 600) * lvScale;
        base += add;
        pushStep(
          'base',
          `+${formatNumber(add)}${isBack ? ' 后排!' : ''}`,
          `${prefix}${def.name} +${formatNumber(add)}${isBack ? '（后排重炮！）' : ''}`
        );
        return;
      }
      case 'heart_10': {
        const factor = 1 + Math.max(1, distinctSuits.size) * 0.58 * (1 + (lv - 1) * 0.14);
        mult *= factor;
        pushStep(
          'mult',
          `${distinctSuits.size}花色×${factor.toFixed(1)}`,
          `${prefix}${def.name} ${distinctSuits.size} 种花色 → 总倍率 ×${factor.toFixed(2)}`
        );
        return;
      }
      case 'club_q': {
        const add = 480 * lvScale;
        const baseScale = 1.6 + (lv - 1) * 0.08;
        base = (base + add) * baseScale;
        pushStep(
          'base',
          `基数×${baseScale.toFixed(2)}!`,
          `${prefix}${def.name} +${formatNumber(add)} 并将当前基础蓄力整体 ×${baseScale.toFixed(2)}！`
        );
        return;
      }

      // ---------- EPIC (7) ----------
      case 'diamond_10': {
        const targets = getLeftRightNeighbors(idx).filter((n) => !isNonTriggerableRole(board[n]));
        pushStep(
          'engine',
          `左右再亮!`,
          `${prefix}${def.name} 令左右相邻卡各额外再点亮 1 次！`,
          targets
        );
        for (const t of targets) resolveSlot(t, depth + 1);
        return;
      }
      case 'diamond_q': {
        const targets = getUpDownNeighbors(idx).filter((n) => !isNonTriggerableRole(board[n]));
        pushStep(
          'engine',
          `上下再亮!`,
          `${prefix}${def.name} 令上下相邻卡各额外再点亮 1 次！`,
          targets
        );
        for (const t of targets) resolveSlot(t, depth + 1);
        return;
      }
      case 'heart_k': {
        const rc = getSameRowColIndices(idx).filter((n) => board[n] !== null);
        const factor = 1 + rc.length * 0.7 * multLvScale;
        mult *= factor;
        pushStep(
          'mult',
          rc.length > 0 ? `十字×${formatNumber(factor)}` : '无连携',
          `${prefix}${def.name} 十字覆盖 ${rc.length} 张卡 → 倍率 ×${factor.toFixed(2)}`,
          rc
        );
        return;
      }
      case 'spade_a': {
        const add = 1550 * lvScale;
        const m = 2.1 * (1 + (lv - 1) * 0.12);
        base += add;
        mult *= m;
        pushStep(
          'base',
          `+${formatNumber(add)} ×${m.toFixed(1)}`,
          `${prefix}${def.name} 注入 +${formatNumber(add)} 且总倍率 ×${m.toFixed(1)}！`
        );
        return;
      }
      case 'club_j': {
        const add = 500 * lvScale;
        base += add;
        critChance += 0.45;
        critMult += 2.2;
        pushStep(
          'engine',
          `暴+45% 爆伤+2.2×`,
          `${prefix}${def.name} +${formatNumber(add)}，暴击率 +45%、爆伤 +2.2×！`
        );
        return;
      }
      case 'spade_10': {
        const factor = 1 + emptyCount * 0.85 * (1 + (lv - 1) * 0.14);
        mult *= factor;
        pushStep(
          'mult',
          `${emptyCount}空位×${factor.toFixed(2)}`,
          `${prefix}${def.name} ${emptyCount} 个已解锁空位 → 总倍率 ×${factor.toFixed(2)}！`
        );
        return;
      }
      case 'club_k': {
        const add = 450 * lvScale + Math.sqrt(Math.max(1, mult)) * 280 * (1 + (lv - 1) * 0.15);
        base += add;
        pushStep(
          'base',
          `倍率反哺 +${formatNumber(add)}`,
          `${prefix}${def.name} 将当前倍率开方反哺为 +${formatNumber(add)} 基础伤！`
        );
        return;
      }

      // ---------- LEGENDARY (6) ----------
      case 'royal_flush': {
        const factor = 4.2 * multLvScale;
        mult *= factor;
        critMult *= 1.8;
        pushStep(
          'mult',
          `全场×${factor.toFixed(1)} 爆×1.8`,
          `${prefix}👑 ${def.name} 降临 → 总倍率 ×${factor.toFixed(1)}，暴击倍率 ×1.8！`
        );
        return;
      }
      case 'golden_ace': {
        let add = 4500 * lvScale;
        if (triggerCounts[idx] > 1) {
          add *= Math.pow(2, Math.min(5, triggerCounts[idx] - 1));
        }
        base += add;
        pushStep(
          'base',
          `+${formatNumber(add)}`,
          `${prefix}✨ ${def.name} 第 ${triggerCounts[idx]} 次蓄力 → +${formatNumber(add)} 基础伤！`
        );
        return;
      }
      case 'center_emperor': {
        const isCenter = idx === 4;
        const factor = (isCenter ? 6.5 : 2.2) * multLvScale;
        mult *= factor;
        pushStep(
          'mult',
          isCenter ? `C位×${factor.toFixed(1)}!` : `×${factor.toFixed(1)}`,
          `${prefix}🏛️ ${def.name}${isCenter ? ' 坐镇正中！' : '（未在正中）'} → 总倍率 ×${factor.toFixed(1)}！`
        );
        return;
      }
      case 'blood_baron': {
        let factor = 1 + redBlackCount * 0.9 * (1 + (lv - 1) * 0.14);
        if (allRedBlack) factor *= 1.8;
        mult *= factor;
        pushStep(
          'mult',
          `红黑×${factor.toFixed(2)}`,
          `${prefix}🩸 ${def.name}（${redBlackCount}张红/黑桃${allRedBlack ? '·纯色达成!' : ''}）→ 倍率 ×${factor.toFixed(2)}`
        );
        return;
      }
      case 'revolver_six': {
        const candidates = occupiedIndices.filter(
          (i) => i !== idx && !isNonTriggerableRole(board[i]) && board[i] !== 'quantum_mirror'
        );
        pushStep(
          'engine',
          `🔫 4连射!`,
          `${prefix}🔫 ${def.name} 扣动扳机 → 随机连射点亮 4 次！`,
          candidates
        );
        if (candidates.length > 0) {
          for (let s = 0; s < 4; s++) {
            const pick = candidates[Math.floor(Math.random() * candidates.length)];
            resolveSlot(pick, depth + 1);
          }
        }
        return;
      }
      case 'midas_chip': {
        const add = 1200 * lvScale;
        const factor = 2.8 + (lv - 1) * 0.25;
        base = (base + add) * factor;
        pushStep(
          'base',
          `基数×${factor.toFixed(1)}!`,
          `${prefix}🪙 ${def.name} 点石成金 → 基础蓄力一口气 ×${factor.toFixed(1)}！`
        );
        return;
      }

      // ---------- MYTHIC (5) ----------
      case 'crazy_joker': {
        const perSuit = 1.6 + (lv - 1) * 0.06;
        const factor = Math.pow(perSuit, Math.max(1, distinctSuits.size));
        mult *= factor;
        const canCarnival = triggerCounts[idx] === 1;
        const damageTargets = canCarnival
          ? [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(
              (k) => k !== idx && board[k] && CARD_MAP[board[k]!]?.role === 'damage'
            )
          : undefined;
        pushStep(
          'mythic',
          canCarnival ? `🌈 ×${formatNumber(factor)} 输出再亮!` : `🌈 ×${formatNumber(factor)}`,
          canCarnival
            ? `${prefix}🃏 疯狂小丑：${distinctSuits.size} 种花色 → 总倍率 ×${formatNumber(factor)}，并令全场输出卡再亮一轮！`
            : `${prefix}🃏 疯狂小丑回响 → 总倍率 ×${formatNumber(factor)}！`,
          damageTargets
        );
        if (canCarnival && damageTargets) {
          for (const k of damageTargets) {
            resolveSlot(k, depth + 1);
          }
        }
        return;
      }
      case 'pack_god_hand': {
        const add = 15000 * lvScale;
        base += add;
        if (triggerCounts[idx] === 1) {
          const exp = 1.18 + Math.min(0.12, (lv - 1) * 0.02);
          mult = Math.max(mult * 3.5, Math.pow(Math.max(2, mult), exp));
          critChance += 0.35;
          pushStep(
            'mythic',
            `👑 倍率^${exp.toFixed(2)}!`,
            `${prefix}皇冠：+${formatNumber(add)} 基数，总倍率拉升至 ${exp.toFixed(2)} 次方！`
          );
        } else {
          mult *= 3.5;
          pushStep(
            'mythic',
            `👑 +${formatNumber(add)} ×3.5`,
            `${prefix}皇冠连携：+${formatNumber(add)} 基数，总倍率 ×3.5！`
          );
        }
        return;
      }
      case 'quantum_mirror': {
        const col = idx % 3;
        const leftIdx = col > 0 ? idx - 1 : -1;
        const leftId = leftIdx !== -1 ? board[leftIdx] : null;
        if (col === 0) {
          pushStep('mythic', '🪞 最左列', `${prefix}🪞 量子魔镜位于最左列（#1/#4/#7），左侧无格子`);
          return;
        }
        if (!leftId) {
          pushStep('mythic', '🪞 左侧空', `${prefix}🪞 量子魔镜左侧为空位`);
          return;
        }
        if (leftId === 'quantum_mirror') {
          pushStep('mythic', '🪞 不可套娃', `${prefix}🪞 量子魔镜无法复制另一张量子魔镜`);
          return;
        }
        // If left card is a passive Mascot (e.g. Lucky Cat), already morphed in Pass 0 — skip active 2x cast!
        if (CARD_MAP[leftId]?.role === 'mascot') {
          return;
        }
        pushStep(
          'mythic',
          `🪞 复制×2!`,
          `${prefix}🪞 量子魔镜：完整复制【${CARD_MAP[leftId].name}】并连续触发 2 次！`,
          [leftIdx]
        );
        resolveSlot(idx, depth + 1, false, leftId);
        resolveSlot(idx, depth + 1, false, leftId);
        return;
      }
      case 'overcrit_nova': {
        const add = 6000 * lvScale;
        base += add;
        critChance += 0.8 + (lv - 1) * 0.1;
        hasOvercritNova = true;
        pushStep(
          'mythic',
          `⚡ 溢暴觉醒!`,
          `${prefix}⚡ 超暴新星：+${formatNumber(add)} 基数，暴击率 +${Math.round((0.8 + (lv - 1) * 0.1) * 100)}%，开启溢暴转化！`
        );
        return;
      }
      case 'thousand_mask': {
        const hasOtherGoldOrMythic = board.some((otherCid, otherIdx) => {
          if (otherIdx === idx || !otherCid) return false;
          const otherDef = CARD_MAP[otherCid];
          return otherDef?.rarity === 'legendary' || otherDef?.rarity === 'mythic';
        });
        const repeatCount = hasOtherGoldOrMythic ? 2 : 4;
        const goldPool = STAGE1_CARDS.filter((c) => c.rarity === 'legendary' && c.role !== 'mascot');
        if (goldPool.length === 0) return;

        pushStep(
          'mythic',
          `🎭 千面×${repeatCount}!`,
          `${prefix}🎭 千面舞者${
            hasOtherGoldOrMythic ? '' : '（纯紫以下阵型觉醒！）'
          }：连续 ${repeatCount} 次随机化形金卡并触发特效！`
        );
        for (let r = 0; r < repeatCount; r++) {
          const chosenGold = goldPool[Math.floor(Math.random() * goldPool.length)];
          resolveSlot(idx, depth + 1, false, chosenGold.id, true);
        }
        return;
      }
      case 'lucky_cat':
      case 'fate_dice': {
        // Passive Mascots: never take an active turn in Pass 1!
        return;
      }
      case 'slot_machine': {
        const pool: SlotSymbol[] = ['cherry', 'bell', 'diamond', 'seven'];
        const roll = (): SlotSymbol => pool[Math.floor(Math.random() * pool.length)];
        const reels: [SlotSymbol, SlotSymbol, SlotSymbol] = [roll(), roll(), roll()];
        const counts: Record<SlotSymbol, number> = { cherry: 0, bell: 0, diamond: 0, seven: 0 };
        for (const s of reels) counts[s]++;

        const symEmoji: Record<SlotSymbol, string> = {
          cherry: '🍒',
          bell: '🔔',
          diamond: '💎',
          seven: '7️⃣',
        };
        const reelStr = `${symEmoji[reels[0]]}${symEmoji[reels[1]]}${symEmoji[reels[2]]}`;

        const triple = (Object.keys(counts) as SlotSymbol[]).find((k) => counts[k] === 3);
        const pair = (Object.keys(counts) as SlotSymbol[]).find((k) => counts[k] === 2);

        if (triple === 'seven') {
          if (base <= 0) base = 50;
          base *= 10;
          mult *= 10;
          critMult *= 10;
          pushStep(
            'mythic',
            '🎰 777 超大奖! 全×10!',
            `${prefix}🎰 老虎机摇出【7️⃣7️⃣7️⃣】超大奖！！蓄力×10、倍率×10、爆伤×10！`,
            undefined,
            true,
            reels
          );
        } else if (triple === 'cherry') {
          if (base <= 0) base = 50;
          base *= 15;
          pushStep(
            'base',
            '🎰 🍒🍒🍒 大奖 蓄力×15!',
            `${prefix}🎰 老虎机摇出【${reelStr}】大奖 → 基础蓄力 ×15！`,
            undefined,
            true,
            reels
          );
        } else if (triple === 'bell') {
          mult *= 35;
          pushStep(
            'mythic',
            '🎰 🔔🔔🔔 大奖 倍率×35!',
            `${prefix}🎰 老虎机摇出【${reelStr}】大奖 → 总倍率 ×35！`,
            undefined,
            true,
            reels
          );
        } else if (triple === 'diamond') {
          critMult *= 25;
          pushStep(
            'mythic',
            '🎰 💎💎💎 大奖 爆伤×25!',
            `${prefix}🎰 老虎机摇出【${reelStr}】大奖 → 爆伤 ×25！`,
            undefined,
            true,
            reels
          );
        } else if (pair === 'seven') {
          mult *= 10;
          pushStep(
            'mythic',
            '🎰 双7 中奖 倍率×10!',
            `${prefix}🎰 老虎机摇出【${reelStr}】中奖 → 总倍率 ×10！`,
            undefined,
            true,
            reels
          );
        } else if (pair === 'bell') {
          mult *= 6;
          pushStep(
            'mult',
            '🎰 双🔔 中奖 倍率×6!',
            `${prefix}🎰 老虎机摇出【${reelStr}】中奖 → 总倍率 ×6！`,
            undefined,
            true,
            reels
          );
        } else if (pair === 'diamond') {
          critMult *= 4;
          pushStep(
            'mult',
            '🎰 双💎 中奖 爆伤×4!',
            `${prefix}🎰 老虎机摇出【${reelStr}】中奖 → 爆伤 ×4！`,
            undefined,
            true,
            reels
          );
        } else if (pair === 'cherry') {
          if (base <= 0) base = 50;
          base *= 3;
          pushStep(
            'base',
            '🎰 双🍒 中奖 蓄力×3!',
            `${prefix}🎰 老虎机摇出【${reelStr}】中奖 → 基础蓄力 ×3！`,
            undefined,
            true,
            reels
          );
        } else {
          mult *= 3;
          pushStep(
            'mult',
            '🎰 小奖',
            `${prefix}🎰 老虎机摇出【${reelStr}】小奖 → 总倍率 ×3！`,
            undefined,
            true,
            reels
          );
        }
        return;
      }

      // ---------- STAGE 2: 东方雀神馆 34 PURE TRADITIONAL MAHJONG TILES ----------
      case 'mj_wan_2': {
        const inMeld = mjMelds.meldSlots.has(idx);
        const add = 170 + (inMeld ? 110 : 0);
        base += add;
        pushStep('base', `+${formatNumber(add)}${inMeld ? ' 成排' : ''}`, `${prefix}${def.name} 蓄力 +${formatNumber(add)}`);
        return;
      }
      case 'mj_wan_3': {
        const col = idx % 3;
        const wanInCol = [0, 1, 2].filter((r) => {
          const id = board[r * 3 + col];
          return id ? getSlotMahjongSuit(id) === 'wan' : false;
        }).length;
        const add = 160 + wanInCol * 65;
        base += add;
        pushStep('base', `+${formatNumber(add)}`, `${prefix}${def.name}（同竖列 ${wanInCol} 张万子）蓄力 +${formatNumber(add)}`);
        return;
      }
      case 'mj_wan_4': {
        const row = Math.floor(idx / 3);
        const wanInRow = [0, 1, 2].filter((c) => {
          const id = board[row * 3 + c];
          return id ? getSlotMahjongSuit(id) === 'wan' : false;
        }).length;
        const add = 165 + wanInRow * 60;
        base += add;
        pushStep('base', `+${formatNumber(add)}`, `${prefix}${def.name} 蓄力 +${formatNumber(add)}`);
        return;
      }
      case 'mj_wan_8': {
        const inRow3 = idx >= 6;
        const add = 180 + (inRow3 ? 115 : 0);
        base += add;
        pushStep('base', `+${formatNumber(add)}${inRow3 ? ' 后排' : ''}`, `${prefix}${def.name} 蓄力 +${formatNumber(add)}`);
        return;
      }
      case 'mj_tiao_2': {
        const row = Math.floor(idx / 3);
        const tiaoInRow = [0, 1, 2].filter((c) => {
          const id = board[row * 3 + c];
          return id ? getSlotMahjongSuit(id) === 'tiao' : false;
        }).length;
        const add = 150 + tiaoInRow * 55;
        base += add;
        critChance += 0.12;
        pushStep('base', `+${formatNumber(add)} 暴+12%`, `${prefix}${def.name} 蓄力 +${formatNumber(add)}，暴击 +12%`);
        return;
      }
      case 'mj_tiao_3': {
        const inMeld = mjMelds.meldSlots.has(idx);
        base += 155;
        critChance += inMeld ? 0.22 : 0.12;
        pushStep('base', inMeld ? '+155 暴+22%' : '+155 暴+12%', `${prefix}${def.name} 蓄力 +155，暴击 +${inMeld ? '22%' : '12%'}`);
        return;
      }
      case 'mj_tiao_4': {
        const isMid = idx >= 3 && idx <= 5;
        const f = isMid ? 1.55 : 1.35;
        mult *= f;
        pushStep('mult', `×${f.toFixed(2)}`, `${prefix}${def.name} 总倍率 ×${f.toFixed(2)}`);
        return;
      }
      case 'mj_tiao_8': {
        const col = idx % 3;
        const tiaoInCol = [0, 1, 2].filter((r) => {
          const id = board[r * 3 + col];
          return id ? getSlotMahjongSuit(id) === 'tiao' : false;
        }).length;
        const addM = tiaoInCol * 0.35;
        mult += addM;
        pushStep('mult', `倍率+${addM.toFixed(2)}`, `${prefix}${def.name}（同竖列 ${tiaoInCol} 张条子）总倍率 +${addM.toFixed(2)}`);
        return;
      }
      case 'mj_tong_2': {
        mult *= 1.3;
        critChance += 0.1;
        pushStep('mult', '×1.30 暴+10%', `${prefix}${def.name} 总倍率 ×1.30，暴击 +10%`);
        return;
      }
      case 'mj_tong_3': {
        const row = Math.floor(idx / 3);
        const rowCnt = [0, 1, 2].filter((c) => Boolean(board[row * 3 + c])).length;
        const addM = rowCnt * 0.3;
        mult += addM;
        pushStep('mult', `倍率+${addM.toFixed(2)}`, `${prefix}${def.name}（同横行 ${rowCnt} 张）总倍率 +${addM.toFixed(2)}`);
        return;
      }
      case 'mj_tong_4': {
        base += 150;
        critChance += 0.14;
        critMult += 0.35;
        pushStep('base', '+150 暴+14%', `${prefix}${def.name} 蓄力 +150，暴击 +14%，爆伤 +0.35×`);
        return;
      }
      case 'mj_tong_8': {
        const row = Math.floor(idx / 3);
        const otherTong = [0, 1, 2].some((c) => {
          const p = row * 3 + c;
          return p !== idx && board[p] && getSlotMahjongSuit(board[p]!) === 'tong';
        });
        const cmAdd = otherTong ? 0.65 : 0.4;
        base += 155;
        critMult += cmAdd;
        pushStep('base', `+155 伤+${cmAdd.toFixed(2)}`, `${prefix}${def.name} 蓄力 +155，爆伤 +${cmAdd.toFixed(2)}×`);
        return;
      }
      case 'mj_wan_5': {
        const add = 240 + mjMelds.meldCount * 110;
        base += add;
        pushStep('base', `+${formatNumber(add)}`, `${prefix}${def.name} 蓄力 +${formatNumber(add)}（${mjMelds.meldCount} 组面子）`);
        return;
      }
      case 'mj_wan_6': {
        const wanCnt = occupiedIndices.filter((i) => getSlotMahjongSuit(board[i]!) === 'wan').length;
        const addM = wanCnt * 0.32;
        mult += addM;
        pushStep('mult', `倍率+${addM.toFixed(2)}`, `${prefix}${def.name}（${wanCnt} 张万子）总倍率 +${addM.toFixed(2)}×`);
        return;
      }
      case 'mj_wan_7': {
        const wanCnt = occupiedIndices.filter((i) => getSlotMahjongSuit(board[i]!) === 'wan').length;
        const add = 220 + wanCnt * 75;
        base += add;
        pushStep('base', `+${formatNumber(add)}`, `${prefix}${def.name}（${wanCnt} 张万子）蓄力 +${formatNumber(add)}`);
        return;
      }
      case 'mj_tiao_5': {
        const inMeld = mjMelds.meldSlots.has(idx);
        const f = inMeld ? 1.85 : 1.5;
        mult *= f;
        pushStep('mult', `×${f.toFixed(2)}`, `${prefix}${def.name} 总倍率 ×${f.toFixed(2)}${inMeld ? '（成排加成）' : ''}`);
        return;
      }
      case 'mj_tiao_6': {
        const tiaoCnt = occupiedIndices.filter((i) => getSlotMahjongSuit(board[i]!) === 'tiao').length;
        const addM = tiaoCnt * 0.35;
        mult += addM;
        pushStep('mult', `倍率+${addM.toFixed(2)}`, `${prefix}${def.name}（${tiaoCnt} 张条子）总倍率 +${addM.toFixed(2)}×`);
        return;
      }
      case 'mj_tiao_7': {
        const row = Math.floor(idx / 3);
        const otherTiao = [0, 1, 2].some((c) => {
          const p = row * 3 + c;
          return p !== idx && board[p] && getSlotMahjongSuit(board[p]!) === 'tiao';
        });
        const add = 210 + (otherTiao ? 130 : 0);
        base += add;
        critChance += 0.18;
        pushStep('base', `+${formatNumber(add)} 暴+18%`, `${prefix}${def.name} 蓄力 +${formatNumber(add)}，暴击 +18%`);
        return;
      }
      case 'mj_tong_5': {
        const col = idx % 3;
        const colCnt = [0, 1, 2].filter((r) => Boolean(board[r * 3 + col])).length;
        critChance += 0.18;
        const addCm = 0.45 + colCnt * 0.2;
        critMult += addCm;
        pushStep('mult', `暴+18% 伤+${addCm.toFixed(2)}`, `${prefix}${def.name} 暴击 +18%，爆伤 +${addCm.toFixed(2)}×`);
        return;
      }
      case 'mj_tong_6': {
        const tongCnt = occupiedIndices.filter((i) => getSlotMahjongSuit(board[i]!) === 'tong').length;
        const addM = tongCnt * 0.22;
        critChance += 0.16;
        critMult += 0.45;
        mult += addM;
        pushStep('mult', `倍率+${addM.toFixed(2)} 暴+16%`, `${prefix}${def.name}（${tongCnt} 张筒子）暴击 +16%，爆伤 +0.45×，总倍率 +${addM.toFixed(2)}×`);
        return;
      }
      case 'mj_tong_7': {
        const addM = mjMelds.meldCount * 0.55;
        mult += addM;
        pushStep('mult', `倍率+${addM.toFixed(2)}`, `${prefix}${def.name}（${mjMelds.meldCount} 组面子）总倍率 +${addM.toFixed(2)}×`);
        return;
      }
      // Rare: 幺九牌
      case 'mj_wan_1': {
        const isTop = idx <= 2;
        const add = 800 + (isTop ? 850 : 0);
        base += add;
        pushStep('base', `+${formatNumber(add)}${isTop ? ' 前排' : ''}`, `${prefix}${def.name} 蓄力 +${formatNumber(add)}`);
        return;
      }
      case 'mj_wan_9': {
        const add = 850 + mjMelds.wanOrTriColorMelds * 420;
        base += add;
        pushStep('base', `+${formatNumber(add)}`, `${prefix}${def.name} 蓄力 +${formatNumber(add)}`);
        return;
      }
      case 'mj_tiao_1': {
        critChance += 0.25;
        const addCm = mjMelds.meldCount >= 2 ? 1.6 : 0.85;
        critMult += addCm;
        pushStep('mult', `暴+25% 伤+${addCm.toFixed(2)}`, `${prefix}${def.name} 暴击 +25%，爆伤 +${addCm.toFixed(2)}×`);
        return;
      }
      case 'mj_tiao_9': {
        const addM = mjMelds.meldCount * 0.85;
        mult += addM;
        const extra = mjMelds.meldCount >= 2;
        if (extra) mult *= 1.35;
        pushStep('mult', `倍率+${addM.toFixed(2)}${extra ? ' ×1.35' : ''}`, `${prefix}${def.name}（${mjMelds.meldCount} 组面子）总倍率 +${addM.toFixed(2)}×${extra ? ' 再×1.35' : ''}`);
        return;
      }
      case 'mj_tong_1': {
        const col = idx % 3;
        const rightIdx = col < 2 ? idx + 1 : -1;
        const hasTarget = rightIdx !== -1 && !isNonTriggerableRole(board[rightIdx]);
        base += 450;
        pushStep(
          'engine',
          hasTarget ? '+450 右亮!' : '+450 右侧空',
          hasTarget ? `${prefix}${def.name} +450 蓄力，令右侧卡牌再点亮 1 次！` : `${prefix}${def.name} +450 蓄力（右侧无可连携卡）`,
          hasTarget ? [rightIdx] : undefined,
          hasTarget
        );
        if (hasTarget) resolveSlot(rightIdx, depth + 1);
        return;
      }
      case 'mj_tong_9': {
        const col = idx % 3;
        const leftIdx = col > 0 ? idx - 1 : -1;
        const hasTarget = leftIdx !== -1 && !isNonTriggerableRole(board[leftIdx]);
        mult *= 1.45;
        pushStep(
          'engine',
          hasTarget ? '×1.45 左亮!' : '×1.45 左侧空',
          hasTarget ? `${prefix}${def.name} 总倍率 ×1.45，令左侧卡牌再点亮 1 次！` : `${prefix}${def.name} 总倍率 ×1.45（左侧无可连携卡）`,
          hasTarget ? [leftIdx] : undefined,
          hasTarget
        );
        if (hasTarget) resolveSlot(leftIdx, depth + 1);
        return;
      }
      // Epic: 风牌与三元牌
      case 'mj_east': {
        const row = Math.floor(idx / 3);
        const targets = [0, 1, 2]
          .map((c) => row * 3 + c)
          .filter((p) => {
            if (p === idx || !board[p]) return false;
            const d = CARD_MAP[board[p]!];
            return d && d.role !== 'engine' && d.role !== 'mascot';
          });
        pushStep('engine', `东风横扫 ×${targets.length}`, `${prefix}${def.name} 点亮同横行 ${targets.length} 张牌！`, targets);
        for (const t of targets) resolveSlot(t, depth + 1);
        return;
      }
      case 'mj_south': {
        const col = idx % 3;
        const targets = [0, 1, 2]
          .map((r) => r * 3 + col)
          .filter((p) => {
            if (p === idx || !board[p]) return false;
            const d = CARD_MAP[board[p]!];
            return d && d.role !== 'engine' && d.role !== 'mascot';
          });
        pushStep('engine', `南风纵贯 ×${targets.length}`, `${prefix}${def.name} 点亮同竖列 ${targets.length} 张牌！`, targets);
        for (const t of targets) resolveSlot(t, depth + 1);
        return;
      }
      case 'mj_west': {
        const ziCnt = occupiedIndices.filter((i) => getSlotMahjongSuit(board[i]!) === 'zi').length;
        const addM = ziCnt * 0.4;
        critChance += 0.25;
        critMult += 0.8;
        mult += addM;
        pushStep('mult', `西风 +${addM.toFixed(2)} 伤+0.8`, `${prefix}${def.name} 暴击 +25%、爆伤 +0.8×，总倍率 +${addM.toFixed(2)}×`);
        return;
      }
      case 'mj_north': {
        const ziCnt = occupiedIndices.filter((i) => getSlotMahjongSuit(board[i]!) === 'zi').length;
        const f = 1.3 * Math.pow(1.1, Math.max(1, ziCnt));
        mult *= f;
        pushStep('mult', `北风 ×${f.toFixed(2)}`, `${prefix}${def.name}（${ziCnt} 张字牌）总倍率 ×${f.toFixed(2)}`);
        return;
      }
      case 'mj_zhong': {
        const f = 1.65 * Math.pow(1.1, mjMelds.meldCount);
        mult *= f;
        critChance += 0.15;
        pushStep('mult', `红中 ×${f.toFixed(2)}`, `${prefix}${def.name}（${mjMelds.meldCount} 组面子）总倍率 ×${f.toFixed(2)}，暴击 +15%`);
        return;
      }
      case 'mj_fa': {
        base += 1200;
        const f = Math.pow(1.12, mjMelds.meldCount);
        base *= f;
        pushStep('base', `+1.2K 蓄×${f.toFixed(2)}`, `${prefix}${def.name} 蓄力 +1,200，基础蓄力 ×${f.toFixed(2)}`);
        return;
      }
      case 'mj_bai': {
        const row = Math.floor(idx / 3);
        const rowCnt = [0, 1, 2].filter((c) => Boolean(board[row * 3 + c])).length;
        const f = 1.55 * Math.pow(1.1, rowCnt);
        mult *= f;
        pushStep('mult', `白板 ×${f.toFixed(2)}`, `${prefix}${def.name}（同行 ${rowCnt} 张）总倍率 ×${f.toFixed(2)}`);
        return;
      }
      // Legendary: 第二关金卡
      case 'mj_red_dora': {
        const f = 3.6 * Math.pow(1.25, mjMelds.meldCount);
        mult *= f;
        pushStep('mult', `赤宝 ×${f.toFixed(2)}`, `${prefix}${def.name}（${mjMelds.meldCount} 组面子）总倍率 ×${f.toFixed(2)}`);
        return;
      }
      case 'mj_east_token': {
        mult *= 2.8;
        const isEastSeat = idx === 5; // #6 格（中右东位）
        if (!isEastSeat) {
          pushStep('mult', '东庄 ×2.80', `${prefix}${def.name} 总倍率 ×2.80（移至东位 #6 可摸牌库紫+底牌）`);
          return;
        }
        const onBoardSet = new Set(board.filter((c): c is string => Boolean(c)));
        const drawPool = Object.keys(owned).filter((cid) => {
          if (cid === 'mj_east_token' || onBoardSet.has(cid)) return false;
          const d = CARD_MAP[cid];
          if (!d || d.venue !== 'mahjong' || d.role === 'mascot') return false;
          return d.rarity === 'epic' || d.rarity === 'legendary' || d.rarity === 'mythic';
        });
        if (drawPool.length === 0) {
          pushStep('mult', '东庄 ×2.80', `${prefix}${def.name} 坐镇东位 #6！总倍率 ×2.80（牌库暂无未上阵紫+底牌）`);
          return;
        }
        const drawnId = drawPool[Math.floor(Math.random() * drawPool.length)];
        const drawnDef = CARD_MAP[drawnId];
        pushStep(
          'engine',
          `东庄摸牌·${drawnDef.name}`,
          `${prefix}${def.name} 坐镇东位 #6！总倍率 ×2.80，从牌库摸出【${drawnDef.name}】触发！`
        );
        resolveSlot(idx, depth + 1, false, drawnId);
        return;
      }
      case 'mj_menqianqing': {
        const noMelds = mjMelds.meldCount === 0;
        const factor = noMelds ? 4.8 : 2.4;
        base = (base + 1000) * factor;
        pushStep(
          'base',
          `门清 蓄×${factor.toFixed(1)}${noMelds ? '!' : ''}`,
          `${prefix}${def.name} +1,000 蓄力，当前总蓄力 ×${factor.toFixed(1)}${noMelds ? '（无面子觉醒！）' : ''}`
        );
        return;
      }
      case 'mj_riichi_stick': {
        const hasMeld = mjMelds.meldCount >= 1;
        const cmFactor = hasMeld ? 2.5 : 1.85;
        base += 2500;
        critChance += 0.45;
        critMult *= cmFactor;
        pushStep(
          'mult',
          `立直 伤×${cmFactor}`,
          `${prefix}${def.name} +2,500 蓄力，暴击 +45%，爆伤 ×${cmFactor}${hasMeld ? '（成排立直！）' : ''}`
        );
        return;
      }
      case 'mj_auto_table': {
        const candidates = occupiedIndices.filter(
          (i) => i !== idx && !isNonTriggerableRole(board[i]) && board[i] !== 'quantum_mirror'
        );
        pushStep(
          'engine',
          '自动洗牌 ×2!',
          `${prefix}${def.name} 启动洗牌引擎 → 随机点亮场上 1 张牌，重复 2 次，每次总倍率 ×1.50！`,
          candidates
        );
        if (candidates.length > 0) {
          for (let s = 0; s < 2; s++) {
            const pick = candidates[Math.floor(Math.random() * candidates.length)];
            mult *= 1.5;
            resolveSlot(pick, depth + 1);
          }
        }
        return;
      }
      case 'mj_tianhu': {
        const isAwakened = idx === 0 && isFirstPunch;
        base += 8000;
        if (isAwakened) {
          const syn = evaluateVenueSynergy(venue, board, boardStickers, wagerRule);
          mult *= 16.0;
          if (syn.multiplier > 1) {
            mult *= syn.multiplier;
          }
          pushStep(
            'mythic',
            syn.multiplier > 1 ? `天胡觉醒 ×16 ×${syn.multiplier}!` : '天胡觉醒 ×16!',
            `${prefix}${def.name} 坐镇 #1 格首拳降世！+8,000 蓄力，总倍率 ×16.0${syn.multiplier > 1 ? `，并额外再结算当前被动倍率【${syn.name} ×${syn.multiplier}】` : ''}！`,
            undefined,
            true,
            undefined,
            'awakened'
          );
        } else {
          mult *= 4.0;
          pushStep(
            'mythic',
            '天胡 ×4.0',
            `${prefix}${def.name} +8,000 蓄力，总倍率 ×4.0`,
            undefined,
            true,
            undefined,
            'normal'
          );
        }
        return;
      }
      case 'mj_haidi': {
        base *= 2.0;
        if (isLastPunch) {
          critChance += 1.0;
          const boosted = Math.max(mult * 12, Math.pow(Math.max(mult, 1), 1.24));
          mult = boosted;
          pushStep(
            'mythic',
            '海底绝杀 ^1.24!',
            `${prefix}${def.name} 最后一拳逆转乾坤！当前蓄力 ×2.0，暴击 +100%，总倍率升至 ^1.24（保底 ×12）！`,
            undefined,
            true,
            undefined,
            'awakened'
          );
        } else {
          mult *= 5.0;
          pushStep(
            'mythic',
            '海底捞月 ×5.0',
            `${prefix}${def.name} 当前蓄力 ×2.0，总倍率 ×5.0`,
            undefined,
            true,
            undefined,
            'normal'
          );
        }
        return;
      }
      case 'mj_jingoudiao': {
        const emptyFactor = Math.pow(1.75, emptyCount);
        mult *= emptyFactor;
        const isSoloHook = occupiedIndices.length <= 3;
        const targets = isSoloHook
          ? occupiedIndices.filter(
              (i) => i !== idx && !isNonTriggerableRole(board[i]) && board[i] !== 'quantum_mirror'
            )
          : [];
        if (isSoloHook) {
          pushStep(
            'mythic',
            targets.length > 0
              ? `金钩单吊 ×${formatNumber(emptyFactor)} +连击!`
              : `金钩单吊 ×${formatNumber(emptyFactor)}!`,
            `${prefix}${def.name} 触发少牌单吊（${emptyCount} 个空位）→ 总倍率 ×${formatNumber(emptyFactor)}${
              targets.length > 0 ? `，并令其余 ${targets.length} 张牌再点亮 1 次` : ''
            }！`,
            targets.length > 0 ? targets : undefined,
            true,
            undefined,
            'awakened'
          );
          for (const tIdx of targets) {
            resolveSlot(tIdx, depth + 1);
          }
        } else {
          pushStep(
            'mythic',
            `金钩钓 ×${formatNumber(emptyFactor)}`,
            `${prefix}${def.name}（${emptyCount} 个已解锁空位）→ 总倍率 ×${formatNumber(emptyFactor)}`,
            undefined,
            true,
            undefined,
            'normal'
          );
        }
        return;
      }
      case 'mj_shisanyao': {
        const TERMINAL_OR_HONOR_IDS = new Set([
          'mj_wan_1', 'mj_wan_9',
          'mj_tiao_1', 'mj_tiao_9',
          'mj_tong_1', 'mj_tong_9',
          'mj_east', 'mj_south', 'mj_west', 'mj_north',
          'mj_zhong', 'mj_fa', 'mj_bai',
        ]);
        const foundKinds = new Set<string>();
        let wildExtra = 0;
        for (const occIdx of occupiedIndices) {
          const occId = board[occIdx];
          if (!occId) continue;
          if (TERMINAL_OR_HONOR_IDS.has(occId)) {
            foundKinds.add(occId);
          } else if (boardStickers?.[occIdx] === 'mj_wild' || boardStickers?.[occIdx] === 'wild_suit') {
            wildExtra += 1;
          }
        }
        const kindCount = Math.min(13, foundKinds.size + wildExtra);
        const factor = kindCount > 0 ? Math.pow(1.55, kindCount) : 1;
        mult *= factor;
        const isGuoshi = kindCount >= 5;
        if (isGuoshi) {
          critChance += 0.5;
          const isFirst = triggerCounts[idx] === 1;
          if (isFirst) {
            mult = Math.pow(Math.max(mult, 1), 1.15);
          }
          pushStep(
            'mythic',
            isFirst
              ? `国士无双 ×${formatNumber(factor)} ^1.15!`
              : `国士无双 ×${formatNumber(factor)}!`,
            `${prefix}${def.name} 集齐 ${kindCount} 种幺九/字牌触发国士无双！总倍率 ×${formatNumber(factor)}，暴击 +50%${
              isFirst ? '，首次触发总倍率升至 ^1.15' : ''
            }！`,
            undefined,
            true,
            undefined,
            'awakened'
          );
        } else {
          pushStep(
            'mythic',
            kindCount > 0 ? `十三幺 ×${formatNumber(factor)}` : '十三幺 ×1.0',
            `${prefix}${def.name}（场上 ${kindCount} 种幺九/字牌）→ 总倍率 ×${formatNumber(factor)}`,
            undefined,
            true,
            undefined,
            'normal'
          );
        }
        return;
      }
      case 'mj_jiulian': {
        const suitBuckets: Record<'wan' | 'tiao' | 'tong', number[]> = { wan: [], tiao: [], tong: [] };
        const wildSlots: number[] = [];
        for (const occIdx of occupiedIndices) {
          const occId = board[occIdx];
          if (!occId) continue;
          if (boardStickers?.[occIdx] === 'mj_wild' || boardStickers?.[occIdx] === 'wild_suit') {
            wildSlots.push(occIdx);
            continue;
          }
          const ms = getSlotMahjongSuit(occId);
          if (ms === 'wan' || ms === 'tiao' || ms === 'tong') {
            suitBuckets[ms].push(occIdx);
          }
        }
        const suitOrder: Array<'wan' | 'tiao' | 'tong'> = ['wan', 'tiao', 'tong'];
        let bestSuit: 'wan' | 'tiao' | 'tong' = 'wan';
        for (const s of suitOrder) {
          if (suitBuckets[s].length > suitBuckets[bestSuit].length) {
            bestSuit = s;
          }
        }
        const suitLabel = bestSuit === 'wan' ? '万子' : bestSuit === 'tiao' ? '条子' : '筒子';
        const matchedSlots = [...suitBuckets[bestSuit], ...wildSlots];
        const bestCount = matchedSlots.length;
        const addBase = 1200 * bestCount;
        const factor = bestCount > 0 ? Math.pow(1.38, bestCount) : 1;
        base += addBase;
        mult *= factor;
        const isPureFlush = bestCount >= 6;
        if (isPureFlush) {
          const targets = matchedSlots.filter(
            (i) => i !== idx && !isNonTriggerableRole(board[i]) && board[i] !== 'quantum_mirror'
          );
          pushStep(
            'mythic',
            `九莲清一色 ×${formatNumber(factor)}!`,
            `${prefix}${def.name} 燃亮【${suitLabel}】清一色（${bestCount} 张）→ +${formatNumber(addBase)} 蓄力，总倍率 ×${formatNumber(factor)}${
              targets.length > 0 ? `，令该门 ${targets.length} 张牌额外再点亮 1 次` : ''
            }！`,
            targets.length > 0 ? targets : undefined,
            true,
            undefined,
            'awakened',
            bestCount
          );
          for (const tIdx of targets) {
            resolveSlot(tIdx, depth + 1);
          }
        } else {
          pushStep(
            'mythic',
            bestCount > 0 ? `九莲宝灯 ×${formatNumber(factor)}` : '九莲宝灯 ×1.0',
            `${prefix}${def.name}（最多【${suitLabel}】${bestCount} 张）→ +${formatNumber(addBase)} 蓄力，总倍率 ×${formatNumber(factor)}`,
            undefined,
            true,
            undefined,
            'normal',
            bestCount
          );
        }
        return;
      }
      case 'mj_lvyise': {
        critChance += 0.35;
        critMult += 1.8;
        const critToMult = Math.max(1, critMult);
        mult *= critToMult;
        if (critChance >= 1.0) {
          const syn = evaluateVenueSynergy(venue, board, boardStickers, wagerRule);
          if (syn.multiplier > 1) {
            mult *= syn.multiplier;
          }
          pushStep(
            'mythic',
            syn.multiplier > 1
              ? `绿一色 ×${critToMult.toFixed(1)} ×${syn.multiplier}!`
              : `绿一色 ×${critToMult.toFixed(1)}!`,
            `${prefix}${def.name} 满暴击翡翠觉醒！暴击 +35%、爆伤 +1.8×，按当前爆伤令总倍率 ×${critToMult.toFixed(2)}${
              syn.multiplier > 1 ? `，并额外再乘当前被动倍率【${syn.name} ×${syn.multiplier}】` : ''
            }！`,
            undefined,
            true,
            undefined,
            'awakened'
          );
        } else {
          pushStep(
            'mythic',
            `绿一色 ×${critToMult.toFixed(1)}`,
            `${prefix}${def.name} 暴击 +35%、爆伤 +1.8×，按当前爆伤令总倍率 ×${critToMult.toFixed(2)}`,
            undefined,
            true,
            undefined,
            'normal'
          );
        }
        return;
      }
    }
  };

  // Pass 0: Any Quantum Mirror sitting to the right of a Mascot morphs into it right at punch start!
  for (const m of morphedMascotMirrors) {
    if (steps.length < MAX_STEPS) {
      const targetName = CARD_MAP[m.targetId]?.name ?? '吉祥物';
      steps.push({
        slotIndex: m.slotIndex,
        linkedSlots: [m.leftIdx],
        kind: 'mythic',
        mythicFxCardId: 'quantum_mirror',
        mirrorCardId: m.targetId,
        badge: `🪞 化形${targetName}!`,
        logText: `🪞 量子魔镜复制左侧吉祥物【${targetName}】，本轮直接化形为${targetName}！`,
        baseAfter: base,
        multAfter: mult,
        critChanceAfter: critChance,
        critMultAfter: critMult,
      });
    }
  }

  // Pass 1: Scan 3x3 board from slot 0 -> 8
  for (let i = 0; i < 9; i++) {
    const cid = board[i];
    if (!cid) continue;
    resolveSlot(i, 0);

    // Native-pass board sticker triggers (Double Cast / Siphon Right / Mahjong Dealer & Kong)
    const sticker = boardStickers?.[i];
    const def = CARD_MAP[cid];
    if (
      (sticker === 'double_cast' || sticker === 'mj_dealer') &&
      def &&
      def.role !== 'engine' &&
      def.role !== 'mascot'
    ) {
      resolveSlot(i, 1, false);
    } else if (sticker === 'siphon_right' && i % 3 < 2) {
      const rightIdx = i + 1;
      const rightCid = board[rightIdx];
      const rightDef = rightCid ? CARD_MAP[rightCid] : null;
      if (rightDef && rightDef.role !== 'engine' && rightDef.role !== 'mascot' && steps.length < MAX_STEPS) {
        steps.push({
          slotIndex: i,
          linkedSlots: [rightIdx],
          kind: 'engine',
          badge: '传导 →',
          logText: `贴纸【传导格】触发 → 点亮右侧【${rightDef.name}】！`,
          baseAfter: base,
          multAfter: mult,
          critChanceAfter: critChance,
          critMultAfter: critMult,
        });
        resolveSlot(rightIdx, 1, false);
      }
    } else if (sticker === 'mj_kong' && mjMelds.meldSlots.has(i)) {
      const col = i % 3;
      const colTargets = [0, 1, 2]
        .map((r) => r * 3 + col)
        .filter((p) => {
          if (p === i || !board[p]) return false;
          const d = CARD_MAP[board[p]!];
          return d && d.role !== 'engine' && d.role !== 'mascot';
        });
      if (colTargets.length > 0 && steps.length < MAX_STEPS) {
        steps.push({
          slotIndex: i,
          linkedSlots: colTargets,
          kind: 'engine',
          badge: `杠牌 ×${colTargets.length}`,
          logText: `贴纸【杠牌格】触发（已成面子）→ 点亮同竖列 ${colTargets.length} 张牌！`,
          baseAfter: base,
          multAfter: mult,
          critChanceAfter: critChance,
          critMultAfter: critMult,
        });
        for (const t of colTargets) resolveSlot(t, 1, false);
      }
    }
  }

  // Pass 2: Talent "连环重拳回响" (each active card can be echoed at most ONCE per punch; skips passive mascots!)
  const echoLv = talents.punch_echo ?? 0;
  const echoCandidates = occupiedIndices.filter(
    (i) => CARD_MAP[board[i]!]?.role !== 'mascot' && !morphedMascotMirrorSlots.has(i)
  );
  if (echoLv > 0 && echoCandidates.length > 0) {
    const echoPool = [...echoCandidates];
    for (let i = echoPool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [echoPool[i], echoPool[j]] = [echoPool[j], echoPool[i]];
    }
    const echoCount = Math.min(echoLv, echoPool.length);
    for (let e = 0; e < echoCount; e++) {
      resolveSlot(echoPool[e], 1, true);
    }
  }

  // Pass 2.5: Passive Mascot "命运骰子" rolls 2 dice (1..6) after all other cards finish!
  // Normal: multiply by sum (d1 + d2); Doubles: multiply by product (d1 * d2)!
  for (const actor of fateDiceActors) {
    if (steps.length >= MAX_STEPS) break;
    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    const isDoubles = d1 === d2;
    const factor = isDoubles ? d1 * d2 : d1 + d2;
    mult *= factor;
    steps.push({
      slotIndex: actor.slotIndex,
      kind: isDoubles ? 'mythic' : 'mult',
      mythicFxCardId: 'fate_dice',
      mirrorCardId: actor.isMirror ? 'fate_dice' : undefined,
      diceValues: [d1, d2],
      badge: isDoubles ? `🎲 豹子 ${d1}×${d2} = ×${factor}!` : `🎲 ${d1}+${d2} = ×${factor}`,
      logText: `${actor.isMirror ? '🪞 化形·' : ''}🎲 命运骰子掷出【${d1}】与【${d2}】${
        isDoubles ? '（豹子变乘积！）' : ''
      } → 总倍率 ×${factor}！`,
      baseAfter: base,
      multAfter: mult,
      critChanceAfter: critChance,
      critMultAfter: critMult,
    });
  }

  // Pass 2.6: Mahjong Passive Mascots (四季花牌 & 雀灵招财 & 海底捞月)
  for (let i = 0; i < 9; i++) {
    if (steps.length >= MAX_STEPS) break;
    const cid = board[i];
    if (cid === 'mj_four_seasons') {
      const suitTypes = new Set<MahjongSuit>();
      for (const occIdx of occupiedIndices) {
        if (board[occIdx]) suitTypes.add(getSlotMahjongSuit(board[occIdx]!));
      }
      const kindCount = Math.max(1, suitTypes.size);
      const f = Math.pow(1.75, kindCount);
      mult *= f;
      steps.push({
        slotIndex: i,
        kind: 'mult',
        badge: `四季花开 ×${f.toFixed(2)}`,
        logText: `四季花牌绽放（场上 ${kindCount} 种牌类）→ 总倍率 ×${f.toFixed(2)}！`,
        baseAfter: base,
        multAfter: mult,
        critChanceAfter: critChance,
        critMultAfter: critMult,
      });
    }
  }

  if (base <= 0 && occupiedIndices.length > 0) base = 50;

  // Pass 3: Overcrit Nova conversion if critChance > 100% (disabled under no_crit wager)
  if (wagerRule === 'no_crit') {
    critChance = 0;
  } else if (hasOvercritNova && critChance > 1.0) {
    const excessSteps = Math.floor((critChance - 1.0) * 10);
    if (excessSteps > 0) {
      const overFactor = Math.pow(1.35, excessSteps);
      critMult *= overFactor;
      steps.push({
        slotIndex: null,
        kind: 'mythic',
        badge: `⚡ 溢暴×${formatNumber(overFactor)}`,
        logText: `⚡ 超暴新星转化 ${Math.round((critChance - 1) * 100)}% 溢出暴击 → 爆伤额外 ×${formatNumber(overFactor)}！`,
        baseAfter: base,
        multAfter: mult,
        critChanceAfter: critChance,
        critMultAfter: critMult,
      });
    }
  }

  // Pass 4: Venue Synergy Stage Multiplier (Poker Synergy vs Mahjong Melds)
  const synergy = evaluateVenueSynergy(venue, board, boardStickers, wagerRule);
  if (synergy.multiplier > 1) {
    mult *= synergy.multiplier;
    steps.push({
      slotIndex: null,
      kind: 'synergy',
      badge: `${synergy.name} ×${synergy.multiplier}`,
      logText: `主题牌型【${synergy.name}】触发 → 总倍率 ×${synergy.multiplier}！`,
      baseAfter: base,
      multAfter: mult,
      critChanceAfter: critChance,
      critMultAfter: critMult,
    });
  }

  // Pass 4.5: Stage 2 Exclusive Dora Indicator Bonus (x2.5 / x3 / x4 by Dora rarity!)
  if (venue === 'mahjong' && doraCardId) {
    const doraSlotIdx = board.findIndex((c) => c === doraCardId);
    if (doraSlotIdx !== -1) {
      const doraMult = getDoraMultiplier(doraCardId);
      mult *= doraMult;
      const doraName = CARD_MAP[doraCardId]?.name ?? doraCardId;
      steps.push({
        slotIndex: doraSlotIdx,
        kind: 'synergy',
        badge: `宝牌 ×${doraMult}`,
        logText: `悬赏宝牌【${doraName}】命中上阵 → 总倍率额外 ×${doraMult}！`,
        baseAfter: base,
        multAfter: mult,
        critChanceAfter: critChance,
        critMultAfter: critMult,
      });
    }
  }

  // Pass 4.55: 「黑玉鎏金骰」 finale — morph into the most frequent face on board & trigger 1 extra time!
  if (venue === 'dice') {
    for (let i = 0; i < 9; i++) {
      if (board[i] === 'dice_gold_obsidian' && steps.length < MAX_STEPS) {
        const freq: Record<number, number> = {};
        for (const v of Object.values(rolledFacesBySlot)) {
          freq[v] = (freq[v] ?? 0) + 1;
        }
        const entries = Object.entries(freq).map(([k, cnt]) => [Number(k), cnt] as [number, number]);
        if (entries.length > 0) {
          entries.sort((a, b) => {
            if (b[1] !== a[1]) return b[1] - a[1];
            return diceGuess === 'small' ? a[0] - b[0] : b[0] - a[0];
          });
          const bestFace = entries[0][0];
          rolledFacesBySlot[i] = bestFace;
          resolveSlot(i, 1, true, undefined, false, bestFace);
        }
      }
    }
  }

  // Pass 4.6: Stage 3 Exclusive Big/Small Guess Bonus (x2.5 / x3 / x4 by stage!)
  if (venue === 'dice') {
    const rolledList = Object.values(rolledFacesBySlot);
    if (rolledList.length > 0) {
      const totalPips = rolledList.reduce((acc, v) => acc + v, 0);
      const { smallMax, bigMin } = getDiceBigSmallThreshold(rolledList.length);
      const guessMult = getDiceGuessMultiplier(stageIdx);
      const hit =
        (diceGuess === 'big' && totalPips >= bigMin) ||
        (diceGuess === 'small' && totalPips <= smallMax);
      const label = diceGuess === 'big' ? '押大' : '押小';
      const condText = diceGuess === 'big' ? `≥${bigMin}` : `≤${smallMax}`;
      if (hit) {
        mult *= guessMult;
        steps.push({
          slotIndex: null,
          kind: 'synergy',
          badge: `${label}命中！和${totalPips} · ×${guessMult}`,
          logText: `骰宝${label}命中！全场总点数 ${totalPips}（${condText}）→ 总倍率额外 ×${guessMult}！`,
          baseAfter: base,
          multAfter: mult,
          critChanceAfter: critChance,
          critMultAfter: critMult,
        });
      } else {
        steps.push({
          slotIndex: null,
          kind: 'base',
          badge: `${label}未中 · 和${totalPips}`,
          logText: `骰宝${label}未中：全场总点数 ${totalPips}（需 ${condText}）`,
          baseAfter: base,
          multAfter: mult,
          critChanceAfter: critChance,
          critMultAfter: critMult,
        });
      }
    }
  }

  // Pass 5: Talent Global ATK Multiplier
  const atkLv = talents.global_atk ?? 0;
  if (atkLv > 0) {
    const tMult = Math.pow(1.55, atkLv);
    mult *= tMult;
    steps.push({
      slotIndex: null,
      kind: 'mult',
      badge: `🔥 天赋增幅 ×${tMult.toFixed(1)}`,
      logText: `全局天赋「重拳增幅 Lv.${atkLv}」→ 总倍率 ×${tMult.toFixed(1)}`,
      baseAfter: base,
      multAfter: mult,
      critChanceAfter: critChance,
      critMultAfter: critMult,
    });
  }

  // Pass 6: Permanent Dex Collection Resonance Multiplier
  if (dexBonus && dexBonus.totalMultBonus > 1.001) {
    mult *= dexBonus.totalMultBonus;
    steps.push({
      slotIndex: null,
      kind: 'synergy',
      badge: `📚 图鉴共鸣 ×${dexBonus.totalMultBonus.toFixed(2)}`,
      logText: `📚 图鉴收集里程碑共鸣 → 总倍率永久 ×${dexBonus.totalMultBonus.toFixed(2)}！`,
      baseAfter: base,
      multAfter: mult,
      critChanceAfter: critChance,
      critMultAfter: critMult,
    });
  }

  // Pass 6.5: Wager Bonus Multiplier (ban_mythic_3x grants x3 to all non-mythic damage!)
  if (wagerRule === 'ban_mythic_3x' && occupiedIndices.length > 0) {
    mult *= 3;
    steps.push({
      slotIndex: null,
      kind: 'mult',
      badge: '禁查彩卡 ×3',
      logText: '对赌协议【禁查彩卡】生效 → 非彩卡总倍率 ×3！',
      baseAfter: base,
      multAfter: mult,
      critChanceAfter: critChance,
      critMultAfter: critMult,
    });
  }

  const isCrit = wagerRule === 'no_crit' ? false : Math.random() < Math.min(1, critChance);
  const finalCritMult = isCrit ? critMult : 1;
  const finalDamage = Math.floor(base * mult * finalCritMult);

  return {
    steps,
    finalBase: base,
    finalMult: mult,
    isCrit,
    finalCritMult,
    finalDamage,
  };
}

export function getDoraMultiplier(cardId?: string | null): number {
  if (!cardId) return 2.5;
  const rar = CARD_MAP[cardId]?.rarity;
  if (rar === 'mythic') return 4;
  if (rar === 'legendary') return 3;
  return 2.5;
}

export function rollDoraCardForStage(stageIdx: number): string {
  const allowed: Rarity[] =
    stageIdx <= 1
      ? ['common', 'uncommon', 'rare']
      : stageIdx <= 3
        ? ['uncommon', 'rare', 'epic']
        : stageIdx <= 5
          ? ['rare', 'epic', 'legendary']
          : ['epic', 'legendary', 'mythic'];
  const pool = STAGE2_CARDS.filter((c) => allowed.includes(c.rarity));
  const chosen = pool[Math.floor(Math.random() * pool.length)] ?? STAGE2_CARDS[0];
  return chosen.id;
}

export function rollCardFromPack(
  tier: PackTier,
  luckyLevel: number,
  venue: VenueKey = 'poker'
): string {
  const luckBoost = 1 + luckyLevel * 0.8;
  const weights: Record<Rarity, number> =
    tier === 'basic'
      ? {
          common: 56.5,
          uncommon: 27.5,
          rare: 11.3 * Math.pow(luckBoost, 0.45),
          epic: 3.5 * Math.pow(luckBoost, 0.65),
          legendary: 1.2 * Math.pow(luckBoost, 0.6),
          mythic: 0,
        }
      : tier === 'gold'
        ? {
            common: 14,
            uncommon: 26,
            rare: 34.5,
            epic: 19.0 * Math.pow(luckBoost, 0.45),
            legendary: 5.3 * Math.pow(luckBoost, 0.65),
            mythic: 1.15 * Math.pow(luckBoost, 0.52),
          }
        : {
            common: 0,
            uncommon: 6,
            rare: 26.5,
            epic: 44,
            legendary: 19.0 * Math.pow(luckBoost, 0.42),
            mythic: 4.5 * Math.pow(luckBoost, 0.65),
          };

  const entries = Object.entries(weights) as [Rarity, number][];
  const total = entries.reduce((sum, [, w]) => sum + w, 0);
  let r = Math.random() * total;
  let pickedRarity: Rarity = 'common';
  for (const [rar, w] of entries) {
    r -= w;
    if (r <= 0) {
      pickedRarity = rar;
      break;
    }
  }
  const cardSource =
    venue === 'mahjong' ? STAGE2_CARDS : venue === 'dice' ? STAGE3_CARDS : STAGE1_CARDS;
  const fallbackOrder: Rarity[] = [pickedRarity, 'epic', 'rare', 'uncommon', 'common'];
  let pool: typeof cardSource = [];
  for (const rKey of fallbackOrder) {
    pool = cardSource.filter((c) => c.rarity === rKey);
    if (pool.length > 0) break;
  }
  const chosen = pool[Math.floor(Math.random() * pool.length)] ?? cardSource[0];
  return chosen.id;
}

export function computePacksFromDamage(
  totalDamage: number,
  packTalentLv: number,
  bossStageIdx = 0
): { basic: number; gold: number; mythic: number } {
  const mult = 1 + packTalentLv * 0.25;
  if (totalDamage <= 0) return { basic: 1, gold: 0, mythic: 0 };

  // Smooth logarithmic curve with tight caps so late-game punches never flood packs
  const basicRaw = 1 + Math.max(0, Math.log10(Math.max(1, totalDamage / 600))) * 0.72;
  const basic = Math.max(1, Math.floor(basicRaw * mult));

  const gold =
    totalDamage >= 25_000
      ? Math.max(1, Math.floor((1 + Math.log10(totalDamage / 25_000) * 0.52) * mult))
      : 0;

  // Mythic God Packs only unlock from Boss Stage 6 (index >= 5) onwards!
  const mythic =
    bossStageIdx >= 5 && totalDamage >= 150_000_000
      ? Math.max(1, Math.floor((1 + Math.log10(totalDamage / 150_000_000) * 0.42) * mult))
      : 0;

  return {
    basic: Math.min(basic, 6),
    gold: Math.min(gold, 4),
    mythic: Math.min(mythic, 3),
  };
}
