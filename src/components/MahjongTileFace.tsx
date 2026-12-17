import React from 'react';
import { PALETTE as P } from '../data/palette';
import { CardDef } from '../types';

interface MahjongTileFaceProps {
  def: CardDef;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Bold 6x6 chunky pixel Mahjong Circle (筒子) on the unified 22x28 grid.
 * Matches the thick, high-weight 16-bit density of Stage 1 Mythic & Gold cards!
 */
const PixelPin: React.FC<{ x: number; y: number; ring: string; dark: string }> = ({
  x,
  y,
  ring,
  dark,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x="1" y="0" width="4" height="1" fill={ring} />
    <rect x="0" y="1" width="6" height="3" fill={ring} />
    <rect x="0" y="4" width="6" height="1" fill={dark} />
    <rect x="1" y="5" width="4" height="1" fill={dark} />
    {/* Crisp ivory ring */}
    <rect x="1" y="1" width="4" height="4" fill={P.ivory} />
    {/* Bold 2x2 colored core */}
    <rect x="2" y="2" width="2" height="2" fill={ring} />
  </g>
);

/**
 * Bold 5x8 chunky pixel Wavy Bamboo Stick (条子) on the unified 21x28 grid.
 * Keeps the iconic wavy bamboo contour & crisp white center core with thick arcade weight!
 */
const PixelBamboo: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Dark jade wavy silhouette */}
    <rect x="1" y="0" width="3" height="1" fill={P.greenDark} />
    <rect x="0" y="1" width="5" height="1" fill={P.greenDark} />
    <rect x="1" y="2" width="3" height="1" fill={P.greenDark} />
    <rect x="0" y="3" width="5" height="2" fill={P.greenDark} />
    <rect x="1" y="5" width="3" height="1" fill={P.greenDark} />
    <rect x="0" y="6" width="5" height="1" fill={P.greenDark} />
    <rect x="1" y="7" width="3" height="1" fill={P.greenDark} />
    {/* Vibrant jade body */}
    <rect x="1" y="1" width="3" height="6" fill={P.green} />
    <rect x="1" y="1" width="1" height="6" fill={P.greenBright} />
    {/* Crisp white center core + pale jade middle joint */}
    <rect x="2" y="2" width="1" height="1" fill={P.white} />
    <rect x="1" y="3" width="3" height="1" fill={P.greenPale} />
    <rect x="2" y="5" width="1" height="1" fill={P.white} />
  </g>
);

/**
 * Chunky 2px-stroke Arcade Pixel Numerals (一二四五六九) + Crimson 繁體「萬」 on 22x28 grid.
 */
const PixelWanTile: React.FC<{ num: string }> = ({ num }) => {
  const renderNumeral = () => {
    switch (num) {
      case '一':
        return (
          <>
            <rect x="4" y="6" width="14" height="2" fill={P.ink} />
            <rect x="16" y="5" width="2" height="1" fill={P.ink} />
          </>
        );
      case '二':
        return (
          <>
            <rect x="6" y="3" width="10" height="2" fill={P.ink} />
            <rect x="4" y="8" width="14" height="2" fill={P.ink} />
          </>
        );
      case '四':
        return (
          <>
            <rect x="4" y="3" width="14" height="2" fill={P.ink} />
            <rect x="4" y="9" width="14" height="2" fill={P.ink} />
            <rect x="4" y="3" width="2" height="8" fill={P.ink} />
            <rect x="16" y="3" width="2" height="8" fill={P.ink} />
            <rect x="8" y="5" width="2" height="3" fill={P.ink} />
            <rect x="12" y="5" width="2" height="3" fill={P.ink} />
            <rect x="13" y="7" width="3" height="1" fill={P.ink} />
          </>
        );
      case '五':
        return (
          <>
            <rect x="5" y="2" width="12" height="2" fill={P.ink} />
            <rect x="6" y="6" width="10" height="2" fill={P.ink} />
            <rect x="4" y="9" width="14" height="2" fill={P.ink} />
            <rect x="9" y="3" width="2" height="7" fill={P.ink} />
            <rect x="14" y="6" width="2" height="4" fill={P.ink} />
          </>
        );
      case '六':
        return (
          <>
            <rect x="10" y="2" width="2" height="2" fill={P.ink} />
            <rect x="4" y="4" width="14" height="2" fill={P.ink} />
            <rect x="7" y="7" width="2" height="2" fill={P.ink} />
            <rect x="5" y="9" width="2" height="2" fill={P.ink} />
            <rect x="13" y="7" width="2" height="2" fill={P.ink} />
            <rect x="15" y="9" width="2" height="2" fill={P.ink} />
          </>
        );
      case '九':
      default:
        return (
          <>
            <rect x="9" y="2" width="2" height="6" fill={P.ink} />
            <rect x="7" y="7" width="2" height="2" fill={P.ink} />
            <rect x="5" y="9" width="2" height="2" fill={P.ink} />
            <rect x="4" y="4" width="11" height="2" fill={P.ink} />
            <rect x="13" y="5" width="2" height="5" fill={P.ink} />
            <rect x="14" y="9" width="4" height="2" fill={P.ink} />
            <rect x="16" y="8" width="2" height="1" fill={P.ink} />
          </>
        );
    }
  };

  return (
    <svg viewBox="0 0 22 28" className="mj-tile-svg" shapeRendering="crispEdges">
      {renderNumeral()}
      {/* Crimson 繁體「萬」 (bold arcade pixel calligraphy) */}
      {/* 艹 top */}
      <rect x="4" y="14" width="14" height="1" fill={P.red} />
      <rect x="7" y="13" width="2" height="3" fill={P.red} />
      <rect x="13" y="13" width="2" height="3" fill={P.red} />
      {/* 田 middle box */}
      <rect x="5" y="16" width="12" height="1" fill={P.red} />
      <rect x="5" y="18" width="12" height="1" fill={P.red} />
      <rect x="5" y="20" width="12" height="1" fill={P.red} />
      <rect x="5" y="16" width="2" height="5" fill={P.red} />
      <rect x="15" y="16" width="2" height="5" fill={P.red} />
      {/* 禸 lower enclosure + center stem */}
      <rect x="10" y="16" width="2" height="9" fill={P.red} />
      <rect x="4" y="21" width="2" height="5" fill={P.redDark} />
      <rect x="16" y="21" width="2" height="5" fill={P.redDark} />
      <rect x="14" y="25" width="3" height="1" fill={P.redDark} />
      <rect x="7" y="23" width="8" height="2" fill={P.red} />
      <rect x="13" y="22" width="2" height="3" fill={P.redDark} />
    </svg>
  );
};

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
 * Bold 16-bit Arcade Pixel Art locked to Master Casino-32 Palette!
 * Strictly preserves traditional centered layout with ZERO corner text.
 */
const MahjongArtwork: React.FC<{ def: CardDef }> = ({ def }) => {
  // ==================== 万子 ====================
  if (WAN_NUMERAL[def.id]) {
    return <PixelWanTile num={WAN_NUMERAL[def.id]} />;
  }

  switch (def.id) {
    // ==================== 条子 (Bold 21x28 Pixel Grid) ====================
    case 'mj_tiao_1':
      // 幺鸡 (22x28 Bold Arcade Pixel Sparrow perched on diagonal jade bamboo branch)
      return (
        <svg viewBox="0 0 22 28" className="mj-tile-svg" shapeRendering="crispEdges">
          {/* Upper-right bamboo twig behind shoulder */}
          <rect x="16" y="4" width="2" height="2" fill={P.greenDark} />
          <rect x="15" y="6" width="2" height="2" fill={P.green} />
          <rect x="14" y="8" width="2" height="2" fill={P.green} />
          <rect x="16" y="5" width="1" height="1" fill={P.greenBright} />

          {/* Lower-left forked bamboo branch & leaves */}
          <rect x="8" y="17" width="2" height="2" fill={P.greenDark} />
          <rect x="6" y="19" width="3" height="2" fill={P.green} />
          <rect x="5" y="21" width="2" height="3" fill={P.green} />
          <rect x="6" y="24" width="2" height="2" fill={P.greenDark} />
          <rect x="3" y="16" width="2" height="2" fill={P.green} />
          <rect x="4" y="18" width="2" height="2" fill={P.greenBright} />
          <rect x="9" y="20" width="4" height="2" fill={P.green} />

          {/* Crimson red long diagonal tail pointing bottom-right */}
          <rect x="11" y="17" width="3" height="2" fill={P.red} />
          <rect x="12" y="19" width="3" height="2" fill={P.red} />
          <rect x="14" y="21" width="3" height="2" fill={P.red} />
          <rect x="15" y="23" width="3" height="2" fill={P.redDark} />
          <rect x="17" y="25" width="2" height="1" fill={P.redDark} />
          <rect x="13" y="19" width="1" height="2" fill={P.redBright} />

          {/* Cobalt blue outstretched wing to the right */}
          <rect x="12" y="11" width="5" height="2" fill={P.blue} />
          <rect x="13" y="13" width="6" height="2" fill={P.blueDark} />
          <rect x="13" y="15" width="4" height="2" fill={P.blue} />
          <rect x="14" y="12" width="3" height="1" fill={P.ivory} />

          {/* Cobalt blue plump chest with ivory feather stripes */}
          <rect x="7" y="10" width="5" height="1" fill={P.blueDark} />
          <rect x="6" y="11" width="7" height="5" fill={P.blue} />
          <rect x="7" y="16" width="6" height="2" fill={P.blueDark} />
          <rect x="8" y="12" width="1" height="3" fill={P.ivory} />
          <rect x="10" y="12" width="1" height="3" fill={P.ivory} />
          <rect x="12" y="13" width="1" height="2" fill={P.ivory} />
          {/* Claws gripping bamboo */}
          <rect x="7" y="18" width="1" height="1" fill={P.blueDark} />
          <rect x="9" y="18" width="1" height="1" fill={P.blueDark} />

          {/* Crimson red head, sweeping crest, sharp beak & eye */}
          <rect x="8" y="3" width="4" height="1" fill={P.red} />
          <rect x="7" y="4" width="3" height="2" fill={P.red} />
          <rect x="9" y="4" width="2" height="1" fill={P.redBright} />
          <rect x="6" y="6" width="6" height="4" fill={P.red} />
          <rect x="4" y="5" width="2" height="2" fill={P.redDark} />
          {/* Ivory eye patch + red eye dot */}
          <rect x="7" y="7" width="3" height="2" fill={P.ivory} />
          <rect x="8" y="7" width="1" height="1" fill={P.red} />
        </svg>
      );

    case 'mj_tiao_2':
      return (
        <svg viewBox="0 0 21 28" className="mj-tile-svg" shapeRendering="crispEdges">
          <PixelBamboo x={8} y={4} />
          <PixelBamboo x={8} y={16} />
        </svg>
      );

    case 'mj_tiao_4':
      return (
        <svg viewBox="0 0 21 28" className="mj-tile-svg" shapeRendering="crispEdges">
          <PixelBamboo x={4} y={4} />
          <PixelBamboo x={12} y={4} />
          <PixelBamboo x={4} y={16} />
          <PixelBamboo x={12} y={16} />
        </svg>
      );

    case 'mj_tiao_5':
      return (
        <svg viewBox="0 0 21 28" className="mj-tile-svg" shapeRendering="crispEdges">
          <PixelBamboo x={2} y={3} />
          <PixelBamboo x={14} y={3} />
          <PixelBamboo x={8} y={10} />
          <PixelBamboo x={2} y={17} />
          <PixelBamboo x={14} y={17} />
        </svg>
      );

    case 'mj_tiao_7':
      return (
        <svg viewBox="0 0 21 28" className="mj-tile-svg" shapeRendering="crispEdges">
          <PixelBamboo x={8} y={1} />
          <PixelBamboo x={2} y={10} />
          <PixelBamboo x={8} y={10} />
          <PixelBamboo x={14} y={10} />
          <PixelBamboo x={2} y={19} />
          <PixelBamboo x={8} y={19} />
          <PixelBamboo x={14} y={19} />
        </svg>
      );

    case 'mj_tiao_9':
      return (
        <svg viewBox="0 0 21 28" className="mj-tile-svg" shapeRendering="crispEdges">
          {[1, 10, 19].map((y) =>
            [2, 8, 14].map((x) => <PixelBamboo key={`${x}-${y}`} x={x} y={y} />)
          )}
        </svg>
      );

    // ==================== 筒子 (Bold 22x28 Pixel Grid) ====================
    case 'mj_tong_1':
      // 一饼 (Bold 22x28 Pixel Green Flower Wreath + Cobalt Ring + Clean Crimson Core — NO 品字!)
      return (
        <svg viewBox="0 0 22 28" className="mj-tile-svg" shapeRendering="crispEdges">
          {/* Outer scalloped jade-green flower wreath (18x18 centered at 11,14) */}
          <rect x="7" y="5" width="8" height="1" fill={P.greenDark} />
          <rect x="5" y="6" width="12" height="1" fill={P.green} />
          <rect x="4" y="7" width="14" height="2" fill={P.green} />
          <rect x="3" y="9" width="16" height="2" fill={P.greenDark} />
          <rect x="2" y="11" width="18" height="6" fill={P.green} />
          <rect x="3" y="17" width="16" height="2" fill={P.greenDark} />
          <rect x="4" y="19" width="14" height="2" fill={P.green} />
          <rect x="5" y="21" width="12" height="1" fill={P.green} />
          <rect x="7" y="22" width="8" height="1" fill={P.greenDark} />

          {/* Crisp petal notches */}
          <rect x="9" y="5" width="1" height="1" fill={P.ivory} />
          <rect x="12" y="5" width="1" height="1" fill={P.ivory} />
          <rect x="9" y="22" width="1" height="1" fill={P.ivory} />
          <rect x="12" y="22" width="1" height="1" fill={P.ivory} />
          <rect x="2" y="13" width="1" height="2" fill={P.ivory} />
          <rect x="19" y="13" width="1" height="2" fill={P.ivory} />

          {/* Ivory flower ring interior */}
          <rect x="7" y="7" width="8" height="14" fill={P.ivory} />
          <rect x="5" y="8" width="12" height="12" fill={P.ivory} />
          <rect x="4" y="10" width="14" height="8" fill={P.ivory} />

          {/* Green petal spokes */}
          <rect x="10" y="6" width="2" height="2" fill={P.green} />
          <rect x="10" y="20" width="2" height="2" fill={P.green} />
          <rect x="3" y="13" width="2" height="2" fill={P.green} />
          <rect x="17" y="13" width="2" height="2" fill={P.green} />
          <rect x="5" y="9" width="2" height="2" fill={P.green} />
          <rect x="15" y="9" width="2" height="2" fill={P.green} />
          <rect x="5" y="17" width="2" height="2" fill={P.green} />
          <rect x="15" y="17" width="2" height="2" fill={P.green} />

          {/* Bold cobalt blue middle ring */}
          <rect x="8" y="8" width="6" height="12" fill={P.blue} />
          <rect x="6" y="9" width="10" height="10" fill={P.blue} />
          <rect x="5" y="11" width="12" height="6" fill={P.blue} />
          <rect x="8" y="19" width="6" height="1" fill={P.blueDark} />

          {/* Crisp ivory inner separator */}
          <rect x="8" y="9" width="6" height="10" fill={P.ivory} />
          <rect x="7" y="10" width="8" height="8" fill={P.ivory} />
          <rect x="6" y="12" width="10" height="4" fill={P.ivory} />

          {/* Clean bold crimson red center medallion (NO 品字!) */}
          <rect x="9" y="10" width="4" height="8" fill={P.red} />
          <rect x="8" y="11" width="6" height="6" fill={P.red} />
          <rect x="7" y="12" width="8" height="4" fill={P.red} />
          <rect x="9" y="17" width="4" height="1" fill={P.redDark} />
          {/* Clean specular ivory core */}
          <rect x="10" y="13" width="2" height="2" fill={P.ivory} />
        </svg>
      );

    case 'mj_tong_3':
      return (
        <svg viewBox="0 0 22 28" className="mj-tile-svg" shapeRendering="crispEdges">
          <PixelPin x={2} y={3} ring={P.blue} dark={P.blueDark} />
          <PixelPin x={8} y={11} ring={P.red} dark={P.redDark} />
          <PixelPin x={14} y={19} ring={P.green} dark={P.greenDark} />
        </svg>
      );

    case 'mj_tong_4':
      return (
        <svg viewBox="0 0 22 28" className="mj-tile-svg" shapeRendering="crispEdges">
          <PixelPin x={3} y={5} ring={P.blue} dark={P.blueDark} />
          <PixelPin x={13} y={5} ring={P.green} dark={P.greenDark} />
          <PixelPin x={3} y={17} ring={P.green} dark={P.greenDark} />
          <PixelPin x={13} y={17} ring={P.blue} dark={P.blueDark} />
        </svg>
      );

    case 'mj_tong_5':
      return (
        <svg viewBox="0 0 22 28" className="mj-tile-svg" shapeRendering="crispEdges">
          <PixelPin x={2} y={3} ring={P.blue} dark={P.blueDark} />
          <PixelPin x={14} y={3} ring={P.green} dark={P.greenDark} />
          <PixelPin x={8} y={11} ring={P.red} dark={P.redDark} />
          <PixelPin x={2} y={19} ring={P.green} dark={P.greenDark} />
          <PixelPin x={14} y={19} ring={P.blue} dark={P.blueDark} />
        </svg>
      );

    case 'mj_tong_7':
      return (
        <svg viewBox="0 0 22 28" className="mj-tile-svg" shapeRendering="crispEdges">
          <PixelPin x={1} y={2} ring={P.green} dark={P.greenDark} />
          <PixelPin x={8} y={5} ring={P.green} dark={P.greenDark} />
          <PixelPin x={15} y={8} ring={P.green} dark={P.greenDark} />
          <PixelPin x={3} y={14} ring={P.red} dark={P.redDark} />
          <PixelPin x={13} y={14} ring={P.red} dark={P.redDark} />
          <PixelPin x={3} y={21} ring={P.red} dark={P.redDark} />
          <PixelPin x={13} y={21} ring={P.red} dark={P.redDark} />
        </svg>
      );

    case 'mj_tong_9':
      return (
        <svg viewBox="0 0 22 28" className="mj-tile-svg" shapeRendering="crispEdges">
          {[1, 8, 15].map((x) => (
            <g key={x}>
              <PixelPin x={x} y={2} ring={P.blue} dark={P.blueDark} />
              <PixelPin x={x} y={11} ring={P.red} dark={P.redDark} />
              <PixelPin x={x} y={20} ring={P.green} dark={P.greenDark} />
            </g>
          ))}
        </svg>
      );

    // ==================== 风牌 & 三元牌 (Bold 2px-Stroke Arcade Pixel CJK) ====================
    case 'mj_east':
      return (
        <svg viewBox="0 0 22 28" className="mj-tile-svg" shapeRendering="crispEdges">
          <rect x="4" y="5" width="14" height="2" fill={P.ink} />
          <rect x="10" y="3" width="2" height="22" fill={P.ink} />
          {/* 日 middle */}
          <rect x="5" y="8" width="12" height="2" fill={P.ink} />
          <rect x="5" y="12" width="12" height="1" fill={P.ink} />
          <rect x="5" y="15" width="12" height="2" fill={P.ink} />
          <rect x="5" y="8" width="2" height="9" fill={P.ink} />
          <rect x="15" y="8" width="2" height="9" fill={P.ink} />
          {/* Sweeping legs */}
          <rect x="7" y="18" width="2" height="2" fill={P.ink} />
          <rect x="5" y="20" width="2" height="2" fill={P.ink} />
          <rect x="3" y="22" width="2" height="2" fill={P.ink} />
          <rect x="13" y="18" width="2" height="2" fill={P.ink} />
          <rect x="15" y="20" width="2" height="2" fill={P.ink} />
          <rect x="17" y="22" width="2" height="2" fill={P.ink} />
        </svg>
      );

    case 'mj_south':
      return (
        <svg viewBox="0 0 22 28" className="mj-tile-svg" shapeRendering="crispEdges">
          <rect x="4" y="5" width="14" height="2" fill={P.ink} />
          <rect x="10" y="3" width="2" height="7" fill={P.ink} />
          {/* Outer enclosure */}
          <rect x="4" y="9" width="14" height="2" fill={P.ink} />
          <rect x="4" y="9" width="2" height="16" fill={P.ink} />
          <rect x="16" y="9" width="2" height="16" fill={P.ink} />
          <rect x="14" y="23" width="3" height="2" fill={P.ink} />
          {/* Inner 羊/干 */}
          <rect x="7" y="11" width="2" height="2" fill={P.ink} />
          <rect x="13" y="11" width="2" height="2" fill={P.ink} />
          <rect x="7" y="14" width="8" height="2" fill={P.ink} />
          <rect x="7" y="18" width="8" height="2" fill={P.ink} />
          <rect x="10" y="14" width="2" height="10" fill={P.ink} />
        </svg>
      );

    case 'mj_west':
      return (
        <svg viewBox="0 0 22 28" className="mj-tile-svg" shapeRendering="crispEdges">
          <rect x="3" y="5" width="16" height="2" fill={P.ink} />
          {/* Outer box */}
          <rect x="4" y="10" width="14" height="2" fill={P.ink} />
          <rect x="4" y="21" width="14" height="2" fill={P.ink} />
          <rect x="4" y="10" width="2" height="13" fill={P.ink} />
          <rect x="16" y="10" width="2" height="13" fill={P.ink} />
          {/* Inner legs */}
          <rect x="8" y="6" width="2" height="10" fill={P.ink} />
          <rect x="7" y="15" width="2" height="3" fill={P.ink} />
          <rect x="12" y="6" width="2" height="11" fill={P.ink} />
          <rect x="13" y="16" width="3" height="2" fill={P.ink} />
        </svg>
      );

    case 'mj_north':
      return (
        <svg viewBox="0 0 22 28" className="mj-tile-svg" shapeRendering="crispEdges">
          {/* Left half */}
          <rect x="8" y="4" width="2" height="19" fill={P.ink} />
          <rect x="4" y="10" width="5" height="2" fill={P.ink} />
          <rect x="4" y="19" width="3" height="2" fill={P.ink} />
          <rect x="6" y="18" width="3" height="2" fill={P.ink} />
          {/* Right half */}
          <rect x="12" y="4" width="2" height="19" fill={P.ink} />
          <rect x="13" y="10" width="5" height="2" fill={P.ink} />
          <rect x="13" y="21" width="6" height="2" fill={P.ink} />
          <rect x="17" y="18" width="2" height="4" fill={P.ink} />
        </svg>
      );

    case 'mj_zhong':
      return (
        <svg viewBox="0 0 22 28" className="mj-tile-svg" shapeRendering="crispEdges">
          {/* Crimson outer box */}
          <rect x="4" y="8" width="14" height="2" fill={P.red} />
          <rect x="4" y="16" width="14" height="2" fill={P.redDark} />
          <rect x="4" y="8" width="2" height="10" fill={P.red} />
          <rect x="16" y="8" width="2" height="10" fill={P.redDark} />
          {/* Bold vertical shaft */}
          <rect x="10" y="3" width="2" height="22" fill={P.red} />
          <rect x="11" y="18" width="1" height="7" fill={P.redDark} />
        </svg>
      );

    case 'mj_fa':
      return (
        <svg viewBox="0 0 22 28" className="mj-tile-svg" shapeRendering="crispEdges">
          {/* Top 癶 canopy */}
          <rect x="6" y="4" width="4" height="2" fill={P.green} />
          <rect x="4" y="6" width="3" height="2" fill={P.green} />
          <rect x="2" y="8" width="3" height="2" fill={P.greenDark} />
          <rect x="12" y="4" width="4" height="2" fill={P.green} />
          <rect x="15" y="6" width="3" height="2" fill={P.green} />
          <rect x="17" y="8" width="3" height="2" fill={P.greenDark} />
          <rect x="8" y="7" width="2" height="2" fill={P.green} />
          <rect x="12" y="7" width="2" height="2" fill={P.green} />
          {/* Bottom-left 弓 */}
          <rect x="4" y="11" width="6" height="2" fill={P.green} />
          <rect x="8" y="12" width="2" height="4" fill={P.green} />
          <rect x="4" y="15" width="6" height="2" fill={P.green} />
          <rect x="4" y="16" width="2" height="4" fill={P.green} />
          <rect x="4" y="19" width="6" height="2" fill={P.green} />
          <rect x="8" y="20" width="2" height="5" fill={P.greenDark} />
          <rect x="6" y="23" width="3" height="2" fill={P.greenDark} />
          {/* Bottom-right 殳 */}
          <rect x="12" y="11" width="5" height="2" fill={P.green} />
          <rect x="12" y="12" width="2" height="4" fill={P.green} />
          <rect x="15" y="12" width="2" height="4" fill={P.green} />
          <rect x="16" y="15" width="3" height="1" fill={P.greenDark} />
          <rect x="12" y="17" width="6" height="2" fill={P.green} />
          <rect x="15" y="18" width="2" height="3" fill={P.green} />
          <rect x="13" y="20" width="2" height="2" fill={P.greenDark} />
          <rect x="11" y="22" width="3" height="3" fill={P.greenDark} />
          <rect x="15" y="22" width="4" height="3" fill={P.greenDark} />
        </svg>
      );

    case 'mj_bai':
      // 白板 (22x28 Bold Cobalt Double Rounded Frame + 45° Beveled Inner Corners)
      return (
        <svg viewBox="0 0 22 28" className="mj-tile-svg" shapeRendering="crispEdges">
          {/* Outer rounded cobalt frame (2px thick) */}
          <rect x="4" y="2" width="14" height="2" fill={P.blue} />
          <rect x="4" y="24" width="14" height="2" fill={P.blueDark} />
          <rect x="2" y="4" width="2" height="20" fill={P.blue} />
          <rect x="18" y="4" width="2" height="20" fill={P.blueDark} />
          {/* Outer rounded corner connectors */}
          <rect x="3" y="3" width="2" height="2" fill={P.blue} />
          <rect x="17" y="3" width="2" height="2" fill={P.blue} />
          <rect x="3" y="23" width="2" height="2" fill={P.blueDark} />
          <rect x="17" y="23" width="2" height="2" fill={P.blueDark} />

          {/* Inner nested frame (1px thick, crisp 1px ivory channel from outer) */}
          <rect x="5" y="5" width="12" height="1" fill={P.blue} />
          <rect x="5" y="22" width="12" height="1" fill={P.blueDark} />
          <rect x="5" y="5" width="1" height="18" fill={P.blue} />
          <rect x="16" y="5" width="1" height="18" fill={P.blueDark} />

          {/* 4 classic 45-degree beveled inner corners */}
          <rect x="7" y="6" width="1" height="1" fill={P.blue} />
          <rect x="6" y="7" width="1" height="1" fill={P.blue} />
          <rect x="14" y="6" width="1" height="1" fill={P.blue} />
          <rect x="15" y="7" width="1" height="1" fill={P.blue} />
          <rect x="6" y="20" width="1" height="1" fill={P.blueDark} />
          <rect x="7" y="21" width="1" height="1" fill={P.blueDark} />
          <rect x="15" y="20" width="1" height="1" fill={P.blueDark} />
          <rect x="14" y="21" width="1" height="1" fill={P.blueDark} />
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
