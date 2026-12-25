import React from 'react';
import { CardDef } from '../types';
import { DiceTileFace } from './DiceTileFace';
import { GoldIcon } from './GoldIcon';
import { MahjongTileFace } from './MahjongTileFace';
import { MythicHologram } from './MythicHologram';

interface PokerCardProps {
  def: CardDef;
  size?: 'sm' | 'md' | 'lg';
  rolledFace?: number;
  rollTick?: number;
}

function getSuitInkColor(suit: CardDef['suit']): string {
  switch (suit) {
    case 'heart':
      return '#dc2626';
    case 'diamond':
      return '#0284c7';
    case 'club':
      return '#15803d';
    default:
      return '#18181b';
  }
}

function getCardRank(symbol: string): string {
  const clean = symbol.replace(/[♠♥♦♣]/g, '').trim();
  return clean || '★';
}

/**
 * Pure, text-free classic pixel playing card face (NO Chinese text on the card face).
 * - Common/Uncommon/Rare/Epic: classic corner ranks + centered suit
 * - Legendary (Gold): NO corners; upper-center bespoke Gold emblem + lower-center suit
 * - Mythic (Rainbow): NO corners; lower-center suit + floating 3D upright pixel hologram above!
 */
export const PokerCardFace: React.FC<PokerCardProps> = ({
  def,
  size = 'md',
  rolledFace,
  rollTick,
}) => {
  if (def.venue === 'mahjong') {
    return <MahjongTileFace def={def} size={size} />;
  }
  if (def.venue === 'dice') {
    return <DiceTileFace def={def} size={size} rolledFace={rolledFace} rollTick={rollTick} />;
  }

  if (def.rarity === 'mythic') {
    return (
      <div className={`poker-face-root poker-face-${size} pf-mythic-layout`}>
        <MythicHologram cardId={def.id} />
        <div className="pf-mythic-suit">
          <img src={`assets/cards/suit_${def.suit}.png`} alt="" className="pf-suit-mythic" />
        </div>
      </div>
    );
  }

  if (def.rarity === 'legendary') {
    return (
      <div className={`poker-face-root poker-face-${size} pf-gold-layout`}>
        <div className="pf-gold-emblem">
          <GoldIcon cardId={def.id} />
        </div>
        <div className="pf-gold-suit">
          <img src={`assets/cards/suit_${def.suit}.png`} alt="" className="pf-suit-gold" />
        </div>
      </div>
    );
  }

  const ink = getSuitInkColor(def.suit);
  const rank = getCardRank(def.symbol);

  return (
    <div className={`poker-face-root poker-face-${size}`}>
      <div className="pf-corner pf-tl">
        <span className="pf-rank" style={{ color: ink }}>
          {rank}
        </span>
        <img src={`assets/cards/suit_${def.suit}.png`} alt="" className="pf-suit-mini" />
      </div>

      <div className="pf-center">
        <img src={`assets/cards/suit_${def.suit}.png`} alt="" className="pf-suit-hero" />
      </div>

      <div className="pf-corner pf-br">
        <span className="pf-rank" style={{ color: ink }}>
          {rank}
        </span>
        <img src={`assets/cards/suit_${def.suit}.png`} alt="" className="pf-suit-mini" />
      </div>
    </div>
  );
};
