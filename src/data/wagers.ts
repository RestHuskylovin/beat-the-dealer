import { WagerDef, WagerId } from '../types';

export const BOSS_WAGERS: WagerDef[] = [
  // Stage 5 (index 4): 黑桃护卫长 — 镀金卡包 + 丰厚卡尘
  {
    id: 's5_one_punch',
    bossStageIdx: 4,
    name: '一拳破门',
    conditionText: '本关仅限 1 拳机会',
    hpMult: 1,
    maxPunchesOverride: 1,
    rule: 'none',
    rewardGoldPacks: 2,
    rewardMythicPacks: 0,
    rewardDust: 120,
    accentColor: '#f59e0b',
  },
  {
    id: 's5_double_shield',
    bossStageIdx: 4,
    name: '重甲压制',
    conditionText: '本关护盾目标 ×2',
    hpMult: 2,
    rule: 'none',
    rewardGoldPacks: 2,
    rewardMythicPacks: 0,
    rewardDust: 150,
    accentColor: '#fb7185',
  },
  {
    id: 's5_ban_front',
    bossStageIdx: 4,
    name: '封锁前排',
    conditionText: '前排 #1~#3 格本关失效',
    hpMult: 1,
    rule: 'ban_front_row',
    rewardGoldPacks: 3,
    rewardMythicPacks: 0,
    rewardDust: 0,
    accentColor: '#38bdf8',
  },

  // Stage 6 (index 5): 暗夜庄家 — 提前爆出彩光神包
  {
    id: 's6_triple_shield',
    bossStageIdx: 5,
    name: '暗箱加码',
    conditionText: '本关护盾目标 ×3',
    hpMult: 3,
    rule: 'none',
    rewardGoldPacks: 0,
    rewardMythicPacks: 1,
    rewardDust: 200,
    accentColor: '#f472b6',
  },
  {
    id: 's6_one_punch',
    bossStageIdx: 5,
    name: '绝杀暗局',
    conditionText: '本关仅限 1 拳机会',
    hpMult: 1,
    maxPunchesOverride: 1,
    rule: 'none',
    rewardGoldPacks: 2,
    rewardMythicPacks: 1,
    rewardDust: 0,
    accentColor: '#fbbf24',
  },
  {
    id: 's6_ban_mythic',
    bossStageIdx: 5,
    name: '禁查彩卡',
    conditionText: '彩卡不触发，非彩卡伤害 ×3',
    hpMult: 1,
    rule: 'ban_mythic_3x',
    rewardGoldPacks: 1,
    rewardMythicPacks: 1,
    rewardDust: 0,
    accentColor: '#c084fc',
  },

  // Stage 7 (index 6): 霓虹大老板 — 双彩光神包 + 高额补给
  {
    id: 's7_all_in',
    bossStageIdx: 6,
    name: '豪赌梭哈',
    conditionText: '仅限 1 拳且护盾 ×2',
    hpMult: 2,
    maxPunchesOverride: 1,
    rule: 'none',
    rewardGoldPacks: 0,
    rewardMythicPacks: 2,
    rewardDust: 400,
    accentColor: '#fb7185',
  },
  {
    id: 's7_no_crit',
    bossStageIdx: 6,
    name: '禁暴之夜',
    conditionText: '本关暴击率锁定 0%',
    hpMult: 1,
    rule: 'no_crit',
    rewardGoldPacks: 2,
    rewardMythicPacks: 2,
    rewardDust: 0,
    accentColor: '#a855f7',
  },
  {
    id: 's7_max_five',
    bossStageIdx: 6,
    name: '精简席位',
    conditionText: '仅前 5 张上阵牌生效',
    hpMult: 1,
    rule: 'max_5_cards',
    rewardGoldPacks: 0,
    rewardMythicPacks: 2,
    rewardDust: 300,
    accentColor: '#34d399',
  },

  // Stage 8 (index 7): 街头卡包之神 — 终极神包狂欢 + 海量永久卡尘
  {
    id: 's8_god_shield',
    bossStageIdx: 7,
    name: '神罚重盾',
    conditionText: '本关护盾目标 ×5',
    hpMult: 5,
    rule: 'none',
    rewardGoldPacks: 0,
    rewardMythicPacks: 3,
    rewardDust: 1000,
    accentColor: '#f472b6',
  },
  {
    id: 's8_no_stickers',
    bossStageIdx: 7,
    name: '剥离贴纸',
    conditionText: '本关所有九宫格贴纸失效',
    hpMult: 1,
    rule: 'disable_stickers',
    rewardGoldPacks: 0,
    rewardMythicPacks: 3,
    rewardDust: 800,
    accentColor: '#38bdf8',
  },
  {
    id: 's8_one_strike_god',
    bossStageIdx: 7,
    name: '一击封神',
    conditionText: '仅限 1 拳且护盾 ×2',
    hpMult: 2,
    maxPunchesOverride: 1,
    rule: 'none',
    rewardGoldPacks: 0,
    rewardMythicPacks: 4,
    rewardDust: 1200,
    accentColor: '#fde047',
  },
];

export const WAGER_MAP: Record<WagerId, WagerDef> = Object.fromEntries(
  BOSS_WAGERS.map((w) => [w.id, w])
) as Record<WagerId, WagerDef>;

/** Roll 2 distinct wagers from the target boss's dedicated pool (Stage 5+ / index >= 4). */
export function rollWagerChoicesForStage(nextStageIdx: number): WagerId[] {
  if (nextStageIdx < 4) return [];
  const pool =
    nextStageIdx >= 8
      ? BOSS_WAGERS.filter((w) => w.bossStageIdx === 6 || w.bossStageIdx === 7).map((w) => w.id)
      : BOSS_WAGERS.filter((w) => w.bossStageIdx === nextStageIdx).map((w) => w.id);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 2);
}

/** Compute effective wager rewards (scales up slightly in Endless Stage 9+!) */
export function getEffectiveWagerRewards(wager: WagerDef, stageIdx: number): {
  gold: number;
  mythic: number;
  dust: number;
} {
  const endlessExtra = Math.max(0, stageIdx - 7);
  return {
    gold: wager.rewardGoldPacks,
    mythic: wager.rewardMythicPacks + (endlessExtra > 0 ? Math.min(3, endlessExtra) : 0),
    dust: wager.rewardDust + endlessExtra * 400,
  };
}

export function formatWagerRewardText(wager: WagerDef, stageIdx: number): string {
  const r = getEffectiveWagerRewards(wager, stageIdx);
  const parts: string[] = [];
  if (r.mythic > 0) parts.push(`+${r.mythic} 彩光神包`);
  if (r.gold > 0) parts.push(`+${r.gold} 镀金包`);
  if (r.dust > 0) parts.push(`+${r.dust} 卡尘`);
  return parts.join(' · ');
}
