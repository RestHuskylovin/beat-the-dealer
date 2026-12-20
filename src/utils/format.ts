export function formatNumber(num: number): string {
  if (!Number.isFinite(num)) return '∞';
  const sign = num < 0 ? '-' : '';
  const abs = Math.abs(num);
  if (abs < 1000) return sign + Math.floor(abs).toString();
  if (abs < 1_000_000) return sign + (abs / 1000).toFixed(abs < 10_000 ? 2 : 1) + 'K';
  if (abs < 1_000_000_000) return sign + (abs / 1_000_000).toFixed(abs < 10_000_000 ? 2 : 1) + 'M';
  if (abs < 1_000_000_000_000) return sign + (abs / 1_000_000_000).toFixed(abs < 10_000_000_000 ? 2 : 1) + 'B';
  if (abs < 1e15) return sign + (abs / 1e12).toFixed(abs < 1e13 ? 2 : 1) + 'T';
  return sign + abs.toExponential(2).replace('+', '');
}

/**
 * Dual-track Overdrive Tier (0..4):
 * Combines absolute damage milestones AND relative ratio vs current Boss HP,
 * so early bosses still ignite while late-game T/e15+ hits reach rainbow nuclear!
 */
export function computeOverdriveTier(damage: number, bossGoal: number): 0 | 1 | 2 | 3 | 4 {
  if (!Number.isFinite(damage) || damage <= 0) return 0;
  const absTier: 0 | 1 | 2 | 3 | 4 =
    damage >= 1e12
      ? 4
      : damage >= 1e9
        ? 3
        : damage >= 1e6
          ? 2
          : damage >= 10_000
            ? 1
            : 0;

  const ratio = bossGoal > 0 ? damage / bossGoal : 0;
  const relTier: 0 | 1 | 2 | 3 | 4 =
    ratio >= 25
      ? 4
      : ratio >= 8
        ? 3
        : ratio >= 2.2
          ? 2
          : ratio >= 0.85
            ? 1
            : 0;

  return Math.max(absTier, relTier) as 0 | 1 | 2 | 3 | 4;
}

export const RARITY_META = {
  common: { label: '白', name: '普通', color: '#cbd5e1', bg: 'rgba(148,163,184,0.14)', dust: 2 },
  uncommon: { label: '绿', name: '优秀', color: '#4ade80', bg: 'rgba(74,222,128,0.14)', dust: 6 },
  rare: { label: '蓝', name: '稀有', color: '#38bdf8', bg: 'rgba(56,189,248,0.16)', dust: 18 },
  epic: { label: '紫', name: '史诗', color: '#c084fc', bg: 'rgba(192,132,252,0.18)', dust: 50 },
  legendary: { label: '金', name: '传说', color: '#fbbf24', bg: 'rgba(251,191,36,0.20)', dust: 160 },
  mythic: { label: '彩', name: '神话彩卡', color: '#f472b6', bg: 'rgba(244,114,182,0.22)', dust: 500 },
} as const;

export const SUIT_META = {
  spade: { icon: '♠', name: '黑桃', color: '#e2e8f0' },
  heart: { icon: '♥', name: '红桃', color: '#fb7185' },
  diamond: { icon: '♦', name: '方块', color: '#38bdf8' },
  club: { icon: '♣', name: '梅花', color: '#4ade80' },
  joker: { icon: '🃏', name: '王牌', color: '#fbbf24' },
} as const;
