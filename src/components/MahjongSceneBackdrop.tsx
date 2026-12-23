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
        {/* Central Open Sunlit Courtyard Garden ("景" — bright Japanese/Oriental backyard garden) */}
        <div className="mj-courtyard-view">
          <div className="mj-courtyard-sun" />
          <div className="mj-courtyard-sunbeams" />
          <svg
            className="mj-courtyard-svg"
            viewBox="0 0 800 320"
            preserveAspectRatio="xMidYMax slice"
          >
            <defs>
              <linearGradient id="mjGardenWall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d8dec8" stopOpacity="0.46" />
                <stop offset="100%" stopColor="#b5c4a8" stopOpacity="0.34" />
              </linearGradient>
              <linearGradient id="mjPondWater" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6eb4ad" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#4c8c88" stopOpacity="0.62" />
              </linearGradient>
              <linearGradient id="mjMossHill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5e9c65" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#356847" stopOpacity="0.86" />
              </linearGradient>
            </defs>

            {/* Distant soft sunlit hill */}
            <path
              d="M 0,248 Q 160,192 340,224 Q 540,250 700,198 Q 760,184 800,196 L 800,320 L 0,320 Z"
              fill="rgba(118, 162, 134, 0.34)"
            />

            {/* Traditional low whitewashed garden wall with dark tiled eaves (白墙黛瓦) */}
            <rect x="0" y="218" width="800" height="44" fill="url(#mjGardenWall)" />
            <path d="M 0,218 L 800,218 L 800,226 L 0,226 Z" fill="rgba(56, 72, 68, 0.56)" />
            <line x1="0" y1="217" x2="800" y2="217" stroke="rgba(235, 240, 222, 0.45)" strokeWidth="1.5" />

            {/* Calm shallow garden pond / raked gravel reflection band */}
            <path
              d="M 140,276 Q 400,264 660,278 L 800,320 L 0,320 Z"
              fill="url(#mjPondWater)"
            />
            {/* Soft sunlit water ripples */}
            <line x1="210" y1="288" x2="310" y2="288" stroke="rgba(242, 250, 232, 0.34)" strokeWidth="2" strokeLinecap="round" />
            <line x1="485" y1="294" x2="605" y2="294" stroke="rgba(242, 250, 232, 0.30)" strokeWidth="2" strokeLinecap="round" />
            <line x1="330" y1="304" x2="430" y2="304" stroke="rgba(242, 250, 232, 0.24)" strokeWidth="1.5" strokeLinecap="round" />

            {/* Left sculpted moss mound, garden stepping rocks & stone lantern (石灯笼) */}
            <path
              d="M 0,320 L 0,248 Q 92,232 195,264 Q 252,282 288,320 Z"
              fill="url(#mjMossHill)"
            />
            {/* Rounded trimmed shrubbery (刈込) on left */}
            <ellipse cx="52" cy="244" rx="56" ry="28" fill="rgba(72, 128, 78, 0.78)" />
            <ellipse cx="116" cy="258" rx="44" ry="20" fill="rgba(96, 152, 92, 0.74)" />
            {/* Garden rock */}
            <path d="M 178,284 Q 194,268 214,274 Q 226,282 220,294 L 174,294 Z" fill="rgba(94, 108, 98, 0.72)" />
            {/* Classic Yukimi-style stone lantern (石灯笼) */}
            <g opacity="0.86">
              <rect x="140" y="256" width="12" height="26" rx="2" fill="#9ca899" />
              <rect x="134" y="278" width="24" height="6" rx="2" fill="#7c8a7c" />
              <rect x="136" y="242" width="20" height="14" rx="2" fill="#b4bfb0" />
              {/* Warm tiny lantern glow window */}
              <rect x="142" y="245" width="8" height="8" rx="1" fill="#ffe7a6" opacity="0.92" />
              {/* Curved stone pagoda roof */}
              <path d="M 124,244 Q 146,228 168,244 L 163,247 L 129,247 Z" fill="#829082" />
              <circle cx="146" cy="233" r="3" fill="#9ca899" />
            </g>

            {/* Right sculpted moss mound, trimmed bushes & warm maple / foliage branch */}
            <path
              d="M 800,320 L 800,244 Q 700,226 602,262 Q 544,284 510,320 Z"
              fill="url(#mjMossHill)"
            />
            <ellipse cx="746" cy="244" rx="62" ry="30" fill="rgba(68, 124, 76, 0.8)" />
            <ellipse cx="678" cy="260" rx="46" ry="22" fill="rgba(104, 160, 96, 0.74)" />
            {/* Garden stepping stones */}
            <ellipse cx="578" cy="292" rx="20" ry="7" fill="rgba(136, 146, 132, 0.68)" />
            <ellipse cx="628" cy="284" rx="16" ry="6" fill="rgba(116, 128, 114, 0.68)" />

            {/* Sunlit vibrant green bamboo stalks framing left & right flanks */}
            <g opacity="0.72" stroke="#3c7a52" fill="#4e9460">
              <path d="M 78,296 L 92,12" strokeWidth="6" strokeLinecap="round" />
              <line x1="73" y1="226" x2="89" y2="226" strokeWidth="2" stroke="#9ad098" />
              <line x1="77" y1="158" x2="93" y2="158" strokeWidth="2" stroke="#9ad098" />
              <line x1="82" y1="92" x2="98" y2="92" strokeWidth="2" stroke="#9ad098" />
              <path d="M 86,158 Q 118,144 146,162 Q 114,166 86,158 Z" stroke="none" />
              <path d="M 86,158 Q 114,132 138,138 Q 112,152 86,158 Z" stroke="none" />
              <path d="M 90,92 Q 56,76 28,90 Q 60,98 90,92 Z" stroke="none" />
              <path d="M 90,92 Q 62,64 40,68 Q 66,84 90,92 Z" stroke="none" />
              <path d="M 92,42 Q 124,28 148,42 Q 120,48 92,42 Z" stroke="none" />
            </g>

            {/* Right hanging warm Japanese maple / sunlit foliage accent */}
            <g opacity="0.76">
              <path d="M 800,32 Q 726,48 662,86" stroke="#5a4332" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M 730,52 Q 694,38 668,46" stroke="#5a4332" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              {/* Warm sunlit maple-amber & fresh-green leaf clusters */}
              <ellipse cx="748" cy="44" rx="34" ry="15" fill="rgba(218, 120, 74, 0.72)" />
              <ellipse cx="702" cy="64" rx="30" ry="14" fill="rgba(232, 146, 86, 0.68)" />
              <ellipse cx="662" cy="86" rx="24" ry="11" fill="rgba(214, 114, 70, 0.66)" />
              <ellipse cx="776" cy="66" rx="28" ry="14" fill="rgba(110, 168, 96, 0.72)" />
              <ellipse cx="678" cy="46" rx="22" ry="10" fill="rgba(238, 164, 96, 0.62)" />
            </g>

            {/* Right bamboo flank */}
            <g opacity="0.68" stroke="#3c7a52" fill="#4e9460">
              <path d="M 724,296 L 710,22" strokeWidth="5.5" strokeLinecap="round" />
              <line x1="712" y1="216" x2="727" y2="216" strokeWidth="2" stroke="#9ad098" />
              <line x1="708" y1="148" x2="723" y2="148" strokeWidth="2" stroke="#9ad098" />
              <path d="M 716,148 Q 684,134 656,152 Q 688,156 716,148 Z" stroke="none" />
              <path d="M 716,148 Q 688,122 666,128 Q 692,142 716,148 Z" stroke="none" />
            </g>

            {/* Wooden veranda deck edge (縁側) right above the bottom track */}
            <rect x="0" y="308" width="800" height="12" fill="rgba(120, 88, 56, 0.65)" />
            <line x1="0" y1="308" x2="800" y2="308" stroke="rgba(224, 198, 152, 0.45)" strokeWidth="1.5" />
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
