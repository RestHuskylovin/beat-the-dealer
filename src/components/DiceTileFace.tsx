import React from 'react';
import { CardDef } from '../types';

interface DiceTileFaceProps {
  def: CardDef;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Pure Frameless 3D Rounded Pixel Die (Style 1, 48x64 transparent PNG) —
 * Zero card frame! Displays the die's signature face (max pip or mythic star core).
 */
export const DiceTileFace: React.FC<DiceTileFaceProps> = ({ def, size = 'md' }) => {
  const color = def.diceColor ?? 'red';
  const faces = def.diceFaces ?? [6];
  const displayFace = faces[faces.length - 1] ?? 6;
  const imgSrc =
    color === 'mythic'
      ? 'assets/dice/die_mythic_star.png'
      : `assets/dice/die_${color}_${displayFace}.png`;

  return (
    <div className={`poker-face-root poker-face-${size} dice-tile-face ${def.rarity === 'mythic' ? 'dice-tile-mythic' : ''}`}>
      <img
        src={imgSrc}
        alt={def.name}
        className="dice-tile-sprite"
        draggable={false}
      />
    </div>
  );
};
