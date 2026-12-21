import React from 'react';
import { CardDef } from '../types';

interface MahjongTileFaceProps {
  def: CardDef;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Pure Transparent 36x48 Pixel-Art Mahjong Tile Sprite —
 * Renders directly onto the Stage 1/2 shared 48x64 pixel rarity card frame at exact 1:1 pixel ratio!
 * Strictly locked to Master Casino-32 Palette with ZERO nested inner frame or opaque background.
 */
export const MahjongTileFace: React.FC<MahjongTileFaceProps> = ({ def, size = 'md' }) => {
  return (
    <div className={`poker-face-root poker-face-${size} mj-tile-face`}>
      <img
        src={`assets/mahjong/${def.id}.png?v=v0.30.11`}
        alt={def.name}
        className="mj-tile-sprite"
        draggable={false}
      />
    </div>
  );
};
