import React, { useEffect, useRef } from 'react';

interface MahjongSceneBackdropProps {
  /** Sub-stage index within Stage 2 (0=TeaHouse, 1=WindPavilion, 2..7 to be expanded progressively) */
  stageIdx?: number;
  /** 0 = idle gentle sway, 1..5 = punch impact impulse into damped pendulum physics */
  shakeTier: number;
  /** Current overdrive tier (0..4) subtly intensifies warm lantern glow */
  overdriveTier?: number;
}

/**
 * Stage 2: 东方雀神馆 — Dark-Void Pixel Atmospheric Backdrops (aligned with Stage 1 Buckshot-style framing)
 * - stageIdx === 0 (2-1 竹影茶座):
 *   Deep ink-tea dark void, crisp straight pixel bamboo stalks with uneven natural spacing
 *   and sparse leaves fading softly into darkness at the flanks, and a swinging pixel bamboo paper lantern.
 * - stageIdx === 1 (2-2 听风雅间):
 *   Moonlit indigo-slate dark void, tall folding ink-landscape pixel screens on both flanks
 *   (non-repeating full-height walnut frames + misty pixel mountain & moon), and a swinging
 *   slender hexagonal wind lantern with fluttering cyan-white tassels.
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

  const theme: 'teahouse' | 'windpavilion' = stageIdx >= 1 ? 'windpavilion' : 'teahouse';

  return (
    <div
      className={`mj-scene-backdrop mj-theme-${theme} od-ambient-${overdriveTier}`}
      aria-hidden="true"
    >
      {/* 1. Far Left & Right Pixel Flanks fading softly into the dark void */}
      {theme === 'windpavilion' ? (
        <>
          <div className="mj-corner-screen left" />
          <div className="mj-corner-screen right" />
          <div className="mj-flank-glow wind left" />
          <div className="mj-flank-glow wind right" />
        </>
      ) : (
        <>
          <div className="mj-corner-shoji left" />
          <div className="mj-corner-shoji right" />
          <div className="mj-flank-glow left" />
          <div className="mj-flank-glow right" />
        </>
      )}

      {/* 2. Overhead Swinging Pixel Lantern & Focused Cone */}
      <div className="mj-lantern-rig">
        <div className="mj-lantern-pivot" ref={lanternPivotRef}>
          <div className="mj-lantern-cone" />
          {theme === 'windpavilion' ? (
            <svg
              className="mj-lantern-svg wind-lantern"
              viewBox="0 0 64 108"
              shapeRendering="crispEdges"
            >
              {/* Hanging cord */}
              <rect x="31" y="0" width="2" height="20" fill="#1d1510" />
              <rect x="32" y="0" width="1" height="20" fill="#382a20" />
              {/* Hexagonal eaves cap */}
              <rect x="24" y="18" width="16" height="3" fill="#1b130e" />
              <rect x="18" y="21" width="28" height="4" fill="#241912" />
              <rect x="15" y="23" width="34" height="2" fill="#4a3324" />
              <rect x="17" y="22" width="30" height="1" fill="#7c583c" />
              {/* Slender hexagonal glowing wind lantern body */}
              <rect x="18" y="25" width="28" height="42" fill="#1c1410" />
              <rect x="20" y="27" width="24" height="38" fill="#6fa8b8" />
              <rect x="22" y="29" width="20" height="34" fill="#bae6fd" />
              <rect x="26" y="33" width="12" height="26" fill="#fef3c7" />
              <rect x="29" y="38" width="6" height="16" fill="#ffffff" />
              {/* Crisp wooden ribs */}
              <rect x="25" y="26" width="2" height="40" fill="#241912" />
              <rect x="37" y="26" width="2" height="40" fill="#241912" />
              <rect x="20" y="36" width="24" height="1" fill="#38281e" />
              <rect x="20" y="56" width="24" height="1" fill="#38281e" />
              {/* Bottom base */}
              <rect x="19" y="67" width="26" height="4" fill="#241912" />
              <rect x="21" y="68" width="22" height="1" fill="#6b4c34" />
              {/* Silver-cyan wind chime ring + twin fluttering tassels */}
              <rect x="30" y="71" width="4" height="4" fill="#cbd5e1" />
              <rect x="31" y="72" width="2" height="2" fill="#38bdf8" />
              <rect x="29" y="75" width="2" height="18" fill="#38bdf8" />
              <rect x="33" y="75" width="2" height="22" fill="#7dd3fc" />
              <rect x="28" y="86" width="3" height="10" fill="#0284c7" />
              <rect x="33" y="90" width="3" height="12" fill="#0ea5e9" />
            </svg>
          ) : (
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
          )}
        </div>
      </div>

      {/* 3. Subtle drifting dust / wind motes under the lantern */}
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
