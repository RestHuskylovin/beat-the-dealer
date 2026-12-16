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
    // 皇家同花顺：白银红宝石王冠（零黄色，对比度拉满）
    case 'royal_flush':
      return (
        <svg viewBox="0 0 16 14" className="pf-gold-svg" shapeRendering="crispEdges">
          {/* Dark obsidian outline */}
          <rect x="1" y="3" width="14" height="10" fill="#111827" />
          <rect x="6" y="1" width="4" height="3" fill="#111827" />
          {/* Carve crown valleys */}
          <rect x="4" y="3" width="2" height="2" fill="none" />
          <rect x="10" y="3" width="2" height="2" fill="none" />
          {/* Silver-platinum crown body */}
          <rect x="2" y="4" width="2" height="6" fill="#e2e8f0" />
          <rect x="4" y="6" width="2" height="4" fill="#cbd5e1" />
          <rect x="6" y="2" width="4" height="8" fill="#f8fafc" />
          <rect x="10" y="6" width="2" height="4" fill="#cbd5e1" />
          <rect x="12" y="4" width="2" height="6" fill="#e2e8f0" />
          {/* Royal purple velvet band */}
          <rect x="2" y="10" width="12" height="2" fill="#6b21a8" />
          {/* Crimson & sapphire jewels */}
          <rect x="7" y="5" width="2" height="3" fill="#dc2626" />
          <rect x="7" y="5" width="1" height="1" fill="#fca5a5" />
          <rect x="3" y="7" width="2" height="2" fill="#0284c7" />
          <rect x="11" y="7" width="2" height="2" fill="#0284c7" />
        </svg>
      );

    // 黄金王牌：高对比猩红象牙白像素大字母 A
    case 'golden_ace':
      return (
        <svg viewBox="0 0 16 14" className="pf-gold-svg" shapeRendering="crispEdges">
          {/* Crisp dark outline of bold 'A' */}
          <rect x="6" y="0" width="4" height="2" fill="#111827" />
          <rect x="4" y="2" width="8" height="2" fill="#111827" />
          <rect x="3" y="4" width="10" height="3" fill="#111827" />
          <rect x="2" y="7" width="12" height="4" fill="#111827" />
          <rect x="1" y="11" width="5" height="3" fill="#111827" />
          <rect x="10" y="11" width="5" height="3" fill="#111827" />

          {/* Bold crimson A strokes */}
          <rect x="6" y="1" width="4" height="2" fill="#dc2626" />
          <rect x="5" y="3" width="2" height="5" fill="#dc2626" />
          <rect x="9" y="3" width="2" height="5" fill="#b91c1c" />
          <rect x="4" y="5" width="2" height="4" fill="#dc2626" />
          <rect x="10" y="5" width="2" height="4" fill="#b91c1c" />
          <rect x="3" y="8" width="10" height="2" fill="#dc2626" />
          <rect x="2" y="10" width="3" height="3" fill="#dc2626" />
          <rect x="11" y="10" width="3" height="3" fill="#b91c1c" />

          {/* Hollow dark center triangle */}
          <rect x="7" y="4" width="2" height="3" fill="#111827" />

          {/* Crisp white highlight edge */}
          <rect x="6" y="1" width="2" height="1" fill="#ffffff" />
          <rect x="5" y="3" width="1" height="4" fill="#fca5a5" />
          <rect x="5" y="8" width="6" height="1" fill="#ffffff" />
        </svg>
      );

    // 大帝：大理石白柱 + 皇家紫檐 + 猩红徽记
    case 'center_emperor':
      return (
        <svg viewBox="0 0 16 14" className="pf-gold-svg" shapeRendering="crispEdges">
          <rect x="5" y="0" width="6" height="2" fill="#111827" />
          <rect x="2" y="2" width="12" height="4" fill="#111827" />
          <rect x="2" y="6" width="12" height="5" fill="#111827" />
          <rect x="1" y="11" width="14" height="3" fill="#111827" />
          {/* Royal purple roof */}
          <rect x="6" y="1" width="4" height="1" fill="#9333ea" />
          <rect x="3" y="2" width="10" height="3" fill="#581c87" />
          <rect x="4" y="3" width="8" height="1" fill="#c084fc" />
          {/* Marble white pillars */}
          <rect x="3" y="6" width="2" height="5" fill="#f8fafc" />
          <rect x="7" y="6" width="2" height="5" fill="#e2e8f0" />
          <rect x="11" y="6" width="2" height="5" fill="#f8fafc" />
          {/* Crimson emperor seal in center */}
          <rect x="7" y="7" width="2" height="2" fill="#dc2626" />
          {/* Silver stone base */}
          <rect x="2" y="12" width="12" height="1" fill="#cbd5e1" />
        </svg>
      );

    // 红黑伯爵：红黑珐琅圣杯 + 银质杯座
    case 'blood_baron':
      return (
        <svg viewBox="0 0 16 14" className="pf-gold-svg" shapeRendering="crispEdges">
          <rect x="3" y="1" width="10" height="8" fill="#111827" />
          <rect x="6" y="9" width="4" height="2" fill="#111827" />
          <rect x="3" y="11" width="10" height="3" fill="#111827" />
          {/* Split crimson / obsidian cup */}
          <rect x="4" y="2" width="4" height="6" fill="#dc2626" />
          <rect x="5" y="3" width="1" height="3" fill="#fca5a5" />
          <rect x="8" y="2" width="4" height="6" fill="#1f2937" />
          <rect x="10" y="3" width="1" height="3" fill="#64748b" />
          {/* Silver stem & base */}
          <rect x="7" y="9" width="2" height="2" fill="#cbd5e1" />
          <rect x="4" y="12" width="8" height="1" fill="#e2e8f0" />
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
