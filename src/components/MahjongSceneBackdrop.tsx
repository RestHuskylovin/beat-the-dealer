import React, { useEffect, useRef } from 'react';

interface MahjongSceneBackdropProps {
  /** Sub-stage index within Stage 2 (0=TeaHouse, 1..7 to be expanded progressively) */
  stageIdx?: number;
  /** 0 = idle gentle sway, 1..5 = punch impact impulse into damped pendulum physics */
  shakeTier: number;
  /** Current overdrive tier (0..4) subtly intensifies warm lantern glow */
  overdriveTier?: number;
}

/**
 * Stage 2: 东方雀神馆 — Dark-Void Pixel Atmospheric Backdrops (aligned with Stage 1 Buckshot-style framing)
 * - stageIdx === 0 (2-1 竹影茶座):
 *   Deep ink-tea dark void, pixel-crisp wooden lattice shoji doors with subtle bamboo shadows
 *   fading naturally into darkness at the far flanks (zero hard screen-cutting bars, zero blur),
 *   and a physics-driven swinging pixel bamboo paper lantern overhead.
 */
export const MahjongSceneBackdrop: React.FC<MahjongSceneBackdropProps> = ({
  stageIdx = 0,
  shakeTier,
  overdriveTier = 0,
}) => {
  const lanternPivotRef = useRef<HTMLDivElement | null>(null);
  const physRef = useRef({
    angle: -1.6,
    vel: 0,
    prevShakeTier: 0,
    phase: 0,
  });

  // Inject smooth physical momentum impulse whenever a punch lands
  useEffect(() => {
    const p = physRef.current;
    if (shakeTier > 0 && p.prevShakeTier === 0) {
      const dir = p.vel >= 0 ? 1 : -1;
      const impulse = (16 + shakeTier * 7) * dir;
      p.vel += impulse;
    }
    p.prevShakeTier = shakeTier;
  }, [shakeTier]);

  // Real damped pendulum loop matching Stage 1-1 / 1-2
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      const p = physRef.current;
      p.phase += dt * 1.1;

      const idleTarget = Math.sin(p.phase) * 1.8;
      const k = 14.0;
      const damping = 1.48;
      const accel = -k * (p.angle - idleTarget) - damping * p.vel;
      p.vel += accel * dt;
      p.angle += p.vel * dt;

      if (p.angle > 17) {
        p.angle = 17;
        p.vel *= -0.5;
      }
      if (p.angle < -17) {
        p.angle = -17;
        p.vel *= -0.5;
      }

      if (lanternPivotRef.current) {
        lanternPivotRef.current.style.transform = `rotate(${p.angle.toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const theme = stageIdx >= 0 ? 'teahouse' : 'teahouse';

  return (
    <div
      className={`mj-scene-backdrop mj-theme-${theme} od-ambient-${overdriveTier}`}
      aria-hidden="true"
    >
      {/* 1. Far Left & Right Pixel-Art Shoji Lattice Doors fading softly into the dark void */}
      <div className="mj-corner-shoji left" />
      <div className="mj-corner-shoji right" />
      <div className="mj-flank-glow left" />
      <div className="mj-flank-glow right" />

      {/* 2. Overhead Swinging Pixel Bamboo Lantern & Focused Warm Cone */}
      <div className="mj-lantern-rig">
        <div className="mj-lantern-pivot" ref={lanternPivotRef}>
          <div className="mj-lantern-cone" />
          <svg
            className="mj-lantern-svg"
            viewBox="0 0 64 96"
            shapeRendering="crispEdges"
          >
            {/* Thin dark hanging cord from ceiling */}
            <rect x="31" y="0" width="2" height="24" fill="#201710" />
            <rect x="32" y="0" width="1" height="24" fill="#3a2a1d" />
            {/* Top timber cap */}
            <rect x="20" y="24" width="24" height="4" fill="#1e140d" />
            <rect x="22" y="25" width="20" height="2" fill="#6b4b2a" />
            {/* Pixel woven bamboo lantern body */}
            <rect x="16" y="28" width="32" height="2" fill="#2a190e" />
            <rect x="14" y="30" width="36" height="28" fill="#2a190e" />
            <rect x="16" y="30" width="32" height="28" fill="#c77b2a" />
            <rect x="18" y="32" width="28" height="24" fill="#e8a848" />
            <rect x="22" y="34" width="20" height="20" fill="#fbd47c" />
            <rect x="26" y="38" width="12" height="12" fill="#fff0be" />
            {/* Crisp pixel bamboo ribs */}
            <rect x="24" y="30" width="2" height="28" fill="rgba(78, 42, 16, 0.55)" />
            <rect x="31" y="30" width="2" height="28" fill="rgba(78, 42, 16, 0.55)" />
            <rect x="38" y="30" width="2" height="28" fill="rgba(78, 42, 16, 0.55)" />
            <rect x="16" y="38" width="32" height="2" fill="rgba(78, 42, 16, 0.42)" />
            <rect x="16" y="48" width="32" height="2" fill="rgba(78, 42, 16, 0.42)" />
            <rect x="16" y="58" width="32" height="2" fill="#2a190e" />
            {/* Bottom timber cap */}
            <rect x="22" y="60" width="20" height="4" fill="#1e140d" />
            <rect x="24" y="61" width="16" height="2" fill="#6b4b2a" />
            {/* Gold knot + crimson pixel tassel */}
            <rect x="30" y="64" width="4" height="4" fill="#d9a441" />
            <rect x="31" y="68" width="2" height="14" fill="#b8322e" />
            <rect x="30" y="76" width="4" height="8" fill="#8f2220" />
            <rect x="31" y="70" width="1" height="12" fill="#dc4e48" />
          </svg>
        </div>
      </div>

      {/* 3. Subtle drifting warm dust motes under the lantern */}
      <div className="mj-dust-layer">
        <span className="mj-mote m1" />
        <span className="mj-mote m2" />
        <span className="mj-mote m3" />
        <span className="mj-mote m4" />
        <span className="mj-mote m5" />
      </div>
    </div>
  );
};
