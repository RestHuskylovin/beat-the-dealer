import React, { useEffect, useRef } from 'react';

interface AlleySceneBackdropProps {
  /** Sub-stage index within Stage 1 (0=Alley, 1=Tavern, 2=Club, 3=Neon, 4=VIP, 5=GoldHall, 6=Penthouse, 7+=Godfather) */
  stageIdx?: number;
  /** 0 = idle gentle sway, 1..5 = punch impact impulse into damped pendulum physics */
  shakeTier: number;
  /** Current overdrive tier (0..4) subtly intensifies ambient tension */
  overdriveTier?: number;
  /** Cache-busting version string */
  appVersion?: string;
}

/**
 * Stage 1 Progressive Underground Atmospheric Backdrops (Buckshot-style zero-clash framing):
 * - stageIdx === 0 (1-1 街头巷尾): Warm clay-brown weathered brick shadows + ceiling-draped wires + rusty iron lamp
 * - stageIdx === 1 (1-2 暗巷旧酒馆): Dark walnut wood paneling & bottle shelf shadows + dim tavern string lights + chain-hung emerald/brass bar pendant lamp
 * - stageIdx === 2 (1-3 地下牌室): Deep burgundy diamond poker wallpaper + dark crimson velvet drapes + rigid twin-rod casino bar lamp with dual cones
 * - stageIdx >= 3  (1-4 霓虹后街): Corrugated midnight metal roll-up shutters + dim hanging mini neon signs (♠ / 24H) + fixed dual cyber neon tubes + fine night drizzle
 */
export const AlleySceneBackdrop: React.FC<AlleySceneBackdropProps> = ({
  stageIdx = 0,
  shakeTier,
  overdriveTier = 0,
}) => {
  const theme: 'alley' | 'tavern' | 'club' | 'neon' | 'vip' | 'goldhall' | 'penthouse' | 'godfather' =
    stageIdx >= 7
      ? 'godfather'
      : stageIdx === 6
        ? 'penthouse'
        : stageIdx === 5
          ? 'goldhall'
          : stageIdx === 4
            ? 'vip'
            : stageIdx === 3
              ? 'neon'
              : stageIdx === 2
                ? 'club'
                : stageIdx === 1
                  ? 'tavern'
                  : 'alley';

  const isSwingingLamp = theme === 'alley' || theme === 'tavern';
  const lampPivotRef = useRef<HTMLDivElement | null>(null);
  const cablesRef = useRef<SVGSVGElement | null>(null);
  const physRef = useRef({
    angle: -1.8, // degrees
    vel: 0,      // deg/s
    prevShakeTier: 0,
    phase: 0,
  });

  // Inject smooth physical momentum impulse whenever a punch lands (never aborts mid-swing!)
  useEffect(() => {
    const p = physRef.current;
    if (isSwingingLamp && shakeTier > 0 && p.prevShakeTier === 0) {
      const dir = p.vel >= 0 ? 1 : -1;
      const impulse = (18 + shakeTier * 7.5) * dir;
      p.vel += impulse;
    }
    p.prevShakeTier = shakeTier;
  }, [shakeTier, isSwingingLamp]);

  // Real damped pendulum loop for Stage 1-1 & 1-2: smoothly slows down back to gentle idle sway!
  useEffect(() => {
    if (!isSwingingLamp) {
      if (lampPivotRef.current) lampPivotRef.current.style.transform = '';
      if (cablesRef.current) cablesRef.current.style.transform = '';
      return;
    }
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      const p = physRef.current;
      p.phase += dt * 1.15;

      // Natural pendulum stiffness + smooth air-resistance damping + gentle idle breeze target
      const idleTarget = Math.sin(p.phase) * 2.0;
      const k = 14.5;       // spring restoring force
      const damping = 1.45; // gradual slow-down decay over ~3.5s
      const accel = -k * (p.angle - idleTarget) - damping * p.vel;
      p.vel += accel * dt;
      p.angle += p.vel * dt;

      // Clamp extreme angles safely
      if (p.angle > 18) { p.angle = 18; p.vel *= -0.5; }
      if (p.angle < -18) { p.angle = -18; p.vel *= -0.5; }

      if (lampPivotRef.current) {
        lampPivotRef.current.style.transform = `rotate(${p.angle.toFixed(2)}deg)`;
      }
      if (cablesRef.current) {
        const sagPx = Math.min(6, Math.abs(p.angle) * 0.38);
        cablesRef.current.style.transform = `translateY(${sagPx.toFixed(2)}px)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isSwingingLamp]);

  return (
    <div
      className={`alley-scene-backdrop theme-${theme} od-ambient-${overdriveTier}`}
      aria-hidden="true"
    >
      {/* 1. Far Left & Right Atmospheric Corner Shadows */}
      {theme === 'godfather' ? (
        <>
          <div className="godfather-corner-wall left" />
          <div className="godfather-corner-wall right" />
          <div className="godfather-ambient-glow left" />
          <div className="godfather-ambient-glow right" />
        </>
      ) : theme === 'penthouse' ? (
        <>
          <div className="penthouse-corner-window left" />
          <div className="penthouse-corner-window right" />
          <div className="penthouse-ambient-glow left" />
          <div className="penthouse-ambient-glow right" />
        </>
      ) : theme === 'goldhall' ? (
        <>
          <div className="goldhall-corner-pillar left" />
          <div className="goldhall-corner-pillar right" />
          <div className="goldhall-ambient-glow left" />
          <div className="goldhall-ambient-glow right" />
        </>
      ) : theme === 'vip' ? (
        <>
          <div className="vip-corner-door left" />
          <div className="vip-corner-door right" />
          <div className="vip-ambient-glow left" />
          <div className="vip-ambient-glow right" />
        </>
      ) : theme === 'neon' ? (
        <>
          <div className="neon-corner-shutter left" />
          <div className="neon-corner-shutter right" />
          <div className="neon-ambient-glow left" />
          <div className="neon-ambient-glow right" />
        </>
      ) : theme === 'club' ? (
        <>
          <div className="club-corner-wallpaper left" />
          <div className="club-corner-wallpaper right" />
          <div className="club-ambient-glow left" />
          <div className="club-ambient-glow right" />
        </>
      ) : theme === 'tavern' ? (
        <>
          <div className="tavern-corner-wood left" />
          <div className="tavern-corner-wood right" />
          <div className="tavern-ambient-glow left" />
          <div className="tavern-ambient-glow right" />
        </>
      ) : (
        <>
          <div className="alley-corner-brick left" />
          <div className="alley-corner-brick right" />
        </>
      )}

      {/* 2. Top Overhead Draping / Hanging Elements */}
      <div className="alley-overhead-rig">
        {theme === 'godfather' ? (
          <svg
            className="alley-cables-svg godfather-ornaments-svg"
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
          >
            {/* Subtle Royal Crimson-Velvet Swag Valance with Gold Tassels on far upper flanks */}
            <path
              d="M -10,36 C 85,96 205,96 310,34 L 310,-4 L -10,-4 Z"
              fill="#26060f"
              opacity="0.92"
            />
            <path
              d="M -10,36 C 85,96 205,96 310,34"
              fill="none"
              stroke="#c99738"
              strokeWidth="2.5"
              strokeDasharray="6 3"
              opacity="0.82"
            />
            <path
              d="M 1210,36 C 1115,96 995,96 890,34 L 890,-4 L 1210,-4 Z"
              fill="#26060f"
              opacity="0.92"
            />
            <path
              d="M 1210,36 C 1115,96 995,96 890,34"
              fill="none"
              stroke="#c99738"
              strokeWidth="2.5"
              strokeDasharray="6 3"
              opacity="0.82"
            />
            {/* Hanging Gold Tassel Drops at drape tips */}
            <rect x="148" y="81" width="4" height="14" fill="#c99738" />
            <rect x="147" y="95" width="6" height="8" fill="#f7d046" />
            <rect x="1048" y="81" width="4" height="14" fill="#c99738" />
            <rect x="1047" y="95" width="6" height="8" fill="#f7d046" />
          </svg>
        ) : theme === 'penthouse' ? (
          <svg
            className="alley-cables-svg penthouse-ornaments-svg"
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
          >
            <defs>
              <radialGradient id="phSpotSoft" cx="50%" cy="0%" r="100%">
                <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.14" />
                <stop offset="45%" stopColor="#bae6fd" stopOpacity="0.045" />
                <stop offset="100%" stopColor="#bae6fd" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Soft, feathered recessed penthouse downlights (zero hard triangle edges!) */}
            <g className="penthouse-downlight">
              <ellipse cx="286" cy="12" rx="68" ry="96" fill="url(#phSpotSoft)" />
              <rect x="276" y="0" width="20" height="4" fill="#1e2538" />
              <rect x="280" y="3" width="12" height="2" fill="#e8b84b" />
              <rect x="282" y="5" width="8" height="2" fill="#fef3a0" opacity="0.85" />
            </g>
            <g className="penthouse-downlight">
              <ellipse cx="914" cy="12" rx="68" ry="96" fill="url(#phSpotSoft)" />
              <rect x="904" y="0" width="20" height="4" fill="#1e2538" />
              <rect x="908" y="3" width="12" height="2" fill="#e8b84b" />
              <rect x="910" y="5" width="8" height="2" fill="#fef3a0" opacity="0.85" />
            </g>
          </svg>
        ) : theme === 'goldhall' ? (
          <svg
            className="alley-cables-svg goldhall-ornaments-svg"
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
            shapeRendering="crispEdges"
          >
            {/* Asymmetric staggered crystal-gold ceiling drops of varying lengths (left & right clusters) */}
            {[
              { x: 215, len: 52, r: 16 },
              { x: 268, len: 92, r: 22 },
              { x: 318, len: 40, r: 14 },
              { x: 874, len: 64, r: 18 },
              { x: 928, len: 102, r: 24 },
              { x: 982, len: 46, r: 15 },
            ].map((p, idx) => (
              <g key={`gp-${idx}`} className={`goldhall-pendant p-${idx % 3}`}>
                <rect x={p.x} y="0" width="2" height={p.len} fill="#8c6728" />
                <rect x={p.x + 1} y="0" width="1" height={p.len} fill="#d4a442" opacity="0.65" />
                {/* Gold bead knot */}
                <rect x={p.x - 2} y={p.len} width="6" height="3" fill="#c99738" />
                <circle cx={p.x + 1} cy={p.len + 12} r={p.r} fill="rgba(253, 224, 71, 0.1)" />
                {/* Faceted diamond crystal prism drop */}
                <rect x={p.x - 1} y={p.len + 3} width="4" height="3" fill="#fef3a0" />
                <rect x={p.x - 3} y={p.len + 6} width="8" height="7" fill="#fde047" />
                <rect x={p.x - 1} y={p.len + 7} width="4" height="5" fill="#ffffff" />
                <rect x={p.x - 2} y={p.len + 13} width="6" height="3" fill="#e8b84b" />
                <rect x={p.x} y={p.len + 16} width="2" height="4" fill="#fef3a0" />
              </g>
            ))}
          </svg>
        ) : theme === 'vip' ? (
          <svg
            className="alley-cables-svg vip-sconces-svg"
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
            shapeRendering="crispEdges"
          >
            {/* Left subtle Art-Deco antique-gold VIP doorway sconce */}
            <g className="vip-sconce">
              <circle cx="256" cy="76" r="24" fill="rgba(247, 208, 70, 0.1)" />
              <rect x="252" y="80" width="8" height="14" fill="#3d2a12" />
              <rect x="254" y="82" width="4" height="10" fill="#a67c32" />
              <rect x="249" y="76" width="14" height="4" fill="#6b4b1a" />
              <rect x="250" y="77" width="12" height="2" fill="#e8b84b" />
              {/* Warm champagne glass torch */}
              <rect x="252" y="65" width="8" height="11" fill="#e89c2e" />
              <rect x="253" y="66" width="6" height="8" fill="#fef3a0" />
              <rect x="255" y="68" width="2" height="4" fill="#ffffff" />
            </g>

            {/* Right subtle Art-Deco antique-gold VIP doorway sconce */}
            <g className="vip-sconce">
              <circle cx="944" cy="76" r="24" fill="rgba(247, 208, 70, 0.1)" />
              <rect x="940" y="80" width="8" height="14" fill="#3d2a12" />
              <rect x="942" y="82" width="4" height="10" fill="#a67c32" />
              <rect x="937" y="76" width="14" height="4" fill="#6b4b1a" />
              <rect x="938" y="77" width="12" height="2" fill="#e8b84b" />
              <rect x="940" y="65" width="8" height="11" fill="#e89c2e" />
              <rect x="941" y="66" width="6" height="8" fill="#fef3a0" />
              <rect x="943" y="68" width="2" height="4" fill="#ffffff" />
            </g>
          </svg>
        ) : theme === 'neon' ? (
          <svg
            className="alley-cables-svg neon-signs-svg"
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
            shapeRendering="crispEdges"
          >
            {/* Left hanging dim cyan pixel neon mini-sign ("♠") */}
            <g className="neon-sign-left">
              <rect x="278" y="0" width="2" height="54" fill="#1b2436" />
              <rect x="316" y="0" width="2" height="54" fill="#1b2436" />
              <rect x="272" y="54" width="52" height="40" fill="#080c16" />
              <rect x="274" y="56" width="48" height="36" fill="#0e1626" />
              {/* Cyan neon border */}
              <rect x="274" y="56" width="48" height="2" fill="#38bdf8" />
              <rect x="274" y="90" width="48" height="2" fill="#38bdf8" />
              <rect x="274" y="56" width="2" height="36" fill="#38bdf8" />
              <rect x="320" y="56" width="2" height="36" fill="#38bdf8" />
              {/* Crisp pixel Spade inside */}
              <rect x="297" y="63" width="2" height="2" fill="#7dd3fc" />
              <rect x="295" y="65" width="6" height="2" fill="#7dd3fc" />
              <rect x="293" y="67" width="10" height="2" fill="#7dd3fc" />
              <rect x="291" y="69" width="14" height="3" fill="#7dd3fc" />
              <rect x="290" y="72" width="16" height="4" fill="#7dd3fc" />
              <rect x="291" y="76" width="6" height="2" fill="#7dd3fc" />
              <rect x="299" y="76" width="6" height="2" fill="#7dd3fc" />
              <rect x="297" y="76" width="2" height="6" fill="#7dd3fc" />
              <rect x="294" y="82" width="8" height="2" fill="#7dd3fc" />
            </g>

            {/* Right hanging dim magenta pixel neon mini-sign ("24H") */}
            <g className="neon-sign-right">
              <rect x="880" y="0" width="2" height="58" fill="#1b2436" />
              <rect x="930" y="0" width="2" height="58" fill="#1b2436" />
              <rect x="872" y="58" width="68" height="34" fill="#080c16" />
              <rect x="874" y="60" width="64" height="30" fill="#190e1e" />
              {/* Magenta neon border */}
              <rect x="874" y="60" width="64" height="2" fill="#f472b6" />
              <rect x="874" y="88" width="64" height="2" fill="#f472b6" />
              <rect x="874" y="60" width="2" height="30" fill="#f472b6" />
              <rect x="936" y="60" width="2" height="30" fill="#f472b6" />
              {/* Pixel "2" */}
              <rect x="884" y="68" width="10" height="2" fill="#f9a8d4" />
              <rect x="892" y="70" width="2" height="4" fill="#f9a8d4" />
              <rect x="884" y="74" width="10" height="2" fill="#f9a8d4" />
              <rect x="884" y="76" width="2" height="4" fill="#f9a8d4" />
              <rect x="884" y="80" width="10" height="2" fill="#f9a8d4" />
              {/* Pixel "4" */}
              <rect x="900" y="68" width="2" height="8" fill="#f9a8d4" />
              <rect x="908" y="68" width="2" height="14" fill="#f9a8d4" />
              <rect x="900" y="74" width="10" height="2" fill="#f9a8d4" />
              {/* Pixel "H" */}
              <rect x="916" y="68" width="2" height="14" fill="#f9a8d4" />
              <rect x="924" y="68" width="2" height="14" fill="#f9a8d4" />
              <rect x="916" y="74" width="10" height="2" fill="#f9a8d4" />
            </g>
          </svg>
        ) : theme === 'club' ? (
          <svg
            className="alley-cables-svg club-drapes-svg"
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
          >
            <path
              d="M -10,-4 L 415,-4 C 365,58 260,82 140,74 C 65,69 20,96 -10,126 Z"
              fill="#1d070e"
            />
            <path
              d="M -10,-4 L 365,-4 C 315,44 225,64 115,58 C 55,54 15,74 -10,98 Z"
              fill="#2b0b15"
            />
            <path
              d="M 70,-4 Q 115,40 165,60"
              fill="none"
              stroke="#3b101d"
              strokeWidth="3"
              opacity="0.7"
            />
            <path
              d="M 180,-4 Q 210,36 255,54"
              fill="none"
              stroke="#3b101d"
              strokeWidth="2.5"
              opacity="0.6"
            />
            <path
              d="M -10,126 C 20,96 65,69 140,74 C 260,82 365,58 415,-4"
              fill="none"
              stroke="#8c6825"
              strokeWidth="2.2"
              strokeDasharray="6 3"
              opacity="0.78"
            />

            <path
              d="M 1210,-4 L 785,-4 C 835,58 940,82 1060,74 C 1135,69 1180,96 1210,126 Z"
              fill="#1d070e"
            />
            <path
              d="M 1210,-4 L 835,-4 C 885,44 975,64 1085,58 C 1145,54 1185,74 1210,98 Z"
              fill="#2b0b15"
            />
            <path
              d="M 1130,-4 Q 1085,40 1035,60"
              fill="none"
              stroke="#3b101d"
              strokeWidth="3"
              opacity="0.7"
            />
            <path
              d="M 1020,-4 Q 990,36 945,54"
              fill="none"
              stroke="#3b101d"
              strokeWidth="2.5"
              opacity="0.6"
            />
            <path
              d="M 1210,126 C 1180,96 1135,69 1060,74 C 940,82 835,58 785,-4"
              fill="none"
              stroke="#8c6825"
              strokeWidth="2.2"
              strokeDasharray="6 3"
              opacity="0.78"
            />
          </svg>
        ) : theme === 'tavern' ? (
          <svg
            ref={cablesRef}
            className="alley-cables-svg tavern-lights-svg"
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
          >
            <path
              d="M 160,-4 C 245,86 385,92 520,-4"
              fill="none"
              stroke="#140f0c"
              strokeWidth="2.4"
            />
            <path
              d="M 675,-4 C 805,92 945,88 1045,-4"
              fill="none"
              stroke="#140f0c"
              strokeWidth="2.4"
            />
            {[
              { x: 222, y: 42, lit: true },
              { x: 286, y: 66, lit: true },
              { x: 356, y: 69, lit: false },
              { x: 428, y: 51, lit: true },
              { x: 482, y: 22, lit: true },
            ].map((b, idx) => (
              <g key={`lb-${idx}`}>
                <rect x={b.x - 2} y={b.y - 3} width="4" height="4" fill="#2a221c" />
                {b.lit ? (
                  <>
                    <circle cx={b.x} cy={b.y + 5} r="13" fill="rgba(245, 166, 66, 0.16)" className="tavern-bulb-soft" />
                    <rect x={b.x - 3} y={b.y + 1} width="6" height="7" rx="2" fill="#e89c2e" />
                    <rect x={b.x - 1} y={b.y + 2} width="2" height="4" fill="#fef3a0" />
                  </>
                ) : (
                  <rect x={b.x - 3} y={b.y + 1} width="6" height="7" rx="2" fill="#241e1b" />
                )}
              </g>
            ))}
            {[
              { x: 726, y: 28, lit: true },
              { x: 792, y: 58, lit: false },
              { x: 862, y: 68, lit: true },
              { x: 932, y: 58, lit: true },
              { x: 996, y: 31, lit: true },
            ].map((b, idx) => (
              <g key={`rb-${idx}`}>
                <rect x={b.x - 2} y={b.y - 3} width="4" height="4" fill="#2a221c" />
                {b.lit ? (
                  <>
                    <circle cx={b.x} cy={b.y + 5} r="13" fill="rgba(245, 166, 66, 0.16)" className="tavern-bulb-soft" />
                    <rect x={b.x - 3} y={b.y + 1} width="6" height="7" rx="2" fill="#e89c2e" />
                    <rect x={b.x - 1} y={b.y + 2} width="2" height="4" fill="#fef3a0" />
                  </>
                ) : (
                  <rect x={b.x - 3} y={b.y + 1} width="6" height="7" rx="2" fill="#241e1b" />
                )}
              </g>
            ))}
          </svg>
        ) : (
          <svg
            ref={cablesRef}
            className="alley-cables-svg"
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
          >
            <path
              d="M 185,-4 C 245,86 355,96 455,-4"
              fill="none"
              stroke="#0b0d14"
              strokeWidth="2.8"
            />
            <path
              d="M 185,-4 C 245,86 355,96 455,-4"
              fill="none"
              stroke="#2a2d3a"
              strokeWidth="1"
              strokeDasharray="16 7 10 5"
            />
            <path
              d="M 240,-4 C 310,118 465,104 596,-4"
              fill="none"
              stroke="#12151f"
              strokeWidth="1.8"
            />
            <path
              d="M 332,68 C 338,94 328,112 336,128"
              fill="none"
              stroke="#1b1f2c"
              strokeWidth="1.5"
            />
            <rect x="328" y="64" width="6" height="4" fill="#3a3f52" transform="rotate(8 331 66)" />

            <path
              d="M 604,-4 C 710,92 840,108 935,-4"
              fill="none"
              stroke="#0b0d14"
              strokeWidth="2.8"
            />
            <path
              d="M 604,-4 C 710,92 840,108 935,-4"
              fill="none"
              stroke="#2a2d3a"
              strokeWidth="1"
              strokeDasharray="14 6 20 6"
            />
            <path
              d="M 760,-4 C 835,76 945,88 1025,-4"
              fill="none"
              stroke="#131621"
              strokeWidth="1.6"
            />
            <path
              d="M 852,66 C 846,88 858,104 850,118"
              fill="none"
              stroke="#1a1e2b"
              strokeWidth="1.4"
            />
            <rect x="849" y="62" width="6" height="4" fill="#3a3f52" transform="rotate(-12 852 64)" />
          </svg>
        )}
      </div>

      {/* 3. Overhead Center Lamp */}
      <div ref={lampPivotRef} className="alley-lamp-pivot">
        {theme === 'godfather' ? (
          <div className="alley-lamp-cone godfather-cone" />
        ) : theme === 'penthouse' ? (
          <div className="alley-lamp-cone penthouse-cone" />
        ) : theme === 'goldhall' ? (
          <div className="alley-lamp-cone goldhall-cone" />
        ) : theme === 'vip' ? (
          <div className="alley-lamp-cone vip-cone" />
        ) : theme === 'neon' ? (
          <div className="alley-lamp-cone neon-cone" />
        ) : theme === 'club' ? (
          <>
            <div className="alley-lamp-cone club-cone-left" />
            <div className="alley-lamp-cone club-cone-right" />
          </>
        ) : (
          <div className={`alley-lamp-cone ${theme === 'tavern' ? 'tavern-cone' : ''}`} />
        )}
        {theme === 'godfather' ? (
          <svg
            className="alley-lamp-svg godfather-lamp-svg"
            viewBox="0 0 144 68"
            shapeRendering="crispEdges"
          >
            {/* Grand Gothic-Crimson & Molten-Gold Cathedral Chandelier */}
            <rect x="56" y="0" width="32" height="3" fill="#3d0b17" />
            <rect x="60" y="1" width="24" height="2" fill="#e8b84b" />
            <rect x="70" y="3" width="4" height="12" fill="#8c6728" />
            <rect x="71" y="3" width="2" height="12" fill="#fef3a0" />

            {/* Upper Imperial Crown Canopy */}
            <rect x="50" y="14" width="44" height="4" fill="#4f0a17" />
            <rect x="52" y="15" width="40" height="2" fill="#f7d046" />
            <rect x="64" y="10" width="16" height="5" fill="#a67c32" />
            <rect x="68" y="11" width="8" height="3" fill="#cf2638" className="godfather-ruby-pulse" />
            <rect x="70" y="12" width="4" height="1" fill="#fda4af" />

            {/* Draped Crimson & Gold Bead Festoons connecting Crown to Sweeping Arms */}
            {[
              [50, 18], [44, 22], [38, 25], [31, 27], [24, 27], [18, 25],
              [92, 18], [98, 22], [104, 25], [111, 27], [118, 27], [124, 25],
            ].map(([fx, fy], i) => (
              <rect
                key={`gf-${i}`}
                x={fx}
                y={fy}
                width="2"
                height="2"
                fill={i % 2 === 0 ? '#f7d046' : '#f43f5e'}
                className="goldhall-crystal-sparkle"
              />
            ))}

            {/* Central Crimson-Velvet & Gold Spire Column */}
            <rect x="66" y="18" width="12" height="20" fill="#3d0b17" />
            <rect x="68" y="18" width="8" height="20" fill="#8c6728" />
            <rect x="70" y="20" width="4" height="16" fill="#cf2638" />
            <rect x="62" y="36" width="20" height="5" fill="#593b16" />
            <rect x="64" y="37" width="16" height="3" fill="#f7d046" />

            {/* Wide Sweeping Double-Tier Wrought Gold Arms */}
            <rect x="12" y="31" width="120" height="4" fill="#3d0b17" />
            <rect x="14" y="32" width="116" height="2" fill="#e8b84b" />
            <rect x="20" y="32" width="104" height="1" fill="#fef3a0" />
            {/* Curved lower C-scroll gold brackets */}
            <rect x="12" y="26" width="3" height="6" fill="#c99738" />
            <rect x="34" y="27" width="3" height="5" fill="#c99738" />
            <rect x="52" y="28" width="3" height="4" fill="#c99738" />
            <rect x="89" y="28" width="3" height="4" fill="#c99738" />
            <rect x="107" y="27" width="3" height="5" fill="#c99738" />
            <rect x="129" y="26" width="3" height="6" fill="#c99738" />

            {/* 7 Blazing Gothic Tapered Candles (Upper 2 + Lower 5) */}
            {[
              { x: 46, y: 12 },
              { x: 96, y: 12 },
              { x: 14, y: 20 },
              { x: 36, y: 21 },
              { x: 71, y: 21 },
              { x: 106, y: 21 },
              { x: 128, y: 20 },
            ].map((c, idx) => (
              <g key={`gc-${idx}`}>
                <rect x={c.x - 3} y={c.y + 7} width="8" height="2" fill="#c99738" />
                <rect x={c.x - 1} y={c.y + 3} width="4" height="4" fill="#fef3c7" />
                <rect x={c.x} y={c.y - 3} width="2" height="3" fill="#ffffff" className="godfather-bulb-glow" />
                <rect x={c.x - 1} y={c.y} width="4" height="3" fill="#fde047" className="godfather-bulb-glow" />
                <rect x={c.x} y={c.y} width="2" height="2" fill="#ffffff" className="godfather-bulb-glow" />
              </g>
            ))}

            {/* Hanging Ruby & Gold Crystal Drops along rim */}
            {[20, 32, 46, 96, 110, 122].map((dx, i) => (
              <g key={`gd-${dx}`}>
                <rect x={dx} y="35" width="2" height={i % 2 === 0 ? 6 : 9} fill="#e8b84b" />
                <rect
                  x={dx - 1}
                  y={i % 2 === 0 ? 41 : 44}
                  width="4"
                  height="5"
                  fill={i % 2 === 0 ? '#f43f5e' : '#fef3a0'}
                  className="godfather-ruby-pulse"
                />
                <rect x={dx} y={i % 2 === 0 ? 42 : 45} width="2" height="2" fill="#ffffff" />
              </g>
            ))}

            {/* Grand Blood-Ruby Diamond Finial suspended at Bottom Center */}
            <rect x="71" y="41" width="2" height="6" fill="#e8b84b" />
            <rect x="68" y="47" width="8" height="3" fill="#f7d046" />
            <rect x="65" y="50" width="14" height="7" fill="#9f1239" />
            <rect x="67" y="51" width="10" height="5" fill="#f43f5e" className="godfather-ruby-pulse" />
            <rect x="69" y="52" width="4" height="3" fill="#fda4af" />
            <rect x="68" y="57" width="8" height="4" fill="#9f1239" />
            <rect x="70" y="61" width="4" height="4" fill="#f7d046" />
          </svg>
        ) : theme === 'penthouse' ? (
          <svg
            className="alley-lamp-svg penthouse-lamp-svg"
            viewBox="0 0 132 58"
            shapeRendering="crispEdges"
          >
            {/* Ultra-luxury Penthouse Sleek Ceiling Plate & 4 Fine Steel Suspension Wires */}
            <rect x="44" y="0" width="44" height="3" fill="#1e2538" />
            <rect x="48" y="1" width="36" height="1" fill="#e8b84b" />
            <rect x="26" y="3" width="1" height="23" fill="#475569" />
            <rect x="48" y="3" width="1" height="14" fill="#475569" />
            <rect x="83" y="3" width="1" height="14" fill="#475569" />
            <rect x="105" y="3" width="1" height="23" fill="#475569" />

            {/* Upper Sleek Gold & Crystal Halo Ring (elliptical pixel silhouette) */}
            <rect x="34" y="15" width="64" height="4" fill="#3d2a12" />
            <rect x="36" y="16" width="60" height="2" fill="#e8b84b" />
            <rect x="40" y="18" width="52" height="2" fill="#fef9c3" className="penthouse-halo-glow" />
            <rect x="46" y="19" width="40" height="1" fill="#ffffff" className="penthouse-halo-glow" />

            {/* Lower Wide Grand Luxury Halo Ring */}
            <rect x="12" y="25" width="108" height="5" fill="#2b1e0d" />
            <rect x="14" y="26" width="104" height="3" fill="#d4a442" />
            <rect x="18" y="26" width="96" height="1" fill="#fef3a0" />
            {/* Bright Cool-Champagne LED Ring Underglow */}
            <rect x="16" y="29" width="100" height="3" fill="#e0f2fe" className="penthouse-halo-glow" />
            <rect x="24" y="30" width="84" height="2" fill="#ffffff" className="penthouse-halo-glow" />

            {/* Delicate Floating Crystal Prisms Suspended Below the Outer Halo */}
            {[22, 38, 54, 66, 78, 94, 110].map((cx, i) => (
              <g key={`ph-${cx}`}>
                <rect x={cx} y="32" width="1" height={i === 3 ? 12 : i % 2 === 0 ? 5 : 8} fill="#94a3b8" />
                <rect
                  x={cx - 1}
                  y={i === 3 ? 44 : i % 2 === 0 ? 37 : 40}
                  width="3"
                  height="4"
                  fill={i === 3 ? '#ffffff' : '#bae6fd'}
                  className="goldhall-crystal-sparkle"
                />
              </g>
            ))}
          </svg>
        ) : theme === 'goldhall' ? (
          <svg
            className="alley-lamp-svg goldhall-lamp-svg"
            viewBox="0 0 128 64"
            shapeRendering="crispEdges"
          >
            {/* Ornate Gilded Ceiling Medallion & Central Crystal Column */}
            <rect x="52" y="0" width="24" height="3" fill="#593b16" />
            <rect x="55" y="1" width="18" height="2" fill="#e8b84b" />
            <rect x="62" y="3" width="4" height="10" fill="#8c6728" />
            <rect x="63" y="3" width="2" height="10" fill="#fef3a0" />
            {/* Crystal Spire Hub */}
            <rect x="58" y="13" width="12" height="4" fill="#c99738" />
            <rect x="60" y="17" width="8" height="16" fill="#8c6728" />
            <rect x="62" y="17" width="4" height="16" fill="#fef3a0" />
            <rect x="56" y="33" width="16" height="5" fill="#593b16" />
            <rect x="58" y="34" width="12" height="3" fill="#f7d046" />

            {/* Draped Crystal-Bead Festoon Swags (Left & Right graceful pixel curves!) */}
            {[
              [48, 17], [43, 21], [38, 24], [32, 26], [26, 26], [21, 24],
              [78, 17], [83, 21], [88, 24], [94, 26], [100, 26], [105, 24],
            ].map(([bx, by], i) => (
              <rect
                key={`b-${i}`}
                x={bx}
                y={by}
                width="2"
                height="2"
                fill={i % 2 === 0 ? '#fef3a0' : '#ffffff'}
                className="goldhall-crystal-sparkle"
              />
            ))}

            {/* Upper Crown Arms */}
            <rect x="38" y="19" width="52" height="2" fill="#8c6728" />
            <rect x="40" y="20" width="48" height="1" fill="#f7d046" />
            {/* Lower Sweeping Baroque Gold Arms */}
            <rect x="14" y="31" width="100" height="3" fill="#593b16" />
            <rect x="16" y="32" width="96" height="2" fill="#e8b84b" />
            <rect x="22" y="32" width="84" height="1" fill="#fef3a0" />
            {/* Curved Gold Scrolls under arms */}
            <rect x="14" y="27" width="3" height="5" fill="#c99738" />
            <rect x="34" y="28" width="3" height="4" fill="#c99738" />
            <rect x="91" y="28" width="3" height="4" fill="#c99738" />
            <rect x="111" y="27" width="3" height="5" fill="#c99738" />

            {/* Tapered Glowing Candle Flames (Upper 2 + Lower 5 = 7 radiant lights!) */}
            {[
              { x: 40, y: 12 },
              { x: 86, y: 12 },
              { x: 14, y: 20 },
              { x: 34, y: 21 },
              { x: 63, y: 21 },
              { x: 92, y: 21 },
              { x: 112, y: 20 },
            ].map((c, idx) => (
              <g key={`c-${idx}`}>
                {/* Brass bobeche saucer */}
                <rect x={c.x - 3} y={c.y + 6} width="8" height="2" fill="#c99738" />
                {/* Ivory wax taper */}
                <rect x={c.x - 1} y={c.y + 3} width="4" height="3" fill="#fbf5e6" />
                {/* Tapered teardrop flame */}
                <rect x={c.x} y={c.y - 2} width="2" height="2" fill="#ffffff" className="goldhall-bulb-glow" />
                <rect x={c.x - 1} y={c.y} width="4" height="3" fill="#fef08a" className="goldhall-bulb-glow" />
                <rect x={c.x} y={c.y} width="2" height="2" fill="#ffffff" className="goldhall-bulb-glow" />
              </g>
            ))}

            {/* Lower Sparkling Crystal Curtain & Central Faceted Diamond Finial */}
            {[18, 28, 38, 48, 78, 88, 98, 108].map((dx, i) => (
              <g key={`d-${dx}`}>
                <rect x={dx} y="34" width="2" height={i % 2 === 0 ? 6 : 9} fill="#e8b84b" />
                <rect
                  x={dx - 1}
                  y={i % 2 === 0 ? 40 : 43}
                  width="4"
                  height="4"
                  fill="#fef3a0"
                  className="goldhall-crystal-sparkle"
                />
                <rect x={dx} y={i % 2 === 0 ? 41 : 44} width="2" height="2" fill="#ffffff" />
              </g>
            ))}
            {/* Grand Center Hanging Diamond Prism Finial */}
            <rect x="63" y="38" width="2" height="6" fill="#e8b84b" />
            <rect x="61" y="44" width="6" height="3" fill="#fef3a0" className="goldhall-crystal-sparkle" />
            <rect x="59" y="47" width="10" height="5" fill="#fde047" className="goldhall-crystal-sparkle" />
            <rect x="62" y="48" width="4" height="3" fill="#ffffff" />
            <rect x="61" y="52" width="6" height="4" fill="#fef3a0" className="goldhall-crystal-sparkle" />
            <rect x="63" y="56" width="2" height="4" fill="#ffffff" />
          </svg>
        ) : theme === 'vip' ? (
          <svg
            className="alley-lamp-svg vip-lamp-svg"
            viewBox="0 0 92 48"
            shapeRendering="crispEdges"
          >
            {/* Ornate black-and-gold ceiling rosette & central stem */}
            <rect x="40" y="0" width="12" height="3" fill="#4a3114" />
            <rect x="42" y="1" width="8" height="1" fill="#e8b84b" />
            <rect x="45" y="3" width="2" height="22" fill="#593b16" />
            <rect x="46" y="3" width="1" height="22" fill="#f7d046" />
            {/* Center ornate gold hub & bottom crystal finial */}
            <rect x="41" y="24" width="10" height="6" fill="#3d2710" />
            <rect x="42" y="25" width="8" height="4" fill="#c99738" />
            <rect x="44" y="26" width="4" height="2" fill="#fef3a0" />
            <rect x="44" y="30" width="4" height="3" fill="#8c6825" />
            <rect x="45" y="33" width="2" height="3" fill="#fef3a0" />

            {/* Left & Right curved black-gold chandelier arms */}
            <rect x="16" y="26" width="25" height="2" fill="#4a3114" />
            <rect x="17" y="27" width="24" height="1" fill="#c99738" />
            <rect x="16" y="22" width="2" height="5" fill="#6b4b1a" />
            <rect x="51" y="26" width="25" height="2" fill="#4a3114" />
            <rect x="51" y="27" width="24" height="1" fill="#c99738" />
            <rect x="74" y="22" width="2" height="5" fill="#6b4b1a" />

            {/* Left Champagne Candle Shade */}
            <rect x="12" y="22" width="10" height="2" fill="#c99738" />
            <rect x="13" y="13" width="8" height="9" fill="#e89c2e" className="vip-bulb-glow" />
            <rect x="14" y="14" width="6" height="7" fill="#fef3a0" className="vip-bulb-glow" />
            <rect x="16" y="16" width="2" height="4" fill="#ffffff" className="vip-bulb-glow" />
            <rect x="12" y="12" width="10" height="1" fill="#a67c32" />

            {/* Center Champagne Candle Shade (slightly taller) */}
            <rect x="41" y="21" width="10" height="2" fill="#e8b84b" />
            <rect x="42" y="10" width="8" height="11" fill="#e89c2e" className="vip-bulb-glow" />
            <rect x="43" y="11" width="6" height="9" fill="#fef3a0" className="vip-bulb-glow" />
            <rect x="45" y="13" width="2" height="5" fill="#ffffff" className="vip-bulb-glow" />
            <rect x="41" y="9" width="10" height="1" fill="#c99738" />

            {/* Right Champagne Candle Shade */}
            <rect x="70" y="22" width="10" height="2" fill="#c99738" />
            <rect x="71" y="13" width="8" height="9" fill="#e89c2e" className="vip-bulb-glow" />
            <rect x="72" y="14" width="6" height="7" fill="#fef3a0" className="vip-bulb-glow" />
            <rect x="74" y="16" width="2" height="4" fill="#ffffff" className="vip-bulb-glow" />
            <rect x="70" y="12" width="10" height="1" fill="#a67c32" />
          </svg>
        ) : theme === 'neon' ? (
          <svg
            className="alley-lamp-svg neon-lamp-svg"
            viewBox="0 0 96 42"
            shapeRendering="crispEdges"
          >
            {/* Rigid steel ceiling mounts */}
            <rect x="18" y="0" width="6" height="3" fill="#262b44" />
            <rect x="72" y="0" width="6" height="3" fill="#262b44" />
            {/* Steel suspension rods */}
            <rect x="20" y="3" width="2" height="19" fill="#3a4466" />
            <rect x="74" y="3" width="2" height="19" fill="#3a4466" />
            {/* Industrial dark steel lamp housing */}
            <rect x="8" y="21" width="80" height="5" fill="#181425" />
            <rect x="10" y="22" width="76" height="3" fill="#262b44" />
            <rect x="12" y="22" width="72" height="1" fill="#526085" />
            {/* End caps */}
            <rect x="6" y="24" width="4" height="10" fill="#181425" />
            <rect x="7" y="25" width="2" height="8" fill="#3a4466" />
            <rect x="86" y="24" width="4" height="10" fill="#181425" />
            <rect x="87" y="25" width="2" height="8" fill="#3a4466" />
            {/* Back magenta neon tube */}
            <rect x="10" y="26" width="76" height="3" fill="#f472b6" className="neon-tube-pink" />
            <rect x="12" y="27" width="72" height="1" fill="#fbcfe8" className="neon-tube-pink" />
            {/* Front primary electric cyan neon tube */}
            <rect x="10" y="30" width="76" height="4" fill="#38bdf8" className="neon-tube-cyan" />
            <rect x="12" y="31" width="72" height="2" fill="#e0f2fe" className="neon-tube-cyan" />
          </svg>
        ) : theme === 'club' ? (
          <svg
            className="alley-lamp-svg club-lamp-svg"
            viewBox="0 0 88 46"
            shapeRendering="crispEdges"
          >
            <rect x="20" y="0" width="8" height="3" fill="#4a3114" />
            <rect x="21" y="1" width="6" height="1" fill="#c99738" />
            <rect x="60" y="0" width="8" height="3" fill="#4a3114" />
            <rect x="61" y="1" width="6" height="1" fill="#c99738" />
            <rect x="23" y="3" width="2" height="17" fill="#6b491c" />
            <rect x="24" y="3" width="1" height="17" fill="#d9a848" />
            <rect x="63" y="3" width="2" height="17" fill="#6b491c" />
            <rect x="64" y="3" width="1" height="17" fill="#d9a848" />
            <rect x="14" y="19" width="60" height="3" fill="#3d2810" />
            <rect x="15" y="20" width="58" height="1" fill="#e8b84b" />
            <rect x="41" y="17" width="6" height="6" fill="#4a3114" />
            <rect x="42" y="18" width="4" height="4" fill="#f7d046" />
            <rect x="43" y="19" width="2" height="2" fill="#8b1d30" />

            <rect x="12" y="22" width="24" height="3" fill="#071f17" />
            <rect x="13" y="23" width="22" height="2" fill="#13523a" />
            <rect x="7" y="25" width="34" height="6" fill="#071f17" />
            <rect x="8" y="25" width="32" height="5" fill="#19874c" />
            <rect x="11" y="26" width="8" height="2" fill="#38b764" />
            <rect x="23" y="25" width="1" height="5" fill="#071f17" />
            <rect x="5" y="31" width="38" height="2" fill="#4a3114" />
            <rect x="6" y="31" width="36" height="1" fill="#f7d046" />
            <rect x="10" y="33" width="28" height="2" fill="#fef3a0" className="club-bulb-glow" />
            <rect x="19" y="34" width="10" height="3" fill="#ffffff" className="club-bulb-glow" />

            <rect x="52" y="22" width="24" height="3" fill="#071f17" />
            <rect x="53" y="23" width="22" height="2" fill="#13523a" />
            <rect x="47" y="25" width="34" height="6" fill="#071f17" />
            <rect x="48" y="25" width="32" height="5" fill="#19874c" />
            <rect x="51" y="26" width="8" height="2" fill="#38b764" />
            <rect x="63" y="25" width="1" height="5" fill="#071f17" />
            <rect x="45" y="31" width="38" height="2" fill="#4a3114" />
            <rect x="46" y="31" width="36" height="1" fill="#f7d046" />
            <rect x="50" y="33" width="28" height="2" fill="#fef3a0" className="club-bulb-glow" />
            <rect x="59" y="34" width="10" height="3" fill="#ffffff" className="club-bulb-glow" />
          </svg>
        ) : theme === 'tavern' ? (
          <svg
            className="alley-lamp-svg tavern-lamp-svg"
            viewBox="0 0 44 46"
            shapeRendering="crispEdges"
          >
            <rect x="18" y="0" width="8" height="3" fill="#593518" />
            <rect x="19" y="1" width="6" height="1" fill="#c98a32" />
            <rect x="21" y="3" width="2" height="3" fill="#8b5a23" />
            <rect x="20" y="6" width="4" height="2" fill="#4a2e16" />
            <rect x="21" y="8" width="2" height="3" fill="#b57a2a" />
            <rect x="20" y="11" width="4" height="2" fill="#4a2e16" />
            <rect x="21" y="13" width="2" height="3" fill="#8b5a23" />
            <rect x="20" y="16" width="4" height="2" fill="#4a2e16" />
            <rect x="21" y="18" width="2" height="3" fill="#c98a32" />
            <rect x="17" y="21" width="10" height="3" fill="#4a2e16" />
            <rect x="18" y="21" width="8" height="2" fill="#c98a32" />
            <rect x="20" y="21" width="4" height="1" fill="#f7d046" />
            <rect x="12" y="24" width="20" height="3" fill="#0b261d" />
            <rect x="13" y="24" width="18" height="2" fill="#165e43" />
            <rect x="8" y="27" width="28" height="5" fill="#0b261d" />
            <rect x="9" y="27" width="26" height="4" fill="#19874c" />
            <rect x="15" y="27" width="1" height="4" fill="#0b261d" />
            <rect x="22" y="24" width="1" height="7" fill="#0b261d" />
            <rect x="28" y="27" width="1" height="4" fill="#0b261d" />
            <rect x="11" y="28" width="3" height="2" fill="#38b764" />
            <rect x="18" y="28" width="3" height="2" fill="#38b764" />
            <rect x="6" y="32" width="32" height="2" fill="#593518" />
            <rect x="7" y="32" width="30" height="1" fill="#e89c2e" />
            <rect x="10" y="34" width="24" height="2" fill="#e89c2e" className="tavern-bulb-glow" />
            <rect x="18" y="35" width="8" height="4" fill="#f7d046" className="tavern-bulb-glow" />
            <rect x="20" y="36" width="4" height="2" fill="#fef3a0" className="tavern-bulb-glow" />
          </svg>
        ) : (
          <svg
            className="alley-lamp-svg"
            viewBox="0 0 36 44"
            shapeRendering="crispEdges"
          >
            <rect x="14" y="0" width="8" height="3" fill="#181425" />
            <rect x="15" y="1" width="6" height="1" fill="#3a4466" />
            <rect x="17" y="3" width="2" height="20" fill="#10121c" />
            <rect x="18" y="3" width="1" height="20" fill="#2d354c" />
            <rect x="16" y="12" width="4" height="2" fill="#262b44" />
            <rect x="15" y="23" width="6" height="3" fill="#181425" />
            <rect x="16" y="23" width="4" height="2" fill="#526085" />
            <rect x="11" y="26" width="14" height="3" fill="#181425" />
            <rect x="12" y="26" width="12" height="2" fill="#3a4466" />
            <rect x="13" y="26" width="4" height="2" fill="#6b341c" />
            <rect x="7" y="29" width="22" height="4" fill="#181425" />
            <rect x="8" y="29" width="20" height="3" fill="#262b44" />
            <rect x="9" y="29" width="14" height="1" fill="#526085" />
            <rect x="22" y="29" width="5" height="2" fill="#7c3a1d" />
            <rect x="27" y="31" width="2" height="2" fill="#04050a" />
            <rect x="9" y="32" width="17" height="2" fill="#e89c2e" className="alley-bulb-glow" />
            <rect x="15" y="33" width="6" height="4" fill="#f7d046" className="alley-bulb-glow" />
            <rect x="16" y="34" width="4" height="3" fill="#fef3a0" className="alley-bulb-glow" />
            <rect x="17" y="35" width="2" height="2" fill="#ffffff" className="alley-bulb-glow" />
          </svg>
        )}
      </div>

      {/* 4. Subtle Floating Dust Motes / Fine Neon Drizzle inside the Lamp Cone */}
      <div className="alley-dust-layer">
        <span className="alley-mote m1" />
        <span className="alley-mote m2" />
        <span className="alley-mote m3" />
        <span className="alley-mote m4" />
        <span className="alley-mote m5" />
        <span className="alley-mote m6" />
      </div>

      {/* 5. Deep Atmospheric Vignette */}
      <div className="alley-vignette" />
    </div>
  );
};
