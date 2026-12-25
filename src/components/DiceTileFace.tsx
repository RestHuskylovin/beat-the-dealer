import React, { useEffect, useState } from 'react';
import { CardDef } from '../types';

interface DiceTileFaceProps {
  def: CardDef;
  size?: 'sm' | 'md' | 'lg';
  rolledFace?: number;
  rollTick?: number;
}

const DICE_ASSET_VER = 'v0.35.13';
const preloadedPips = new Set<string>();

/**
 * Pure Frameless Rounded Pixel Die (Direction A thin-lip, 48x64 transparent PNG) —
 * Composes die body (by diceColor) + rarity-colored jewel pips overlay (by def.rarity),
 * preloading all 6 pip faces once per rarity and rolling smoothly over ~160ms.
 */
export const DiceTileFace: React.FC<DiceTileFaceProps> = ({
  def,
  size = 'md',
  rolledFace,
  rollTick = 0,
}) => {
  const color = def.diceColor ?? 'red';
  const rarity = def.rarity ?? 'common';
  const faces = def.diceFaces ?? [6];
  const defaultFace = def.diceDisplayFace ?? faces[faces.length - 1] ?? 6;
  const targetFace = rolledFace ?? defaultFace;

  const [animFace, setAnimFace] = useState<number>(targetFace);
  const [tumbling, setTumbling] = useState(false);

  useEffect(() => {
    if (preloadedPips.has(rarity)) return;
    preloadedPips.add(rarity);
    for (let v = 1; v <= 6; v++) {
      const img = new Image();
      img.src = `assets/dice/pips_${rarity}_${v}.png?v=${DICE_ASSET_VER}`;
    }
  }, [rarity]);

  useEffect(() => {
    if (!rollTick) {
      setAnimFace(targetFace);
      setTumbling(false);
      return;
    }
    // Smooth, readable 3-step roll: 0ms -> 55ms -> 110ms -> settle at 160ms
    setTumbling(true);
    setAnimFace(((targetFace + 1) % 6) + 1);
    const t1 = window.setTimeout(() => {
      setAnimFace(((targetFace + 3) % 6) + 1);
    }, 55);
    const t2 = window.setTimeout(() => {
      setAnimFace(((targetFace + 4) % 6) + 1);
    }, 110);
    const t3 = window.setTimeout(() => {
      setAnimFace(targetFace);
      setTumbling(false);
    }, 160);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [rollTick, targetFace]);

  const bodySrc = `assets/dice/die_body_${color}.png?v=${DICE_ASSET_VER}`;
  const pipsSrc =
    color === 'mythic' && !tumbling && !rolledFace
      ? `assets/dice/pips_mythic_star.png?v=${DICE_ASSET_VER}`
      : `assets/dice/pips_${rarity}_${animFace}.png?v=${DICE_ASSET_VER}`;

  return (
    <div
      className={`poker-face-root poker-face-${size} dice-tile-face ${
        def.rarity === 'mythic' ? 'dice-tile-mythic' : ''
      } ${tumbling ? 'dice-tumbling' : ''}`}
    >
      <img
        src={bodySrc}
        alt={def.name}
        className="dice-tile-sprite"
        draggable={false}
      />
      <img
        src={pipsSrc}
        alt=""
        aria-hidden="true"
        className="dice-tile-sprite dice-tile-pips"
        draggable={false}
      />
    </div>
  );
};
