import React from 'react';

interface GoldIconProps {
  cardId: string;
}

/**
 * Bespoke high-contrast enamel pixel emblems for the 6 Legendary Gold cards.
 * Deliberately avoids yellow fills so every icon pops crisply against the metallic gold card foil!
 */
export const GoldIcon: React.FC<GoldIconProps> = ({ cardId }) => {
  switch (cardId) {
    // 皇家同花顺：20x16 复古像素冰蓝巨钻（全周完整 1px 黑边严密封闭，比例端正稳重！）
    case 'royal_flush':
      return (
        <svg viewBox="0 0 20 16" className="pf-gold-svg" shapeRendering="crispEdges">
          {/* Complete, symmetric 1px dark outline around every single edge & tip */}
          <rect x="4" y="1" width="12" height="1" fill="#111827" />
          <rect x="3" y="2" width="14" height="1" fill="#111827" />
          <rect x="2" y="3" width="16" height="1" fill="#111827" />
          <rect x="1" y="4" width="18" height="2" fill="#111827" />
          <rect x="2" y="6" width="16" height="1" fill="#111827" />
          <rect x="3" y="7" width="14" height="1" fill="#111827" />
          <rect x="4" y="8" width="12" height="1" fill="#111827" />
          <rect x="5" y="9" width="10" height="1" fill="#111827" />
          <rect x="6" y="10" width="8" height="1" fill="#111827" />
          <rect x="7" y="11" width="6" height="1" fill="#111827" />
          <rect x="8" y="12" width="4" height="1" fill="#111827" />
          <rect x="9" y="13" width="2" height="1" fill="#111827" />

          {/* Upper crown facets (ice-white & sky blue) */}
          <rect x="4" y="2" width="12" height="1" fill="#e0f2fe" />
          <rect x="7" y="2" width="6" height="1" fill="#ffffff" />
          <rect x="3" y="3" width="14" height="1" fill="#7dd3fc" />
          <rect x="6" y="3" width="8" height="1" fill="#ffffff" />
          <rect x="2" y="4" width="16" height="1" fill="#38bdf8" />
          <rect x="5" y="4" width="10" height="1" fill="#bae6fd" />
          <rect x="8" y="4" width="4" height="1" fill="#ffffff" />

          {/* Lower pavilion facets (rich sapphire blue tapering cleanly to tip) */}
          <rect x="2" y="5" width="16" height="1" fill="#0284c7" />
          <rect x="3" y="6" width="14" height="1" fill="#0369a1" />
          <rect x="4" y="7" width="12" height="1" fill="#0284c7" />
          <rect x="5" y="8" width="10" height="1" fill="#0369a1" />
          <rect x="6" y="9" width="8" height="1" fill="#0284c7" />
          <rect x="7" y="10" width="6" height="1" fill="#0369a1" />
          <rect x="8" y="11" width="4" height="1" fill="#0284c7" />
          <rect x="9" y="12" width="2" height="1" fill="#38bdf8" />

          {/* Center bright facet cone & right-side deep shadow */}
          <rect x="7" y="5" width="6" height="1" fill="#7dd3fc" />
          <rect x="7" y="6" width="6" height="1" fill="#38bdf8" />
          <rect x="8" y="7" width="4" height="1" fill="#7dd3fc" />
          <rect x="8" y="8" width="4" height="1" fill="#38bdf8" />
          <rect x="9" y="9" width="2" height="2" fill="#bae6fd" />
          <rect x="13" y="6" width="4" height="1" fill="#075985" />
          <rect x="12" y="7" width="4" height="1" fill="#075985" />
          <rect x="12" y="8" width="3" height="1" fill="#075985" />
          <rect x="11" y="9" width="3" height="1" fill="#075985" />

          {/* Pixel glint */}
          <rect x="1" y="1" width="1" height="1" fill="#ffffff" />
          <rect x="18" y="2" width="1" height="1" fill="#bae6fd" />
        </svg>
      );

    // 黄金王牌：20x18 复古像素经典扑克衬线大 A（统一颗粒感 + 清晰镂空）
    case 'golden_ace':
      return (
        <svg viewBox="0 0 20 18" className="pf-gold-svg" shapeRendering="crispEdges">
          {/* Dark outline of classic serif poker A (center triangle 100% transparent!) */}
          <rect x="8" y="1" width="4" height="2" fill="#111827" />
          <rect x="7" y="3" width="6" height="2" fill="#111827" />
          <rect x="6" y="5" width="3" height="3" fill="#111827" />
          <rect x="11" y="5" width="3" height="3" fill="#111827" />
          <rect x="5" y="8" width="3" height="3" fill="#111827" />
          <rect x="12" y="8" width="3" height="3" fill="#111827" />
          {/* Crossbar outline */}
          <rect x="4" y="10" width="12" height="3" fill="#111827" />
          {/* Lower legs + serif feet */}
          <rect x="4" y="13" width="4" height="2" fill="#111827" />
          <rect x="12" y="13" width="4" height="2" fill="#111827" />
          <rect x="2" y="14" width="6" height="3" fill="#111827" />
          <rect x="12" y="14" width="6" height="3" fill="#111827" />

          {/* Crisp crimson strokes */}
          <rect x="9" y="2" width="2" height="2" fill="#dc2626" />
          <rect x="8" y="4" width="1" height="2" fill="#dc2626" />
          <rect x="11" y="4" width="1" height="2" fill="#b91c1c" />
          <rect x="7" y="5" width="1" height="3" fill="#dc2626" />
          <rect x="12" y="5" width="1" height="3" fill="#b91c1c" />
          <rect x="6" y="8" width="1" height="3" fill="#dc2626" />
          <rect x="13" y="8" width="1" height="3" fill="#b91c1c" />
          <rect x="6" y="11" width="8" height="1" fill="#dc2626" />
          <rect x="5" y="11" width="2" height="4" fill="#dc2626" />
          <rect x="13" y="11" width="2" height="4" fill="#b91c1c" />
          <rect x="3" y="15" width="4" height="1" fill="#dc2626" />
          <rect x="13" y="15" width="4" height="1" fill="#b91c1c" />

          {/* Specular highlights */}
          <rect x="9" y="2" width="1" height="1" fill="#ffffff" />
          <rect x="7" y="6" width="1" height="2" fill="#fca5a5" />
          <rect x="7" y="11" width="6" height="1" fill="#ffffff" />
        </svg>
      );

    // 大帝：高对比十字帝王权杖（白银十字 + 红宝石核心 + 皇家紫握环）
    case 'center_emperor':
      return (
        <svg viewBox="0 0 16 16" className="pf-gold-svg" shapeRendering="crispEdges">
          {/* Dark crisp outline of Cross Scepter */}
          <rect x="6" y="0" width="4" height="4" fill="#111827" />
          <rect x="2" y="3" width="12" height="4" fill="#111827" />
          <rect x="5" y="7" width="6" height="3" fill="#111827" />
          <rect x="6" y="10" width="4" height="6" fill="#111827" />

          {/* Bright silver-white Imperial Cross top */}
          <rect x="7" y="1" width="2" height="6" fill="#f8fafc" />
          <rect x="3" y="4" width="10" height="2" fill="#f8fafc" />
          {/* Crimson ruby gem at cross center */}
          <rect x="7" y="4" width="2" height="2" fill="#dc2626" />
          <rect x="7" y="4" width="1" height="1" fill="#fca5a5" />

          {/* Royal purple collar orb */}
          <rect x="6" y="8" width="4" height="1" fill="#9333ea" />
          <rect x="7" y="7" width="2" height="3" fill="#6b21a8" />

          {/* Steel-silver scepter shaft & pommel */}
          <rect x="7" y="10" width="2" height="5" fill="#cbd5e1" />
          <rect x="7" y="10" width="1" height="4" fill="#f8fafc" />
          <rect x="7" y="14" width="2" height="1" fill="#dc2626" />
        </svg>
      );

    // 红黑伯爵：22x16 复古像素丝绸左红右黑蝴蝶领结（弧形蝶翼 + 统一像素颗粒！）
    case 'blood_baron':
      return (
        <svg viewBox="0 0 22 16" className="pf-gold-svg" shapeRendering="crispEdges">
          {/* Curved butterfly bowtie dark outline */}
          <rect x="2" y="2" width="4" height="1" fill="#111827" />
          <rect x="1" y="3" width="7" height="2" fill="#111827" />
          <rect x="1" y="5" width="9" height="6" fill="#111827" />
          <rect x="1" y="11" width="7" height="2" fill="#111827" />
          <rect x="2" y="13" width="4" height="1" fill="#111827" />

          <rect x="16" y="2" width="4" height="1" fill="#111827" />
          <rect x="14" y="3" width="7" height="2" fill="#111827" />
          <rect x="12" y="5" width="9" height="6" fill="#111827" />
          <rect x="14" y="11" width="7" height="2" fill="#111827" />
          <rect x="16" y="13" width="4" height="1" fill="#111827" />

          {/* Center knot outline */}
          <rect x="9" y="5" width="4" height="6" fill="#111827" />

          {/* Left Crimson Silk Wing */}
          <rect x="2" y="3" width="4" height="10" fill="#dc2626" />
          <rect x="6" y="4" width="2" height="8" fill="#dc2626" />
          <rect x="8" y="6" width="1" height="4" fill="#b91c1c" />
          <rect x="3" y="4" width="2" height="2" fill="#fca5a5" />
          <rect x="5" y="7" width="4" height="1" fill="#991b1b" />
          <rect x="5" y="9" width="4" height="1" fill="#991b1b" />

          {/* Right Obsidian Black Silk Wing */}
          <rect x="16" y="3" width="4" height="10" fill="#1f2937" />
          <rect x="14" y="4" width="2" height="8" fill="#1f2937" />
          <rect x="13" y="6" width="1" height="4" fill="#111827" />
          <rect x="17" y="4" width="2" height="2" fill="#94a3b8" />
          <rect x="13" y="7" width="4" height="1" fill="#090c14" />
          <rect x="13" y="9" width="4" height="1" fill="#090c14" />

          {/* Center Silver Knot */}
          <rect x="10" y="6" width="2" height="4" fill="#e2e8f0" />
          <rect x="10" y="6" width="2" height="1" fill="#ffffff" />
          <rect x="10" y="9" width="2" height="1" fill="#94a3b8" />
        </svg>
      );

    // 黄金左轮：清晰像素左轮手枪侧面（钢银枪管 + 铁灰弹巢 + 红木握把）
    case 'revolver_six':
      return (
        <svg viewBox="0 0 18 14" className="pf-gold-svg" shapeRendering="crispEdges">
          {/* Dark outline of side-profile revolver facing right */}
          <rect x="15" y="1" width="2" height="2" fill="#111827" />
          <rect x="4" y="2" width="14" height="4" fill="#111827" />
          <rect x="3" y="3" width="2" height="3" fill="#111827" />
          <rect x="5" y="6" width="7" height="3" fill="#111827" />
          <rect x="2" y="6" width="5" height="7" fill="#111827" />
          <rect x="1" y="9" width="4" height="4" fill="#111827" />
          {/* Trigger guard */}
          <rect x="7" y="9" width="3" height="2" fill="#111827" />

          {/* Steel-silver barrel & front sight */}
          <rect x="15" y="2" width="1" height="1" fill="#e2e8f0" />
          <rect x="10" y="3" width="7" height="2" fill="#e2e8f0" />
          <rect x="10" y="4" width="7" height="1" fill="#94a3b8" />

          {/* Hammer & frame */}
          <rect x="4" y="3" width="2" height="1" fill="#cbd5e1" />
          <rect x="5" y="4" width="5" height="2" fill="#64748b" />

          {/* Classic 6-shot revolving cylinder */}
          <rect x="6" y="4" width="4" height="4" fill="#334155" />
          <rect x="7" y="4" width="2" height="1" fill="#94a3b8" />
          <rect x="7" y="6" width="2" height="1" fill="#94a3b8" />

          {/* Trigger */}
          <rect x="8" y="9" width="1" height="1" fill="#cbd5e1" />

          {/* Classic mahogany wood grip */}
          <rect x="3" y="7" width="3" height="5" fill="#9a3412" />
          <rect x="2" y="10" width="2" height="2" fill="#7c2d12" />
          <rect x="4" y="8" width="1" height="3" fill="#ea580c" />
        </svg>
      );

    // 命运骰子：20x16 复古像素赌场红白双骰（高对比珐琅色 + 完整 1px 黑描边）
    case 'fate_dice':
      return (
        <svg viewBox="0 0 20 16" className="pf-gold-svg" shapeRendering="crispEdges">
          {/* Back-left Crimson Die (x=1..10, y=1..10) */}
          <rect x="2" y="1" width="8" height="1" fill="#111827" />
          <rect x="1" y="2" width="10" height="8" fill="#111827" />
          <rect x="2" y="10" width="8" height="1" fill="#111827" />
          <rect x="2" y="2" width="8" height="8" fill="#dc2626" />
          <rect x="2" y="2" width="8" height="1" fill="#ef4444" />
          <rect x="2" y="9" width="8" height="1" fill="#991b1b" />
          {/* 3 crisp ivory pips on crimson die */}
          <rect x="3" y="3" width="2" height="2" fill="#f8fafc" />
          <rect x="5" y="5" width="2" height="2" fill="#f8fafc" />
          <rect x="7" y="7" width="2" height="2" fill="#f8fafc" />

          {/* Front-right Ivory Die (x=9..18, y=5..14) */}
          <rect x="10" y="5" width="8" height="1" fill="#111827" />
          <rect x="9" y="6" width="10" height="8" fill="#111827" />
          <rect x="10" y="14" width="8" height="1" fill="#111827" />
          <rect x="10" y="6" width="8" height="8" fill="#f8fafc" />
          <rect x="10" y="13" width="8" height="1" fill="#cbd5e1" />
          <rect x="17" y="6" width="1" height="8" fill="#cbd5e1" />
          {/* 5 crisp pips on ivory die (crimson center pip + dark corners) */}
          <rect x="11" y="7" width="1" height="1" fill="#111827" />
          <rect x="16" y="7" width="1" height="1" fill="#111827" />
          <rect x="13" y="9" width="2" height="2" fill="#dc2626" />
          <rect x="11" y="12" width="1" height="1" fill="#111827" />
          <rect x="16" y="12" width="1" height="1" fill="#111827" />
        </svg>
      );

    // 点金筹码：翡翠绿 + 象牙白 + 深紫芯高级赌场筹码
    case 'midas_chip':
    default:
      return (
        <svg viewBox="0 0 16 14" className="pf-gold-svg" shapeRendering="crispEdges">
          <rect x="4" y="0" width="8" height="14" fill="#111827" />
          <rect x="2" y="2" width="12" height="10" fill="#111827" />
          <rect x="1" y="4" width="14" height="6" fill="#111827" />
          {/* Emerald outer rim */}
          <rect x="4" y="1" width="8" height="12" fill="#059669" />
          <rect x="2" y="3" width="12" height="8" fill="#059669" />
          {/* Ivory white edge stripes */}
          <rect x="7" y="1" width="2" height="2" fill="#f8fafc" />
          <rect x="7" y="11" width="2" height="2" fill="#f8fafc" />
          <rect x="2" y="6" width="2" height="2" fill="#f8fafc" />
          <rect x="12" y="6" width="2" height="2" fill="#f8fafc" />
          {/* Deep royal purple inner inlay */}
          <rect x="5" y="4" width="6" height="6" fill="#581c87" />
          <rect x="6" y="5" width="4" height="4" fill="#f8fafc" />
          <rect x="7" y="6" width="2" height="2" fill="#dc2626" />
        </svg>
      );
  }
};
