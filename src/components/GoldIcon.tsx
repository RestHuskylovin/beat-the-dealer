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
    // 皇家同花顺：高清 28x24 冰蓝白银多面切割巨钻（底尖干净收拢，零突出！）
    case 'royal_flush':
      return (
        <svg viewBox="0 0 28 24" className="pf-gold-svg" shapeRendering="crispEdges">
          {/* Crisp dark outer silhouette with clean tapered tip */}
          <rect x="7" y="2" width="14" height="2" fill="#111827" />
          <rect x="5" y="4" width="18" height="2" fill="#111827" />
          <rect x="3" y="6" width="22" height="2" fill="#111827" />
          <rect x="2" y="8" width="24" height="3" fill="#111827" />
          <rect x="4" y="11" width="20" height="2" fill="#111827" />
          <rect x="6" y="13" width="16" height="2" fill="#111827" />
          <rect x="8" y="15" width="12" height="2" fill="#111827" />
          <rect x="10" y="17" width="8" height="2" fill="#111827" />
          <rect x="12" y="19" width="4" height="1" fill="#111827" />

          {/* Crown top facets (ice-white & sky cyan) */}
          <rect x="8" y="3" width="12" height="2" fill="#e0f2fe" />
          <rect x="6" y="5" width="16" height="2" fill="#7dd3fc" />
          <rect x="9" y="5" width="10" height="2" fill="#ffffff" />
          <rect x="4" y="7" width="20" height="2" fill="#38bdf8" />
          <rect x="8" y="7" width="12" height="2" fill="#bae6fd" />
          <rect x="11" y="7" width="6" height="2" fill="#ffffff" />

          {/* Lower pavilion facets (rich sapphire blue -> bright cyan core) */}
          <rect x="4" y="9" width="20" height="2" fill="#0284c7" />
          <rect x="6" y="11" width="16" height="2" fill="#0369a1" />
          <rect x="8" y="13" width="12" height="2" fill="#0284c7" />
          <rect x="10" y="15" width="8" height="2" fill="#0369a1" />
          <rect x="12" y="17" width="4" height="2" fill="#38bdf8" />

          {/* Bright diagonal specular facet cuts */}
          <rect x="10" y="9" width="8" height="2" fill="#7dd3fc" />
          <rect x="11" y="11" width="6" height="2" fill="#38bdf8" />
          <rect x="12" y="13" width="4" height="2" fill="#7dd3fc" />
          <rect x="13" y="15" width="2" height="2" fill="#bae6fd" />
          <rect x="5" y="9" width="3" height="1" fill="#bae6fd" />
          <rect x="20" y="9" width="3" height="1" fill="#075985" />
          <rect x="17" y="11" width="4" height="2" fill="#075985" />
          <rect x="15" y="13" width="4" height="2" fill="#075985" />

          {/* Tiny sparkle accents */}
          <rect x="2" y="3" width="2" height="2" fill="#ffffff" />
          <rect x="24" y="4" width="2" height="2" fill="#bae6fd" />
        </svg>
      );

    // 黄金王牌：高清 28x24 经典扑克衬线大 A（流畅斜边 + 清晰镂空 + 精致底衬线）
    case 'golden_ace':
      return (
        <svg viewBox="0 0 28 24" className="pf-gold-svg" shapeRendering="crispEdges">
          {/* Smooth high-res dark outline of classic serif poker 'A' (center triangle 100% transparent!) */}
          <rect x="12" y="1" width="4" height="2" fill="#111827" />
          <rect x="11" y="3" width="6" height="2" fill="#111827" />
          <rect x="10" y="5" width="4" height="3" fill="#111827" />
          <rect x="14" y="5" width="4" height="3" fill="#111827" />
          <rect x="9" y="8" width="4" height="3" fill="#111827" />
          <rect x="15" y="8" width="4" height="3" fill="#111827" />
          <rect x="8" y="11" width="4" height="3" fill="#111827" />
          <rect x="16" y="11" width="4" height="3" fill="#111827" />
          {/* Crossbar outline */}
          <rect x="7" y="13" width="14" height="4" fill="#111827" />
          {/* Lower legs outline */}
          <rect x="6" y="17" width="5" height="3" fill="#111827" />
          <rect x="17" y="17" width="5" height="3" fill="#111827" />
          {/* Classic poker serif feet outline */}
          <rect x="4" y="19" width="8" height="4" fill="#111827" />
          <rect x="16" y="19" width="8" height="4" fill="#111827" />

          {/* Crisp Crimson 'A' Fill */}
          <rect x="13" y="2" width="2" height="3" fill="#dc2626" />
          <rect x="12" y="4" width="2" height="2" fill="#dc2626" />
          <rect x="14" y="4" width="2" height="2" fill="#b91c1c" />
          {/* Left diagonal leg */}
          <rect x="11" y="6" width="2" height="3" fill="#dc2626" />
          <rect x="10" y="9" width="2" height="3" fill="#dc2626" />
          <rect x="9" y="12" width="2" height="3" fill="#dc2626" />
          <rect x="8" y="15" width="2" height="3" fill="#dc2626" />
          <rect x="7" y="18" width="2" height="3" fill="#dc2626" />
          {/* Right diagonal leg */}
          <rect x="15" y="6" width="2" height="3" fill="#b91c1c" />
          <rect x="16" y="9" width="2" height="3" fill="#b91c1c" />
          <rect x="17" y="12" width="2" height="3" fill="#b91c1c" />
          <rect x="18" y="15" width="2" height="3" fill="#b91c1c" />
          <rect x="19" y="18" width="2" height="3" fill="#b91c1c" />
          {/* Clean crossbar */}
          <rect x="9" y="14" width="10" height="2" fill="#dc2626" />
          {/* Serif feet */}
          <rect x="5" y="20" width="6" height="2" fill="#dc2626" />
          <rect x="17" y="20" width="6" height="2" fill="#b91c1c" />

          {/* Specular white/rose highlights */}
          <rect x="13" y="2" width="1" height="2" fill="#ffffff" />
          <rect x="11" y="6" width="1" height="3" fill="#fca5a5" />
          <rect x="10" y="9" width="1" height="3" fill="#fca5a5" />
          <rect x="10" y="14" width="8" height="1" fill="#ffffff" />
          <rect x="5" y="20" width="5" height="1" fill="#fca5a5" />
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

    // 红黑伯爵：高清 32x24 精细丝绸左红右黑蝴蝶领结（弧形蝶翼 + 立体褶皱 + 精致领结扣）
    case 'blood_baron':
      return (
        <svg viewBox="0 0 32 24" className="pf-gold-svg" shapeRendering="crispEdges">
          {/* Smooth high-res dark outline of curved silk butterfly bowtie */}
          {/* Left curved wing */}
          <rect x="4" y="2" width="4" height="1" fill="#111827" />
          <rect x="3" y="3" width="7" height="2" fill="#111827" />
          <rect x="2" y="5" width="10" height="2" fill="#111827" />
          <rect x="1" y="7" width="13" height="10" fill="#111827" />
          <rect x="2" y="17" width="10" height="2" fill="#111827" />
          <rect x="3" y="19" width="7" height="2" fill="#111827" />
          <rect x="4" y="21" width="4" height="1" fill="#111827" />

          {/* Right curved wing */}
          <rect x="24" y="2" width="4" height="1" fill="#111827" />
          <rect x="22" y="3" width="7" height="2" fill="#111827" />
          <rect x="20" y="5" width="10" height="2" fill="#111827" />
          <rect x="18" y="7" width="13" height="10" fill="#111827" />
          <rect x="20" y="17" width="10" height="2" fill="#111827" />
          <rect x="22" y="19" width="7" height="2" fill="#111827" />
          <rect x="24" y="21" width="4" height="1" fill="#111827" />

          {/* Center knot outline */}
          <rect x="13" y="7" width="6" height="10" fill="#111827" />

          {/* Left Wing Fill: Rich Crimson Silk with curved highlight & inner pleats */}
          <rect x="4" y="3" width="4" height="18" fill="#dc2626" />
          <rect x="3" y="5" width="7" height="14" fill="#dc2626" />
          <rect x="2" y="7" width="10" height="10" fill="#dc2626" />
          <rect x="10" y="8" width="3" height="8" fill="#b91c1c" />
          {/* Silk sheen & pleats on left wing */}
          <rect x="4" y="4" width="3" height="2" fill="#fca5a5" />
          <rect x="3" y="6" width="2" height="4" fill="#f87171" />
          <rect x="7" y="9" width="6" height="1" fill="#991b1b" />
          <rect x="7" y="14" width="6" height="1" fill="#991b1b" />
          <rect x="6" y="11" width="5" height="2" fill="#ef4444" />
          <rect x="4" y="18" width="4" height="2" fill="#991b1b" />

          {/* Right Wing Fill: Deep Charcoal-Obsidian Silk with crisp silver pleats */}
          <rect x="24" y="3" width="4" height="18" fill="#1f2937" />
          <rect x="22" y="5" width="7" height="14" fill="#1f2937" />
          <rect x="20" y="7" width="10" height="10" fill="#1f2937" />
          <rect x="19" y="8" width="3" height="8" fill="#111827" />
          {/* Silk sheen & pleats on right wing */}
          <rect x="25" y="4" width="3" height="2" fill="#94a3b8" />
          <rect x="27" y="6" width="2" height="4" fill="#64748b" />
          <rect x="19" y="9" width="6" height="1" fill="#090c14" />
          <rect x="19" y="14" width="6" height="1" fill="#090c14" />
          <rect x="21" y="11" width="5" height="2" fill="#334155" />
          <rect x="24" y="18" width="4" height="2" fill="#0f172a" />

          {/* Center Sculpted Silver-White Knot */}
          <rect x="14" y="8" width="4" height="8" fill="#e2e8f0" />
          <rect x="14" y="8" width="4" height="2" fill="#ffffff" />
          <rect x="14" y="14" width="4" height="2" fill="#94a3b8" />
          <rect x="15" y="10" width="2" height="4" fill="#f8fafc" />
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
