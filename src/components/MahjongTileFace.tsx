import React from 'react';
import { CardDef } from '../types';

interface MahjongTileFaceProps {
  def: CardDef;
  size?: 'sm' | 'md' | 'lg';
}

/** Single crisp circle (筒子) with clear separation and classic ring + inner flower pip */
const PixelPin: React.FC<{ cx: number; cy: number; r?: number; ring: string; core: string }> = ({
  cx,
  cy,
  r = 3.2,
  ring,
  core,
}) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={ring} />
    <circle cx={cx} cy={cy} r={r * 0.56} fill="#fefce8" />
    <circle cx={cx} cy={cy} r={r * 0.28} fill={core} />
  </g>
);

/**
 * Authentic Chinese Mahjong Bamboo Stick (条子):
 * Pure jade green (#15803d) with wavy segmented contour (flared ends, pinched joints)
 * and a crisp WHITE vertical hollow center core!
 */
const WavyBamboo: React.FC<{ cx: number; cy: number; scale?: number }> = ({
  cx,
  cy,
  scale = 1,
}) => (
  <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
    {/* Outer wavy dark-green silhouette: top cap -> upper bulge -> waist -> lower bulge -> bottom cap */}
    <path
      d="M -2.2 -5.4 Q 0 -6.2 2.2 -5.4 L 2.3 -3.5 Q 1.3 -2.2 2.1 -0.6 Q 1.1 0 2.1 0.6 Q 1.3 2.2 2.3 3.5 L 2.2 5.4 Q 0 6.2 -2.2 5.4 L -2.3 3.5 Q -1.3 2.2 -2.1 0.6 Q -1.1 0 -2.1 -0.6 Q -1.3 -2.2 -2.3 -3.5 Z"
      fill="#065f46"
    />
    {/* Vibrant jade-green inner wavy body */}
    <path
      d="M -1.6 -4.8 Q 0 -5.4 1.6 -4.8 L 1.7 -3.3 Q 0.9 -2.1 1.5 -0.5 Q 0.7 0 1.5 0.5 Q 0.9 2.1 1.7 3.3 L 1.6 4.8 Q 0 5.4 -1.6 4.8 L -1.7 3.3 Q -0.9 2.1 -1.5 0.5 Q -0.7 0 -1.5 -0.5 Q -0.9 -2.1 -1.7 -3.3 Z"
      fill="#16a34a"
    />
    {/* Signature WHITE vertical center core split into upper & lower bamboo segments */}
    <rect x="-0.55" y="-4.1" width="1.1" height="3.3" rx="0.5" fill="#ffffff" />
    <rect x="-0.55" y="0.8" width="1.1" height="3.3" rx="0.5" fill="#ffffff" />
    {/* Crisp horizontal white joint ring in the middle */}
    <rect x="-1.4" y="-0.35" width="2.8" height="0.7" rx="0.3" fill="#dcfce7" />
  </g>
);

const WAN_NUMERAL: Record<string, string> = {
  mj_wan_1: '一',
  mj_wan_2: '二',
  mj_wan_4: '四',
  mj_wan_5: '五',
  mj_wan_6: '六',
  mj_wan_9: '九',
};

/**
 * Pure Authentic Chinese Mahjong Tile Artwork — strictly centered, ZERO corner text!
 */
const MahjongArtwork: React.FC<{ def: CardDef }> = ({ def }) => {
  // ==================== 万子 (Top black Chinese numeral + Bottom crimson 繁體「萬」) ====================
  if (WAN_NUMERAL[def.id]) {
    return (
      <div className="mj-wan-stack">
        <span className="mj-wan-num">{WAN_NUMERAL[def.id]}</span>
        <span className="mj-wan-char">萬</span>
      </div>
    );
  }

  switch (def.id) {
    // ==================== 条子 (All authentic green wavy bamboo sticks with white center!) ====================
    case 'mj_tiao_1':
      // 幺鸡 (1 Sou — classic emerald bird)
      return (
        <svg viewBox="0 0 24 30" className="mj-tile-svg" shapeRendering="crispEdges">
          <rect x="10" y="3" width="4" height="2" fill="#dc2626" />
          <rect x="9" y="5" width="6" height="4" fill="#15803d" />
          <rect x="15" y="6" width="3" height="2" fill="#f59e0b" />
          <rect x="12" y="6" width="1.5" height="1.5" fill="#0f172a" />
          <rect x="8" y="9" width="7" height="7" fill="#16a34a" />
          <rect x="10" y="10" width="5" height="5" fill="#dc2626" />
          <rect x="6" y="11" width="3" height="5" fill="#0284c7" />
          <rect x="5" y="16" width="4" height="5" fill="#15803d" />
          <rect x="10" y="16" width="4" height="6" fill="#0284c7" />
          <rect x="15" y="16" width="4" height="5" fill="#dc2626" />
          <rect x="9" y="22" width="2" height="4" fill="#d97706" />
          <rect x="13" y="22" width="2" height="4" fill="#d97706" />
          <rect x="7" y="25" width="5" height="1.5" fill="#d97706" />
          <rect x="12" y="25" width="5" height="1.5" fill="#d97706" />
        </svg>
      );

    case 'mj_tiao_2':
      // 二条: 2 vertical green wavy bamboos stacked top & bottom
      return (
        <svg viewBox="0 0 24 30" className="mj-tile-svg">
          <WavyBamboo cx={12} cy={8.2} scale={1.05} />
          <WavyBamboo cx={12} cy={21.8} scale={1.05} />
        </svg>
      );

    case 'mj_tiao_4':
      // 四条: 2×2 four green wavy bamboos
      return (
        <svg viewBox="0 0 24 30" className="mj-tile-svg">
          <WavyBamboo cx={7.6} cy={8.2} scale={0.98} />
          <WavyBamboo cx={16.4} cy={8.2} scale={0.98} />
          <WavyBamboo cx={7.6} cy={21.8} scale={0.98} />
          <WavyBamboo cx={16.4} cy={21.8} scale={0.98} />
        </svg>
      );

    case 'mj_tiao_5':
      // 五条: 4 corners + 1 center, ALL authentic green wavy bamboos with white cores
      return (
        <svg viewBox="0 0 24 30" className="mj-tile-svg">
          <WavyBamboo cx={6.2} cy={8.2} scale={0.9} />
          <WavyBamboo cx={17.8} cy={8.2} scale={0.9} />
          <WavyBamboo cx={12} cy={15} scale={0.9} />
          <WavyBamboo cx={6.2} cy={21.8} scale={0.9} />
          <WavyBamboo cx={17.8} cy={21.8} scale={0.9} />
        </svg>
      );

    case 'mj_tiao_7':
      // 七条: 1 top-center + 2 rows × 3 green wavy bamboos (classic 7-Sou layout!)
      return (
        <svg viewBox="0 0 26 32" className="mj-tile-svg">
          <WavyBamboo cx={13} cy={5.8} scale={0.76} />
          <WavyBamboo cx={6.2} cy={15.8} scale={0.76} />
          <WavyBamboo cx={13} cy={15.8} scale={0.76} />
          <WavyBamboo cx={19.8} cy={15.8} scale={0.76} />
          <WavyBamboo cx={6.2} cy={25.8} scale={0.76} />
          <WavyBamboo cx={13} cy={25.8} scale={0.76} />
          <WavyBamboo cx={19.8} cy={25.8} scale={0.76} />
        </svg>
      );

    case 'mj_tiao_9':
      // 九条: 3×3 nine crisp green wavy bamboos
      return (
        <svg viewBox="0 0 26 32" className="mj-tile-svg">
          {[5.8, 16, 26.2].map((cy) =>
            [6.2, 13, 19.8].map((cx) => (
              <WavyBamboo key={`${cx}-${cy}`} cx={cx} cy={cy} scale={0.74} />
            ))
          )}
        </svg>
      );

    // ==================== 筒子 (Crisp separated coin rings — NEVER touching!) ====================
    case 'mj_tong_1':
      // 一筒 (Big Flower Pin — classic large ornate circle!)
      return (
        <svg viewBox="0 0 26 32" className="mj-tile-svg">
          <circle cx="13" cy="16" r="9.4" fill="#15803d" />
          <circle cx="13" cy="16" r="7.4" fill="#fefce8" />
          <circle cx="13" cy="16" r="6.2" fill="none" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="2.2 1.4" />
          <circle cx="13" cy="16" r="3.8" fill="#dc2626" />
          <circle cx="13" cy="16" r="1.5" fill="#fefce8" />
        </svg>
      );

    case 'mj_tong_3':
      // 三筒: Diagonal top-left (blue), center (red), bottom-right (green), clearly separated
      return (
        <svg viewBox="0 0 26 32" className="mj-tile-svg">
          <PixelPin cx={6} cy={6} r={3.2} ring="#0284c7" core="#0284c7" />
          <PixelPin cx={13} cy={16} r={3.2} ring="#dc2626" core="#dc2626" />
          <PixelPin cx={20} cy={26} r={3.2} ring="#15803d" core="#15803d" />
        </svg>
      );

    case 'mj_tong_4':
      // 四筒: 2×2 four separated pins
      return (
        <svg viewBox="0 0 26 32" className="mj-tile-svg">
          <PixelPin cx={7.2} cy={8.5} r={3.4} ring="#0284c7" core="#0284c7" />
          <PixelPin cx={18.8} cy={8.5} r={3.4} ring="#15803d" core="#15803d" />
          <PixelPin cx={7.2} cy={23.5} r={3.4} ring="#15803d" core="#15803d" />
          <PixelPin cx={18.8} cy={23.5} r={3.4} ring="#0284c7" core="#0284c7" />
        </svg>
      );

    case 'mj_tong_5':
      // 五筒: 4 corners + 1 crimson center
      return (
        <svg viewBox="0 0 26 32" className="mj-tile-svg">
          <PixelPin cx={6.5} cy={7} r={3.1} ring="#0284c7" core="#0284c7" />
          <PixelPin cx={19.5} cy={7} r={3.1} ring="#15803d" core="#15803d" />
          <PixelPin cx={13} cy={16} r={3.1} ring="#dc2626" core="#dc2626" />
          <PixelPin cx={6.5} cy={25} r={3.1} ring="#15803d" core="#15803d" />
          <PixelPin cx={19.5} cy={25} r={3.1} ring="#0284c7" core="#0284c7" />
        </svg>
      );

    case 'mj_tong_7':
      // 七筒: 3 slanted green on top + 2×2 crimson on bottom (authentic 7-Pin layout!)
      return (
        <svg viewBox="0 0 26 32" className="mj-tile-svg">
          <PixelPin cx={6} cy={5.5} r={2.5} ring="#15803d" core="#15803d" />
          <PixelPin cx={13} cy={8.5} r={2.5} ring="#15803d" core="#15803d" />
          <PixelPin cx={20} cy={11.5} r={2.5} ring="#15803d" core="#15803d" />
          <PixelPin cx={8} cy={19.5} r={2.7} ring="#dc2626" core="#dc2626" />
          <PixelPin cx={18} cy={19.5} r={2.7} ring="#dc2626" core="#dc2626" />
          <PixelPin cx={8} cy={26.5} r={2.7} ring="#dc2626" core="#dc2626" />
          <PixelPin cx={18} cy={26.5} r={2.7} ring="#dc2626" core="#dc2626" />
        </svg>
      );

    case 'mj_tong_9':
      // 九筒: 3×3 grid — top blue, middle crimson, bottom green
      return (
        <svg viewBox="0 0 26 32" className="mj-tile-svg">
          {[5.5, 13, 20.5].map((cx) => (
            <g key={cx}>
              <PixelPin cx={cx} cy={6.5} r={2.6} ring="#0284c7" core="#0284c7" />
              <PixelPin cx={cx} cy={16} r={2.6} ring="#dc2626" core="#dc2626" />
              <PixelPin cx={cx} cy={25.5} r={2.6} ring="#15803d" core="#15803d" />
            </g>
          ))}
        </svg>
      );

    // ==================== 风牌 & 三元牌 (Purple Epic Honor Tiles) ====================
    case 'mj_east':
      return <span className="mj-honor-char" style={{ color: '#18181b' }}>東</span>;
    case 'mj_south':
      return <span className="mj-honor-char" style={{ color: '#18181b' }}>南</span>;
    case 'mj_west':
      return <span className="mj-honor-char" style={{ color: '#18181b' }}>西</span>;
    case 'mj_north':
      return <span className="mj-honor-char" style={{ color: '#18181b' }}>北</span>;
    case 'mj_zhong':
      return <span className="mj-honor-char" style={{ color: '#dc2626' }}>中</span>;
    case 'mj_fa':
      return <span className="mj-honor-char" style={{ color: '#15803d' }}>發</span>;
    case 'mj_bai':
      return (
        <svg viewBox="0 0 24 30" className="mj-tile-svg" shapeRendering="crispEdges">
          <rect x="4" y="4" width="16" height="22" fill="none" stroke="#1d4ed8" strokeWidth="2.4" />
          <rect x="7" y="7" width="10" height="16" fill="none" stroke="#3b82f6" strokeWidth="1.2" />
          <rect x="4" y="4" width="3" height="3" fill="#1d4ed8" />
          <rect x="17" y="4" width="3" height="3" fill="#1d4ed8" />
          <rect x="4" y="23" width="3" height="3" fill="#1d4ed8" />
          <rect x="17" y="23" width="3" height="3" fill="#1d4ed8" />
        </svg>
      );

    default:
      return <span className="mj-honor-char" style={{ color: '#18181b' }}>{def.symbol}</span>;
  }
};

/**
 * Pure authentic Chinese Mahjong tile face — ivory tile body, ZERO corner text, centered artwork only!
 */
export const MahjongTileFace: React.FC<MahjongTileFaceProps> = ({ def, size = 'md' }) => {
  return (
    <div className={`poker-face-root poker-face-${size} mj-tile-face`}>
      <div className="mj-tile-inner">
        <MahjongArtwork def={def} />
      </div>
    </div>
  );
};
