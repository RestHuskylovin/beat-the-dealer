import React from 'react';

export type CardBackId = 'crimson' | 'royal' | 'emerald' | 'cyber';
export type MahjongCardBackId = 'mj_classic' | 'mj_yuanbao' | 'mj_bamboo' | 'mj_cloud';
export type DiceCardBackId = 'dice_question' | 'dice_crimson' | 'dice_cyber' | 'dice_chip';
export type AnyCardBackId = CardBackId | MahjongCardBackId | DiceCardBackId;

export const CARD_BACK_OPTIONS: { id: CardBackId; label: string }[] = [
  { id: 'crimson', label: '经典红菱' },
  { id: 'royal', label: '皇家蓝金' },
  { id: 'emerald', label: '翡翠赌桌' },
  { id: 'cyber', label: '霓虹黑金' },
];

export const MAHJONG_CARD_BACK_OPTIONS: { id: MahjongCardBackId; label: string; file: string }[] = [
  { id: 'mj_classic', label: '经典素竹绿', file: 'mj_back_classic.png' },
  { id: 'mj_yuanbao', label: '金玉元宝', file: 'mj_back_yuanbao.png' },
  { id: 'mj_bamboo', label: '翠竹斜节', file: 'mj_back_bamboo.png' },
  { id: 'mj_cloud', label: '青玉浮云', file: 'mj_back_cloud.png' },
];

export const DICE_CARD_BACK_OPTIONS: { id: DiceCardBackId; label: string; file: string }[] = [
  { id: 'dice_question', label: '暗金霓虹问号', file: 'dice_back_question.png' },
  { id: 'dice_crimson', label: '绯红金菱纹', file: 'dice_back_crimson.png' },
  { id: 'dice_cyber', label: '赛博青粉霓虹', file: 'dice_back_cyber.png' },
  { id: 'dice_chip', label: '黑金筹码徽章', file: 'dice_back_chip.png' },
];

interface CardBackProps {
  styleId: AnyCardBackId;
  className?: string;
  version?: string;
}

/**
 * Retro pixel card backs:
 * - Stage 1 Poker: 4 bespoke 32x40 (exact 4:5) SVG card backs
 * - Stage 2 Mahjong: 4 bespoke 48x64 rounded emerald-jade 3D tile back PNGs
 */
export const CardBack: React.FC<CardBackProps> = ({ styleId, className = '', version = 'v0.35.11' }) => {
  const mjOpt = MAHJONG_CARD_BACK_OPTIONS.find((o) => o.id === styleId);
  if (mjOpt) {
    return (
      <div className={`px-card-back-root mj-tile-back ${className}`}>
        <img
          src={`assets/mahjong/${mjOpt.file}?v=${version}`}
          alt=""
          className="px-card-back-img"
          draggable={false}
        />
      </div>
    );
  }
  const diceOpt = DICE_CARD_BACK_OPTIONS.find((o) => o.id === styleId);
  if (diceOpt) {
    return (
      <div className={`px-card-back-root mj-tile-back dice-tile-back ${className}`}>
        <img
          src={`assets/dice/${diceOpt.file}?v=${version}`}
          alt=""
          className="px-card-back-img"
          draggable={false}
        />
      </div>
    );
  }
  const renderBackSvg = () => {
    switch (styleId) {
      // 1. 经典红菱：赌场经典猩红菱格 + 象牙白外框 + 鎏金四角与星徽
      case 'crimson':
        return (
          <svg viewBox="0 0 32 40" className="px-card-back-svg" shapeRendering="crispEdges">
            {/* Crisp ivory outer rim */}
            <rect x="0" y="0" width="32" height="40" fill="#111827" />
            <rect x="1" y="1" width="30" height="38" fill="#f8fafc" />
            <rect x="2" y="2" width="28" height="36" fill="#991b1b" />
            {/* Gold inner frame */}
            <rect x="3" y="3" width="26" height="34" fill="#fbbf24" />
            <rect x="4" y="4" width="24" height="32" fill="#b91c1c" />
            {/* Subtle pixel diamond lattice */}
            <rect x="6" y="6" width="2" height="2" fill="#991b1b" />
            <rect x="10" y="6" width="2" height="2" fill="#991b1b" />
            <rect x="14" y="6" width="4" height="2" fill="#991b1b" />
            <rect x="20" y="6" width="2" height="2" fill="#991b1b" />
            <rect x="24" y="6" width="2" height="2" fill="#991b1b" />
            <rect x="8" y="10" width="2" height="2" fill="#991b1b" />
            <rect x="22" y="10" width="2" height="2" fill="#991b1b" />
            <rect x="6" y="14" width="2" height="2" fill="#991b1b" />
            <rect x="24" y="14" width="2" height="2" fill="#991b1b" />
            <rect x="6" y="24" width="2" height="2" fill="#991b1b" />
            <rect x="24" y="24" width="2" height="2" fill="#991b1b" />
            <rect x="8" y="28" width="2" height="2" fill="#991b1b" />
            <rect x="22" y="28" width="2" height="2" fill="#991b1b" />
            <rect x="6" y="32" width="2" height="2" fill="#991b1b" />
            <rect x="10" y="32" width="2" height="2" fill="#991b1b" />
            <rect x="14" y="32" width="4" height="2" fill="#991b1b" />
            <rect x="20" y="32" width="2" height="2" fill="#991b1b" />
            <rect x="24" y="32" width="2" height="2" fill="#991b1b" />
            {/* Corner gold studs */}
            <rect x="5" y="5" width="2" height="2" fill="#fef08a" />
            <rect x="25" y="5" width="2" height="2" fill="#fef08a" />
            <rect x="5" y="33" width="2" height="2" fill="#fef08a" />
            <rect x="25" y="33" width="2" height="2" fill="#fef08a" />
            {/* Center ornate diamond medallion */}
            <rect x="15" y="11" width="2" height="18" fill="#7f1d1d" />
            <rect x="12" y="14" width="8" height="12" fill="#7f1d1d" />
            <rect x="9" y="17" width="14" height="6" fill="#7f1d1d" />
            <rect x="15" y="12" width="2" height="16" fill="#fbbf24" />
            <rect x="13" y="15" width="6" height="10" fill="#fbbf24" />
            <rect x="10" y="18" width="12" height="4" fill="#fbbf24" />
            <rect x="14" y="16" width="4" height="8" fill="#fef08a" />
            <rect x="12" y="19" width="8" height="2" fill="#fef08a" />
            <rect x="15" y="19" width="2" height="2" fill="#dc2626" />
          </svg>
        );

      // 2. 皇家蓝金：午夜皇家蓝 + 鎏金卷边 + 像素皇冠纹章
      case 'royal':
        return (
          <svg viewBox="0 0 32 40" className="px-card-back-svg" shapeRendering="crispEdges">
            <rect x="0" y="0" width="32" height="40" fill="#0f172a" />
            <rect x="1" y="1" width="30" height="38" fill="#e2e8f0" />
            <rect x="2" y="2" width="28" height="36" fill="#1e3a8a" />
            <rect x="3" y="3" width="26" height="34" fill="#fbbf24" />
            <rect x="4" y="4" width="24" height="32" fill="#1e40af" />
            <rect x="5" y="5" width="22" height="30" fill="#172554" />
            {/* Ornate gold corners */}
            <rect x="5" y="5" width="4" height="1" fill="#fde047" />
            <rect x="5" y="5" width="1" height="4" fill="#fde047" />
            <rect x="23" y="5" width="4" height="1" fill="#fde047" />
            <rect x="26" y="5" width="1" height="4" fill="#fde047" />
            <rect x="5" y="34" width="4" height="1" fill="#fde047" />
            <rect x="5" y="31" width="1" height="4" fill="#fde047" />
            <rect x="23" y="34" width="4" height="1" fill="#fde047" />
            <rect x="26" y="31" width="1" height="4" fill="#fde047" />
            {/* Top & bottom royal stars */}
            <rect x="15" y="8" width="2" height="4" fill="#60a5fa" />
            <rect x="14" y="9" width="4" height="2" fill="#93c5fd" />
            <rect x="15" y="28" width="2" height="4" fill="#60a5fa" />
            <rect x="14" y="29" width="4" height="2" fill="#93c5fd" />
            {/* Center pixel crown emblem */}
            <rect x="9" y="16" width="14" height="8" fill="#0f172a" />
            <rect x="10" y="17" width="2" height="6" fill="#fbbf24" />
            <rect x="15" y="15" width="2" height="8" fill="#fde047" />
            <rect x="20" y="17" width="2" height="6" fill="#fbbf24" />
            <rect x="10" y="19" width="12" height="4" fill="#f59e0b" />
            <rect x="10" y="22" width="12" height="1" fill="#fef08a" />
            <rect x="12" y="20" width="2" height="2" fill="#38bdf8" />
            <rect x="15" y="20" width="2" height="2" fill="#f43f5e" />
            <rect x="18" y="20" width="2" height="2" fill="#38bdf8" />
          </svg>
        );

      // 3. 翡翠赌桌：深翠绿毡面 + 金边十字框 + 中心黄金黑桃
      case 'emerald':
        return (
          <svg viewBox="0 0 32 40" className="px-card-back-svg" shapeRendering="crispEdges">
            <rect x="0" y="0" width="32" height="40" fill="#052e16" />
            <rect x="1" y="1" width="30" height="38" fill="#fef3c7" />
            <rect x="2" y="2" width="28" height="36" fill="#065f46" />
            <rect x="3" y="3" width="26" height="34" fill="#eab308" />
            <rect x="4" y="4" width="24" height="32" fill="#047857" />
            {/* Decorative inner border */}
            <rect x="6" y="6" width="20" height="28" fill="#064e3b" />
            <rect x="7" y="7" width="18" height="26" fill="#065f46" />
            {/* Subtle vertical stripes */}
            <rect x="10" y="7" width="1" height="26" fill="#047857" />
            <rect x="15" y="7" width="2" height="26" fill="#047857" />
            <rect x="21" y="7" width="1" height="26" fill="#047857" />
            {/* Gold corner pips */}
            <rect x="8" y="8" width="2" height="2" fill="#fde047" />
            <rect x="22" y="8" width="2" height="2" fill="#fde047" />
            <rect x="8" y="30" width="2" height="2" fill="#fde047" />
            <rect x="22" y="30" width="2" height="2" fill="#fde047" />
            {/* Center Golden Spade crest */}
            <rect x="15" y="13" width="2" height="2" fill="#fde047" />
            <rect x="13" y="15" width="6" height="2" fill="#fbbf24" />
            <rect x="11" y="17" width="10" height="4" fill="#fbbf24" />
            <rect x="12" y="21" width="3" height="2" fill="#f59e0b" />
            <rect x="17" y="21" width="3" height="2" fill="#f59e0b" />
            <rect x="15" y="21" width="2" height="5" fill="#fde047" />
            <rect x="13" y="25" width="6" height="2" fill="#fbbf24" />
            <rect x="14" y="17" width="2" height="2" fill="#fef08a" />
          </svg>
        );

      // 4. 霓虹黑金：曜石黑底 + 赛博青粉边框 + 发光棱镜核心
      case 'cyber':
      default:
        return (
          <svg viewBox="0 0 32 40" className="px-card-back-svg" shapeRendering="crispEdges">
            <rect x="0" y="0" width="32" height="40" fill="#020617" />
            <rect x="1" y="1" width="30" height="38" fill="#38bdf8" />
            <rect x="2" y="2" width="28" height="36" fill="#0f172a" />
            <rect x="3" y="3" width="26" height="34" fill="#f472b6" />
            <rect x="4" y="4" width="24" height="32" fill="#090d16" />
            {/* Cyber corner brackets */}
            <rect x="5" y="5" width="5" height="1" fill="#67e8f9" />
            <rect x="5" y="5" width="1" height="5" fill="#67e8f9" />
            <rect x="22" y="5" width="5" height="1" fill="#f472b6" />
            <rect x="26" y="5" width="1" height="5" fill="#f472b6" />
            <rect x="5" y="34" width="5" height="1" fill="#f472b6" />
            <rect x="5" y="30" width="1" height="5" fill="#f472b6" />
            <rect x="22" y="34" width="5" height="1" fill="#67e8f9" />
            <rect x="26" y="30" width="1" height="5" fill="#67e8f9" />
            {/* Circuit trace lines */}
            <rect x="15" y="6" width="2" height="5" fill="#1e293b" />
            <rect x="15" y="29" width="2" height="5" fill="#1e293b" />
            <rect x="6" y="19" width="4" height="2" fill="#1e293b" />
            <rect x="22" y="19" width="4" height="2" fill="#1e293b" />
            {/* Center glowing prismatic crystal */}
            <rect x="15" y="12" width="2" height="16" fill="#c084fc" />
            <rect x="13" y="14" width="6" height="12" fill="#a855f7" />
            <rect x="11" y="17" width="10" height="6" fill="#38bdf8" />
            <rect x="13" y="16" width="6" height="8" fill="#67e8f9" />
            <rect x="14" y="18" width="4" height="4" fill="#ffffff" />
            <rect x="15" y="19" width="2" height="2" fill="#f472b6" />
          </svg>
        );
    }
  };

  return <div className={`px-card-back-root ${className}`}>{renderBackSvg()}</div>;
};
