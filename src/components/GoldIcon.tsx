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
    // 皇家同花顺：詹姆斯式宽展三尖皇冠（三尖明显分开、深V镂空、零拥挤！）
    case 'royal_flush':
      return (
        <svg viewBox="0 0 18 14" className="pf-gold-svg" shapeRendering="crispEdges">
          {/* Dark crisp outline following 3 well-separated prongs */}
          {/* Left prong */}
          <rect x="0" y="3" width="3" height="2" fill="#111827" />
          <rect x="1" y="5" width="4" height="5" fill="#111827" />
          {/* Center tall prong */}
          <rect x="7" y="0" width="4" height="2" fill="#111827" />
          <rect x="6" y="2" width="6" height="8" fill="#111827" />
          {/* Right prong */}
          <rect x="15" y="3" width="3" height="2" fill="#111827" />
          <rect x="13" y="5" width="4" height="5" fill="#111827" />
          {/* Crown base band */}
          <rect x="2" y="9" width="14" height="4" fill="#111827" />

          {/* Silver-platinum fills (wide clean gaps at x=4..5 and x=12..13!) */}
          {/* Left wing */}
          <rect x="1" y="4" width="1" height="1" fill="#ffffff" />
          <rect x="2" y="5" width="2" height="4" fill="#e2e8f0" />
          {/* Center spike */}
          <rect x="8" y="1" width="2" height="2" fill="#ffffff" />
          <rect x="7" y="3" width="4" height="6" fill="#f8fafc" />
          {/* Right wing */}
          <rect x="16" y="4" width="1" height="1" fill="#ffffff" />
          <rect x="14" y="5" width="2" height="4" fill="#e2e8f0" />
          {/* Connecting lower bridge & royal purple base */}
          <rect x="3" y="9" width="12" height="1" fill="#cbd5e1" />
          <rect x="3" y="10" width="12" height="2" fill="#6b21a8" />

          {/* Center crimson ruby & side sapphire accents */}
          <rect x="8" y="6" width="2" height="2" fill="#dc2626" />
          <rect x="4" y="10" width="2" height="1" fill="#38bdf8" />
          <rect x="12" y="10" width="2" height="1" fill="#38bdf8" />
        </svg>
      );

    // 黄金王牌：修长纤细、真正镂空透底的猩红大字母 A
    case 'golden_ace':
      return (
        <svg viewBox="0 0 16 14" className="pf-gold-svg" shapeRendering="crispEdges">
          {/* Outer dark outline of slim A (center triangle x=7..8, y=5..7 is 100% transparent!) */}
          <rect x="6" y="0" width="4" height="2" fill="#111827" />
          <rect x="5" y="2" width="6" height="2" fill="#111827" />
          <rect x="4" y="4" width="3" height="4" fill="#111827" />
          <rect x="9" y="4" width="3" height="4" fill="#111827" />
          <rect x="3" y="7" width="10" height="4" fill="#111827" />
          <rect x="2" y="11" width="4" height="3" fill="#111827" />
          <rect x="10" y="11" width="4" height="3" fill="#111827" />

          {/* Slim crimson A strokes */}
          <rect x="7" y="1" width="2" height="2" fill="#dc2626" />
          <rect x="6" y="3" width="1" height="2" fill="#dc2626" />
          <rect x="9" y="3" width="1" height="2" fill="#b91c1c" />
          <rect x="5" y="4" width="1" height="4" fill="#dc2626" />
          <rect x="10" y="4" width="1" height="4" fill="#b91c1c" />
          <rect x="4" y="8" width="8" height="2" fill="#dc2626" />
          <rect x="3" y="10" width="2" height="3" fill="#dc2626" />
          <rect x="11" y="10" width="2" height="3" fill="#b91c1c" />

          {/* Crisp white specular highlights */}
          <rect x="7" y="1" width="1" height="1" fill="#ffffff" />
          <rect x="5" y="5" width="1" height="2" fill="#fca5a5" />
          <rect x="5" y="8" width="6" height="1" fill="#ffffff" />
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

    // 红黑伯爵：超清晰左红右黑蝴蝶领结
    case 'blood_baron':
      return (
        <svg viewBox="0 0 18 14" className="pf-gold-svg" shapeRendering="crispEdges">
          {/* Crisp dark bowtie silhouette */}
          <rect x="1" y="2" width="3" height="10" fill="#111827" />
          <rect x="4" y="3" width="3" height="8" fill="#111827" />
          <rect x="7" y="4" width="4" height="6" fill="#111827" />
          <rect x="11" y="3" width="3" height="8" fill="#111827" />
          <rect x="14" y="2" width="3" height="10" fill="#111827" />

          {/* Left wing: Bright Crimson */}
          <rect x="2" y="3" width="2" height="8" fill="#dc2626" />
          <rect x="4" y="4" width="3" height="6" fill="#b91c1c" />
          <rect x="2" y="4" width="1" height="3" fill="#fca5a5" />
          <rect x="5" y="6" width="2" height="2" fill="#dc2626" />

          {/* Right wing: Deep Obsidian Black with silver sheen */}
          <rect x="14" y="3" width="2" height="8" fill="#1f2937" />
          <rect x="11" y="4" width="3" height="6" fill="#334155" />
          <rect x="15" y="4" width="1" height="3" fill="#94a3b8" />
          <rect x="11" y="6" width="2" height="2" fill="#1f2937" />

          {/* Center silver-white bowtie knot */}
          <rect x="8" y="5" width="2" height="4" fill="#f8fafc" />
          <rect x="8" y="7" width="2" height="2" fill="#cbd5e1" />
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
