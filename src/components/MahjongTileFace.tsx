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
  const isMythic = def.rarity === 'mythic';
  return (
    <div className={`poker-face-root poker-face-${size} mj-tile-face ${isMythic ? 'mj-tile-mythic' : ''}`}>
      {isMythic && (
        <>
          <div className="mj-prism-aura" aria-hidden="true" />
          <div className="mj-prism-sheen" aria-hidden="true" />
        </>
      )}
      <img
        src={`assets/mahjong/${def.id}.png?v=v0.31.11`}
        alt={def.name}
        className="mj-tile-sprite"
        draggable={false}
      />
      {isMythic && (
        <div className="mj-prism-sparkles" aria-hidden="true">
          <span className="mj-spark s1" />
          <span className="mj-spark s2" />
          <span className="mj-spark s3" />
          <span className="mj-spark s4" />
        </div>
      )}
    </div>
  );
};
