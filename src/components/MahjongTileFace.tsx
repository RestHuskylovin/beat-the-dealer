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
      // 幺鸡 (Authentic Chinese Mahjong 1-Sou sparrow perched on jade bamboo branch)
      return (
        <svg viewBox="0 0 64 80" className="mj-tile-svg">
          {/* Upper-right bamboo twig extending behind the bird */}
          <path
            d="M 33 34 Q 40 26 47 16"
            fill="none"
            stroke="#15803d"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M 34 33 Q 40.5 25.5 46.5 17"
            fill="none"
            stroke="#dcfce7"
            strokeWidth="1.0"
            strokeLinecap="round"
          />
          <ellipse cx="47.5" cy="15.5" rx="2.8" ry="1.6" transform="rotate(-48 47.5 15.5)" fill="#15803d" />

          {/* Lower-left forked bamboo branch & graceful leaves */}
          <path
            d="M 27 46 Q 21 51 17 60 Q 16 65 21 70 Q 19 63 22 57 Q 25 52 29 48 Z"
            fill="#15803d"
          />
          <path
            d="M 21 55 Q 14 53 10 44 Q 14 49 21 51 Z"
            fill="#15803d"
          />
          <path
            d="M 25 53 Q 31 56 37 54 Q 32 58 24 57 Z"
            fill="#15803d"
          />
          {/* Subtle ivory leaf veins */}
          <path
            d="M 24 50 Q 19 57 19.5 66"
            fill="none"
            stroke="#fefce8"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
          <path
            d="M 20 53 Q 15 51 12 47"
            fill="none"
            stroke="#fefce8"
            strokeWidth="0.7"
            strokeLinecap="round"
          />

          {/* Crimson red long pointed tail extending diagonally down-right */}
          <path
            d="M 32 45 L 40 48 L 49 68 L 36 53 Z"
            fill="#cc1d24"
          />
          <path
            d="M 36 48 L 45 62"
            fill="none"
            stroke="#fefce8"
            strokeWidth="0.85"
            strokeLinecap="round"
          />

          {/* Deep cobalt blue outstretched wing to the right */}
          <path
            d="M 32 31 C 39 30 46 33 52 37 L 43 40 L 47 43 L 34 42 Z"
            fill="#123c9c"
          />
          <path
            d="M 35 34 L 46 37 M 35 38 L 44 41"
            fill="none"
            stroke="#fefce8"
            strokeWidth="1.0"
            strokeLinecap="round"
          />

          {/* Deep cobalt blue plump chest/body with carved ivory feather stripes */}
          <path
            d="M 23 28 C 17 34 18 45 27 47 C 35 48 39 42 36 33 C 34 29 30 27 23 28 Z"
            fill="#123c9c"
          />
          <path
            d="M 23 32 Q 21 38 24 44 M 26.5 31.5 Q 25 38 27.5 45 M 30 32 Q 29 38.5 31 45 M 33.5 33.5 Q 33 39 34 44"
            fill="none"
            stroke="#fefce8"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          {/* Blue claws gripping the bamboo */}
          <path
            d="M 23 46 L 21 49.5 M 26 47 L 25 50.5 M 29 47 L 28.5 50"
            fill="none"
            stroke="#123c9c"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Crimson red head, sweeping crest, sharp beak & eye */}
          <path
            d="M 24 18 C 22 13 26 10 33 13 C 31 15 29 15 28 18 Z"
            fill="#cc1d24"
          />
          <path
            d="M 20 26 C 20 19 25 17 30.5 19.5 C 33 21 33.5 25.5 31.5 28.5 L 22 28.5 Z"
            fill="#cc1d24"
          />
          <path
            d="M 21.5 19.5 L 14 16.5 L 20.2 22.8 Z"
            fill="#cc1d24"
          />
          {/* Crisp ivory cheek/eye ring + crimson eye dot */}
          <circle cx="25.8" cy="23.8" r="3.4" fill="#fefce8" />
          <circle cx="25.5" cy="23.8" r="1.75" fill="#cc1d24" />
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
      // 一筒 (Authentic Chinese Mahjong 1-Pin: 16-petal green flower wreath + cobalt ring + crimson carved medallion)
      return (
        <svg viewBox="0 0 64 76" className="mj-tile-svg">
          {/* 16 scalloped jade-green outer flower petals */}
          <g transform="translate(32, 38)">
            {Array.from({ length: 16 }, (_, i) => (
              <path
                key={i}
                d="M -2.5 -13.5 L -3.6 -20.6 Q -3.6 -24.8 0 -24.8 Q 3.6 -24.8 3.6 -20.6 L 2.5 -13.5 Z"
                fill="#fefce8"
                stroke="#0d6e3a"
                strokeWidth="2.1"
                strokeLinejoin="round"
                transform={`rotate(${i * 22.5})`}
              />
            ))}
          </g>
          {/* Bold cobalt blue middle ring */}
          <circle cx="32" cy="38" r="14.4" fill="#1240a0" />
          <circle cx="32" cy="38" r="11.5" fill="#fefce8" />
          {/* Crimson red inner medallion with classic ivory carved T/dome motif */}
          <circle cx="32" cy="38" r="10.1" fill="#cc1d24" />
          <circle cx="32" cy="38" r="7.7" fill="#fefce8" />
          {/* Horizontal crimson divider & lower vertical divider */}
          <rect x="23.4" y="36.6" width="17.2" height="2.3" fill="#cc1d24" />
          <rect x="30.85" y="37.5" width="2.3" height="9.2" fill="#cc1d24" />
          {/* Inner crimson accents inside top arch & bottom two quadrants */}
          <rect x="27.8" y="33.5" width="8.4" height="1.9" rx="0.95" fill="#cc1d24" />
          <circle cx="28.1" cy="41.6" r="1.45" fill="#cc1d24" />
          <circle cx="35.9" cy="41.6" r="1.45" fill="#cc1d24" />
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
      // 白板 (Authentic Chinese Mahjong White Dragon: crisp cobalt double rounded frame + beveled inner corners)
      return (
        <svg viewBox="0 0 48 64" className="mj-tile-svg">
          {/* Outer bold rounded frame */}
          <rect
            x="7"
            y="7"
            width="34"
            height="50"
            rx="5.5"
            ry="5.5"
            fill="none"
            stroke="#123c9c"
            strokeWidth="3.0"
          />
          {/* Inner closely nested rounded frame */}
          <rect
            x="12"
            y="12"
            width="24"
            height="40"
            rx="2.6"
            ry="2.6"
            fill="none"
            stroke="#123c9c"
            strokeWidth="2.0"
          />
          {/* 4 classic 45-degree beveled inner corner chamfers */}
          <path
            d="M 12 18.5 L 18.5 12 M 29.5 12 L 36 18.5 M 12 45.5 L 18.5 52 M 29.5 52 L 36 45.5"
            fill="none"
            stroke="#123c9c"
            strokeWidth="2.0"
            strokeLinecap="round"
          />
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
