import React, { useEffect, useRef } from 'react';

interface MahjongSceneBackdropProps {
  /** Sub-stage index within Stage 2 (0=TeaHouse, 1=WindPavilion, 2=CrimsonVIP, 3=JadeHall, 4..7 to be expanded) */
  stageIdx?: number;
  /** 0 = idle gentle sway, 1..5 = punch impact impulse into damped pendulum physics */
  shakeTier: number;
  /** Current overdrive tier (0..4) subtly intensifies warm lantern glow */
  overdriveTier?: number;
}

/**
 * Stage 2: 东方雀神馆 — Dark-Void Pixel Atmospheric Backdrops (aligned with Stage 1 Buckshot-style framing)
 * - stageIdx === 0 (2-1 竹影茶座): Crisp straight pixel bamboo stalks + swinging bamboo paper lantern
 * - stageIdx === 1 (2-2 听风雅间): Tall folding ink-landscape pixel screens + swinging hexagonal wind lantern
 * - stageIdx === 2 (2-3 朱砂包厢): Deep crimson velvet drapes with gold tieback + twin-rod crimson-gold palace lantern
 * - stageIdx === 3 (2-4 翡翠牌堂): Emerald jade moon-gate arch with gold rim & carved clouds + emerald-gold jade palace lantern
 */
export const MahjongSceneBackdrop: React.FC<MahjongSceneBackdropProps> = ({
  stageIdx = 0,
  shakeTier,
  overdriveTier = 0,
}) => {
  const theme:
    | 'teahouse'
    | 'windpavilion'
    | 'crimsonvip'
    | 'jadehall'
    | 'riverlanterns'
    | 'glazedvault'
    | 'celestialterrace'
    | 'mapleterrace' =
    stageIdx >= 7
      ? 'mapleterrace'
      : stageIdx === 6
        ? 'celestialterrace'
        : stageIdx === 5
          ? 'glazedvault'
          : stageIdx === 4
            ? 'riverlanterns'
            : stageIdx === 3
              ? 'jadehall'
              : stageIdx === 2
                ? 'crimsonvip'
                : stageIdx === 1
                  ? 'windpavilion'
                  : 'teahouse';

  const isSwingingLantern = theme === 'teahouse' || theme === 'windpavilion';
  const lanternPivotRef = useRef<HTMLDivElement | null>(null);
  const physRef = useRef({
    angle: -1.6,
    vel: 0,
    prevShakeTier: 0,
    phase: 0,
  });

  // Inject smooth physical momentum impulse whenever a punch lands (2-1 & 2-2 swinging lanterns)
  useEffect(() => {
    const p = physRef.current;
    if (isSwingingLantern && shakeTier > 0 && p.prevShakeTier === 0) {
      const dir = p.vel >= 0 ? 1 : -1;
      const impulse = (16 + shakeTier * 7) * dir;
      p.vel += impulse;
    }
    p.prevShakeTier = shakeTier;
  }, [shakeTier, isSwingingLantern]);

  // Real damped pendulum loop matching Stage 1-1 / 1-2
  useEffect(() => {
    if (!isSwingingLantern) {
      if (lanternPivotRef.current) lanternPivotRef.current.style.transform = '';
      return;
    }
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
  }, [isSwingingLantern]);

  return (
    <div
      className={`mj-scene-backdrop mj-theme-${theme} od-ambient-${overdriveTier}`}
      aria-hidden="true"
    >
      {/* 1. Far Left & Right Pixel Flanks fading softly into the dark void */}
      {theme === 'mapleterrace' ? (
        <>
          <div
            className="mj-corner-maple left"
            style={{ backgroundImage: 'url(assets/mahjong/bg_stage2_8_maple_flank.png?v=v0.33.42)' }}
          />
          <div
            className="mj-corner-maple right"
            style={{ backgroundImage: 'url(assets/mahjong/bg_stage2_8_maple_flank.png?v=v0.33.42)' }}
          />
          <div className="mj-flank-glow maple left" />
          <div className="mj-flank-glow maple right" />
          <div className="mj-maple-bottom-ground" />
        </>
      ) : theme === 'celestialterrace' ? (
        <>
          <div
            className="mj-corner-celestial left"
            style={{ backgroundImage: 'url(assets/mahjong/bg_stage2_7_celestial_flank.png?v=v0.33.36)' }}
          />
          <div
            className="mj-corner-celestial right"
            style={{ backgroundImage: 'url(assets/mahjong/bg_stage2_7_celestial_flank.png?v=v0.33.36)' }}
          />
          <div className="mj-flank-glow celestial left" />
          <div className="mj-flank-glow celestial right" />
          <div className="mj-celestial-bottom-ground" />
        </>
      ) : theme === 'glazedvault' ? (
        <>
          <div
            className="mj-corner-crystal left"
            style={{ backgroundImage: 'url(assets/mahjong/bg_stage2_6_crystal_flank.png?v=v0.33.26)' }}
          />
          <div
            className="mj-corner-crystal right"
            style={{ backgroundImage: 'url(assets/mahjong/bg_stage2_6_crystal_flank.png?v=v0.33.26)' }}
          />
          <div className="mj-flank-glow glazed left" />
          <div className="mj-flank-glow glazed right" />
          <div className="mj-glazed-bottom-ground" />
        </>
      ) : theme === 'riverlanterns' ? (
        <>
          <div
            className="mj-river-scene-layer"
            style={{ backgroundImage: 'url(assets/mahjong/bg_stage2_5_river.png?v=v0.33.21)' }}
          />
          <div className="mj-river-center-dim" />
          <div className="mj-river-bottom-ground" />
        </>
      ) : theme === 'jadehall' ? (
        <>
          <div className="mj-corner-jadearch left" />
          <div className="mj-corner-jadearch right" />
          <div className="mj-flank-glow jade left" />
          <div className="mj-flank-glow jade right" />
        </>
      ) : theme === 'crimsonvip' ? (
        <>
          <div className="mj-corner-drape left" />
          <div className="mj-corner-drape right" />
          <div className="mj-flank-glow crimson left" />
          <div className="mj-flank-glow crimson right" />
        </>
      ) : theme === 'windpavilion' ? (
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

      {/* 2. Overhead Pixel Lantern & Focused Cone (omitted on outdoor river, celestial & maple terrace scenes!) */}
      {theme !== 'riverlanterns' && theme !== 'celestialterrace' && theme !== 'mapleterrace' && (
        <div className="mj-lantern-rig">
          <div className="mj-lantern-pivot" ref={lanternPivotRef}>
            <div className="mj-lantern-cone" />
            {theme === 'glazedvault' ? (
            <svg
              className="mj-lantern-svg crystal-lantern"
              viewBox="0 0 72 106"
              shapeRendering="crispEdges"
            >
              {/* Dark steel hanging rod */}
              <rect x="35" y="0" width="2" height="20" fill="#334155" />
              <rect x="35" y="0" width="1" height="20" fill="#64748b" />
              {/* Gold top finial */}
              <rect x="26" y="20" width="20" height="3" fill="#b4832c" />
              <rect x="28" y="20" width="16" height="1" fill="#fef08a" />
              {/* Faceted diamond glazed crystal lantern body */}
              <rect x="20" y="23" width="32" height="8" fill="#4c1d95" />
              <rect x="14" y="31" width="44" height="18" fill="#6d28d9" />
              <rect x="20" y="49" width="32" height="8" fill="#4c1d95" />
              {/* Glowing violet & peacock-cyan crystal core */}
              <rect x="22" y="29" width="28" height="22" fill="#a855f7" />
              <rect x="27" y="33" width="18" height="14" fill="#5eead4" />
              <rect x="32" y="36" width="8" height="8" fill="#ffffff" />
              {/* Crisp gold frame ribs */}
              <rect x="20" y="23" width="2" height="34" fill="#d9a441" />
              <rect x="50" y="23" width="2" height="34" fill="#d9a441" />
              <rect x="14" y="31" width="2" height="18" fill="#f5d37a" />
              <rect x="56" y="31" width="2" height="18" fill="#f5d37a" />
              {/* Bottom gold cap & cyan silk tassel */}
              <rect x="26" y="57" width="20" height="4" fill="#b4832c" />
              <rect x="28" y="58" width="16" height="1" fill="#fef08a" />
              <rect x="34" y="61" width="4" height="4" fill="#5eead4" />
              <rect x="35" y="65" width="2" height="24" fill="#2dd4bf" />
              <rect x="34" y="79" width="4" height="10" fill="#0d9488" />
              <rect x="35" y="66" width="1" height="18" fill="#99f6e4" />
            </svg>
          ) : theme === 'jadehall' ? (
            <svg
              className="mj-lantern-svg jade-lantern"
              viewBox="0 0 96 106"
              shapeRendering="crispEdges"
            >
              {/* Twin gold mounting rods */}
              <rect x="28" y="0" width="3" height="18" fill="#523a14" />
              <rect x="29" y="0" width="1" height="18" fill="#d4a23a" />
              <rect x="65" y="0" width="3" height="18" fill="#523a14" />
              <rect x="66" y="0" width="1" height="18" fill="#d4a23a" />
              {/* Gold-inlaid emerald eaves canopy */}
              <rect x="22" y="16" width="52" height="4" fill="#0d2e25" />
              <rect x="14" y="20" width="68" height="5" fill="#144739" />
              <rect x="10" y="23" width="76" height="3" fill="#c9952c" />
              <rect x="12" y="23" width="72" height="1" fill="#fef08a" />
              {/* Luminous glass-emerald & warm-gold core body */}
              <rect x="18" y="26" width="60" height="38" fill="#0b2921" />
              <rect x="20" y="28" width="56" height="34" fill="#10b981" />
              <rect x="24" y="30" width="48" height="30" fill="#34d399" />
              <rect x="30" y="33" width="36" height="24" fill="#a7f3d0" />
              <rect x="38" y="37" width="20" height="16" fill="#fef9c3" />
              {/* Crisp gold lattice ribs */}
              <rect x="32" y="26" width="2" height="38" fill="#785316" />
              <rect x="32" y="27" width="1" height="36" fill="#f5d37a" />
              <rect x="47" y="26" width="2" height="38" fill="#785316" />
              <rect x="47" y="27" width="1" height="36" fill="#f5d37a" />
              <rect x="62" y="26" width="2" height="38" fill="#785316" />
              <rect x="62" y="27" width="1" height="36" fill="#f5d37a" />
              <rect x="20" y="44" width="56" height="2" fill="#b8862b" />
              {/* Bottom gold base */}
              <rect x="16" y="64" width="64" height="5" fill="#0d2e25" />
              <rect x="18" y="65" width="60" height="2" fill="#d4a23a" />
              {/* Triple jade-bead & gold silk tassels */}
              <rect x="21" y="69" width="4" height="4" fill="#34d399" />
              <rect x="22" y="70" width="2" height="2" fill="#a7f3d0" />
              <rect x="22" y="73" width="2" height="16" fill="#d4a23a" />
              <rect x="21" y="81" width="4" height="8" fill="#996518" />
              <rect x="22" y="74" width="1" height="12" fill="#fef08a" />

              <rect x="46" y="69" width="4" height="4" fill="#34d399" />
              <rect x="47" y="70" width="2" height="2" fill="#a7f3d0" />
              <rect x="47" y="73" width="2" height="26" fill="#d4a23a" />
              <rect x="46" y="91" width="4" height="8" fill="#996518" />
              <rect x="47" y="74" width="1" height="22" fill="#fef08a" />

              <rect x="71" y="69" width="4" height="4" fill="#34d399" />
              <rect x="72" y="70" width="2" height="2" fill="#a7f3d0" />
              <rect x="72" y="73" width="2" height="16" fill="#d4a23a" />
              <rect x="71" y="81" width="4" height="8" fill="#996518" />
              <rect x="72" y="74" width="1" height="12" fill="#fef08a" />
            </svg>
          ) : theme === 'crimsonvip' ? (
            <svg
              className="mj-lantern-svg crimson-lantern"
              viewBox="0 0 96 104"
              shapeRendering="crispEdges"
            >
              {/* Twin rigid brass mounting rods */}
              <rect x="30" y="0" width="3" height="18" fill="#523214" />
              <rect x="31" y="0" width="1" height="18" fill="#b8862b" />
              <rect x="63" y="0" width="3" height="18" fill="#523214" />
              <rect x="64" y="0" width="1" height="18" fill="#b8862b" />
              {/* Ornate upturned gold-trimmed crimson canopy */}
              <rect x="22" y="16" width="52" height="4" fill="#2b0c12" />
              <rect x="14" y="20" width="68" height="5" fill="#4a0e1b" />
              <rect x="10" y="23" width="76" height="3" fill="#b8862b" />
              <rect x="12" y="23" width="72" height="1" fill="#f5d37a" />
              {/* Glowing crimson-amber palace lantern body */}
              <rect x="18" y="26" width="60" height="36" fill="#3a0912" />
              <rect x="20" y="28" width="56" height="32" fill="#c82333" />
              <rect x="24" y="30" width="48" height="28" fill="#ea5838" />
              <rect x="30" y="33" width="36" height="22" fill="#fbbf4a" />
              <rect x="38" y="37" width="20" height="14" fill="#fef08a" />
              {/* Vertical gold palace ribs */}
              <rect x="32" y="26" width="2" height="36" fill="#6e181d" />
              <rect x="32" y="27" width="1" height="34" fill="#e8b448" />
              <rect x="47" y="26" width="2" height="36" fill="#6e181d" />
              <rect x="47" y="27" width="1" height="34" fill="#e8b448" />
              <rect x="62" y="26" width="2" height="36" fill="#6e181d" />
              <rect x="62" y="27" width="1" height="34" fill="#e8b448" />
              {/* Bottom gold-trimmed base */}
              <rect x="16" y="62" width="64" height="5" fill="#3a0912" />
              <rect x="18" y="63" width="60" height="2" fill="#d49e3a" />
              {/* Triple crimson-gold silk tassels */}
              <rect x="21" y="67" width="4" height="4" fill="#f2c864" />
              <rect x="22" y="71" width="2" height="16" fill="#dc2626" />
              <rect x="21" y="79" width="4" height="8" fill="#991b1b" />
              <rect x="22" y="72" width="1" height="12" fill="#f87171" />

              <rect x="46" y="67" width="4" height="4" fill="#f2c864" />
              <rect x="47" y="71" width="2" height="26" fill="#dc2626" />
              <rect x="46" y="89" width="4" height="8" fill="#991b1b" />
              <rect x="47" y="72" width="1" height="22" fill="#f87171" />

              <rect x="71" y="67" width="4" height="4" fill="#f2c864" />
              <rect x="72" y="71" width="2" height="16" fill="#dc2626" />
              <rect x="71" y="79" width="4" height="8" fill="#991b1b" />
              <rect x="72" y="72" width="1" height="12" fill="#f87171" />
            </svg>
          ) : theme === 'windpavilion' ? (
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
      )}

      {/* 3. Subtle drifting dust / ember / jade motes under the lantern */}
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
