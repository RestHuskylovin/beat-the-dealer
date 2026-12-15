import { STAGE1_CARDS } from './cards';
import { Suit } from '../types';

export interface DexMilestoneItem {
  id: string;
  title: string;
  icon: string;
  conditionText: string;
  rewardText: string;
  current: number;
  target: number;
  achieved: boolean;
}

export interface DexBonusSummary {
  flatBaseBonus: number;
  totalMultBonus: number;
  critChanceBonus: number;
  critMultBonus: number;
  startBasicPacks: number;
  startGoldPacks: number;
  extraLuckyLv: number;
  completedSuits: Suit[];
  milestones: DexMilestoneItem[];
  achievedCount: number;
}

const CORE_SUITS: Suit[] = ['spade', 'heart', 'diamond', 'club'];

export function computeDexBonuses(unlockedDex: string[]): DexBonusSummary {
  const dexSet = new Set(unlockedDex);
  const totalCards = STAGE1_CARDS.length;
  const unlockedCount = STAGE1_CARDS.filter((c) => dexSet.has(c.id)).length;

  const commonCards = STAGE1_CARDS.filter((c) => c.rarity === 'common');
  const commonUnlocked = commonCards.filter((c) => dexSet.has(c.id)).length;

  const legendaryCards = STAGE1_CARDS.filter((c) => c.rarity === 'legendary');
  const legendaryUnlocked = legendaryCards.filter((c) => dexSet.has(c.id)).length;

  const completedSuits: Suit[] = [];
  for (const suit of CORE_SUITS) {
    const suitCards = STAGE1_CARDS.filter((c) => c.suit === suit);
    if (suitCards.length > 0 && suitCards.every((c) => dexSet.has(c.id))) {
      completedSuits.push(suit);
    }
  }

  let flatBaseBonus = 0;
  let totalMultBonus = 1;
  let critChanceBonus = 0;
  let critMultBonus = 0;
  let startBasicPacks = 0;
  let startGoldPacks = 0;
  let extraLuckyLv = 0;

  const mCommon = commonUnlocked >= commonCards.length;
  const m8 = unlockedCount >= 8;
  const m16 = unlockedCount >= 16;
  const m24 = unlockedCount >= 24;
  const mGold4 = legendaryUnlocked >= 4;
  const m32 = unlockedCount >= 32;
  const mAll = unlockedCount >= totalCards;

  if (mCommon) flatBaseBonus += 350;
  if (m8) totalMultBonus *= 1.15;
  if (m16) startBasicPacks += 2;
  if (m24) critChanceBonus += 0.1;
  if (mGold4) startGoldPacks += 1;
  if (m32) {
    totalMultBonus *= 1.5;
    critMultBonus += 1.0;
  }
  if (mAll) {
    totalMultBonus *= 2.5;
    extraLuckyLv += 1;
  }
  if (completedSuits.length > 0) {
    totalMultBonus *= Math.pow(1.25, completedSuits.length);
  }

  const milestones: DexMilestoneItem[] = [
    {
      id: 'dex_common_set',
      title: '草根起家',
      icon: '🃏',
      conditionText: `集齐全部 ${commonCards.length} 张白卡`,
      rewardText: '每次出拳永久基础蓄力 +350',
      current: commonUnlocked,
      target: commonCards.length,
      achieved: mCommon,
    },
    {
      id: 'dex_8',
      title: '初窥门径',
      icon: '📖',
      conditionText: '累计解锁 8 张不同卡牌',
      rewardText: '全卡最终倍率永久 ×1.15',
      current: Math.min(unlockedCount, 8),
      target: 8,
      achieved: m8,
    },
    {
      id: 'dex_16',
      title: '街头老手',
      icon: '📦',
      conditionText: '累计解锁 16 张不同卡牌',
      rewardText: '每轮开局额外赠送 +2 街头纸包',
      current: Math.min(unlockedCount, 16),
      target: 16,
      achieved: m16,
    },
    {
      id: 'dex_24',
      title: '牌桌收藏家',
      icon: '🎯',
      conditionText: '累计解锁 24 张不同卡牌',
      rewardText: '永久基础暴击率 +10%',
      current: Math.min(unlockedCount, 24),
      target: 24,
      achieved: m24,
    },
    {
      id: 'dex_gold_4',
      title: '黄金圣殿',
      icon: '✨',
      conditionText: '累计解锁 4 张不同金卡',
      rewardText: '每轮开局额外赠送 +1 镀金卡包',
      current: Math.min(legendaryUnlocked, 4),
      target: 4,
      achieved: mGold4,
    },
    {
      id: 'dex_suits',
      title: '花色制霸',
      icon: '♠️',
      conditionText: '集齐任意完整花色（♠/♥/♦/♣）',
      rewardText: '每集齐 1 个花色，最终倍率永久 ×1.25',
      current: completedSuits.length,
      target: 4,
      achieved: completedSuits.length > 0,
    },
    {
      id: 'dex_32',
      title: '传奇图鉴师',
      icon: '🔥',
      conditionText: '累计解锁 32 张不同卡牌',
      rewardText: '最终倍率永久 ×1.50，爆伤 +1.0×',
      current: Math.min(unlockedCount, 32),
      target: 32,
      achieved: m32,
    },
    {
      id: 'dex_all',
      title: '全图鉴大满贯',
      icon: '👑',
      conditionText: `集齐全部 ${totalCards} 张卡牌`,
      rewardText: '最终倍率永久 ×2.50，抽卡幸运额外 +1 级',
      current: unlockedCount,
      target: totalCards,
      achieved: mAll,
    },
  ];

  const achievedCount = milestones.filter((m) => m.achieved).length;

  return {
    flatBaseBonus,
    totalMultBonus,
    critChanceBonus,
    critMultBonus,
    startBasicPacks,
    startGoldPacks,
    extraLuckyLv,
    completedSuits,
    milestones,
    achievedCount,
  };
}

export function getSuitDexProgress(unlockedDex: string[]): { suit: Suit; unlocked: number; total: number }[] {
  const dexSet = new Set(unlockedDex);
  return CORE_SUITS.map((suit) => {
    const cards = STAGE1_CARDS.filter((c) => c.suit === suit);
    return {
      suit,
      unlocked: cards.filter((c) => dexSet.has(c.id)).length,
      total: cards.length,
    };
  });
}
