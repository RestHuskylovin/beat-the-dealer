import React from 'react';
import { PALETTE as P } from '../data/palette';
import { CardDef } from '../types';

interface MahjongTileFaceProps {
  def: CardDef;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Pure 7x7 integer pixel Mahjong Circle (筒子) on the unified 27x36 grid.
 * Zero anti-aliasing, strictly locked to Master Casino-32 Palette.
 */
const PixelPin: React.FC<{ x: number; y: number; ring: string; dark: string; core?: string }> = ({
  x,
  y,
  ring,
  dark,
  core,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Outer crisp pixel ring */}
    <rect x="2" y="0" width="3" height="1" fill={ring} />
    <rect x="1" y="1" width="5" height="1" fill={ring} />
    <rect x="0" y="2" width="7" height="3" fill={ring} />
    <rect x="1" y="5" width="5" height="1" fill={dark} />
    <rect x="2" y="6" width="3" height="1" fill={dark} />
    {/* Ivory ring */}
    <rect x="2" y="1" width="3" height="5" fill={P.ivory} />
    <rect x="1" y="2" width="5" height="3" fill={P.ivory} />
    {/* Inner colored ring */}
    <rect x="2" y="2" width="3" height="3" fill={ring} />
    {/* Crisp center dot */}
    <rect x="3" y="3" width="1" height="1" fill={core ?? P.ivory} />
  </g>
);

/**
 * Pure 5x10 integer pixel Wavy Bamboo Stick (条子) on the unified 27x36 grid.
 * Preserves the exact wavy silhouette & crisp white center core in authentic 16-bit pixel art!
 */
const PixelBamboo: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Dark jade wavy contour (top cap, mid node, bottom cap) */}
    <rect x="1" y="0" width="3" height="1" fill={P.greenDark} />
    <rect x="0" y="1" width="5" height="1" fill={P.greenDark} />
    <rect x="1" y="2" width="3" height="2" fill={P.greenDark} />
    <rect x="0" y="4" width="5" height="2" fill={P.greenDark} />
    <rect x="1" y="6" width="3" height="2" fill={P.greenDark} />
    <rect x="0" y="8" width="5" height="1" fill={P.greenDark} />
    <rect x="1" y="9" width="3" height="1" fill={P.greenDark} />
    {/* Jade green body */}
    <rect x="1" y="1" width="3" height="8" fill={P.green} />
    <rect x="1" y="1" width="1" height="8" fill={P.greenBright} />
    {/* Crisp white center core + pale jade middle joint */}
    <rect x="2" y="2" width="1" height="2" fill={P.white} />
    <rect x="1" y="4" width="3" height="1" fill={P.greenPale} />
    <rect x="2" y="6" width="1" height="2" fill={P.white} />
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
 * Pure Authentic Chinese Mahjong Tile Artwork —
 * 100% Unified 27x36 Pixel Grid + DotGothic16 Pixel CJK + Master Casino-32 Palette!
 * Strictly preserves traditional centered layout with ZERO corner text.
 */
const MahjongArtwork: React.FC<{ def: CardDef }> = ({ def }) => {
  // ==================== 万子 (Pixel CJK Numeral + Crimson 繁體「萬」) ====================
  if (WAN_NUMERAL[def.id]) {
    return (
      <div className="mj-wan-stack">
        <span className="mj-wan-num">{WAN_NUMERAL[def.id]}</span>
        <span className="mj-wan-char">萬</span>
      </div>
    );
  }

  switch (def.id) {
    // ==================== 条子 (Unified 27x36 Pixel Grid) ====================
    case 'mj_tiao_1':
      // 幺鸡 (27x36 Pixel Sparrow perched on diagonal jade bamboo branch)
      return (
        <svg viewBox="0 0 27 36" className="mj-tile-svg" shapeRendering="crispEdges">
          {/* Upper-right bamboo twig behind shoulder */}
          <rect x="19" y="6" width="2" height="2" fill={P.greenDark} />
          <rect x="18" y="8" width="2" height="2" fill={P.green} />
          <rect x="17" y="10" width="2" height="2" fill={P.green} />
          <rect x="15" y="12" width="2" height="2" fill={P.greenDark} />
          <rect x="19" y="7" width="1" height="1" fill={P.greenBright} />

          {/* Lower-left forked bamboo branch & leaves */}
          <rect x="10" y="21" width="2" height="2" fill={P.greenDark} />
          <rect x="8" y="23" width="3" height="2" fill={P.green} />
          <rect x="7" y="25" width="2" height="3" fill={P.green} />
          <rect x="7" y="28" width="2" height="3" fill={P.greenDark} />
          <rect x="8" y="31" width="2" height="1" fill={P.green} />
          {/* Left-up bamboo leaf */}
          <rect x="4" y="20" width="2" height="2" fill={P.green} />
          <rect x="5" y="22" width="2" height="2" fill={P.green} />
          <rect x="6" y="23" width="2" height="2" fill={P.greenBright} />
          {/* Right bamboo twig */}
          <rect x="11" y="24" width="3" height="2" fill={P.green} />
          <rect x="14" y="25" width="2" height="1" fill={P.greenBright} />

          {/* Crimson red long diagonal tail pointing bottom-right */}
          <rect x="13" y="21" width="4" height="2" fill={P.red} />
          <rect x="15" y="23" width="3" height="2" fill={P.red} />
          <rect x="16" y="25" width="3" height="2" fill={P.red} />
          <rect x="18" y="27" width="2" height="2" fill={P.redDark} />
          <rect x="19" y="29" width="2" height="2" fill={P.red} />
          <rect x="20" y="31" width="1" height="1" fill={P.redDark} />
          <rect x="16" y="23" width="1" height="2" fill={P.redBright} />

          {/* Cobalt blue outstretched wing to the right */}
          <rect x="14" y="14" width="6" height="2" fill={P.blue} />
          <rect x="15" y="16" width="7" height="2" fill={P.blueDark} />
          <rect x="15" y="18" width="5" height="2" fill={P.blue} />
          <rect x="16" y="15" width="4" height="1" fill={P.ivory} />
          <rect x="16" y="18" width="3" height="1" fill={P.blueBright} />

          {/* Cobalt blue plump chest with vertical ivory feather stripes */}
          <rect x="9" y="13" width="5" height="1" fill={P.blueDark} />
          <rect x="8" y="14" width="7" height="6" fill={P.blue} />
          <rect x="9" y="20" width="6" height="2" fill={P.blueDark} />
          <rect x="10" y="15" width="1" height="4" fill={P.ivory} />
          <rect x="12" y="15" width="1" height="4" fill={P.ivory} />
          <rect x="14" y="16" width="1" height="3" fill={P.ivory} />
          {/* Blue claws gripping bamboo */}
          <rect x="9" y="22" width="1" height="1" fill={P.blueDark} />
          <rect x="11" y="22" width="1" height="1" fill={P.blueDark} />

          {/* Crimson red head, sweeping crest, sharp beak & eye */}
          {/* Sweeping crest */}
          <rect x="10" y="5" width="4" height="1" fill={P.red} />
          <rect x="9" y="6" width="3" height="2" fill={P.red} />
          <rect x="11" y="6" width="2" height="1" fill={P.redBright} />
          {/* Head hood */}
          <rect x="8" y="8" width="6" height="5" fill={P.red} />
          <rect x="9" y="13" width="4" height="1" fill={P.redDark} />
          {/* Pointed beak top-left */}
          <rect x="5" y="7" width="3" height="1" fill={P.red} />
          <rect x="6" y="8" width="2" height="2" fill={P.redDark} />
          {/* Ivory eye patch + red eye dot */}
          <rect x="9" y="9" width="3" height="3" fill={P.ivory} />
          <rect x="10" y="10" width="1" height="1" fill={P.red} />
        </svg>
      );

    case 'mj_tiao_2':
      return (
        <svg viewBox="0 0 27 36" className="mj-tile-svg" shapeRendering="crispEdges">
          <PixelBamboo x={11} y={5} />
          <PixelBamboo x={11} y={21} />
        </svg>
      );

    case 'mj_tiao_4':
      return (
        <svg viewBox="0 0 27 36" className="mj-tile-svg" shapeRendering="crispEdges">
          <PixelBamboo x={6} y={5} />
          <PixelBamboo x={16} y={5} />
          <PixelBamboo x={6} y={21} />
          <PixelBamboo x={16} y={21} />
        </svg>
      );

    case 'mj_tiao_5':
      return (
        <svg viewBox="0 0 27 36" className="mj-tile-svg" shapeRendering="crispEdges">
          <PixelBamboo x={4} y={4} />
          <PixelBamboo x={18} y={4} />
          <PixelBamboo x={11} y={13} />
          <PixelBamboo x={4} y={22} />
          <PixelBamboo x={18} y={22} />
        </svg>
      );

    case 'mj_tiao_7':
      return (
        <svg viewBox="0 0 27 36" className="mj-tile-svg" shapeRendering="crispEdges">
          <PixelBamboo x={11} y={2} />
          <PixelBamboo x={3} y={13} />
          <PixelBamboo x={11} y={13} />
          <PixelBamboo x={19} y={13} />
          <PixelBamboo x={3} y={24} />
          <PixelBamboo x={11} y={24} />
          <PixelBamboo x={19} y={24} />
        </svg>
      );

    case 'mj_tiao_9':
      return (
        <svg viewBox="0 0 27 36" className="mj-tile-svg" shapeRendering="crispEdges">
          {[2, 13, 24].map((y) =>
            [3, 11, 19].map((x) => <PixelBamboo key={`${x}-${y}`} x={x} y={y} />)
          )}
        </svg>
      );

    // ==================== 筒子 (Unified 27x36 Pixel Grid) ====================
    case 'mj_tong_1':
      // 一饼 (27x36 Pixel Flower Wreath + Cobalt Ring + Crimson Carved Medallion)
      return (
        <svg viewBox="0 0 27 36" className="mj-tile-svg" shapeRendering="crispEdges">
          {/* Outer scalloped jade-green flower wreath (radius ~10 centered at 13,18) */}
          <rect x="9" y="7" width="9" height="1" fill={P.greenDark} />
          <rect x="6" y="8" width="15" height="1" fill={P.green} />
          <rect x="5" y="9" width="17" height="2" fill={P.green} />
          <rect x="4" y="11" width="19" height="2" fill={P.greenDark} />
          <rect x="3" y="13" width="21" height="10" fill={P.green} />
          <rect x="4" y="23" width="19" height="2" fill={P.greenDark} />
          <rect x="5" y="25" width="17" height="2" fill={P.green} />
          <rect x="6" y="27" width="15" height="1" fill={P.green} />
          <rect x="9" y="28" width="9" height="1" fill={P.greenDark} />

          {/* Crisp pixel petal notches & ivory petal hollows */}
          <rect x="11" y="7" width="1" height="1" fill={P.ivory} />
          <rect x="15" y="7" width="1" height="1" fill={P.ivory} />
          <rect x="11" y="28" width="1" height="1" fill={P.ivory} />
          <rect x="15" y="28" width="1" height="1" fill={P.ivory} />
          <rect x="3" y="16" width="1" height="1" fill={P.ivory} />
          <rect x="3" y="19" width="1" height="1" fill={P.ivory} />
          <rect x="23" y="16" width="1" height="1" fill={P.ivory} />
          <rect x="23" y="19" width="1" height="1" fill={P.ivory} />

          {/* Ivory flower ring interior */}
          <rect x="9" y="9" width="9" height="18" fill={P.ivory} />
          <rect x="7" y="10" width="13" height="16" fill={P.ivory} />
          <rect x="6" y="11" width="15" height="14" fill={P.ivory} />
          <rect x="5" y="13" width="17" height="10" fill={P.ivory} />

          {/* Green petal spokes radiating from blue ring */}
          <rect x="13" y="8" width="1" height="3" fill={P.green} />
          <rect x="13" y="25" width="1" height="3" fill={P.green} />
          <rect x="4" y="17" width="3" height="2" fill={P.green} />
          <rect x="20" y="17" width="3" height="2" fill={P.green} />
          <rect x="7" y="11" width="2" height="2" fill={P.green} />
          <rect x="18" y="11" width="2" height="2" fill={P.green} />
          <rect x="7" y="23" width="2" height="2" fill={P.green} />
          <rect x="18" y="23" width="2" height="2" fill={P.green} />

          {/* Bold cobalt blue middle ring */}
          <rect x="10" y="11" width="7" height="14" fill={P.blue} />
          <rect x="8" y="12" width="11" height="12" fill={P.blue} />
          <rect x="7" y="14" width="13" height="8" fill={P.blue} />
          <rect x="10" y="24" width="7" height="1" fill={P.blueDark} />

          {/* Crisp ivory separator ring */}
          <rect x="10" y="12" width="7" height="12" fill={P.ivory} />
          <rect x="9" y="13" width="9" height="10" fill={P.ivory} />
          <rect x="8" y="15" width="11" height="6" fill={P.ivory} />

          {/* Crimson red center medallion with classic ivory T/dome carving */}
          <rect x="11" y="13" width="5" height="10" fill={P.red} />
          <rect x="10" y="14" width="7" height="8" fill={P.red} />
          <rect x="9" y="15" width="9" height="6" fill={P.red} />
          {/* Ivory inner carving (top crescent + bottom-left & bottom-right windows) */}
          <rect x="11" y="14" width="5" height="3" fill={P.ivory} />
          <rect x="12" y="15" width="3" height="1" fill={P.red} />
          <rect x="10" y="18" width="3" height="3" fill={P.ivory} />
          <rect x="14" y="18" width="3" height="3" fill={P.ivory} />
          <rect x="11" y="19" width="1" height="1" fill={P.red} />
          <rect x="15" y="19" width="1" height="1" fill={P.red} />
        </svg>
      );

    case 'mj_tong_3':
      return (
        <svg viewBox="0 0 27 36" className="mj-tile-svg" shapeRendering="crispEdges">
          <PixelPin x={2} y={4} ring={P.blue} dark={P.blueDark} />
          <PixelPin x={10} y={14} ring={P.red} dark={P.redDark} />
          <PixelPin x={18} y={24} ring={P.green} dark={P.greenDark} />
        </svg>
      );

    case 'mj_tong_4':
      return (
        <svg viewBox="0 0 27 36" className="mj-tile-svg" shapeRendering="crispEdges">
          <PixelPin x={5} y={7} ring={P.blue} dark={P.blueDark} />
          <PixelPin x={15} y={7} ring={P.green} dark={P.greenDark} />
          <PixelPin x={5} y={22} ring={P.green} dark={P.greenDark} />
          <PixelPin x={15} y={22} ring={P.blue} dark={P.blueDark} />
        </svg>
      );

    case 'mj_tong_5':
      return (
        <svg viewBox="0 0 27 36" className="mj-tile-svg" shapeRendering="crispEdges">
          <PixelPin x={3} y={5} ring={P.blue} dark={P.blueDark} />
          <PixelPin x={17} y={5} ring={P.green} dark={P.greenDark} />
          <PixelPin x={10} y={14} ring={P.red} dark={P.redDark} />
          <PixelPin x={3} y={24} ring={P.green} dark={P.greenDark} />
          <PixelPin x={17} y={24} ring={P.blue} dark={P.blueDark} />
        </svg>
      );

    case 'mj_tong_7':
      return (
        <svg viewBox="0 0 27 36" className="mj-tile-svg" shapeRendering="crispEdges">
          <PixelPin x={2} y={3} ring={P.green} dark={P.greenDark} />
          <PixelPin x={10} y={6} ring={P.green} dark={P.greenDark} />
          <PixelPin x={18} y={9} ring={P.green} dark={P.greenDark} />
          <PixelPin x={5} y={18} ring={P.red} dark={P.redDark} />
          <PixelPin x={15} y={18} ring={P.red} dark={P.redDark} />
          <PixelPin x={5} y={27} ring={P.red} dark={P.redDark} />
          <PixelPin x={15} y={27} ring={P.red} dark={P.redDark} />
        </svg>
      );

    case 'mj_tong_9':
      return (
        <svg viewBox="0 0 27 36" className="mj-tile-svg" shapeRendering="crispEdges">
          {[2, 10, 18].map((x) => (
            <g key={x}>
              <PixelPin x={x} y={4} ring={P.blue} dark={P.blueDark} />
              <PixelPin x={x} y={14} ring={P.red} dark={P.redDark} />
              <PixelPin x={x} y={24} ring={P.green} dark={P.greenDark} />
            </g>
          ))}
        </svg>
      );

    // ==================== 风牌 & 三元牌 (Pixel CJK + Unified Palette) ====================
    case 'mj_east':
      return <span className="mj-honor-char" style={{ color: P.ink }}>東</span>;
    case 'mj_south':
      return <span className="mj-honor-char" style={{ color: P.ink }}>南</span>;
    case 'mj_west':
      return <span className="mj-honor-char" style={{ color: P.ink }}>西</span>;
    case 'mj_north':
      return <span className="mj-honor-char" style={{ color: P.ink }}>北</span>;
    case 'mj_zhong':
      return <span className="mj-honor-char" style={{ color: P.red }}>中</span>;
    case 'mj_fa':
      return <span className="mj-honor-char" style={{ color: P.green }}>發</span>;
    case 'mj_bai':
      // 白板 (27x36 Crisp Pixel Cobalt Double Rounded Frame + 45° Beveled Inner Corners)
      return (
        <svg viewBox="0 0 27 36" className="mj-tile-svg" shapeRendering="crispEdges">
          {/* Outer rounded cobalt frame (2px thick, chamfered outer corners) */}
          <rect x="6" y="4" width="15" height="2" fill={P.blue} />
          <rect x="6" y="30" width="15" height="2" fill={P.blueDark} />
          <rect x="4" y="6" width="2" height="24" fill={P.blue} />
          <rect x="21" y="6" width="2" height="24" fill={P.blueDark} />
          {/* Rounded outer corner connector pixels */}
          <rect x="5" y="5" width="2" height="2" fill={P.blue} />
          <rect x="20" y="5" width="2" height="2" fill={P.blue} />
          <rect x="5" y="29" width="2" height="2" fill={P.blueDark} />
          <rect x="20" y="29" width="2" height="2" fill={P.blueDark} />

          {/* Inner nested cobalt frame (1px thick, crisp 1px ivory channel from outer) */}
          <rect x="7" y="7" width="13" height="1" fill={P.blue} />
          <rect x="7" y="28" width="13" height="1" fill={P.blueDark} />
          <rect x="7" y="7" width="1" height="22" fill={P.blue} />
          <rect x="19" y="7" width="1" height="22" fill={P.blueDark} />

          {/* 4 classic 45-degree beveled inner corner chamfers */}
          {/* Top-left */}
          <rect x="10" y="8" width="1" height="1" fill={P.blue} />
          <rect x="9" y="9" width="1" height="1" fill={P.blue} />
          <rect x="8" y="10" width="1" height="1" fill={P.blue} />
          {/* Top-right */}
          <rect x="16" y="8" width="1" height="1" fill={P.blue} />
          <rect x="17" y="9" width="1" height="1" fill={P.blue} />
          <rect x="18" y="10" width="1" height="1" fill={P.blue} />
          {/* Bottom-left */}
          <rect x="8" y="25" width="1" height="1" fill={P.blueDark} />
          <rect x="9" y="26" width="1" height="1" fill={P.blueDark} />
          <rect x="10" y="27" width="1" height="1" fill={P.blueDark} />
          {/* Bottom-right */}
          <rect x="18" y="25" width="1" height="1" fill={P.blueDark} />
          <rect x="17" y="26" width="1" height="1" fill={P.blueDark} />
          <rect x="16" y="27" width="1" height="1" fill={P.blueDark} />
        </svg>
      );

    default:
      return <span className="mj-honor-char" style={{ color: P.ink }}>{def.symbol}</span>;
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
