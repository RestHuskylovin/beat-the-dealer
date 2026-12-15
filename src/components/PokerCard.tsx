import React from 'react';
import { CardDef } from '../types';
import { MythicHologram } from './MythicHologram';

interface PokerCardProps {
  def: CardDef;
  size?: 'sm' | 'md' | 'lg';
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
 * Used identically across the 3x3 poker table, lineup editor, collection binder, and pack reveals.
 */
export const PokerCardFace: React.FC<PokerCardProps> = ({ def, size = 'md' }) => {
  const ink = getSuitInkColor(def.suit);
  const rank = getCardRank(def.symbol);

  return (
    <div className={`poker-face-root poker-face-${size}`}>
      <div className="pf-corner pf-tl">
        <span className="pf-rank" style={{ color: ink }}>
          {rank}
        </span>
        <img src={`/assets/cards/suit_${def.suit}.png`} alt="" className="pf-suit-mini" />
      </div>

      <div className="pf-center">
        <img src={`/assets/cards/suit_${def.suit}.png`} alt="" className="pf-suit-hero" />
      </div>

      <div className="pf-corner pf-br">
        <span className="pf-rank" style={{ color: ink }}>
          {rank}
        </span>
        <img src={`/assets/cards/suit_${def.suit}.png`} alt="" className="pf-suit-mini" />
      </div>

      {def.rarity === 'mythic' && <MythicHologram cardId={def.id} />}
    </div>
  );
};
