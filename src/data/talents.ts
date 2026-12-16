import { TalentDef } from '../types';

export const TALENTS: TalentDef[] = [
  {
    id: 'extra_punches',
    name: '耐力加拳',
    desc: '每位发牌员的限定出拳次数每级 +1（基础 3 拳 → 最高 6 拳）',
    maxLevel: 3,
    baseCost: 45,
    costScale: 3.4,
    icon: '🥊',
  },
  {
    id: 'unlock_slots',
    name: '扩展九宫格卡槽',
    desc: '初始 3 格 → 依次解锁至 5 格 → 7 格 → 完整 9 格棋盘',
    maxLevel: 3,
    baseCost: 60,
    costScale: 5.0,
    icon: '🧩',
  },
  {
    id: 'punch_echo',
    name: '连环重拳回响',
    desc: '每次出拳额外随机点亮 1 张不同的已上阵卡牌再结算一次（最高 +4 张，同卡不重复）',
    maxLevel: 4,
    baseCost: 70,
    costScale: 3.2,
    icon: '👊',
  },
  {
    id: 'lucky_pull',
    name: '幸运抽卡之手',
    desc: '大幅提高高阶卡（紫/金/彩卡）出率，每级翻倍极品权重',
    maxLevel: 5,
    baseCost: 80,
    costScale: 3.2,
    icon: '🍀',
  },
  {
    id: 'global_atk',
    name: '全卡重拳增幅',
    desc: '最终一拳的总倍率每级 ×1.55（乘法叠加）',
    maxLevel: 8,
    baseCost: 40,
    costScale: 2.5,
    icon: '🔥',
  },
  {
    id: 'pack_multiplier',
    name: '重拳掉包加成',
    desc: '每拳结算爆出的卡包数量每级 +25%',
    maxLevel: 5,
    baseCost: 90,
    costScale: 3.0,
    icon: '🎁',
  },
  {
    id: 'crit_mastery',
    name: '会心一击精通',
    desc: '每拳基础暴击率 +10%，暴击倍率 +0.6×',
    maxLevel: 5,
    baseCost: 65,
    costScale: 2.8,
    icon: '💥',
  },
];

export function getTalentCost(t: TalentDef, currentLevel: number): number {
  return Math.floor(t.baseCost * Math.pow(t.costScale, currentLevel));
}

export function getUnlockedSlotIndices(unlockLevel: number): number[] {
  if (unlockLevel <= 0) return [3, 4, 5]; // middle row (3)
  if (unlockLevel === 1) return [1, 3, 4, 5, 7]; // plus shape (5)
  if (unlockLevel === 2) return [0, 1, 2, 3, 4, 5, 7]; // 7 slots
  return [0, 1, 2, 3, 4, 5, 6, 7, 8]; // full 9 slots
}
