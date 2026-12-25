import React, { useEffect, useState } from 'react';
import { CardDef } from '../types';

interface DiceTileFaceProps {
  def: CardDef;
  size?: 'sm' | 'md' | 'lg';
  rolledFace?: number;
  rollTick?: number;
}

const preloadedColors = new Set<string>();

/**
 * Pure Frameless 3D Rounded Pixel Die (Style 1, 48x64 transparent PNG) —
 * Preloads all 6 faces once per color and tumbles instantly at 0ms (total ~60ms)
 * so face changes snap crisply with zero lag even at 4x speed!
 */
export const DiceTileFace: React.FC<DiceTileFaceProps> = ({
  def,
  size = 'md',
  rolledFace,
  rollTick = 0,
}) => {
  const color = def.diceColor ?? 'red';
  const faces = def.diceFaces ?? [6];
  const defaultFace = faces[faces.length - 1] ?? 6;
  const targetFace = rolledFace ?? defaultFace;

  const [animFace, setAnimFace] = useState<number>(targetFace);
  const [tumbling, setTumbling] = useState(false);

  // Preload 1..6 faces once per die color so rolling never stalls on image decode
  useEffect(() => {
    if (preloadedColors.has(color)) return;
    preloadedColors.add(color);
    for (let v = 1; v <= 6; v++) {
      const img = new Image();
      img.src = `assets/dice/die_${color}_${v}.png`;
    }
  }, [color]);

  useEffect(() => {
    if (!rollTick) {
      setAnimFace(targetFace);
      setTumbling(false);
      return;
    }
    // Instant frame 1 at 0ms -> frame 2 at 28ms -> snap cleanly to exact rolledFace at 56ms!
    setTumbling(true);
    setAnimFace(((targetFace + 2) % 6) + 1);
    const t1 = window.setTimeout(() => {
      setAnimFace(((targetFace + 4) % 6) + 1);
    }, 28);
    const t2 = window.setTimeout(() => {
      setAnimFace(targetFace);
      setTumbling(false);
    }, 58);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [rollTick, targetFace]);

  const imgSrc =
    color === 'mythic' && !tumbling && !rolledFace
      ? 'assets/dice/die_mythic_star.png'
      : `assets/dice/die_${color}_${animFace}.png`;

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
