import React from 'react';

interface GoldIconProps {
  cardId: string;
}

/**
 * Bespoke crisp 16x16 pixel emblems for the 6 Legendary Gold cards
 * (rendered cleanly in the upper center of the brushed-gold card above the suit icon).
 */
export const GoldIcon: React.FC<GoldIconProps> = ({ cardId }) => {
  switch (cardId) {
    // 皇家同花顺：像素王冠
    case 'royal_flush':
      return (
        <svg viewBox="0 0 16 14" className="pf-gold-svg" shapeRendering="crispEdges">
          <rect x="1" y="3" width="2" height="8" fill="#7c470b" />
          <rect x="13" y="3" width="2" height="8" fill="#7c470b" />
          <rect x="2" y="11" width="12" height="2" fill="#7c470b" />
          <rect x="2" y="4" width="2" height="7" fill="#f59e0b" />
          <rect x="4" y="6" width="2" height="5" fill="#d97706" />
          <rect x="6" y="2" width="4" height="9" fill="#fbbf24" />
          <rect x="10" y="6" width="2" height="5" fill="#d97706" />
          <rect x="12" y="4" width="2" height="7" fill="#f59e0b" />
          <rect x="7" y="2" width="2" height="2" fill="#fef08a" />
          <rect x="7" y="6" width="2" height="2" fill="#dc2626" />
          <rect x="3" y="8" width="2" height="2" fill="#0284c7" />
          <rect x="11" y="8" width="2" height="2" fill="#0284c7" />
          <rect x="2" y="10" width="12" height="1" fill="#fef08a" />
        </svg>
      );

    // 黄金王牌：闪耀像素大 A
    case 'golden_ace':
      return (
        <svg viewBox="0 0 16 14" className="pf-gold-svg" shapeRendering="crispEdges">
          <rect x="6" y="1" width="4" height="2" fill="#7c470b" />
          <rect x="4" y="3" width="3" height="10" fill="#7c470b" />
          <rect x="9" y="3" width="3" height="10" fill="#7c470b" />
          <rect x="5" y="8" width="6" height="2" fill="#7c470b" />
          <rect x="7" y="2" width="2" height="2" fill="#fef08a" />
          <rect x="5" y="4" width="2" height="8" fill="#d97706" />
          <rect x="9" y="4" width="2" height="8" fill="#b45309" />
          <rect x="5" y="8" width="6" height="2" fill="#fbbf24" />
          <rect x="2" y="2" width="2" height="2" fill="#ffffff" />
          <rect x="13" y="4" width="2" height="2" fill="#fef08a" />
        </svg>
      );

    // 中央大帝：像素神殿/玉玺
    case 'center_emperor':
      return (
        <svg viewBox="0 0 16 14" className="pf-gold-svg" shapeRendering="crispEdges">
          <rect x="3" y="2" width="10" height="2" fill="#7c470b" />
          <rect x="2" y="4" width="12" height="2" fill="#b45309" />
          <rect x="3" y="6" width="2" height="5" fill="#92400e" />
          <rect x="7" y="6" width="2" height="5" fill="#d97706" />
          <rect x="11" y="6" width="2" height="5" fill="#92400e" />
          <rect x="2" y="11" width="12" height="2" fill="#7c470b" />
          <rect x="4" y="3" width="8" height="1" fill="#fef08a" />
          <rect x="7" y="7" width="2" height="2" fill="#fef08a" />
        </svg>
      );

    // 红黑伯爵：像素红黑勋章/圣杯
    case 'blood_baron':
      return (
        <svg viewBox="0 0 16 14" className="pf-gold-svg" shapeRendering="crispEdges">
          <rect x="4" y="1" width="8" height="7" fill="#18181b" />
          <rect x="5" y="2" width="3" height="5" fill="#dc2626" />
          <rect x="8" y="2" width="3" height="5" fill="#27272a" />
          <rect x="6" y="8" width="4" height="3" fill="#92400e" />
          <rect x="4" y="11" width="8" height="2" fill="#7c470b" />
          <rect x="5" y="11" width="6" height="1" fill="#fbbf24" />
        </svg>
      );

    // 黄金左轮：像素六发弹巢
    case 'revolver_six':
      return (
        <svg viewBox="0 0 16 14" className="pf-gold-svg" shapeRendering="crispEdges">
          <rect x="5" y="1" width="6" height="12" fill="#7c470b" />
          <rect x="3" y="3" width="10" height="8" fill="#7c470b" />
          <rect x="5" y="2" width="6" height="10" fill="#d97706" />
          <rect x="4" y="4" width="8" height="6" fill="#f59e0b" />
          {/* 6 cylinder chambers */}
          <rect x="7" y="3" width="2" height="2" fill="#18181b" />
          <rect x="7" y="9" width="2" height="2" fill="#18181b" />
          <rect x="4" y="5" width="2" height="2" fill="#18181b" />
          <rect x="10" y="5" width="2" height="2" fill="#18181b" />
          <rect x="4" y="8" width="2" height="2" fill="#18181b" />
          <rect x="10" y="8" width="2" height="2" fill="#18181b" />
          <rect x="7" y="6" width="2" height="2" fill="#fef08a" />
        </svg>
      );

    // 点金筹码：像素厚金筹码
    case 'midas_chip':
    default:
      return (
        <svg viewBox="0 0 16 14" className="pf-gold-svg" shapeRendering="crispEdges">
          <rect x="4" y="1" width="8" height="12" fill="#7c470b" />
          <rect x="2" y="3" width="12" height="8" fill="#7c470b" />
          <rect x="4" y="2" width="8" height="10" fill="#f59e0b" />
          <rect x="3" y="4" width="10" height="6" fill="#fbbf24" />
          <rect x="6" y="4" width="4" height="6" fill="#fef08a" />
          <rect x="5" y="5" width="6" height="4" fill="#b45309" />
          <rect x="7" y="6" width="2" height="2" fill="#fef08a" />
        </svg>
      );
  }
};
