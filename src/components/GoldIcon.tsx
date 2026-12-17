import React from 'react';
import { PALETTE as P } from '../data/palette';

interface GoldIconProps {
  cardId: string;
}

/**
 * Unified 18x18 crisp-edge pixel emblems for all Legendary Gold cards —
 * locked to the exact same 18x18 pixel grid as MythicHologram & Master Casino-32 palette!
 */
export const GoldIcon: React.FC<GoldIconProps> = ({ cardId }) => {
  switch (cardId) {
    // 1. 皇家同花顺：18x18 冰蓝巨钻（全周 1px 统一深墨描边）
    case 'royal_flush':
      return (
        <svg viewBox="0 0 18 18" className="pf-gold-svg" shapeRendering="crispEdges">
          {/* Outer ink outline */}
          <rect x="4" y="2" width="10" height="1" fill={P.ink} />
          <rect x="3" y="3" width="12" height="1" fill={P.ink} />
          <rect x="2" y="4" width="14" height="1" fill={P.ink} />
          <rect x="1" y="5" width="16" height="2" fill={P.ink} />
          <rect x="2" y="7" width="14" height="1" fill={P.ink} />
          <rect x="3" y="8" width="12" height="1" fill={P.ink} />
          <rect x="4" y="9" width="10" height="1" fill={P.ink} />
          <rect x="5" y="10" width="8" height="1" fill={P.ink} />
          <rect x="6" y="11" width="6" height="1" fill={P.ink} />
          <rect x="7" y="12" width="4" height="1" fill={P.ink} />
          <rect x="8" y="13" width="2" height="2" fill={P.ink} />

          {/* Upper crown facets */}
          <rect x="4" y="3" width="10" height="1" fill={P.cyanPale} />
          <rect x="6" y="3" width="6" height="1" fill={P.white} />
          <rect x="3" y="4" width="12" height="1" fill={P.cyan} />
          <rect x="6" y="4" width="6" height="1" fill={P.cyanPale} />
          <rect x="2" y="5" width="14" height="1" fill={P.blueBright} />
          <rect x="5" y="5" width="8" height="1" fill={P.cyan} />
          <rect x="7" y="5" width="4" height="1" fill={P.white} />

          {/* Lower pavilion facets */}
          <rect x="2" y="6" width="14" height="1" fill={P.blue} />
          <rect x="3" y="7" width="12" height="1" fill={P.blue} />
          <rect x="4" y="8" width="10" height="1" fill={P.blue} />
          <rect x="5" y="9" width="8" height="1" fill={P.blue} />
          <rect x="6" y="10" width="6" height="1" fill={P.blueBright} />
          <rect x="7" y="11" width="4" height="1" fill={P.cyan} />
          <rect x="8" y="12" width="2" height="2" fill={P.cyanPale} />

          {/* Center bright facet cone & right shadow */}
          <rect x="6" y="6" width="6" height="1" fill={P.cyan} />
          <rect x="7" y="7" width="4" height="2" fill={P.cyan} />
          <rect x="8" y="9" width="2" height="2" fill={P.cyanPale} />
          <rect x="12" y="6" width="4" height="1" fill={P.blueDark} />
          <rect x="11" y="7" width="4" height="1" fill={P.blueDark} />
          <rect x="11" y="8" width="3" height="1" fill={P.blueDark} />
          <rect x="10" y="9" width="3" height="1" fill={P.blueDark} />

          {/* Pixel glint */}
          <rect x="1" y="2" width="1" height="1" fill={P.white} />
          <rect x="16" y="3" width="1" height="1" fill={P.cyanPale} />
        </svg>
      );

    // 2. 黄金王牌：18x18 复古像素经典衬线大 A
    case 'golden_ace':
      return (
        <svg viewBox="0 0 18 18" className="pf-gold-svg" shapeRendering="crispEdges">
          {/* Dark ink outline */}
          <rect x="7" y="1" width="4" height="2" fill={P.ink} />
          <rect x="6" y="3" width="6" height="2" fill={P.ink} />
          <rect x="5" y="5" width="3" height="3" fill={P.ink} />
          <rect x="10" y="5" width="3" height="3" fill={P.ink} />
          <rect x="4" y="8" width="3" height="3" fill={P.ink} />
          <rect x="11" y="8" width="3" height="3" fill={P.ink} />
          <rect x="3" y="10" width="12" height="3" fill={P.ink} />
          <rect x="3" y="13" width="4" height="2" fill={P.ink} />
          <rect x="11" y="13" width="4" height="2" fill={P.ink} />
          <rect x="1" y="14" width="6" height="3" fill={P.ink} />
          <rect x="11" y="14" width="6" height="3" fill={P.ink} />

          {/* Crimson strokes */}
          <rect x="8" y="2" width="2" height="2" fill={P.red} />
          <rect x="7" y="4" width="1" height="2" fill={P.red} />
          <rect x="10" y="4" width="1" height="2" fill={P.redDark} />
          <rect x="6" y="5" width="1" height="3" fill={P.red} />
          <rect x="11" y="5" width="1" height="3" fill={P.redDark} />
          <rect x="5" y="8" width="1" height="3" fill={P.red} />
          <rect x="12" y="8" width="1" height="3" fill={P.redDark} />
          <rect x="5" y="11" width="8" height="1" fill={P.red} />
          <rect x="4" y="11" width="2" height="4" fill={P.red} />
          <rect x="12" y="11" width="2" height="4" fill={P.redDark} />
          <rect x="2" y="15" width="4" height="1" fill={P.red} />
          <rect x="12" y="15" width="4" height="1" fill={P.redDark} />

          {/* Highlights */}
          <rect x="8" y="2" width="1" height="1" fill={P.white} />
          <rect x="6" y="6" width="1" height="2" fill={P.redBright} />
          <rect x="6" y="11" width="6" height="1" fill={P.ivory} />
        </svg>
      );

    // 3. 大帝：18x18 十字帝王权杖
    case 'center_emperor':
      return (
        <svg viewBox="0 0 18 18" className="pf-gold-svg" shapeRendering="crispEdges">
          <rect x="7" y="1" width="4" height="4" fill={P.ink} />
          <rect x="3" y="4" width="12" height="4" fill={P.ink} />
          <rect x="6" y="8" width="6" height="3" fill={P.ink} />
          <rect x="7" y="11" width="4" height="6" fill={P.ink} />

          {/* Ivory-white Imperial Cross */}
          <rect x="8" y="2" width="2" height="6" fill={P.white} />
          <rect x="4" y="5" width="10" height="2" fill={P.ivory} />
          <rect x="4" y="5" width="10" height="1" fill={P.white} />
          {/* Crimson ruby core */}
          <rect x="8" y="5" width="2" height="2" fill={P.red} />
          <rect x="8" y="5" width="1" height="1" fill={P.pink} />

          {/* Royal purple orb */}
          <rect x="7" y="9" width="4" height="1" fill={P.purpleBright} />
          <rect x="8" y="8" width="2" height="3" fill={P.purple} />

          {/* Steel-silver shaft & ruby pommel */}
          <rect x="8" y="11" width="2" height="5" fill={P.silver} />
          <rect x="8" y="11" width="1" height="4" fill={P.ivory} />
          <rect x="8" y="15" width="2" height="1" fill={P.red} />
        </svg>
      );

    // 4. 红黑伯爵：18x18 像素丝绸左红右黑蝴蝶领结
    case 'blood_baron':
      return (
        <svg viewBox="0 0 18 18" className="pf-gold-svg" shapeRendering="crispEdges">
          {/* Left wing outline */}
          <rect x="2" y="3" width="3" height="1" fill={P.ink} />
          <rect x="1" y="4" width="5" height="2" fill={P.ink} />
          <rect x="1" y="6" width="7" height="6" fill={P.ink} />
          <rect x="1" y="12" width="5" height="2" fill={P.ink} />
          <rect x="2" y="14" width="3" height="1" fill={P.ink} />

          {/* Right wing outline */}
          <rect x="13" y="3" width="3" height="1" fill={P.ink} />
          <rect x="12" y="4" width="5" height="2" fill={P.ink} />
          <rect x="10" y="6" width="7" height="6" fill={P.ink} />
          <rect x="12" y="12" width="5" height="2" fill={P.ink} />
          <rect x="13" y="14" width="3" height="1" fill={P.ink} />

          {/* Center knot outline */}
          <rect x="7" y="6" width="4" height="6" fill={P.ink} />

          {/* Left Crimson Silk Wing */}
          <rect x="2" y="4" width="3" height="10" fill={P.red} />
          <rect x="5" y="5" width="2" height="8" fill={P.red} />
          <rect x="7" y="7" width="1" height="4" fill={P.redDark} />
          <rect x="3" y="5" width="2" height="2" fill={P.redBright} />
          <rect x="4" y="8" width="3" height="1" fill={P.redDark} />
          <rect x="4" y="10" width="3" height="1" fill={P.redDark} />

          {/* Right Obsidian Silk Wing */}
          <rect x="13" y="4" width="3" height="10" fill={P.slateDark} />
          <rect x="11" y="5" width="2" height="8" fill={P.slateDark} />
          <rect x="10" y="7" width="1" height="4" fill={P.ink} />
          <rect x="13" y="5" width="2" height="2" fill={P.silver} />
          <rect x="11" y="8" width="3" height="1" fill={P.ink} />
          <rect x="11" y="10" width="3" height="1" fill={P.ink} />

          {/* Center Silver Knot */}
          <rect x="8" y="7" width="2" height="4" fill={P.ivory} />
          <rect x="8" y="7" width="2" height="1" fill={P.white} />
          <rect x="8" y="10" width="2" height="1" fill={P.silver} />
        </svg>
      );

    // 5. 黄金左轮：18x18 像素左轮手枪侧面
    case 'revolver_six':
      return (
        <svg viewBox="0 0 18 18" className="pf-gold-svg" shapeRendering="crispEdges">
          <rect x="14" y="3" width="2" height="2" fill={P.ink} />
          <rect x="4" y="4" width="13" height="4" fill={P.ink} />
          <rect x="3" y="5" width="2" height="3" fill={P.ink} />
          <rect x="5" y="8" width="7" height="3" fill={P.ink} />
          <rect x="2" y="8" width="5" height="7" fill={P.ink} />
          <rect x="1" y="11" width="4" height="4" fill={P.ink} />
          <rect x="7" y="11" width="3" height="2" fill={P.ink} />

          {/* Steel barrel & front sight */}
          <rect x="14" y="4" width="1" height="1" fill={P.white} />
          <rect x="10" y="5" width="6" height="2" fill={P.ivory} />
          <rect x="10" y="6" width="6" height="1" fill={P.silver} />

          {/* Hammer & frame */}
          <rect x="4" y="5" width="2" height="1" fill={P.silver} />
          <rect x="5" y="6" width="5" height="2" fill={P.slate} />

          {/* 6-shot revolving cylinder */}
          <rect x="6" y="6" width="4" height="4" fill={P.slateDark} />
          <rect x="7" y="6" width="2" height="1" fill={P.silver} />
          <rect x="7" y="8" width="2" height="1" fill={P.silver} />

          {/* Trigger */}
          <rect x="8" y="11" width="1" height="1" fill={P.silver} />

          {/* Mahogany wood grip */}
          <rect x="3" y="9" width="3" height="5" fill={P.goldDark} />
          <rect x="2" y="12" width="2" height="2" fill={P.redDark} />
          <rect x="4" y="10" width="1" height="3" fill={P.gold} />
        </svg>
      );

    // 6. 命运骰子：18x18 像素红白双骰
    case 'fate_dice':
      return (
        <svg viewBox="0 0 18 18" className="pf-gold-svg" shapeRendering="crispEdges">
          {/* Back-left Crimson Die */}
          <rect x="2" y="2" width="7" height="1" fill={P.ink} />
          <rect x="1" y="3" width="9" height="7" fill={P.ink} />
          <rect x="2" y="10" width="7" height="1" fill={P.ink} />
          <rect x="2" y="3" width="7" height="7" fill={P.red} />
          <rect x="2" y="3" width="7" height="1" fill={P.redBright} />
          <rect x="2" y="9" width="7" height="1" fill={P.redDark} />
          {/* 3 ivory pips */}
          <rect x="3" y="4" width="1" height="1" fill={P.white} />
          <rect x="5" y="6" width="1" height="1" fill={P.white} />
          <rect x="7" y="8" width="1" height="1" fill={P.white} />

          {/* Front-right Ivory Die */}
          <rect x="9" y="6" width="7" height="1" fill={P.ink} />
          <rect x="8" y="7" width="9" height="7" fill={P.ink} />
          <rect x="9" y="14" width="7" height="1" fill={P.ink} />
          <rect x="9" y="7" width="7" height="7" fill={P.ivory} />
          <rect x="9" y="7" width="7" height="1" fill={P.white} />
          <rect x="9" y="13" width="7" height="1" fill={P.ivoryShade} />
          <rect x="15" y="7" width="1" height="7" fill={P.ivoryShade} />
          {/* 5 pips (crimson center + ink corners) */}
          <rect x="10" y="8" width="1" height="1" fill={P.ink} />
          <rect x="14" y="8" width="1" height="1" fill={P.ink} />
          <rect x="12" y="10" width="1" height="1" fill={P.red} />
          <rect x="10" y="12" width="1" height="1" fill={P.ink} />
          <rect x="14" y="12" width="1" height="1" fill={P.ink} />
        </svg>
      );

    // 7. 点金筹码：18x18 翡翠绿 + 象牙白 + 皇家紫芯赌场筹码
    case 'midas_chip':
    default:
      return (
        <svg viewBox="0 0 18 18" className="pf-gold-svg" shapeRendering="crispEdges">
          <rect x="5" y="2" width="8" height="14" fill={P.ink} />
          <rect x="3" y="4" width="12" height="10" fill={P.ink} />
          <rect x="2" y="6" width="14" height="6" fill={P.ink} />
          {/* Jade outer rim */}
          <rect x="5" y="3" width="8" height="12" fill={P.green} />
          <rect x="3" y="5" width="12" height="8" fill={P.green} />
          <rect x="5" y="3" width="8" height="1" fill={P.greenBright} />
          {/* Ivory edge stripes */}
          <rect x="8" y="3" width="2" height="2" fill={P.ivory} />
          <rect x="8" y="13" width="2" height="2" fill={P.ivory} />
          <rect x="3" y="8" width="2" height="2" fill={P.ivory} />
          <rect x="13" y="8" width="2" height="2" fill={P.ivory} />
          {/* Royal purple inner inlay */}
          <rect x="6" y="6" width="6" height="6" fill={P.purpleDark} />
          <rect x="7" y="7" width="4" height="4" fill={P.ivory} />
          <rect x="8" y="8" width="2" height="2" fill={P.red} />
        </svg>
      );
  }
};
