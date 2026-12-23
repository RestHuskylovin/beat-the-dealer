import React, { useEffect, useRef } from 'react';

interface MahjongSceneBackdropProps {
  /** Sub-stage index within Stage 2 (0=TeaHouse, 1..7 to be expanded progressively) */
  stageIdx?: number;
  /** 0 = idle gentle sway, 1..5 = punch impact impulse into damped pendulum physics */
  shakeTier: number;
  /** Current overdrive tier (0..4) subtly intensifies warm lantern glow */
  overdriveTier?: number;
}

interface BambooStalkSpec {
  xBottom: number;
  xTop: number;
  width: number;
  body: string;
  hi: string;
  nodeDark: string;
  nodeHi: string;
  leafDark: string;
  leafMid: string;
  /** Y positions (in 0..260 viewBox) of nodes */
  nodes: number[];
  /** Leaves anchored near nodes: [y, dir (-1 left / 1 right), size] */
  leaves: [number, -1 | 1, number][];
}

/** Renders a slightly tilted pixel-crisp bamboo stalk with nodes and organic leaf clusters */
function renderPixelBambooStalk(s: BambooStalkSpec, key: string) {
  const segCount = 26;
  const segH = 260 / segCount;
  const rects: React.ReactNode[] = [];

  for (let i = 0; i < segCount; i++) {
    const t = i / (segCount - 1);
    const y = Math.round(260 - (i + 1) * segH);
    const h = Math.ceil(segH) + 1;
    const x = Math.round(s.xBottom + (s.xTop - s.xBottom) * t);
    rects.push(<rect key={`b${i}`} x={x} y={y} width={s.width} height={h} fill={s.body} />);
    if (s.width >= 3) {
      rects.push(<rect key={`h${i}`} x={x + 1} y={y} width={Math.max(1, Math.floor(s.width / 3))} height={h} fill={s.hi} />);
    }
  }

  // Nodes along the tilted stalk
  s.nodes.forEach((ny, idx) => {
    const t = (260 - ny) / 260;
    const nx = Math.round(s.xBottom + (s.xTop - s.xBottom) * t);
    rects.push(<rect key={`nd${idx}`} x={nx - 1} y={ny} width={s.width + 2} height={2} fill={s.nodeDark} />);
    rects.push(<rect key={`nh${idx}`} x={nx} y={ny + 2} width={s.width} height={1} fill={s.nodeHi} />);
  });

  // Stepped pixel bamboo leaves anchored naturally along the stalk
  s.leaves.forEach(([ly, dir, sz], idx) => {
    const t = (260 - ly) / 260;
    const lx = Math.round(s.xBottom + (s.xTop - s.xBottom) * t) + (dir > 0 ? s.width : 0);
    // Primary longer blade sloping gently upward/outward
    const len1 = Math.round(7 * sz);
    for (let step = 0; step < len1; step++) {
      const px = lx + dir * (step * 2);
      const py = ly - Math.floor(step * 0.7) + (step > len1 * 0.65 ? 1 : 0);
      const bh = step < len1 - 2 ? 2 : 1;
      rects.push(
        <rect
          key={`l1_${idx}_${step}`}
          x={dir > 0 ? px : px - 2}
          y={py}
          width={2}
          height={bh}
          fill={step < len1 / 2 ? s.leafMid : s.leafDark}
        />
      );
    }
    // Secondary shorter companion blade at a slightly different angle
    const len2 = Math.round(5 * sz);
    for (let step = 0; step < len2; step++) {
      const px = lx + dir * (step * 2 + 1);
      const py = ly + 2 + Math.floor(step * 0.45);
      rects.push(
        <rect
          key={`l2_${idx}_${step}`}
          x={dir > 0 ? px : px - 2}
          y={py}
          width={2}
          height={step < len2 - 1 ? 2 : 1}
          fill={s.leafDark}
        />
      );
    }
  });

  return <g key={key}>{rects}</g>;
}

const LEFT_BAMBOO_GROVE: BambooStalkSpec[] = [
  // Far deep background thin stalks (uneven spacing, gentle lean)
  {
    xBottom: 42, xTop: 50, width: 3,
    body: '#16291e', hi: '#223d2d', nodeDark: '#0c1811', nodeHi: '#2c4f3b',
    leafDark: '#193023', leafMid: '#244231',
    nodes: [52, 118, 184, 236],
    leaves: [[52, 1, 0.9], [118, -1, 0.85], [184, 1, 0.8]],
  },
  {
    xBottom: 112, xTop: 103, width: 3,
    body: '#15271d', hi: '#213b2c', nodeDark: '#0b1610', nodeHi: '#2a4b38',
    leafDark: '#182d21', leafMid: '#23402f',
    nodes: [36, 98, 164, 224],
    leaves: [[36, -1, 0.85], [98, 1, 0.9], [164, -1, 0.8]],
  },
  {
    xBottom: 162, xTop: 170, width: 3,
    body: '#14251b', hi: '#1e3628', nodeDark: '#0b150f', nodeHi: '#264533',
    leafDark: '#162a1e', leafMid: '#203b2b',
    nodes: [64, 138, 206],
    leaves: [[64, -1, 0.85], [138, 1, 0.8]],
  },
  // Midground stalks (natural organic cluster & tilt)
  {
    xBottom: 14, xTop: 22, width: 6,
    body: '#244231', hi: '#3c684d', nodeDark: '#12241a', nodeHi: '#548a68',
    leafDark: '#2a4d38', leafMid: '#3d6b4f',
    nodes: [42, 108, 174, 234],
    leaves: [[42, 1, 1.15], [108, 1, 1.0], [174, 1, 0.95]],
  },
  {
    xBottom: 74, xTop: 64, width: 5,
    body: '#213d2d', hi: '#376048', nodeDark: '#102117', nodeHi: '#4d7f60',
    leafDark: '#264634', leafMid: '#38634a',
    nodes: [28, 86, 148, 212],
    leaves: [[28, 1, 1.0], [86, -1, 1.1], [148, 1, 1.05], [212, -1, 0.9]],
  },
  {
    xBottom: 136, xTop: 146, width: 5,
    body: '#1e3829', hi: '#325842', nodeDark: '#0e1e15', nodeHi: '#467457',
    leafDark: '#234130', leafMid: '#335b43',
    nodes: [56, 122, 188],
    leaves: [[56, -1, 1.05], [122, 1, 0.95], [188, -1, 0.9]],
  },
];

const RIGHT_BAMBOO_GROVE: BambooStalkSpec[] = [
  // Far deep background thin stalks (different spacing & angles from left!)
  {
    xBottom: 24, xTop: 16, width: 3,
    body: '#14251b', hi: '#1e3628', nodeDark: '#0b150f', nodeHi: '#264533',
    leafDark: '#162a1e', leafMid: '#203b2b',
    nodes: [58, 130, 198],
    leaves: [[58, 1, 0.85], [130, -1, 0.85]],
  },
  {
    xBottom: 80, xTop: 89, width: 3,
    body: '#16291e', hi: '#223d2d', nodeDark: '#0c1811', nodeHi: '#2c4f3b',
    leafDark: '#193023', leafMid: '#244231',
    nodes: [40, 106, 172, 232],
    leaves: [[40, -1, 0.9], [106, 1, 0.85], [172, -1, 0.85]],
  },
  {
    xBottom: 142, xTop: 135, width: 3,
    body: '#15271d', hi: '#213b2c', nodeDark: '#0b1610', nodeHi: '#2a4b38',
    leafDark: '#182d21', leafMid: '#23402f',
    nodes: [72, 146, 214],
    leaves: [[72, -1, 0.85], [146, 1, 0.8]],
  },
  // Midground stalks
  {
    xBottom: 50, xTop: 40, width: 5,
    body: '#1e3829', hi: '#325842', nodeDark: '#0e1e15', nodeHi: '#467457',
    leafDark: '#234130', leafMid: '#335b43',
    nodes: [46, 114, 182],
    leaves: [[46, 1, 1.0], [114, -1, 1.05], [182, 1, 0.9]],
  },
  {
    xBottom: 108, xTop: 118, width: 5,
    body: '#213d2d', hi: '#376048', nodeDark: '#102117', nodeHi: '#4d7f60',
    leafDark: '#264634', leafMid: '#38634a',
    nodes: [32, 92, 156, 218],
    leaves: [[32, -1, 1.05], [92, 1, 1.1], [156, -1, 1.0], [218, 1, 0.9]],
  },
  {
    xBottom: 160, xTop: 151, width: 6,
    body: '#244231', hi: '#3c684d', nodeDark: '#12241a', nodeHi: '#548a68',
    leafDark: '#2a4d38', leafMid: '#3d6b4f',
    nodes: [50, 116, 180, 238],
    leaves: [[50, -1, 1.15], [116, -1, 1.0], [180, -1, 0.95]],
  },
];

/**
 * Stage 2: 东方雀神馆 — Dark-Void Pixel Atmospheric Backdrops (aligned with Stage 1 Buckshot-style framing)
 * - stageIdx === 0 (2-1 竹影茶座):
 *   Deep ink-tea dark void, naturally spaced & gently tilted pixel bamboo groves with organic
 *   leaves on every stalk fading softly into darkness at the flanks, and a physics-driven
 *   swinging pixel bamboo paper lantern overhead.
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
      {/* 1. Far Left & Right Organic Pixel Bamboo Groves fading softly into the dark void */}
      <div className="mj-corner-shoji left">
        <svg className="mj-bamboo-grove-svg" viewBox="0 0 180 260" preserveAspectRatio="xMinYMid slice" shapeRendering="crispEdges">
          {LEFT_BAMBOO_GROVE.map((s, idx) => renderPixelBambooStalk(s, `lb_${idx}`))}
        </svg>
      </div>
      <div className="mj-corner-shoji right">
        <svg className="mj-bamboo-grove-svg" viewBox="0 0 180 260" preserveAspectRatio="xMaxYMid slice" shapeRendering="crispEdges">
          {RIGHT_BAMBOO_GROVE.map((s, idx) => renderPixelBambooStalk(s, `rb_${idx}`))}
        </svg>
      </div>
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
