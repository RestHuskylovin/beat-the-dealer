import React from 'react';

interface AlleySceneBackdropProps {
  /** Sub-stage index within Stage 1 (0 = Back-Alley, 1+ = Old Dive-Bar Tavern) */
  stageIdx?: number;
  /** 0 = idle gentle sway, 1..5 = punch impact violent lamp & cable swing */
  shakeTier: number;
  /** Current overdrive tier (0..4) subtly intensifies ambient tension */
  overdriveTier?: number;
  /** Cache-busting version string */
  appVersion?: string;
}

/**
 * Stage 1 Progressive Underground Atmospheric Backdrops (Buckshot-style zero-clash framing):
 * - stageIdx === 0 (1-1 街头巷尾): Warm clay-brown weathered brick shadows + ceiling-draped wires + rusty iron lamp
 * - stageIdx >= 1  (1-2 暗巷旧酒馆): Dark walnut wood paneling & bottle shelf shadows + dim tavern string lights + chain-hung emerald/brass bar pendant lamp
 */
export const AlleySceneBackdrop: React.FC<AlleySceneBackdropProps> = ({
  stageIdx = 0,
  shakeTier,
  overdriveTier = 0,
}) => {
  const isTavern = stageIdx >= 1;

  return (
    <div
      className={`alley-scene-backdrop ${isTavern ? 'theme-tavern' : 'theme-alley'} ${
        shakeTier > 0 ? 'lamp-hit-swing' : ''
      } od-ambient-${overdriveTier}`}
      aria-hidden="true"
    >
      {/* 1. Far Left & Right Atmospheric Corner Shadows (Clay Brick for 1-1 / Dark Wood & Bottle Shelves for 1-2) */}
      {isTavern ? (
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

      {/* 2. Top Overhead Draping Elements (Rough Wires for 1-1 / Vintage Dim String Lights for 1-2) */}
      <div className="alley-overhead-rig">
        {isTavern ? (
          <svg
            className="alley-cables-svg tavern-lights-svg"
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
          >
            {/* Left ceiling-draped tavern bulb string */}
            <path
              d="M 160,-4 C 245,86 385,92 520,-4"
              fill="none"
              stroke="#140f0c"
              strokeWidth="2.4"
            />
            {/* Right ceiling-draped tavern bulb string */}
            <path
              d="M 675,-4 C 805,92 945,88 1045,-4"
              fill="none"
              stroke="#140f0c"
              strokeWidth="2.4"
            />
            {/* Left bulbs (mix of warm glowing & 1 burnt-out dark bulb!) */}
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
            {/* Right bulbs (mix of warm glowing & 1 flickering / 1 burnt-out!) */}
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
            className="alley-cables-svg"
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
          >
            {/* Left-side ceiling-to-ceiling loose draping wires */}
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
            {/* Short loose wire end hanging naturally on left */}
            <path
              d="M 332,68 C 338,94 328,112 336,128"
              fill="none"
              stroke="#1b1f2c"
              strokeWidth="1.5"
            />
            <rect x="328" y="64" width="6" height="4" fill="#3a3f52" transform="rotate(8 331 66)" />

            {/* Right-side ceiling-to-ceiling loose draping wires */}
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
            {/* Small hanging loop & loose wire tail on right */}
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

      {/* 3. Swinging Overhead Center Lamp (Rusty Iron Lamp for 1-1 / Chain-Hung Emerald & Brass Tavern Lamp for 1-2) */}
      <div className="alley-lamp-pivot">
        <div className={`alley-lamp-cone ${isTavern ? 'tavern-cone' : ''}`} />
        {isTavern ? (
          <svg
            className="alley-lamp-svg tavern-lamp-svg"
            viewBox="0 0 44 46"
            shapeRendering="crispEdges"
          >
            {/* Brass ceiling canopy */}
            <rect x="18" y="0" width="8" height="3" fill="#593518" />
            <rect x="19" y="1" width="6" height="1" fill="#c98a32" />
            {/* Heavy iron/brass hanging chain links */}
            <rect x="21" y="3" width="2" height="3" fill="#8b5a23" />
            <rect x="20" y="6" width="4" height="2" fill="#4a2e16" />
            <rect x="21" y="8" width="2" height="3" fill="#b57a2a" />
            <rect x="20" y="11" width="4" height="2" fill="#4a2e16" />
            <rect x="21" y="13" width="2" height="3" fill="#8b5a23" />
            <rect x="20" y="16" width="4" height="2" fill="#4a2e16" />
            <rect x="21" y="18" width="2" height="3" fill="#c98a32" />
            {/* Ornate brass lamp crown */}
            <rect x="17" y="21" width="10" height="3" fill="#4a2e16" />
            <rect x="18" y="21" width="8" height="2" fill="#c98a32" />
            <rect x="20" y="21" width="4" height="1" fill="#f7d046" />
            {/* Classic Dive-Bar Emerald Stained-Glass Dome Shade */}
            <rect x="12" y="24" width="20" height="3" fill="#0b261d" />
            <rect x="13" y="24" width="18" height="2" fill="#165e43" />
            <rect x="8" y="27" width="28" height="5" fill="#0b261d" />
            <rect x="9" y="27" width="26" height="4" fill="#19874c" />
            {/* Glass ribs & warm light highlights */}
            <rect x="15" y="27" width="1" height="4" fill="#0b261d" />
            <rect x="22" y="24" width="1" height="7" fill="#0b261d" />
            <rect x="28" y="27" width="1" height="4" fill="#0b261d" />
            <rect x="11" y="28" width="3" height="2" fill="#38b764" />
            <rect x="18" y="28" width="3" height="2" fill="#38b764" />
            {/* Brass trim rim along bottom of shade */}
            <rect x="6" y="32" width="32" height="2" fill="#593518" />
            <rect x="7" y="32" width="30" height="1" fill="#e89c2e" />
            {/* Warm amber lantern glow underneath */}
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
            {/* Rusty ceiling bracket */}
            <rect x="14" y="0" width="8" height="3" fill="#181425" />
            <rect x="15" y="1" width="6" height="1" fill="#3a4466" />
            {/* Slightly frayed hanging cord */}
            <rect x="17" y="3" width="2" height="20" fill="#10121c" />
            <rect x="18" y="3" width="1" height="20" fill="#2d354c" />
            {/* Electrical tape wrap on cord */}
            <rect x="16" y="12" width="4" height="2" fill="#262b44" />
            {/* Socket collar */}
            <rect x="15" y="23" width="6" height="3" fill="#181425" />
            <rect x="16" y="23" width="4" height="2" fill="#526085" />
            {/* Beat-up rusty metal lampshade (slight dent & rust patches!) */}
            <rect x="11" y="26" width="14" height="3" fill="#181425" />
            <rect x="12" y="26" width="12" height="2" fill="#3a4466" />
            <rect x="13" y="26" width="4" height="2" fill="#6b341c" />
            <rect x="7" y="29" width="22" height="4" fill="#181425" />
            <rect x="8" y="29" width="20" height="3" fill="#262b44" />
            {/* Rust & chipped notch on right rim of shade */}
            <rect x="9" y="29" width="14" height="1" fill="#526085" />
            <rect x="22" y="29" width="5" height="2" fill="#7c3a1d" />
            <rect x="27" y="31" width="2" height="2" fill="#04050a" />
            {/* Warm glowing underside of shade */}
            <rect x="9" y="32" width="17" height="2" fill="#e89c2e" className="alley-bulb-glow" />
            {/* Exposed glowing tungsten bulb */}
            <rect x="15" y="33" width="6" height="4" fill="#f7d046" className="alley-bulb-glow" />
            <rect x="16" y="34" width="4" height="3" fill="#fef3a0" className="alley-bulb-glow" />
            <rect x="17" y="35" width="2" height="2" fill="#ffffff" className="alley-bulb-glow" />
          </svg>
        )}
      </div>

      {/* 4. Subtle Floating Dust / Smoky Tavern Motes inside the Lamp Cone */}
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
