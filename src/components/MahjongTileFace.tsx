import React from 'react';
import { CardDef } from '../types';

interface MahjongTileFaceProps {
  def: CardDef;
  size?: 'sm' | 'md' | 'lg';
}

/** Single crisp pixel circle (筒子) with clear separation and classic ring + inner flower pip */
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
    <circle cx={cx} cy={cy} r={r * 0.3} fill={core} />
  </g>
);

/** Single crisp pixel bamboo stick (条子) with dark outline, green/red shaft, and middle joint */
const PixelBamboo: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  color?: string;
}> = ({ x, y, w = 4, h = 11, color = '#15803d' }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="1" fill="#0f172a" />
    <rect x={x + 0.7} y={y + 0.7} width={w - 1.4} height={h - 1.4} fill={color} />
    {/* Top, middle, bottom bamboo node highlights */}
    <rect x={x + 0.7} y={y + 1} width={w - 1.4} height={1.2} fill="#dcfce7" opacity="0.7" />
    <rect x={x + 0.5} y={y + h / 2 - 0.6} width={w - 1} height={1.3} fill="#fefce8" />
    <rect x={x + 0.7} y={y + h - 2.2} width={w - 1.4} height={1.2} fill="#dcfce7" opacity="0.6" />
  </g>
);

/**
 * Authentic Chinese Mahjong Tile Artwork — strictly centered, ZERO corner clutter!
 */
const MahjongArtwork: React.FC<{ def: CardDef }> = ({ def }) => {
  switch (def.id) {
    // ==================== 万子 (Top black numeral + Bottom crimson 繁體「萬」) ====================
    case 'mj_wan_1':
      return (
        <div className="mj-wan-stack">
          <span className="mj-wan-num">一</span>
          <span className="mj-wan-char">萬</span>
        </div>
      );
    case 'mj_wan_5':
      return (
        <div className="mj-wan-stack">
          <span className="mj-wan-num">五</span>
          <span className="mj-wan-char">萬</span>
        </div>
      );
    case 'mj_wan_9':
      return (
        <div className="mj-wan-stack">
          <span className="mj-wan-num">九</span>
          <span className="mj-wan-char">萬</span>
        </div>
      );

    // ==================== 条子 (Exact authentic stick counts & placement!) ====================
    case 'mj_tiao_1':
      // 幺鸡 (1 Sou — classic pixel bird/sparrow)
      return (
        <svg viewBox="0 0 24 30" className="mj-tile-svg" shapeRendering="crispEdges">
          {/* Crest & head */}
          <rect x="10" y="3" width="4" height="2" fill="#dc2626" />
          <rect x="9" y="5" width="6" height="4" fill="#15803d" />
          <rect x="15" y="6" width="3" height="2" fill="#f59e0b" />
          <rect x="12" y="6" width="1.5" height="1.5" fill="#0f172a" />
          {/* Neck & round body */}
          <rect x="8" y="9" width="7" height="7" fill="#16a34a" />
          <rect x="10" y="10" width="5" height="5" fill="#dc2626" />
          <rect x="6" y="11" width="3" height="5" fill="#0284c7" />
          {/* Tail feathers */}
          <rect x="5" y="16" width="4" height="5" fill="#15803d" />
          <rect x="10" y="16" width="4" height="6" fill="#0284c7" />
          <rect x="15" y="16" width="4" height="5" fill="#dc2626" />
          {/* Legs */}
          <rect x="9" y="22" width="2" height="4" fill="#d97706" />
          <rect x="13" y="22" width="2" height="4" fill="#d97706" />
          <rect x="7" y="25" width="5" height="1.5" fill="#d97706" />
          <rect x="12" y="25" width="5" height="1.5" fill="#d97706" />
        </svg>
      );

    case 'mj_tiao_2':
      // 二条: 2 vertical sticks stacked top & bottom!
      return (
        <svg viewBox="0 0 24 30" className="mj-tile-svg" shapeRendering="crispEdges">
          <PixelBamboo x={10} y={3} w={4} h={10.5} color="#15803d" />
          <PixelBamboo x={10} y={16.5} w={4} h={10.5} color="#15803d" />
        </svg>
      );

    case 'mj_tiao_5':
      // 五条: 4 green corners + 1 crimson center stick (authentic 5-Sou!)
      return (
        <svg viewBox="0 0 24 30" className="mj-tile-svg" shapeRendering="crispEdges">
          <PixelBamboo x={3.5} y={3} w={3.6} h={10} color="#15803d" />
          <PixelBamboo x={16.9} y={3} w={3.6} h={10} color="#15803d" />
          <PixelBamboo x={10.2} y={10} w={3.6} h={10} color="#dc2626" />
          <PixelBamboo x={3.5} y={17} w={3.6} h={10} color="#15803d" />
          <PixelBamboo x={16.9} y={17} w={3.6} h={10} color="#15803d" />
        </svg>
      );

    case 'mj_tiao_8':
      // 八条: 2 clean rows × 4 sticks (8 crisp separated bamboo sticks)
      return (
        <svg viewBox="0 0 24 30" className="mj-tile-svg" shapeRendering="crispEdges">
          <PixelBamboo x={2} y={3.5} w={3.4} h={10} color="#15803d" />
          <PixelBamboo x={7.5} y={3.5} w={3.4} h={10} color="#15803d" />
          <PixelBamboo x={13.1} y={3.5} w={3.4} h={10} color="#15803d" />
          <PixelBamboo x={18.6} y={3.5} w={3.4} h={10} color="#15803d" />
          <PixelBamboo x={2} y={16.5} w={3.4} h={10} color="#15803d" />
          <PixelBamboo x={7.5} y={16.5} w={3.4} h={10} color="#15803d" />
          <PixelBamboo x={13.1} y={16.5} w={3.4} h={10} color="#15803d" />
          <PixelBamboo x={18.6} y={16.5} w={3.4} h={10} color="#15803d" />
        </svg>
      );

    // ==================== 筒子 (Crisp separated coin rings — NEVER touching!) ====================
    case 'mj_tong_3':
      // 三筒: Diagonal top-left (blue), center (red), bottom-right (green) with generous spacing!
      return (
        <svg viewBox="0 0 26 32" className="mj-tile-svg">
          <PixelPin cx={6.5} cy={6.5} r={3.4} ring="#0284c7" core="#0284c7" />
          <PixelPin cx={13} cy={16} r={3.4} ring="#dc2626" core="#dc2626" />
          <PixelPin cx={19.5} cy={25.5} r={3.4} ring="#15803d" core="#15803d" />
        </svg>
      );

    case 'mj_tong_5':
      // 五筒: 4 corners (blue/green) + 1 crimson center, clearly separated
      return (
        <svg viewBox="0 0 26 32" className="mj-tile-svg">
          <PixelPin cx={6.5} cy={7} r={3.2} ring="#0284c7" core="#0284c7" />
          <PixelPin cx={19.5} cy={7} r={3.2} ring="#15803d" core="#15803d" />
          <PixelPin cx={13} cy={16} r={3.2} ring="#dc2626" core="#dc2626" />
          <PixelPin cx={6.5} cy={25} r={3.2} ring="#15803d" core="#15803d" />
          <PixelPin cx={19.5} cy={25} r={3.2} ring="#0284c7" core="#0284c7" />
        </svg>
      );

    case 'mj_tong_8':
      // 八筒: 2 clean vertical columns × 4 rings (8 clearly separated blue pins!)
      return (
        <svg viewBox="0 0 26 32" className="mj-tile-svg">
          {[5.2, 12.4, 19.6, 26.8].map((cy, idx) => (
            <g key={idx}>
              <PixelPin cx={7.5} cy={cy} r={2.6} ring="#0284c7" core="#0284c7" />
              <PixelPin cx={18.5} cy={cy} r={2.6} ring="#0284c7" core="#0284c7" />
            </g>
          ))}
        </svg>
      );

    case 'mj_tong_9':
      // 九筒: 3×3 grid — top row blue, middle row crimson, bottom row green!
      return (
        <svg viewBox="0 0 26 32" className="mj-tile-svg">
          {[5.5, 13, 20.5].map((cx) => (
            <g key={cx}>
              <PixelPin cx={cx} cy={6.5} r={2.7} ring="#0284c7" core="#0284c7" />
              <PixelPin cx={cx} cy={16} r={2.7} ring="#dc2626" core="#dc2626" />
              <PixelPin cx={cx} cy={25.5} r={2.7} ring="#15803d" core="#15803d" />
            </g>
          ))}
        </svg>
      );

    // ==================== 字牌: 风牌 & 三元牌 (Classic authentic tiles!) ====================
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
      // 白板: Iconic hollow blue double-lined rectangular frame (NOT the character 白!)
      return (
        <svg viewBox="0 0 24 30" className="mj-tile-svg" shapeRendering="crispEdges">
          <rect x="4" y="4" width="16" height="22" fill="none" stroke="#1d4ed8" strokeWidth="2.4" />
          <rect x="7" y="7" width="10" height="16" fill="none" stroke="#3b82f6" strokeWidth="1.2" />
          {/* Decorative corner notches */}
          <rect x="4" y="4" width="3" height="3" fill="#1d4ed8" />
          <rect x="17" y="4" width="3" height="3" fill="#1d4ed8" />
          <rect x="4" y="23" width="3" height="3" fill="#1d4ed8" />
          <rect x="17" y="23" width="3" height="3" fill="#1d4ed8" />
        </svg>
      );

    // ==================== 特殊麻将动作 / 牌型牌 (Clean centered seal / pixel emblem) ====================
    case 'mj_chi_link':
      return <span className="mj-seal-char" style={{ color: '#dc2626', borderColor: '#dc2626' }}>吃</span>;
    case 'mj_peng_frame':
      return <span className="mj-seal-char" style={{ color: '#0284c7', borderColor: '#0284c7' }}>碰</span>;
    case 'mj_angang':
      return (
        <div className="mj-vert-seal" style={{ color: '#312e81', borderColor: '#4338ca' }}>
          <span>暗</span>
          <span>槓</span>
        </div>
      );
    case 'mj_minggang':
      return (
        <div className="mj-vert-seal" style={{ color: '#0369a1', borderColor: '#0284c7' }}>
          <span>明</span>
          <span>槓</span>
        </div>
      );
    case 'mj_tingpai':
      // 立直棒 (Riichi stick with red center dot)
      return (
        <svg viewBox="0 0 24 30" className="mj-tile-svg" shapeRendering="crispEdges">
          <rect x="9" y="2" width="6" height="26" fill="#0f172a" />
          <rect x="10" y="3" width="4" height="24" fill="#ffffff" />
          <rect x="10.5" y="13.5" width="3" height="3" fill="#dc2626" />
          <rect x="11" y="6" width="2" height="1" fill="#94a3b8" />
          <rect x="11" y="23" width="2" height="1" fill="#94a3b8" />
        </svg>
      );
    case 'mj_qingyise':
      return (
        <div className="mj-vert-seal" style={{ color: '#15803d', borderColor: '#16a34a' }}>
          <span>清</span>
          <span>一</span>
        </div>
      );

    // ==================== 4 金卡 (Legendary Mahjong Emblems) ====================
    case 'mj_kong_bloom':
      return (
        <svg viewBox="0 0 24 30" className="mj-tile-svg" shapeRendering="crispEdges">
          <rect x="9" y="4" width="6" height="6" fill="#e11d48" />
          <rect x="4" y="9" width="6" height="6" fill="#f43f5e" />
          <rect x="14" y="9" width="6" height="6" fill="#f43f5e" />
          <rect x="7" y="14" width="10" height="5" fill="#be123c" />
          <rect x="9" y="9" width="6" height="6" fill="#fde047" />
          <rect x="11" y="19" width="2" height="7" fill="#15803d" />
          <rect x="8" y="22" width="3" height="2" fill="#16a34a" />
          <rect x="13" y="21" width="3" height="2" fill="#16a34a" />
        </svg>
      );
    case 'mj_big_three':
      return (
        <div className="mj-three-dragons">
          <span style={{ color: '#dc2626' }}>中</span>
          <span style={{ color: '#15803d' }}>發</span>
          <span className="mj-mini-bai" />
        </div>
      );
    case 'mj_lingshang':
      return (
        <svg viewBox="0 0 24 30" className="mj-tile-svg" shapeRendering="crispEdges">
          {/* Glowing golden wall tile on top of mahjong stack */}
          <rect x="6" y="4" width="12" height="9" fill="#0f172a" />
          <rect x="7" y="5" width="10" height="7" fill="#fde047" />
          <rect x="10" y="7" width="4" height="3" fill="#dc2626" />
          {/* Lower tile wall */}
          <rect x="3" y="15" width="18" height="5" fill="#0f172a" />
          <rect x="4" y="16" width="16" height="3" fill="#10b981" />
          <rect x="3" y="21" width="18" height="5" fill="#0f172a" />
          <rect x="4" y="22" width="16" height="3" fill="#059669" />
        </svg>
      );
    case 'mj_jade_spirit':
      return (
        <svg viewBox="0 0 24 30" className="mj-tile-svg" shapeRendering="crispEdges">
          <rect x="7" y="6" width="10" height="11" fill="#0f172a" />
          <rect x="8" y="7" width="8" height="9" fill="#10b981" />
          <rect x="9" y="5" width="6" height="3" fill="#34d399" />
          <rect x="16" y="10" width="4" height="3" fill="#f59e0b" />
          <rect x="13" y="9" width="2" height="2" fill="#0f172a" />
          <rect x="5" y="12" width="3" height="5" fill="#059669" />
          <rect x="9" y="17" width="2" height="6" fill="#d97706" />
          <rect x="13" y="17" width="2" height="6" fill="#d97706" />
          <rect x="7" y="23" width="10" height="2" fill="#f59e0b" />
        </svg>
      );

    // ==================== 4 彩卡 (Mythic Mahjong Emblems) ====================
    case 'mj_haidi':
      return (
        <svg viewBox="0 0 24 30" className="mj-tile-svg" shapeRendering="crispEdges">
          <rect x="6" y="4" width="9" height="12" fill="#fde047" />
          <rect x="10" y="5" width="7" height="10" fill="#134e4a" />
          <rect x="2" y="18" width="20" height="3" fill="#38bdf8" />
          <rect x="4" y="22" width="16" height="3" fill="#0284c7" />
          <rect x="6" y="17" width="5" height="1.5" fill="#e0f2fe" />
          <rect x="14" y="17" width="4" height="1.5" fill="#e0f2fe" />
        </svg>
      );
    case 'mj_thirteen_orphans':
      return (
        <div className="mj-vert-seal mythic" style={{ color: '#fde047', borderColor: '#f472b6' }}>
          <span>十</span>
          <span>三</span>
        </div>
      );
    case 'mj_guoshi':
      return (
        <div className="mj-vert-seal mythic" style={{ color: '#67e8f9', borderColor: '#34d399' }}>
          <span>國</span>
          <span>士</span>
        </div>
      );
    case 'mj_tianhu':
      return (
        <div className="mj-vert-seal mythic" style={{ color: '#fef08a', borderColor: '#fbbf24' }}>
          <span>天</span>
          <span>胡</span>
        </div>
      );

    default:
      return <span className="mj-honor-char" style={{ color: '#18181b' }}>{def.symbol}</span>;
  }
};

/**
 * Pure authentic Chinese Mahjong tile face — ivory tile body, ZERO corner text, centered artwork only!
 */
export const MahjongTileFace: React.FC<MahjongTileFaceProps> = ({ def, size = 'md' }) => {
  const isMythic = def.rarity === 'mythic';
  const isGold = def.rarity === 'legendary';

  return (
    <div
      className={`poker-face-root poker-face-${size} mj-tile-face ${
        isMythic ? 'mj-mythic' : isGold ? 'mj-gold' : ''
      }`}
    >
      <div className="mj-tile-inner">
        <MahjongArtwork def={def} />
      </div>
    </div>
  );
};
