import { STAGE1_CARDS } from './cards';
import { STAGE2_CARDS } from './mahjong';
import { STAGE3_CARDS } from './dice';
import { MahjongSuit, Suit, VenueKey } from '../types';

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
  completedSuits: string[];
  milestones: DexMilestoneItem[];
  achievedCount: number;
}

export interface SuitDexProgressItem {
  key: string;
  label: string;
  icon: string;
  color: string;
  unlocked: number;
  total: number;
}

const CORE_SUITS: Suit[] = ['spade', 'heart', 'diamond', 'club'];
const CORE_MJ_SUITS: { key: MahjongSuit; label: string; icon: string; color: string }[] = [
  { key: 'wan', label: '万子', icon: '万', color: '#fb7185' },
  { key: 'tiao', label: '条子', icon: '条', color: '#4ade80' },
  { key: 'tong', label: '筒子', icon: '筒', color: '#38bdf8' },
  { key: 'zi', label: '字牌', icon: '字', color: '#fbbf24' },
];

const POKER_SUIT_DISPLAY: Record<Suit, { label: string; icon: string; color: string }> = {
  spade: { label: '黑桃', icon: '♠', color: '#e2e8f0' },
  heart: { label: '红桃', icon: '♥', color: '#fb7185' },
  diamond: { label: '方块', icon: '♦', color: '#38bdf8' },
  club: { label: '梅花', icon: '♣', color: '#4ade80' },
  joker: { label: '王牌', icon: '★', color: '#fbbf24' },
};

export function computeDexBonuses(
  unlockedDex: string[],
  venue: VenueKey = 'poker'
): DexBonusSummary {
  const dexSet = new Set(unlockedDex);
  const isMahjong = venue === 'mahjong';
  const isDice = venue === 'dice';
  const cards = isMahjong ? STAGE2_CARDS : isDice ? STAGE3_CARDS : STAGE1_CARDS;
  const totalCards = cards.length;
  const unlockedCount = cards.filter((c) => dexSet.has(c.id)).length;

  const commonCards = cards.filter((c) => c.rarity === 'common');
  const commonUnlocked = commonCards.filter((c) => dexSet.has(c.id)).length;

  const legendaryCards = cards.filter((c) => c.rarity === 'legendary');
  const legendaryUnlocked = legendaryCards.filter((c) => dexSet.has(c.id)).length;

  const completedSuits: string[] = [];
  if (isMahjong) {
    for (const ms of CORE_MJ_SUITS) {
      const suitCards = cards.filter((c) => c.mjSuit === ms.key);
      if (suitCards.length > 0 && suitCards.every((c) => dexSet.has(c.id))) {
        completedSuits.push(ms.key);
      }
    }
  } else {
    for (const suit of CORE_SUITS) {
      const suitCards = cards.filter((c) => c.suit === suit);
      if (suitCards.length > 0 && suitCards.every((c) => dexSet.has(c.id))) {
        completedSuits.push(suit);
      }
    }
  }

  let flatBaseBonus = 0;
  let totalMultBonus = 1;
  let critChanceBonus = 0;
  let critMultBonus = 0;
  let startBasicPacks = 0;
  let startGoldPacks = 0;
  let extraLuckyLv = 0;

  const t1 = isMahjong ? 10 : 8;
  const t2 = isMahjong ? 18 : 16;
  const t3 = isMahjong ? 28 : 24;
  const t4 = isMahjong ? 36 : 32;

  const mCommon = commonUnlocked >= commonCards.length;
  const m1 = unlockedCount >= t1;
  const m2 = unlockedCount >= t2;
  const m3 = unlockedCount >= t3;
  const mGold4 = legendaryUnlocked >= 4;
  const m4 = unlockedCount >= t4;
  const mAll = unlockedCount >= totalCards;

  if (mCommon) flatBaseBonus += 350;
  if (m1) totalMultBonus *= 1.15;
  if (m2) startBasicPacks += 2;
  if (m3) critChanceBonus += 0.1;
  if (mGold4) startGoldPacks += 1;
  if (m4) {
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

  const cardNoun = isMahjong ? '麻将牌' : '卡牌';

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
      conditionText: `累计解锁 ${t1} 张不同${cardNoun}`,
      rewardText: '全卡最终倍率永久 ×1.15',
      current: Math.min(unlockedCount, t1),
      target: t1,
      achieved: m1,
    },
    {
      id: 'dex_16',
      title: isMahjong ? '雀馆老手' : '街头老手',
      icon: '📦',
      conditionText: `累计解锁 ${t2} 张不同${cardNoun}`,
      rewardText: '每轮开局额外赠送 +2 街头纸包',
      current: Math.min(unlockedCount, t2),
      target: t2,
      achieved: m2,
    },
    {
      id: 'dex_24',
      title: '牌桌收藏家',
      icon: '🎯',
      conditionText: `累计解锁 ${t3} 张不同${cardNoun}`,
      rewardText: '永久基础暴击率 +10%',
      current: Math.min(unlockedCount, t3),
      target: t3,
      achieved: m3,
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
      title: isMahjong ? '四门制霸' : '花色制霸',
      icon: isMahjong ? '🀄' : '♠️',
      conditionText: isMahjong
        ? '集齐任意完整牌门（万/条/筒/字）'
        : '集齐任意完整花色（♠/♥/♦/♣）',
      rewardText: isMahjong
        ? '每集齐 1 个牌门，最终倍率永久 ×1.25'
        : '每集齐 1 个花色，最终倍率永久 ×1.25',
      current: completedSuits.length,
      target: 4,
      achieved: completedSuits.length > 0,
    },
    {
      id: 'dex_32',
      title: isMahjong ? '传奇雀师' : '传奇图鉴师',
      icon: '🔥',
      conditionText: `累计解锁 ${t4} 张不同${cardNoun}`,
      rewardText: '最终倍率永久 ×1.50，爆伤 +1.0×',
      current: Math.min(unlockedCount, t4),
      target: t4,
      achieved: m4,
    },
    {
      id: 'dex_all',
      title: '全图鉴大满贯',
      icon: '👑',
      conditionText: `集齐全部 ${totalCards} 张${cardNoun}`,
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

export function getSuitDexProgress(
  unlockedDex: string[],
  venue: VenueKey = 'poker'
): SuitDexProgressItem[] {
  const dexSet = new Set(unlockedDex);
  if (venue === 'mahjong') {
    return CORE_MJ_SUITS.map((ms) => {
      const cards = STAGE2_CARDS.filter((c) => c.mjSuit === ms.key);
      return {
        key: ms.key,
        label: ms.label,
        icon: ms.icon,
        color: ms.color,
        unlocked: cards.filter((c) => dexSet.has(c.id)).length,
        total: cards.length,
      };
    });
  }
  return CORE_SUITS.map((suit) => {
    const cards = STAGE1_CARDS.filter((c) => c.suit === suit);
    const meta = POKER_SUIT_DISPLAY[suit];
    return {
      key: suit,
      label: meta.label,
      icon: meta.icon,
      color: meta.color,
      unlocked: cards.filter((c) => dexSet.has(c.id)).length,
      total: cards.length,
    };
  });
}
