import React from 'react';
import { CardDef } from '../types';

interface MahjongTileFaceProps {
  def: CardDef;
  size?: 'sm' | 'md' | 'lg';
}

/** Crisp, plump authentic Mahjong circle (筒子) with double ring & flower core */
const PixelPin: React.FC<{ cx: number; cy: number; r?: number; ring: string; core: string }> = ({
  cx,
  cy,
  r = 4.1,
  ring,
  core,
}) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={ring} />
    <circle cx={cx} cy={cy} r={r * 0.72} fill="#fefce8" />
    <circle cx={cx} cy={cy} r={r * 0.56} fill={ring} />
    <circle cx={cx} cy={cy} r={r * 0.28} fill="#fefce8" />
    <circle cx={cx} cy={cy} r={r * 0.16} fill={core} />
  </g>
);

/**
 * Authentic Chinese Mahjong Bamboo Stick (条子) — LOCKED (user loved this!):
 * Pure jade green with wavy segmented contour & crisp WHITE center core.
 */
const WavyBamboo: React.FC<{ cx: number; cy: number; scale?: number }> = ({
  cx,
  cy,
  scale = 1,
}) => (
  <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
    <path
      d="M -2.2 -5.4 Q 0 -6.2 2.2 -5.4 L 2.3 -3.5 Q 1.3 -2.2 2.1 -0.6 Q 1.1 0 2.1 0.6 Q 1.3 2.2 2.3 3.5 L 2.2 5.4 Q 0 6.2 -2.2 5.4 L -2.3 3.5 Q -1.3 2.2 -2.1 0.6 Q -1.1 0 -2.1 -0.6 Q -1.3 -2.2 -2.3 -3.5 Z"
      fill="#065f46"
    />
    <path
      d="M -1.6 -4.8 Q 0 -5.4 1.6 -4.8 L 1.7 -3.3 Q 0.9 -2.1 1.5 -0.5 Q 0.7 0 1.5 0.5 Q 0.9 2.1 1.7 3.3 L 1.6 4.8 Q 0 5.4 -1.6 4.8 L -1.7 3.3 Q -0.9 2.1 -1.5 0.5 Q -0.7 0 -1.5 -0.5 Q -0.9 -2.1 -1.7 -3.3 Z"
      fill="#16a34a"
    />
    <rect x="-0.55" y="-4.1" width="1.1" height="3.3" rx="0.5" fill="#ffffff" />
    <rect x="-0.55" y="0.8" width="1.1" height="3.3" rx="0.5" fill="#ffffff" />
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
  // ==================== 万子 (Traditional Kai-script numeral + Crimson 繁體「萬」) ====================
  if (WAN_NUMERAL[def.id]) {
    return (
      <div className="mj-wan-stack">
        <span className="mj-wan-num">{WAN_NUMERAL[def.id]}</span>
        <span className="mj-wan-char">萬</span>
      </div>
    );
  }

  switch (def.id) {
    // ==================== 条子 ====================
    case 'mj_tiao_1':
      // 幺鸡 (Authentic Chinese Mahjong 1-Sou Peacock / Jade Bird!)
      return (
        <svg viewBox="0 0 32 40" className="mj-tile-svg">
          {/* Crest feathers on crown */}
          <path d="M 15 4 Q 12 2 10 5 Q 13 6 15 7 Z" fill="#dc2626" />
          <path d="M 16 3 Q 15 1 13 4 Q 15 5 16 6 Z" fill="#15803d" />
          {/* Head & sharp red beak */}
          <circle cx="16.5" cy="8.5" r="3.4" fill="#15803d" />
          <path d="M 19.4 7.6 L 23.5 8.8 L 19.2 10 Z" fill="#dc2626" />
          <circle cx="17.6" cy="8" r="0.85" fill="#ffffff" />
          <circle cx="17.8" cy="8" r="0.45" fill="#0f172a" />
          {/* Graceful curved neck & plump emerald chest */}
          <path
            d="M 14.2 11 C 10.5 13 9.5 19.5 14 23.5 C 18.5 24 22 20 20.5 15 C 19.6 12.5 18 11.2 17.5 11 Z"
            fill="#16a34a"
          />
          {/* Crimson breast plumage */}
          <path
            d="M 15.8 13 C 18.8 13.5 20.2 17.2 18.2 21 C 15.8 21.5 14.5 18.5 15.8 13 Z"
            fill="#dc2626"
          />
          {/* Wing detail with white feather strokes */}
          <path
            d="M 11.2 14.5 C 9.2 17 10.2 21.5 14 22.8 C 15.2 20.2 14.6 16.5 11.2 14.5 Z"
            fill="#065f46"
          />
          <path d="M 11.2 16.5 Q 12.4 18.5 13.5 20.5" stroke="#fefce8" strokeWidth="0.9" fill="none" strokeLinecap="round" />
          {/* Iconic fanned 3-plume peacock tail */}
          <path d="M 12.5 23 L 6.5 34.5 Q 9.8 35.8 12.5 33.2 L 15 24 Z" fill="#15803d" />
          <path d="M 15 23.5 L 13.2 36 Q 16 37.2 18.8 36 L 17 23.5 Z" fill="#0284c7" />
          <path d="M 19.5 23 L 25.5 34.5 Q 22.2 35.8 19.5 33.2 L 17 24 Z" fill="#15803d" />
          {/* Red & gold tail eye-spots */}
          <circle cx="10.2" cy="32.2" r="1.4" fill="#dc2626" />
          <circle cx="16" cy="33.8" r="1.5" fill="#fde047" />
          <circle cx="16" cy="33.8" r="0.7" fill="#dc2626" />
          <circle cx="21.8" cy="32.2" r="1.4" fill="#dc2626" />
          {/* Delicate red bird feet */}
          <path d="M 13.5 23.5 L 12 27.5 M 18.5 23.5 L 20 27.5" stroke="#dc2626" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'mj_tiao_2':
      return (
        <svg viewBox="0 0 24 30" className="mj-tile-svg">
          <WavyBamboo cx={12} cy={8.2} scale={1.05} />
          <WavyBamboo cx={12} cy={21.8} scale={1.05} />
        </svg>
      );

    case 'mj_tiao_4':
      return (
        <svg viewBox="0 0 24 30" className="mj-tile-svg">
          <WavyBamboo cx={7.6} cy={8.2} scale={0.98} />
          <WavyBamboo cx={16.4} cy={8.2} scale={0.98} />
          <WavyBamboo cx={7.6} cy={21.8} scale={0.98} />
          <WavyBamboo cx={16.4} cy={21.8} scale={0.98} />
        </svg>
      );

    case 'mj_tiao_5':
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
      return (
        <svg viewBox="0 0 26 32" className="mj-tile-svg">
          {[5.8, 16, 26.2].map((cy) =>
            [6.2, 13, 19.8].map((cx) => (
              <WavyBamboo key={`${cx}-${cy}`} cx={cx} cy={cy} scale={0.74} />
            ))
          )}
        </svg>
      );

    // ==================== 筒子 (Plump, generous circles with clear separation!) ====================
    case 'mj_tong_1':
      return (
        <svg viewBox="0 0 26 32" className="mj-tile-svg">
          <circle cx="13" cy="16" r="10.8" fill="#15803d" />
          <circle cx="13" cy="16" r="8.6" fill="#fefce8" />
          <circle cx="13" cy="16" r="7.2" fill="none" stroke="#0284c7" strokeWidth="1.7" strokeDasharray="2.5 1.5" />
          <circle cx="13" cy="16" r="4.5" fill="#dc2626" />
          <circle cx="13" cy="16" r="1.8" fill="#fefce8" />
        </svg>
      );

    case 'mj_tong_3':
      return (
        <svg viewBox="0 0 28 34" className="mj-tile-svg">
          <PixelPin cx={6.6} cy={6.8} r={4.3} ring="#0284c7" core="#0284c7" />
          <PixelPin cx={14} cy={17} r={4.3} ring="#dc2626" core="#dc2626" />
          <PixelPin cx={21.4} cy={27.2} r={4.3} ring="#15803d" core="#15803d" />
        </svg>
      );

    case 'mj_tong_4':
      return (
        <svg viewBox="0 0 28 34" className="mj-tile-svg">
          <PixelPin cx={7.6} cy={9.2} r={4.5} ring="#0284c7" core="#0284c7" />
          <PixelPin cx={20.4} cy={9.2} r={4.5} ring="#15803d" core="#15803d" />
          <PixelPin cx={7.6} cy={24.8} r={4.5} ring="#15803d" core="#15803d" />
          <PixelPin cx={20.4} cy={24.8} r={4.5} ring="#0284c7" core="#0284c7" />
        </svg>
      );

    case 'mj_tong_5':
      return (
        <svg viewBox="0 0 28 34" className="mj-tile-svg">
          <PixelPin cx={6.8} cy={7.4} r={3.9} ring="#0284c7" core="#0284c7" />
          <PixelPin cx={21.2} cy={7.4} r={3.9} ring="#15803d" core="#15803d" />
          <PixelPin cx={14} cy={17} r={3.9} ring="#dc2626" core="#dc2626" />
          <PixelPin cx={6.8} cy={26.6} r={3.9} ring="#15803d" core="#15803d" />
          <PixelPin cx={21.2} cy={26.6} r={3.9} ring="#0284c7" core="#0284c7" />
        </svg>
      );

    case 'mj_tong_7':
      return (
        <svg viewBox="0 0 28 34" className="mj-tile-svg">
          <PixelPin cx={6.2} cy={5.8} r={3.2} ring="#15803d" core="#15803d" />
          <PixelPin cx={14} cy={9.2} r={3.2} ring="#15803d" core="#15803d" />
          <PixelPin cx={21.8} cy={12.6} r={3.2} ring="#15803d" core="#15803d" />
          <PixelPin cx={8.2} cy={20.6} r={3.4} ring="#dc2626" core="#dc2626" />
          <PixelPin cx={19.8} cy={20.6} r={3.4} ring="#dc2626" core="#dc2626" />
          <PixelPin cx={8.2} cy={28.4} r={3.4} ring="#dc2626" core="#dc2626" />
          <PixelPin cx={19.8} cy={28.4} r={3.4} ring="#dc2626" core="#dc2626" />
        </svg>
      );

    case 'mj_tong_9':
      return (
        <svg viewBox="0 0 28 34" className="mj-tile-svg">
          {[5.6, 14, 22.4].map((cx) => (
            <g key={cx}>
              <PixelPin cx={cx} cy={6.6} r={3.4} ring="#0284c7" core="#0284c7" />
              <PixelPin cx={cx} cy={17} r={3.4} ring="#dc2626" core="#dc2626" />
              <PixelPin cx={cx} cy={27.4} r={3.4} ring="#15803d" core="#15803d" />
            </g>
          ))}
        </svg>
      );

    // ==================== 风牌 & 三元牌 ====================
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
      // 白板: Smooth rounded traditional ornate blue double-frame (high-res crisp vector!)
      return (
        <svg viewBox="0 0 28 36" className="mj-tile-svg">
          <rect
            x="4.2"
            y="4.2"
            width="19.6"
            height="27.6"
            rx="4.2"
            ry="4.2"
            fill="none"
            stroke="#1e40af"
            strokeWidth="2.1"
          />
          <rect
            x="7.2"
            y="7.2"
            width="13.6"
            height="21.6"
            rx="2.6"
            ry="2.6"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="1.15"
            strokeDasharray="3.2 1.4"
          />
          {/* Refined rounded corner floral accents */}
          <circle cx="7.2" cy="7.2" r="1.2" fill="#1e40af" />
          <circle cx="20.8" cy="7.2" r="1.2" fill="#1e40af" />
          <circle cx="7.2" cy="28.8" r="1.2" fill="#1e40af" />
          <circle cx="20.8" cy="28.8" r="1.2" fill="#1e40af" />
        </svg>
      );

    default:
      return <span className="mj-honor-char" style={{ color: '#18181b' }}>{def.symbol}</span>;
  }
};

export const MahjongTileFace: React.FC<MahjongTileFaceProps> = ({ def, size = 'md' }) => {
  return (
    <div className={`poker-face-root poker-face-${size} mj-tile-face`}>
      <div className="mj-tile-inner">
        <MahjongArtwork def={def} />
      </div>
    </div>
  );
};
