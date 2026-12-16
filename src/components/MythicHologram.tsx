import React from 'react';

interface MythicHologramProps {
  cardId: string;
}

/**
 * Floating 3D-standing Pixel Holograms projected above ALL 5 Mythic cards!
 * Every hologram uses an iconic, bold 18x18 pixel silhouette with crisp 1px dark outline.
 */
export const MythicHologram: React.FC<MythicHologramProps> = ({ cardId }) => {
  const renderArt = () => {
    switch (cardId) {
      // 1. 神之发牌手：彩虹神冠 + 棱镜星芒
      case 'pack_god_hand':
        return (
          <svg viewBox="0 0 18 18" className="holo-pixel-svg" shapeRendering="crispEdges">
            <defs>
              <linearGradient id="holoCrownGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fde047" />
                <stop offset="35%" stopColor="#f472b6" />
                <stop offset="70%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#4ade80" />
              </linearGradient>
            </defs>
            <rect x="8" y="1" width="2" height="1" fill="#ffffff" />
            <rect x="7" y="2" width="4" height="1" fill="#67e8f9" />
            <rect x="8" y="3" width="2" height="1" fill="#ffffff" />
            <rect x="1" y="4" width="1" height="1" fill="#fde047" />
            <rect x="16" y="3" width="1" height="1" fill="#f472b6" />
            <rect x="2" y="6" width="2" height="1" fill="#0f172a" />
            <rect x="8" y="5" width="2" height="1" fill="#0f172a" />
            <rect x="14" y="6" width="2" height="1" fill="#0f172a" />
            <rect x="1" y="7" width="1" height="7" fill="#0f172a" />
            <rect x="16" y="7" width="1" height="7" fill="#0f172a" />
            <rect x="2" y="14" width="14" height="1" fill="#0f172a" />
            <rect x="2" y="7" width="2" height="7" fill="url(#holoCrownGrad)" />
            <rect x="4" y="9" width="2" height="5" fill="url(#holoCrownGrad)" />
            <rect x="6" y="8" width="1" height="6" fill="url(#holoCrownGrad)" />
            <rect x="7" y="6" width="4" height="8" fill="url(#holoCrownGrad)" />
            <rect x="11" y="8" width="1" height="6" fill="url(#holoCrownGrad)" />
            <rect x="12" y="9" width="2" height="5" fill="url(#holoCrownGrad)" />
            <rect x="14" y="7" width="2" height="7" fill="url(#holoCrownGrad)" />
            <rect x="8" y="6" width="2" height="1" fill="#ffffff" />
            <rect x="4" y="11" width="2" height="2" fill="#38bdf8" />
            <rect x="8" y="10" width="2" height="2" fill="#ffffff" />
            <rect x="12" y="11" width="2" height="2" fill="#f43f5e" />
            <rect x="2" y="13" width="14" height="1" fill="#fef08a" />
          </svg>
        );

      // 2. 疯狂小丑：三叉铃铛霓虹小丑帽
      case 'crazy_joker':
        return (
          <svg viewBox="0 0 18 18" className="holo-pixel-svg" shapeRendering="crispEdges">
            {/* Dark outline */}
            <rect x="1" y="5" width="3" height="3" fill="#0f172a" />
            <rect x="7" y="1" width="4" height="3" fill="#0f172a" />
            <rect x="14" y="5" width="3" height="3" fill="#0f172a" />
            <rect x="3" y="7" width="12" height="8" fill="#0f172a" />
            {/* Left horn (pink) */}
            <rect x="2" y="6" width="2" height="2" fill="#fde047" />
            <rect x="3" y="7" width="3" height="4" fill="#f43f5e" />
            <rect x="4" y="9" width="3" height="4" fill="#f472b6" />
            {/* Center horn (purple/cyan) */}
            <rect x="8" y="2" width="2" height="2" fill="#fde047" />
            <rect x="7" y="4" width="4" height="7" fill="#a855f7" />
            <rect x="8" y="4" width="2" height="5" fill="#c084fc" />
            {/* Right horn (cyan/green) */}
            <rect x="14" y="6" width="2" height="2" fill="#fde047" />
            <rect x="12" y="7" width="3" height="4" fill="#0ea5e9" />
            <rect x="11" y="9" width="3" height="4" fill="#38bdf8" />
            {/* Jester headband */}
            <rect x="4" y="12" width="10" height="2" fill="#fef08a" />
            <rect x="6" y="12" width="2" height="2" fill="#f43f5e" />
            <rect x="10" y="12" width="2" height="2" fill="#38bdf8" />
            {/* Glowing cheeky eyes underneath */}
            <rect x="6" y="15" width="2" height="1" fill="#fde047" />
            <rect x="10" y="15" width="2" height="1" fill="#fde047" />
          </svg>
        );

      // 3. 量子魔镜：悬浮双层发光菱形晶镜
      case 'quantum_mirror':
        return (
          <svg viewBox="0 0 18 18" className="holo-pixel-svg" shapeRendering="crispEdges">
            <defs>
              <linearGradient id="holoMirrorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="35%" stopColor="#67e8f9" />
                <stop offset="70%" stopColor="#c084fc" />
                <stop offset="100%" stopColor="#f472b6" />
              </linearGradient>
            </defs>
            {/* Outer diamond silhouette */}
            <rect x="8" y="1" width="2" height="16" fill="#0f172a" />
            <rect x="6" y="3" width="6" height="12" fill="#0f172a" />
            <rect x="4" y="5" width="10" height="8" fill="#0f172a" />
            <rect x="2" y="7" width="14" height="4" fill="#0f172a" />
            {/* Inner glowing mirror prism */}
            <rect x="8" y="2" width="2" height="14" fill="url(#holoMirrorGrad)" />
            <rect x="6" y="4" width="6" height="10" fill="url(#holoMirrorGrad)" />
            <rect x="4" y="6" width="10" height="6" fill="url(#holoMirrorGrad)" />
            <rect x="3" y="8" width="12" height="2" fill="url(#holoMirrorGrad)" />
            {/* Diagonal white reflection streak */}
            <rect x="7" y="4" width="2" height="2" fill="#ffffff" />
            <rect x="5" y="6" width="2" height="2" fill="#ffffff" />
            <rect x="9" y="8" width="2" height="2" fill="#ffffff" opacity="0.85" />
            {/* Orbiting twin mirror shards */}
            <rect x="1" y="3" width="2" height="2" fill="#67e8f9" />
            <rect x="15" y="13" width="2" height="2" fill="#f472b6" />
          </svg>
        );

      // 4. 超暴新星：高能闪电爆星
      case 'overcrit_nova':
        return (
          <svg viewBox="0 0 18 18" className="holo-pixel-svg" shapeRendering="crispEdges">
            {/* Dark outline */}
            <rect x="8" y="1" width="5" height="2" fill="#0f172a" />
            <rect x="6" y="3" width="6" height="3" fill="#0f172a" />
            <rect x="4" y="6" width="10" height="4" fill="#0f172a" />
            <rect x="6" y="10" width="7" height="3" fill="#0f172a" />
            <rect x="5" y="13" width="5" height="4" fill="#0f172a" />
            {/* Blazing lightning bolt core */}
            <rect x="9" y="2" width="3" height="2" fill="#fef08a" />
            <rect x="7" y="4" width="4" height="2" fill="#fde047" />
            <rect x="5" y="6" width="5" height="3" fill="#fbbf24" />
            <rect x="7" y="7" width="6" height="2" fill="#ffffff" />
            <rect x="8" y="9" width="4" height="3" fill="#f97316" />
            <rect x="7" y="12" width="3" height="2" fill="#f43f5e" />
            <rect x="6" y="14" width="2" height="2" fill="#fde047" />
            {/* Crit spark cross */}
            <rect x="2" y="3" width="2" height="1" fill="#67e8f9" />
            <rect x="14" y="12" width="2" height="1" fill="#fde047" />
            <rect x="15" y="4" width="1" height="2" fill="#f472b6" />
          </svg>
        );

      // 5. 千面舞者：全黑边封闭棱彩像素大问号（竖干底宽与下方圆点 100% 等宽对齐！）
      case 'thousand_mask':
        return (
          <svg viewBox="0 0 18 18" className="holo-pixel-svg" shapeRendering="crispEdges">
            {/* Complete 1px dark outline sealing the entire upper hook & stem (hollow arch at x=7..10, y=5) */}
            <rect x="4" y="1" width="10" height="1" fill="#1e1b4b" />
            <rect x="3" y="2" width="12" height="3" fill="#1e1b4b" />
            <rect x="3" y="5" width="4" height="2" fill="#1e1b4b" />
            <rect x="11" y="5" width="4" height="1" fill="#1e1b4b" />
            <rect x="9" y="6" width="6" height="1" fill="#1e1b4b" />
            <rect x="8" y="7" width="6" height="1" fill="#1e1b4b" />
            <rect x="7" y="8" width="6" height="1" fill="#1e1b4b" />
            <rect x="7" y="9" width="5" height="1" fill="#1e1b4b" />
            {/* Stem bottom & seal (exact width 4px: x=7..10, matching the dot below!) */}
            <rect x="7" y="10" width="4" height="3" fill="#1e1b4b" />

            {/* Rainbow fill inside upper question mark */}
            <rect x="4" y="2" width="10" height="2" fill="#f472b6" />
            <rect x="4" y="4" width="2" height="2" fill="#fb7185" />
            <rect x="12" y="3" width="2" height="3" fill="#fde047" />
            <rect x="10" y="6" width="4" height="1" fill="#fde047" />
            <rect x="9" y="7" width="4" height="1" fill="#4ade80" />
            <rect x="8" y="8" width="4" height="1" fill="#38bdf8" />
            <rect x="8" y="9" width="2" height="1" fill="#38bdf8" />
            <rect x="8" y="10" width="2" height="2" fill="#c084fc" />

            {/* Crisp white specular highlights */}
            <rect x="5" y="2" width="2" height="1" fill="#ffffff" />
            <rect x="12" y="4" width="1" height="2" fill="#ffffff" />
            <rect x="8" y="9" width="1" height="1" fill="#ffffff" />

            {/* Bottom dot: exact same 4px outline (x=7..10) & 2px fill (x=8..9) as stem bottom! */}
            <rect x="7" y="14" width="4" height="4" fill="#1e1b4b" />
            <rect x="8" y="15" width="2" height="2" fill="#fde047" />
            <rect x="8" y="15" width="1" height="1" fill="#ffffff" />

            {/* Twinkling side sparkles */}
            <rect x="1" y="4" width="1" height="1" fill="#67e8f9" />
            <rect x="16" y="10" width="1" height="1" fill="#f472b6" />
            <rect x="2" y="13" width="1" height="1" fill="#fde047" />
          </svg>
        );

      // 6. 招财猫：白身红项圈金铃铛 + 清晰分离的举爪招财像素猫 + 金币小判
      case 'lucky_cat':
        return (
          <svg viewBox="0 0 20 18" className="holo-pixel-svg" shapeRendering="crispEdges">
            {/* Crisp 1px dark silhouette outline (head & body on x=2..12, clean gap at x=13!) */}
            <rect x="3" y="1" width="3" height="3" fill="#0f172a" />
            <rect x="9" y="1" width="3" height="3" fill="#0f172a" />
            <rect x="2" y="3" width="11" height="7" fill="#0f172a" />
            <rect x="2" y="10" width="11" height="7" fill="#0f172a" />
            {/* Shoulder joint connecting body to paw below head level (y=11..14) */}
            <rect x="12" y="11" width="4" height="3" fill="#0f172a" />
            {/* Separate raised beckoning paw on x=14..18 (clear gap at x=13 next to head!) */}
            <rect x="15" y="3" width="3" height="1" fill="#0f172a" />
            <rect x="14" y="4" width="5" height="8" fill="#0f172a" />

            {/* Ears (pink inner) */}
            <rect x="4" y="2" width="1" height="2" fill="#fb7185" />
            <rect x="10" y="2" width="1" height="2" fill="#fb7185" />

            {/* Plump cream cat head & body */}
            <rect x="3" y="4" width="9" height="6" fill="#fffbeb" />
            <rect x="3" y="11" width="9" height="5" fill="#fef3c7" />
            <rect x="4" y="11" width="7" height="4" fill="#fffbeb" />

            {/* Golden forehead charm stripe */}
            <rect x="6" y="4" width="3" height="1" fill="#f59e0b" />
            <rect x="7" y="5" width="1" height="1" fill="#fbbf24" />

            {/* Happy crescent eyes & rosy cheeks */}
            <rect x="4" y="6" width="2" height="1" fill="#0f172a" />
            <rect x="9" y="6" width="2" height="1" fill="#0f172a" />
            <rect x="3" y="7" width="1" height="1" fill="#fda4af" />
            <rect x="11" y="7" width="1" height="1" fill="#fda4af" />
            {/* Cute pink nose & smile */}
            <rect x="7" y="7" width="1" height="1" fill="#f43f5e" />
            <rect x="6" y="8" width="3" height="1" fill="#f43f5e" />
            <rect x="7" y="8" width="1" height="1" fill="#fffbeb" />

            {/* Bright red lucky collar + gleaming gold bell */}
            <rect x="3" y="10" width="9" height="1" fill="#ef4444" />
            <rect x="6" y="10" width="3" height="2" fill="#f59e0b" />
            <rect x="7" y="10" width="1" height="2" fill="#fef08a" />

            {/* Golden koban coin held on belly */}
            <rect x="5" y="12" width="5" height="4" fill="#d97706" />
            <rect x="6" y="12" width="3" height="4" fill="#fde047" />
            <rect x="7" y="13" width="1" height="2" fill="#b45309" />

            {/* Shoulder connector & raised beckoning paw with pink pad */}
            <rect x="12" y="12" width="3" height="1" fill="#fffbeb" />
            <rect x="15" y="4" width="3" height="8" fill="#fffbeb" />
            <rect x="16" y="5" width="1" height="2" fill="#fb7185" />
            <rect x="15" y="4" width="1" height="1" fill="#ffffff" />

            {/* Lucky sparkles */}
            <rect x="0" y="2" width="1" height="1" fill="#fde047" />
            <rect x="19" y="2" width="1" height="1" fill="#67e8f9" />
            <rect x="0" y="13" width="1" height="1" fill="#f472b6" />
          </svg>
        );

      default:
        return null;
    }
  };

  const art = renderArt();
  if (!art) return null;

  return (
    <div className="holo-proj-stage" aria-hidden="true">
      <div className="holo-emitter-ring" />
      <div className="holo-light-cone" />
      <div className="holo-float-unit">{art}</div>
    </div>
  );
};
