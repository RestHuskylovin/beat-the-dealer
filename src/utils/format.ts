export function formatNumber(num: number): string {
  if (!Number.isFinite(num)) return '∞';
  if (num < 1000) return Math.floor(num).toString();
  if (num < 1_000_000) return (num / 1000).toFixed(num < 10_000 ? 2 : 1) + 'K';
  if (num < 1_000_000_000) return (num / 1_000_000).toFixed(2) + 'M';
  if (num < 1_000_000_000_000) return (num / 1_000_000_000).toFixed(2) + 'B';
  if (num < 1e16) return (num / 1e12).toFixed(num < 1e14 ? 2 : 0) + 'T';
  return num.toExponential(2).replace('+', '');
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
