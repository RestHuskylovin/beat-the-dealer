import React, { useEffect, useState } from 'react';
import { CardDef } from '../types';

interface DiceTileFaceProps {
  def: CardDef;
  size?: 'sm' | 'md' | 'lg';
  rolledFace?: number;
  rollTick?: number;
}

/**
 * Pure Frameless 3D Rounded Pixel Die (Style 1, 48x64 transparent PNG) —
 * Zero card frame! Rapidly tumbles through 1..6 faces when triggered during a punch,
 * then snaps cleanly onto the exact rolled pip value.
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

  useEffect(() => {
    if (!rollTick) {
      setAnimFace(targetFace);
      setTumbling(false);
      return;
    }
    setTumbling(true);
    let step = 0;
    const totalFrames = 4;
    const iv = window.setInterval(() => {
      step += 1;
      if (step >= totalFrames) {
        window.clearInterval(iv);
        setAnimFace(targetFace);
        setTumbling(false);
      } else {
        setAnimFace(((targetFace + step * 2) % 6) + 1);
      }
    }, 42);
    return () => window.clearInterval(iv);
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
