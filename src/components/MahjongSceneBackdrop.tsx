import React, { useEffect, useRef } from 'react';

interface MahjongSceneBackdropProps {
  /** Sub-stage index within Stage 2 (0=TeaHouse, 1..7 to be added progressively) */
  stageIdx?: number;
  /** 0 = idle gentle sway, 1..5 = punch impact impulse into damped pendulum physics */
  shakeTier: number;
  /** Current overdrive tier (0..4) subtly intensifies warm lantern glow */
  overdriveTier?: number;
}

/**
 * Stage 2: 东方雀神馆 Progressive Architectural Backdrops
 * - stageIdx === 0 (2-1 竹影茶座 — Plan A):
 *   Warm celadon tea-house with continuous top lintel & grounded floor threshold track,
 *   left/right sliding xuan-paper lattice doors (with wooden kickplates & brass pulls),
 *   open central moonlit bamboo courtyard ("景"), warm wooden floor under the table,
 *   and a physics-driven swinging woven bamboo lantern overhead ("灯").
 */
export const MahjongSceneBackdrop: React.FC<MahjongSceneBackdropProps> = ({
  stageIdx = 0,
  shakeTier,
  overdriveTier = 0,
}) => {
  const lanternPivotRef = useRef<HTMLDivElement | null>(null);
  const physRef = useRef({
    angle: -1.4,
    vel: 0,
    prevShakeTier: 0,
    phase: 0,
  });

  // Inject smooth physical momentum impulse whenever a punch lands
  useEffect(() => {
    const p = physRef.current;
    if (shakeTier > 0 && p.prevShakeTier === 0) {
      const dir = p.vel >= 0 ? 1 : -1;
      const impulse = (15 + shakeTier * 6.5) * dir;
      p.vel += impulse;
    }
    p.prevShakeTier = shakeTier;
  }, [shakeTier]);

  // Real damped pendulum loop for the overhead bamboo lantern
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      const p = physRef.current;
      p.phase += dt * 1.05;

      const idleTarget = Math.sin(p.phase) * 1.6;
      const k = 13.5;
      const damping = 1.5;
      const accel = -k * (p.angle - idleTarget) - damping * p.vel;
      p.vel += accel * dt;
      p.angle += p.vel * dt;

      if (p.angle > 16) {
        p.angle = 16;
        p.vel *= -0.5;
      }
      if (p.angle < -16) {
        p.angle = -16;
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

  // Stage 2-1 Tea House is the base theme; 2-2..2-8 will be expanded individually
  const theme = stageIdx >= 0 ? 'teahouse' : 'teahouse';

  return (
    <div
      className={`mj-scene-backdrop mj-theme-${theme} od-ambient-${overdriveTier}`}
      aria-hidden="true"
    >
      {/* 1. Upper Ceiling Zone (above top lintel beam) */}
      <div className="mj-ceiling-zone" />

      {/* 2. Middle Architectural Band (between top lintel & grounded floor track) */}
      <div className="mj-wall-band">
        {/* Central Open Courtyard Scenery ("景" between the two open sliding doors) */}
        <div className="mj-courtyard-view">
          <div className="mj-courtyard-moon" />
          <svg
            className="mj-courtyard-svg"
            viewBox="0 0 800 320"
            preserveAspectRatio="xMidYMax slice"
          >
            {/* Distant misty garden wall / hill ridge */}
            <path
              d="M 0,320 L 0,270 Q 110,236 220,256 Q 360,276 470,248 Q 610,218 800,258 L 800,320 Z"
              fill="rgba(16, 36, 30, 0.56)"
            />
            {/* Left flank courtyard bamboo silhouettes (keep center open for Boss) */}
            <g opacity="0.58" stroke="#142b23" fill="#142b23">
              <path d="M 92,320 L 106,12" strokeWidth="6" strokeLinecap="round" />
              <line x1="87" y1="252" x2="103" y2="252" strokeWidth="2.5" />
              <line x1="91" y1="186" x2="107" y2="186" strokeWidth="2.5" />
              <line x1="96" y1="120" x2="112" y2="120" strokeWidth="2.5" />
              <line x1="100" y1="58" x2="115" y2="58" strokeWidth="2.5" />
              {/* Leaves */}
              <path d="M 99,186 Q 130,174 156,192 Q 126,194 99,186 Z" stroke="none" />
              <path d="M 99,186 Q 125,160 148,166 Q 124,180 99,186 Z" stroke="none" />
              <path d="M 103,120 Q 70,104 42,118 Q 74,126 103,120 Z" stroke="none" />
              <path d="M 103,120 Q 75,92 54,94 Q 80,110 103,120 Z" stroke="none" />
              <path d="M 106,58 Q 134,44 158,56 Q 130,64 106,58 Z" stroke="none" />

              {/* Second fainter stalk */}
              <g opacity="0.55">
                <path d="M 152,320 L 140,68" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M 146,190 Q 174,178 194,194 Q 168,196 146,190 Z" stroke="none" />
                <path d="M 143,126 Q 116,114 96,126 Q 120,132 143,126 Z" stroke="none" />
              </g>
            </g>

            {/* Right flank courtyard bamboo silhouettes */}
            <g opacity="0.58" stroke="#142b23" fill="#142b23">
              <path d="M 708,320 L 692,16" strokeWidth="6" strokeLinecap="round" />
              <line x1="696" y1="252" x2="712" y2="252" strokeWidth="2.5" />
              <line x1="692" y1="186" x2="708" y2="186" strokeWidth="2.5" />
              <line x1="688" y1="120" x2="704" y2="120" strokeWidth="2.5" />
              <line x1="684" y1="58" x2="700" y2="58" strokeWidth="2.5" />
              <path d="M 700,186 Q 668,172 642,190 Q 672,194 700,186 Z" stroke="none" />
              <path d="M 700,186 Q 672,158 650,164 Q 674,178 700,186 Z" stroke="none" />
              <path d="M 696,120 Q 728,104 756,118 Q 724,126 696,120 Z" stroke="none" />
              <path d="M 696,120 Q 722,90 744,94 Q 718,110 696,120 Z" stroke="none" />
              <path d="M 692,58 Q 664,44 640,56 Q 668,64 692,58 Z" stroke="none" />

              <g opacity="0.55">
                <path d="M 644,320 L 656,72" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M 650,192 Q 622,180 602,196 Q 628,198 650,192 Z" stroke="none" />
                <path d="M 653,128 Q 680,116 700,128 Q 676,134 653,128 Z" stroke="none" />
              </g>
            </g>
          </svg>
          <div className="mj-courtyard-mist" />
        </div>

        {/* Left Grounded Sliding Shoji Door ("门") */}
        <div className="mj-sliding-door left">
          <div className="mj-door-paper">
            <div className="mj-door-glow" />
            <svg className="mj-door-bamboo" viewBox="0 0 260 280" preserveAspectRatio="xMidYMax slice">
              <g opacity="0.34" stroke="#182b22" fill="#182b22">
                <path d="M 96,280 L 114,8" strokeWidth="6" strokeLinecap="round" />
                <path d="M 106,160 Q 142,146 172,164 Q 138,168 106,160 Z" stroke="none" />
                <path d="M 106,160 Q 136,132 162,138 Q 134,154 106,160 Z" stroke="none" />
                <path d="M 110,92 Q 72,78 44,94 Q 78,100 110,92 Z" stroke="none" />
                <path d="M 110,92 Q 80,64 56,70 Q 84,86 110,92 Z" stroke="none" />
              </g>
            </svg>
            <div className="mj-door-lattice" />
          </div>
          <div className="mj-door-kickplate" />
          <div className="mj-door-stile" />
          <div className="mj-door-handle" />
        </div>

        {/* Right Grounded Sliding Shoji Door ("门") */}
        <div className="mj-sliding-door right">
          <div className="mj-door-paper">
            <div className="mj-door-glow" />
            <svg className="mj-door-bamboo" viewBox="0 0 260 280" preserveAspectRatio="xMidYMax slice">
              <g opacity="0.34" stroke="#182b22" fill="#182b22">
                <path d="M 164,280 L 146,8" strokeWidth="6" strokeLinecap="round" />
                <path d="M 154,160 Q 118,146 88,164 Q 122,168 154,160 Z" stroke="none" />
                <path d="M 154,160 Q 124,132 98,138 Q 126,154 154,160 Z" stroke="none" />
                <path d="M 150,92 Q 188,78 216,94 Q 182,100 150,92 Z" stroke="none" />
                <path d="M 150,92 Q 180,64 204,70 Q 176,86 150,92 Z" stroke="none" />
              </g>
            </svg>
            <div className="mj-door-lattice" />
          </div>
          <div className="mj-door-kickplate" />
          <div className="mj-door-stile" />
          <div className="mj-door-handle" />
        </div>
      </div>

      {/* 3. Continuous Horizontal Top Lintel Beam & Grounded Bottom Floor Track (上下贯通横杠) */}
      <div className="mj-beam-top" />
      <div className="mj-beam-bottom" />

      {/* 4. Grounded Wooden Tea-Room Floor Zone (below bottom track, behind the Mahjong table) */}
      <div className="mj-floor-zone">
        <div className="mj-table-floor-shadow" />
      </div>

      {/* 5. Overhead Swinging Bamboo Paper Lantern ("灯") */}
      <div className="mj-lantern-rig">
        <div className="mj-lantern-pivot" ref={lanternPivotRef}>
          <div className="mj-lantern-cone" />
          <svg
            className="mj-lantern-svg"
            viewBox="0 0 80 112"
            shapeRendering="crispEdges"
          >
            {/* Hanging cord */}
            <rect x="38" y="0" width="4" height="22" fill="#2b1e14" />
            <rect x="39" y="0" width="2" height="22" fill="#463222" />
            {/* Top dark timber cap */}
            <rect x="20" y="20" width="40" height="6" rx="2" fill="#2c1c12" />
            <rect x="22" y="21" width="36" height="2" fill="#8c6438" />
            {/* Warm woven bamboo lantern body */}
            <rect x="14" y="26" width="52" height="44" rx="10" fill="#7a4218" />
            <rect x="16" y="28" width="48" height="40" rx="8" fill="#f2b654" />
            <rect x="22" y="32" width="36" height="32" rx="6" fill="#ffda8e" />
            <rect x="29" y="36" width="22" height="24" rx="4" fill="#fff1c4" />
            {/* Vertical & horizontal bamboo ribs */}
            <rect x="27" y="27" width="2" height="42" fill="rgba(138, 76, 28, 0.55)" />
            <rect x="39" y="27" width="2" height="42" fill="rgba(138, 76, 28, 0.55)" />
            <rect x="51" y="27" width="2" height="42" fill="rgba(138, 76, 28, 0.55)" />
            <rect x="16" y="38" width="48" height="2" fill="rgba(138, 76, 28, 0.42)" />
            <rect x="16" y="48" width="48" height="2" fill="rgba(138, 76, 28, 0.42)" />
            <rect x="16" y="58" width="48" height="2" fill="rgba(138, 76, 28, 0.42)" />
            {/* Bottom timber cap */}
            <rect x="22" y="70" width="36" height="6" rx="2" fill="#2c1c12" />
            <rect x="24" y="71" width="32" height="2" fill="#7a5630" />
            {/* Gold bead + crimson silk tassel */}
            <rect x="37" y="76" width="6" height="6" rx="2" fill="#e8b448" />
            <rect x="38" y="82" width="4" height="22" fill="#c63230" />
            <rect x="37" y="96" width="6" height="10" fill="#a82422" />
            <rect x="39" y="84" width="2" height="18" fill="#e5524c" />
          </svg>
        </div>
      </div>
    </div>
  );
};
