import React, { useEffect, useState } from 'react';
import { CardDef } from '../types';

interface DiceTileFaceProps {
  def: CardDef;
  size?: 'sm' | 'md' | 'lg';
  rolledFace?: number;
  rollTick?: number;
}

const DICE_ASSET_VER = 'v0.36.11';
const preloadedColors = new Set<string>();

/**
 * Pure Frameless Rounded Pixel Die (Direction A thin-lip, 48x64 transparent PNG) —
 * Preloads all 6 faces once per color and rolls smoothly over ~160ms
 * with a clean single-arc toss before snapping onto the exact rolled pip value.
 */
export const DiceTileFace: React.FC<DiceTileFaceProps> = ({
  def,
  size = 'md',
  rolledFace,
  rollTick = 0,
}) => {
  const color = def.diceColor ?? 'red';
  const variantPrefix = def.dicePipVariant === 'alt' ? '_alt' : '';
  const spritePrefix = def.diceCustomPrefix ?? `die_${color}${variantPrefix}`;
  const faces = def.diceFaces ?? [6];
  const defaultFace = def.diceDisplayFace ?? faces[faces.length - 1] ?? 6;
  const targetFace = rolledFace ?? defaultFace;

  const [animFace, setAnimFace] = useState<number>(targetFace);
  const [tumbling, setTumbling] = useState(false);

  useEffect(() => {
    if (preloadedColors.has(spritePrefix)) return;
    preloadedColors.add(spritePrefix);
    for (let v = 1; v <= 6; v++) {
      const img = new Image();
      img.src = `assets/dice/${spritePrefix}_${v}.png?v=${DICE_ASSET_VER}`;
    }
  }, [spritePrefix]);

  useEffect(() => {
    if (!rollTick) {
      setAnimFace(targetFace);
      setTumbling(false);
      return;
    }
    // 「心想事成骰」: stubbornly hops/shakes once while refusing to change its chosen number!
    if (def.id === 'dice_gold_wish') {
      setAnimFace(targetFace);
      setTumbling(true);
      const t = window.setTimeout(() => {
        setTumbling(false);
      }, 160);
      return () => window.clearTimeout(t);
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
  }, [rollTick, targetFace, def.id]);

  const imgSrc =
    color === 'mythic' && !def.diceCustomPrefix && !tumbling && !rolledFace
      ? `assets/dice/die_mythic_star.png?v=${DICE_ASSET_VER}`
      : `assets/dice/${spritePrefix}_${animFace}.png?v=${DICE_ASSET_VER}`;

  return (
    <div
      className={`poker-face-root poker-face-${size} dice-tile-face ${
        def.rarity === 'mythic' ? 'dice-tile-mythic' : ''
      } ${tumbling ? 'dice-tumbling' : ''}`}
    >
      <img
        src={imgSrc}
        alt={def.name}
        className="dice-tile-sprite"
        draggable={false}
      />
    </div>
  );
};
