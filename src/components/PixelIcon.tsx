import React from 'react';

export type PixelIconName =
  | 'fist'
  | 'dust'
  | 'pack_basic'
  | 'pack_gold'
  | 'pack_mythic'
  | 'crown'
  | 'skull'
  | 'gear'
  | 'reset'
  | 'bolt'
  | 'grid'
  | 'clover'
  | 'flame'
  | 'crit'
  | 'echo'
  | 'dex';

interface PixelIconProps {
  name: PixelIconName;
  size?: number;
  className?: string;
}

/**
 * Unified 16x16 crisp-edge retro pixel icons replacing OS emojis across HUD, packs, talents & modals.
 */
export const PixelIcon: React.FC<PixelIconProps> = ({ name, size = 18, className = '' }) => {
  const renderSvg = () => {
    switch (name) {
      // 1. 像素红金重拳 (Brand, Punch Button, Punch Pips)
      case 'fist':
        return (
          <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
            <rect x="3" y="2" width="10" height="2" fill="#0f172a" />
            <rect x="2" y="4" width="12" height="7" fill="#0f172a" />
            <rect x="3" y="11" width="10" height="3" fill="#0f172a" />
            {/* Knuckles */}
            <rect x="3" y="3" width="2" height="4" fill="#fde68a" />
            <rect x="6" y="3" width="2" height="4" fill="#fde68a" />
            <rect x="9" y="3" width="2" height="4" fill="#fcd34d" />
            <rect x="12" y="4" width="1" height="4" fill="#f59e0b" />
            {/* Glove body */}
            <rect x="3" y="7" width="10" height="4" fill="#ef4444" />
            <rect x="3" y="7" width="10" height="1" fill="#f87171" />
            <rect x="4" y="9" width="8" height="2" fill="#dc2626" />
            {/* Wrist cuff */}
            <rect x="4" y="11" width="8" height="2" fill="#fbbf24" />
            <rect x="5" y="11" width="6" height="1" fill="#fef08a" />
          </svg>
        );

      // 2. 紫粉像素卡尘晶体
      case 'dust':
        return (
          <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
            <rect x="7" y="1" width="2" height="2" fill="#0f172a" />
            <rect x="5" y="3" width="6" height="3" fill="#0f172a" />
            <rect x="3" y="6" width="10" height="4" fill="#0f172a" />
            <rect x="5" y="10" width="6" height="3" fill="#0f172a" />
            <rect x="7" y="13" width="2" height="2" fill="#0f172a" />
            <rect x="7" y="2" width="2" height="12" fill="#c084fc" />
            <rect x="5" y="4" width="6" height="8" fill="#a855f7" />
            <rect x="4" y="7" width="8" height="2" fill="#e879f9" />
            <rect x="6" y="4" width="2" height="3" fill="#ffffff" />
            <rect x="12" y="2" width="2" height="2" fill="#f472b6" />
            <rect x="2" y="11" width="2" height="2" fill="#38bdf8" />
          </svg>
        );

      // 3. 街头纸包
      case 'pack_basic':
        return (
          <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
            <rect x="3" y="1" width="10" height="14" fill="#0f172a" />
            <rect x="4" y="2" width="8" height="12" fill="#64748b" />
            <rect x="4" y="2" width="8" height="2" fill="#cbd5e1" />
            <rect x="4" y="12" width="8" height="2" fill="#475569" />
            {/* Crimp teeth */}
            <rect x="5" y="2" width="1" height="1" fill="#334155" />
            <rect x="7" y="2" width="2" height="1" fill="#334155" />
            <rect x="10" y="2" width="1" height="1" fill="#334155" />
            {/* Center spade seal */}
            <rect x="6" y="6" width="4" height="4" fill="#e2e8f0" />
            <rect x="7" y="7" width="2" height="2" fill="#1e293b" />
          </svg>
        );

      // 4. 镀金卡包
      case 'pack_gold':
        return (
          <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
            <rect x="3" y="1" width="10" height="14" fill="#0f172a" />
            <rect x="4" y="2" width="8" height="12" fill="#f59e0b" />
            <rect x="4" y="2" width="8" height="2" fill="#fef08a" />
            <rect x="4" y="12" width="8" height="2" fill="#b45309" />
            <rect x="5" y="4" width="2" height="8" fill="#fde047" />
            {/* Center ruby emblem */}
            <rect x="6" y="6" width="4" height="4" fill="#ffffff" />
            <rect x="7" y="7" width="2" height="2" fill="#dc2626" />
            {/* Sparkles */}
            <rect x="1" y="3" width="2" height="2" fill="#fde047" />
            <rect x="13" y="11" width="2" height="2" fill="#fef08a" />
          </svg>
        );

      // 5. 彩光神包
      case 'pack_mythic':
        return (
          <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
            <rect x="3" y="1" width="10" height="14" fill="#0f172a" />
            <rect x="4" y="2" width="8" height="2" fill="#ffffff" />
            <rect x="4" y="4" width="8" height="2" fill="#f472b6" />
            <rect x="4" y="6" width="8" height="2" fill="#fde047" />
            <rect x="4" y="8" width="8" height="2" fill="#38bdf8" />
            <rect x="4" y="10" width="8" height="2" fill="#c084fc" />
            <rect x="4" y="12" width="8" height="2" fill="#ec4899" />
            {/* Star core */}
            <rect x="7" y="5" width="2" height="6" fill="#ffffff" />
            <rect x="5" y="7" width="6" height="2" fill="#ffffff" />
            <rect x="1" y="2" width="2" height="2" fill="#67e8f9" />
            <rect x="13" y="4" width="2" height="2" fill="#f472b6" />
            <rect x="1" y="12" width="2" height="2" fill="#fde047" />
          </svg>
        );

      // 6. 像素皇冠
      case 'crown':
        return (
          <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
            <rect x="1" y="4" width="14" height="9" fill="#0f172a" />
            <rect x="2" y="5" width="2" height="7" fill="#fbbf24" />
            <rect x="7" y="3" width="2" height="9" fill="#fde047" />
            <rect x="12" y="5" width="2" height="7" fill="#fbbf24" />
            <rect x="2" y="8" width="12" height="4" fill="#f59e0b" />
            <rect x="2" y="11" width="12" height="1" fill="#fef08a" />
            <rect x="4" y="9" width="2" height="2" fill="#38bdf8" />
            <rect x="7" y="9" width="2" height="2" fill="#ef4444" />
            <rect x="10" y="9" width="2" height="2" fill="#4ade80" />
          </svg>
        );

      // 7. 像素骷髅 (败北)
      case 'skull':
        return (
          <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
            <rect x="4" y="2" width="8" height="2" fill="#0f172a" />
            <rect x="2" y="4" width="12" height="7" fill="#0f172a" />
            <rect x="4" y="11" width="8" height="3" fill="#0f172a" />
            <rect x="4" y="3" width="8" height="7" fill="#f1f5f9" />
            <rect x="3" y="5" width="10" height="5" fill="#e2e8f0" />
            <rect x="5" y="10" width="6" height="3" fill="#cbd5e1" />
            <rect x="4" y="6" width="3" height="3" fill="#0f172a" />
            <rect x="9" y="6" width="3" height="3" fill="#0f172a" />
            <rect x="7" y="9" width="2" height="1" fill="#0f172a" />
            <rect x="6" y="11" width="1" height="2" fill="#0f172a" />
            <rect x="9" y="11" width="1" height="2" fill="#0f172a" />
          </svg>
        );

      // 8. 像素齿轮 (设置)
      case 'gear':
        return (
          <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
            <rect x="6" y="1" width="4" height="14" fill="#94a3b8" />
            <rect x="1" y="6" width="14" height="4" fill="#94a3b8" />
            <rect x="3" y="3" width="10" height="10" fill="#cbd5e1" />
            <rect x="5" y="5" width="6" height="6" fill="#0f172a" />
            <rect x="6" y="6" width="4" height="4" fill="#38bdf8" />
          </svg>
        );

      // 9. 像素九宫格 (扩展卡槽天赋)
      case 'grid':
        return (
          <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
            <rect x="1" y="1" width="14" height="14" fill="#0f172a" />
            <rect x="2" y="2" width="3" height="3" fill="#38bdf8" />
            <rect x="6" y="2" width="4" height="3" fill="#7dd3fc" />
            <rect x="11" y="2" width="3" height="3" fill="#38bdf8" />
            <rect x="2" y="6" width="3" height="4" fill="#7dd3fc" />
            <rect x="6" y="6" width="4" height="4" fill="#fde047" />
            <rect x="11" y="6" width="3" height="4" fill="#7dd3fc" />
            <rect x="2" y="11" width="3" height="3" fill="#38bdf8" />
            <rect x="6" y="11" width="4" height="3" fill="#7dd3fc" />
            <rect x="11" y="11" width="3" height="3" fill="#38bdf8" />
          </svg>
        );

      // 10. 像素四叶草 (幸运抽卡天赋)
      case 'clover':
        return (
          <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
            <rect x="5" y="1" width="6" height="5" fill="#0f172a" />
            <rect x="1" y="5" width="14" height="6" fill="#0f172a" />
            <rect x="5" y="10" width="6" height="4" fill="#0f172a" />
            <rect x="6" y="2" width="4" height="4" fill="#4ade80" />
            <rect x="2" y="6" width="4" height="4" fill="#22c55e" />
            <rect x="10" y="6" width="4" height="4" fill="#4ade80" />
            <rect x="6" y="9" width="4" height="4" fill="#22c55e" />
            <rect x="7" y="7" width="2" height="2" fill="#fde047" />
            <rect x="7" y="13" width="2" height="2" fill="#15803d" />
          </svg>
        );

      // 11. 像素火焰 (全局增幅 / 最高一拳)
      case 'flame':
        return (
          <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
            <rect x="7" y="1" width="3" height="3" fill="#f97316" />
            <rect x="5" y="3" width="6" height="4" fill="#ef4444" />
            <rect x="3" y="6" width="10" height="6" fill="#ef4444" />
            <rect x="4" y="12" width="8" height="3" fill="#dc2626" />
            <rect x="6" y="6" width="5" height="6" fill="#f97316" />
            <rect x="7" y="9" width="3" height="4" fill="#fde047" />
            <rect x="8" y="11" width="1" height="2" fill="#ffffff" />
          </svg>
        );

      // 12. 像素爆击星芒 (暴击精通)
      case 'crit':
        return (
          <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
            <rect x="7" y="1" width="2" height="14" fill="#fde047" />
            <rect x="1" y="7" width="14" height="2" fill="#fde047" />
            <rect x="3" y="3" width="10" height="10" fill="#f97316" />
            <rect x="5" y="5" width="6" height="6" fill="#fde047" />
            <rect x="7" y="7" width="2" height="2" fill="#ffffff" />
          </svg>
        );

      // 13. 像素回响双拳 (连环回响)
      case 'echo':
        return (
          <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
            <rect x="2" y="4" width="7" height="7" fill="#38bdf8" opacity="0.65" />
            <rect x="6" y="3" width="8" height="9" fill="#0f172a" />
            <rect x="7" y="4" width="6" height="7" fill="#c084fc" />
            <rect x="8" y="5" width="4" height="3" fill="#fde047" />
            <rect x="1" y="2" width="2" height="2" fill="#67e8f9" />
            <rect x="13" y="12" width="2" height="2" fill="#f472b6" />
          </svg>
        );

      // 14. 像素闪电 (天赋图标)
      case 'bolt':
        return (
          <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
            <rect x="7" y="1" width="5" height="3" fill="#0f172a" />
            <rect x="4" y="4" width="8" height="5" fill="#0f172a" />
            <rect x="5" y="9" width="6" height="6" fill="#0f172a" />
            <rect x="8" y="2" width="3" height="3" fill="#fef08a" />
            <rect x="5" y="5" width="6" height="3" fill="#fde047" />
            <rect x="7" y="8" width="3" height="3" fill="#f59e0b" />
            <rect x="6" y="11" width="2" height="3" fill="#fde047" />
          </svg>
        );

      // 15. 像素图鉴书
      case 'dex':
        return (
          <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
            <rect x="2" y="2" width="12" height="12" fill="#0f172a" />
            <rect x="3" y="3" width="10" height="10" fill="#d97706" />
            <rect x="3" y="3" width="2" height="10" fill="#92400e" />
            <rect x="6" y="5" width="6" height="2" fill="#fef08a" />
            <rect x="6" y="9" width="4" height="2" fill="#fde047" />
          </svg>
        );

      // 16. 像素重置箭头
      case 'reset':
      default:
        return (
          <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
            <rect x="4" y="3" width="8" height="2" fill="#f87171" />
            <rect x="10" y="5" width="2" height="6" fill="#f87171" />
            <rect x="4" y="11" width="8" height="2" fill="#f87171" />
            <rect x="3" y="2" width="2" height="5" fill="#fca5a5" />
            <rect x="2" y="4" width="5" height="2" fill="#fca5a5" />
          </svg>
        );
    }
  };

  return (
    <span
      className={`px-icon-wrap ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {renderSvg()}
    </span>
  );
};
