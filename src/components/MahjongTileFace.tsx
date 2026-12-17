import React from 'react';
import { CardDef, MahjongSuit } from '../types';

interface MahjongTileFaceProps {
  def: CardDef;
  size?: 'sm' | 'md' | 'lg';
}

const MJ_SUIT_COLOR: Record<MahjongSuit, string> = {
  wan: '#dc2626',
  tiao: '#15803d',
  tong: '#0284c7',
  zi: '#4c1d95',
};

const MJ_SUIT_TAG: Record<MahjongSuit, string> = {
  wan: '万',
  tiao: '条',
  tong: '筒',
  zi: '字',
};

/** Crisp pixel-art Mahjong centerpiece icon for Wan / Tiao / Tong / Zi & Mythic/Gold specials */
const MahjongPixelMotif: React.FC<{ def: CardDef }> = ({ def }) => {
  const mjSuit = def.mjSuit ?? 'zi';
  const color = MJ_SUIT_COLOR[mjSuit];

  // Special Mythic / Gold Mahjong Pixel Emblems
  if (def.id === 'mj_haidi') {
    // Crescent moon over jade sea waves (海底捞月)
    return (
      <svg viewBox="0 0 16 16" className="mj-pixel-svg" shapeRendering="crispEdges">
        <rect x="4" y="2" width="6" height="8" fill="#fde047" />
        <rect x="6" y="3" width="5" height="6" fill="#0f172a" />
        <rect x="1" y="11" width="14" height="2" fill="#38bdf8" />
        <rect x="2" y="13" width="12" height="2" fill="#0284c7" />
        <rect x="4" y="10" width="3" height="1" fill="#e0f2fe" />
        <rect x="10" y="10" width="3" height="1" fill="#e0f2fe" />
      </svg>
    );
  }
  if (def.id === 'mj_tianhu') {
    // Imperial jade-gold crown dragon emblem (天胡雀神)
    return (
      <svg viewBox="0 0 16 16" className="mj-pixel-svg" shapeRendering="crispEdges">
        <rect x="2" y="4" width="2" height="7" fill="#fbbf24" />
        <rect x="7" y="2" width="2" height="9" fill="#fde047" />
        <rect x="12" y="4" width="2" height="7" fill="#fbbf24" />
        <rect x="2" y="9" width="12" height="4" fill="#ef4444" />
        <rect x="4" y="10" width="8" height="2" fill="#fde047" />
        <rect x="7" y="10" width="2" height="2" fill="#34d399" />
      </svg>
    );
  }
  if (def.id === 'mj_guoshi' || def.id === 'mj_thirteen_orphans') {
    // Four-suit prismatic star crest (国士无双 / 十三幺)
    return (
      <svg viewBox="0 0 16 16" className="mj-pixel-svg" shapeRendering="crispEdges">
        <rect x="6" y="1" width="4" height="4" fill="#ef4444" />
        <rect x="6" y="11" width="4" height="4" fill="#16a34a" />
        <rect x="1" y="6" width="4" height="4" fill="#0284c7" />
        <rect x="11" y="6" width="4" height="4" fill="#a855f7" />
        <rect x="5" y="5" width="6" height="6" fill="#0f172a" />
        <rect x="6" y="6" width="4" height="4" fill="#fde047" />
      </svg>
    );
  }
  if (def.id === 'mj_kong_bloom') {
    // Crimson lotus blossom bursting from a kong tile (杠上开花)
    return (
      <svg viewBox="0 0 16 16" className="mj-pixel-svg" shapeRendering="crispEdges">
        <rect x="6" y="2" width="4" height="4" fill="#fb7185" />
        <rect x="2" y="5" width="4" height="4" fill="#f43f5e" />
        <rect x="10" y="5" width="4" height="4" fill="#f43f5e" />
        <rect x="4" y="9" width="8" height="3" fill="#e11d48" />
        <rect x="6" y="5" width="4" height="4" fill="#fde047" />
        <rect x="7" y="12" width="2" height="3" fill="#16a34a" />
      </svg>
    );
  }
  if (def.id === 'mj_jade_spirit') {
    // Cute jade sparrow mascot (雀灵招财)
    return (
      <svg viewBox="0 0 16 16" className="mj-pixel-svg" shapeRendering="crispEdges">
        <rect x="4" y="4" width="8" height="7" fill="#10b981" />
        <rect x="5" y="3" width="6" height="2" fill="#34d399" />
        <rect x="3" y="7" width="2" height="3" fill="#059669" />
        <rect x="11" y="6" width="3" height="2" fill="#f59e0b" />
        <rect x="9" y="5" width="2" height="2" fill="#0f172a" />
        <rect x="6" y="11" width="1" height="3" fill="#f59e0b" />
        <rect x="9" y="11" width="1" height="3" fill="#f59e0b" />
      </svg>
    );
  }

  // Standard Mahjong suits: Tong (circles), Tiao (bamboos), Wan/Zi (crisp pixel calligraphy)
  if (mjSuit === 'tong' && (def.id === 'mj_tong_3' || def.id === 'mj_tong_5' || def.id === 'mj_tong_8' || def.id === 'mj_tong_9')) {
    const dots: [number, number][] =
      def.id === 'mj_tong_3'
        ? [[3, 2], [6, 6], [9, 10]]
        : def.id === 'mj_tong_5'
          ? [[2, 2], [10, 2], [6, 6], [2, 10], [10, 10]]
          : [[2, 2], [6, 2], [10, 2], [2, 6], [10, 6], [2, 10], [6, 10], [10, 10]];
    return (
      <svg viewBox="0 0 16 16" className="mj-pixel-svg" shapeRendering="crispEdges">
        {dots.map(([x, y], i) => (
          <g key={i}>
            <rect x={x} y={y} width="4" height="4" fill="#0284c7" />
            <rect x={x + 1} y={y + 1} width="2" height="2" fill="#fde047" />
          </g>
        ))}
      </svg>
    );
  }

  if (mjSuit === 'tiao' && (def.id === 'mj_tiao_1' || def.id === 'mj_tiao_2' || def.id === 'mj_tiao_5' || def.id === 'mj_tiao_8')) {
    const sticks = def.id === 'mj_tiao_1' ? [7] : def.id === 'mj_tiao_2' ? [5, 9] : [3, 7, 11];
    return (
      <svg viewBox="0 0 16 16" className="mj-pixel-svg" shapeRendering="crispEdges">
        {sticks.map((x, i) => (
          <g key={i}>
            <rect x={x} y="2" width="2" height="12" fill="#15803d" />
            <rect x={x} y="7" width="2" height="2" fill="#fefce8" />
          </g>
        ))}
        {def.id === 'mj_tiao_1' && (
          <>
            <rect x="4" y="4" width="8" height="4" fill="#dc2626" />
            <rect x="6" y="3" width="4" height="2" fill="#f59e0b" />
          </>
        )}
      </svg>
    );
  }

  // Crisp Chinese Mahjong tile glyph for Wan / Zi / Specials
  const glyphColor =
    def.id === 'mj_zhong'
      ? '#dc2626'
      : def.id === 'mj_fa'
        ? '#15803d'
        : def.id === 'mj_bai'
          ? '#0284c7'
          : def.rarity === 'mythic'
            ? '#fef08a'
            : def.rarity === 'legendary'
              ? '#7c2d12'
              : color;

  return (
    <span
      className={`mj-center-glyph ${def.symbol.length >= 2 ? 'compact' : ''}`}
      style={{ color: glyphColor }}
    >
      {def.symbol}
    </span>
  );
};

/**
 * Pure tactile pixel Mahjong tile face (ivory tile body + top-left suit tag + crisp centerpiece motif).
 */
export const MahjongTileFace: React.FC<MahjongTileFaceProps> = ({ def, size = 'md' }) => {
  const mjSuit = def.mjSuit ?? 'zi';
  const suitColor = MJ_SUIT_COLOR[mjSuit];
  const isMythic = def.rarity === 'mythic';
  const isGold = def.rarity === 'legendary';

  return (
    <div
      className={`poker-face-root poker-face-${size} mj-tile-face ${
        isMythic ? 'mj-mythic' : isGold ? 'mj-gold' : ''
      }`}
    >
      <div className="mj-tile-inner">
        <span
          className="mj-corner-suit"
          style={{ color: isMythic ? '#fde047' : suitColor }}
        >
          {MJ_SUIT_TAG[mjSuit]}
        </span>
        <div className="mj-center-stage">
          <MahjongPixelMotif def={def} />
        </div>
        <span
          className="mj-bottom-label"
          style={{ color: isMythic ? '#e0f2fe' : isGold ? '#78350f' : suitColor }}
        >
          {def.symbol}
        </span>
      </div>
    </div>
  );
};
