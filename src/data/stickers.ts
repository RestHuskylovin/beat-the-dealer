import { StickerDef, StickerId, VenueKey } from '../types';
import { MAHJONG_STICKERS } from './mahjong';
import { DICE_STICKERS } from './dice';

export const BOARD_STICKERS: StickerDef[] = [
  {
    id: 'double_cast',
    name: '双响格',
    badge: '×2',
    shortTag: '双响',
    color: '#fbbf24',
    desc: '当此格的{k:非引擎/非吉祥物牌}第一次触发时，会额外触发 {m:1 次}',
    flavor: '老千在桌底装了弹簧，一张牌拍出两声响。',
  },
  {
    id: 'mult_boost',
    name: '倍增格',
    badge: '×2M',
    shortTag: '倍增',
    color: '#fb7185',
    desc: '此格卡牌每次触发后，总倍率额外 {m:×2}',
    flavor: '滚烫的红绒贴纸，每次亮灯都把赌注翻倍。',
  },
  {
    id: 'spotlight_crit',
    name: '聚光灯格',
    badge: '暴',
    shortTag: '聚光',
    color: '#c084fc',
    desc: '此格卡牌每次触发后，{c:暴击率 +25%}、{c:暴击倍率 +1.5}',
    flavor: '顶灯正对这一格，出手自带全场特写。',
  },
  {
    id: 'wild_suit',
    name: '百搭老千格',
    badge: 'W',
    shortTag: '百搭',
    color: '#22d3ee',
    desc: '计算{k:牌型羁绊}时，此格卡牌同时视为所有 {k:4 种花色}',
    flavor: '只要荷官没看清，它想是什么花色就是什么花色。',
  },
  {
    id: 'siphon_right',
    name: '传导格',
    badge: '→',
    shortTag: '传导',
    color: '#34d399',
    desc: '当此格的卡牌第一次触发时，立即点亮{k:右侧相邻} 1 张{k:非引擎/非吉祥物牌}',
    flavor: '桌布底下埋了铜线，左边一点亮，右边跟着炸。',
  },
  {
    id: 'charge_base',
    name: '充能格',
    badge: '充',
    shortTag: '充能',
    color: '#38bdf8',
    desc: '此格卡牌每次触发后，{b:基础蓄力 ×1.5}',
    flavor: '给底分装上增压阀，不怕倍率高了没底子。',
  },
];

export const ALL_STICKERS: StickerDef[] = [...BOARD_STICKERS, ...MAHJONG_STICKERS, ...DICE_STICKERS];

export const STICKER_MAP: Record<StickerId, StickerDef> = Object.fromEntries(
  ALL_STICKERS.map((s) => [s.id, s])
) as Record<StickerId, StickerDef>;

/** Stages (0-based cleared stage index) that award a 3-pick board sticker: Stages 1, 3, 5, 7 */
export const STICKER_REWARD_STAGES = new Set<number>([0, 2, 4, 6]);

export function rollStickerChoices(count = 3, venue: VenueKey = 'poker'): StickerId[] {
  const source =
    venue === 'mahjong' ? MAHJONG_STICKERS : venue === 'dice' ? DICE_STICKERS : BOARD_STICKERS;
  const pool = source.map((s) => s.id);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length));
}
