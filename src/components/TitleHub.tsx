import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PixelIcon } from './PixelIcon';
import { formatNumber } from '../utils/format';

export type VenueId = 'poker' | 'mahjong' | 'dice' | 'tarot' | 'grand';

interface VenueConfig {
  id: VenueId;
  numLabel: string;
  shortName: string;
  title: string;
  subtitle: string;
  tagline: string;
  accent: string;
  bgGradient: string;
  spotlightColor: string;
  playable: boolean;
  cardCountLabel: string;
}

const VENUES: VenueConfig[] = [
  {
    id: 'poker',
    numLabel: '一',
    shortName: '街头扑克',
    title: '第一关 · 街头扑克局',
    subtitle: 'STREET POKER TABLE',
    tagline: '单核引擎疯狂连发 · 九宫格贴纸改装 · 5~8 关发牌员对赌',
    accent: '#34d399',
    bgGradient: 'radial-gradient(ellipse at 50% 18%, #0f3d2e 0%, #071f19 52%, #040c0b 100%)',
    spotlightColor: 'rgba(251, 191, 36, 0.16)',
    playable: true,
    cardCountLabel: '41 张扑克牌',
  },
  {
    id: 'mahjong',
    numLabel: '二',
    shortName: '东方雀神',
    title: '第二关 · 东方雀神馆',
    subtitle: 'ORIENTAL MAHJONG HALL',
    tagline: '横竖 3 格面子成排 · 杠牌整行引爆 · 海底捞月一锤定音',
    accent: '#2dd4bf',
    bgGradient: 'radial-gradient(ellipse at 50% 18%, #103b38 0%, #0a1f24 52%, #050a0f 100%)',
    spotlightColor: 'rgba(248, 113, 113, 0.16)',
    playable: true,
    cardCountLabel: '46 张传统麻将',
  },
  {
    id: 'dice',
    numLabel: '三',
    shortName: '霓虹骰盅',
    title: '第三关 · 霓虹骰盅坊',
    subtitle: 'NEON DICE PARLOR',
    tagline: '点数奇偶顺子连携 · 豹子暴击翻倍 · 轮盘筹码狂飙',
    accent: '#fb7185',
    bgGradient: 'radial-gradient(ellipse at 50% 18%, #451026 0%, #1f0918 52%, #09040b 100%)',
    spotlightColor: 'rgba(244, 63, 94, 0.2)',
    playable: true,
    cardCountLabel: '立体骰子 · 预览版',
  },
  {
    id: 'tarot',
    numLabel: '四',
    shortName: '命运塔罗',
    title: '第四关 · 命运塔罗厅',
    subtitle: 'ARCANA TAROT SANCTUM',
    tagline: '前排正位后排逆位 · 星辰献祭构筑 · 命运之轮改写胜负',
    accent: '#c084fc',
    bgGradient: 'radial-gradient(ellipse at 50% 18%, #25154d 0%, #100b29 52%, #050410 100%)',
    spotlightColor: 'rgba(192, 132, 252, 0.2)',
    playable: false,
    cardCountLabel: '筹备中 · 塔罗卡池',
  },
  {
    id: 'grand',
    numLabel: '五',
    shortName: '万国赌城',
    title: '第五关 · 万国终极赌城',
    subtitle: 'GRAND CASINO FINALE',
    tagline: '全图鉴军火库解禁 · 四馆神卡跨界合体 · 通关解锁终极无尽',
    accent: '#fbbf24',
    bgGradient: 'radial-gradient(ellipse at 50% 18%, #3d2809 0%, #1a1109 52%, #080608 100%)',
    spotlightColor: 'rgba(253, 224, 71, 0.22)',
    playable: false,
    cardCountLabel: '终局 · 全图鉴合体',
  },
];

type FallingItemKind = 'poker' | 'chip' | 'mahjong' | 'dice' | 'tarot' | 'star';

interface FallingItem {
  x: number;
  y: number;
  vy: number;
  vx: number;
  rot: number;
  vrot: number;
  scale: number;
  alpha: number;
  kind: FallingItemKind;
  variant: number;
  fading?: boolean;
}

function pickKindForVenue(venue: VenueId): FallingItemKind {
  switch (venue) {
    case 'poker':
      return Math.random() < 0.78 ? 'poker' : 'chip';
    case 'mahjong':
      return 'mahjong';
    case 'dice':
      return Math.random() < 0.68 ? 'dice' : 'chip';
    case 'tarot':
      return Math.random() < 0.74 ? 'tarot' : 'star';
    case 'grand': {
      const pool: FallingItemKind[] = ['poker', 'mahjong', 'dice', 'tarot', 'chip'];
      return pool[Math.floor(Math.random() * pool.length)];
    }
  }
}

function createFallingItem(w: number, h: number, venue: VenueId, scatterY: boolean): FallingItem {
  const isNear = Math.random() < 0.42;
  const scale = isNear ? 1.0 + Math.random() * 0.45 : 0.58 + Math.random() * 0.32;
  return {
    x: Math.random() * (w + 80) - 40,
    y: scatterY ? Math.random() * (h + 120) - 60 : -60 - Math.random() * 140,
    vy: (isNear ? 42 : 22) + Math.random() * (isNear ? 28 : 16),
    vx: (Math.random() - 0.5) * 14,
    rot: (Math.random() - 0.5) * Math.PI * 2,
    vrot: (Math.random() - 0.5) * (isNear ? 0.85 : 0.45),
    scale,
    alpha: isNear ? 0.86 : 0.44,
    kind: pickKindForVenue(venue),
    variant: Math.floor(Math.random() * 6),
  };
}

function drawPixelPokerCard(ctx: CanvasRenderingContext2D, variant: number) {
  const w = 28;
  const h = 36;
  const hw = -w / 2;
  const hh = -h / 2;
  const isGold = variant === 4;
  const isMythic = variant === 5;

  // Dark pixel border
  ctx.fillStyle = '#090d18';
  ctx.fillRect(hw, hh, w, h);

  // Frame
  if (isMythic) {
    const g = ctx.createLinearGradient(hw, hh, hw + w, hh + h);
    g.addColorStop(0, '#f472b6');
    g.addColorStop(0.5, '#38bdf8');
    g.addColorStop(1, '#fde047');
    ctx.fillStyle = g;
  } else if (isGold) {
    ctx.fillStyle = '#f59e0b';
  } else {
    ctx.fillStyle = '#e2e8f0';
  }
  ctx.fillRect(hw + 2, hh + 2, w - 4, h - 4);

  // Inner paper
  ctx.fillStyle = isMythic ? '#1e1b4b' : isGold ? '#fef3c7' : '#f8fafc';
  ctx.fillRect(hw + 4, hh + 4, w - 8, h - 8);

  // Center pixel suit emblem
  const suitColors = ['#dc2626', '#18181b', '#0284c7', '#15803d', '#d97706', '#f472b6'];
  ctx.fillStyle = suitColors[variant % suitColors.length];
  if (variant % 4 === 0) {
    // Pixel Heart
    ctx.fillRect(-5, -4, 4, 4);
    ctx.fillRect(1, -4, 4, 4);
    ctx.fillRect(-5, 0, 10, 3);
    ctx.fillRect(-3, 3, 6, 3);
    ctx.fillRect(-1, 6, 2, 2);
  } else if (variant % 4 === 1) {
    // Pixel Spade
    ctx.fillRect(-1, -7, 2, 2);
    ctx.fillRect(-3, -5, 6, 3);
    ctx.fillRect(-5, -2, 10, 4);
    ctx.fillRect(-1, 2, 2, 4);
    ctx.fillRect(-3, 5, 6, 2);
  } else if (variant % 4 === 2) {
    // Pixel Diamond
    ctx.fillRect(-1, -6, 2, 2);
    ctx.fillRect(-3, -4, 6, 2);
    ctx.fillRect(-5, -2, 10, 4);
    ctx.fillRect(-3, 2, 6, 2);
    ctx.fillRect(-1, 4, 2, 2);
  } else {
    // Pixel Club
    ctx.fillRect(-2, -6, 4, 4);
    ctx.fillRect(-6, -2, 4, 4);
    ctx.fillRect(2, -2, 4, 4);
    ctx.fillRect(-2, -2, 4, 4);
    ctx.fillRect(-1, 2, 2, 4);
    ctx.fillRect(-3, 5, 6, 2);
  }

  // Corner pips
  ctx.fillRect(hw + 6, hh + 6, 3, 3);
  ctx.fillRect(hw + w - 9, hh + h - 9, 3, 3);
}

function drawPixelChip(ctx: CanvasRenderingContext2D, variant: number) {
  const colors = ['#e11d48', '#0284c7', '#f59e0b', '#7c3aed'];
  const c = colors[variant % colors.length];
  ctx.fillStyle = '#090d18';
  ctx.fillRect(-11, -9, 22, 18);
  ctx.fillRect(-9, -11, 18, 22);
  ctx.fillStyle = c;
  ctx.fillRect(-9, -7, 18, 14);
  ctx.fillRect(-7, -9, 14, 18);
  // White dashed edge notches
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(-2, -9, 4, 3);
  ctx.fillRect(-2, 6, 4, 3);
  ctx.fillRect(-9, -2, 3, 4);
  ctx.fillRect(6, -2, 3, 4);
  // Inner circle
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(-4, -4, 8, 8);
  ctx.fillStyle = c;
  ctx.fillRect(-2, -2, 4, 4);
}

function drawPixelMahjong(ctx: CanvasRenderingContext2D, variant: number) {
  const w = 26;
  const h = 34;
  const hw = -w / 2;
  const hh = -h / 2;

  // 3D jade green tile backing
  ctx.fillStyle = '#064e3b';
  ctx.fillRect(hw + 3, hh + 3, w, h);
  ctx.fillStyle = '#10b981';
  ctx.fillRect(hw + 2, hh + 2, w - 1, h - 1);

  // Dark outline + ivory front face
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(hw, hh, w - 2, h - 2);
  ctx.fillStyle = '#fefce8';
  ctx.fillRect(hw + 2, hh + 2, w - 6, h - 6);

  // Classic mahjong pixel motifs
  const kind = variant % 4;
  if (kind === 0) {
    // 红中 (Red Dragon)
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(-7, -6, 12, 2);
    ctx.fillRect(-7, -6, 2, 8);
    ctx.fillRect(3, -6, 2, 8);
    ctx.fillRect(-7, 0, 12, 2);
    ctx.fillRect(-2, -10, 2, 18);
  } else if (kind === 1) {
    // 发财 (Green Dragon)
    ctx.fillStyle = '#15803d';
    ctx.fillRect(-7, -9, 12, 2);
    ctx.fillRect(-5, -5, 8, 2);
    ctx.fillRect(-7, -1, 12, 2);
    ctx.fillRect(-5, 1, 2, 7);
    ctx.fillRect(1, 1, 2, 7);
    ctx.fillRect(-7, 6, 12, 2);
  } else if (kind === 2) {
    // 筒子 (Circles)
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(-6, -9, 5, 5);
    ctx.fillRect(0, -2, 5, 5);
    ctx.fillRect(-6, 4, 5, 5);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(-4, -7, 1, 1);
    ctx.fillRect(2, 0, 1, 1);
    ctx.fillRect(-4, 6, 1, 1);
  } else {
    // 条子 (Bamboo)
    ctx.fillStyle = '#16a34a';
    ctx.fillRect(-6, -9, 3, 16);
    ctx.fillRect(-1, -9, 3, 16);
    ctx.fillRect(4, -9, 3, 16);
    ctx.fillStyle = '#fefce8';
    ctx.fillRect(-6, -2, 13, 2);
  }
}

function drawPixelDice(ctx: CanvasRenderingContext2D, variant: number) {
  const s = 24;
  const hs = -s / 2;
  const isRed = variant % 2 === 0;
  ctx.fillStyle = '#090d18';
  ctx.fillRect(hs, hs, s, s);
  ctx.fillStyle = isRed ? '#dc2626' : '#f8fafc';
  ctx.fillRect(hs + 2, hs + 2, s - 4, s - 4);
  ctx.fillStyle = isRed ? '#991b1b' : '#cbd5e1';
  ctx.fillRect(hs + 2, hs + s - 4, s - 4, 2);
  ctx.fillRect(hs + s - 4, hs + 2, 2, s - 4);

  const pip = (x: number, y: number) => {
    ctx.fillStyle = isRed ? '#ffffff' : variant === 1 ? '#dc2626' : '#111827';
    ctx.fillRect(x - 2, y - 2, 4, 4);
  };
  const face = (variant % 6) + 1;
  if (face === 1 || face === 3 || face === 5) pip(0, 0);
  if (face >= 2) {
    pip(-5, -5);
    pip(5, 5);
  }
  if (face >= 4) {
    pip(5, -5);
    pip(-5, 5);
  }
  if (face === 6) {
    pip(-5, 0);
    pip(5, 0);
  }
}

function drawPixelTarot(ctx: CanvasRenderingContext2D, variant: number) {
  const w = 26;
  const h = 40;
  const hw = -w / 2;
  const hh = -h / 2;

  ctx.fillStyle = '#09071a';
  ctx.fillRect(hw, hh, w, h);
  ctx.fillStyle = '#eab308';
  ctx.fillRect(hw + 2, hh + 2, w - 4, h - 4);
  ctx.fillStyle = variant % 2 === 0 ? '#2e1065' : '#1e1b4b';
  ctx.fillRect(hw + 4, hh + 4, w - 8, h - 8);

  // Inner gold star / crescent moon emblem
  ctx.fillStyle = '#fde047';
  if (variant % 2 === 0) {
    // Pixel Star
    ctx.fillRect(-1, -8, 2, 16);
    ctx.fillRect(-7, -1, 14, 2);
    ctx.fillRect(-4, -4, 8, 8);
    ctx.fillStyle = '#c084fc';
    ctx.fillRect(-2, -2, 4, 4);
  } else {
    // Pixel Crescent Moon
    ctx.fillRect(-4, -7, 8, 14);
    ctx.fillRect(-6, -5, 10, 10);
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(-1, -5, 7, 10);
  }
  // Top & bottom gold filigree dots
  ctx.fillStyle = '#fde047';
  ctx.fillRect(-4, hh + 6, 8, 2);
  ctx.fillRect(-4, hh + h - 8, 8, 2);
}

function drawPixelStar(ctx: CanvasRenderingContext2D, variant: number) {
  ctx.fillStyle = variant % 2 === 0 ? '#fde047' : '#c084fc';
  ctx.fillRect(-1, -7, 2, 14);
  ctx.fillRect(-7, -1, 14, 2);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-2, -2, 4, 4);
}

interface VenueProgressInfo {
  bossStageIdx: number;
  hasActiveRun: boolean;
  runFailed: boolean;
  unlockedDexCount: number;
  totalDexCount: number;
  bestDamage: number;
  cleared: boolean;
}

interface TitleHubProps {
  appVersion: string;
  stage1Progress: VenueProgressInfo & { dust: number };
  stage2Progress: VenueProgressInfo;
  stage3Progress: VenueProgressInfo;
  onContinueStage1: () => void;
  onStartFreshStage1: () => void;
  onContinueStage2: () => void;
  onStartFreshStage2: () => void;
  onContinueStage3: () => void;
  onStartFreshStage3: () => void;
  onOpenSettings: (selectedVenueId: VenueId) => void;
}

export const TitleHub: React.FC<TitleHubProps> = ({
  appVersion,
  stage1Progress,
  stage2Progress,
  stage3Progress,
  onContinueStage1,
  onStartFreshStage1,
  onContinueStage2,
  onStartFreshStage2,
  onContinueStage3,
  onStartFreshStage3,
  onOpenSettings,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [slideDir, setSlideDir] = useState<'next' | 'prev' | 'none'>('none');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const selectedVenue = VENUES[selectedIdx] ?? VENUES[0];
  const venueRef = useRef<VenueId>(selectedVenue.id);

  const selectVenueByIndex = (targetIdx: number, explicitDir?: 'next' | 'prev') => {
    const wrapped = (targetIdx + VENUES.length) % VENUES.length;
    if (wrapped === selectedIdx) return;
    const dir = explicitDir ?? (wrapped > selectedIdx ? 'next' : 'prev');
    setSlideDir(dir);
    setSelectedIdx(wrapped);
  };

  useEffect(() => {
    venueRef.current = selectedVenue.id;
  }, [selectedVenue.id]);

  // Keyboard Left/Right navigation on Title Hub
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        selectVenueByIndex(selectedIdx + 1, 'next');
      } else if (e.key === 'ArrowLeft') {
        selectVenueByIndex(selectedIdx - 1, 'prev');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIdx]);

  // 60fps Backpack-Battles-style Pixel Falling Cards Canvas!
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
    };
    resize();
    window.addEventListener('resize', resize);

    const itemCount = width < 820 ? 22 : 38;
    let activeTheme: VenueId = venueRef.current;
    let items: FallingItem[] = Array.from({ length: itemCount }, () =>
      createFallingItem(width, height, activeTheme, true)
    );

    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      // Smoothly transition rain: gently fade & accelerate old items while spawning a fresh top wave!
      if (activeTheme !== venueRef.current) {
        activeTheme = venueRef.current;
        for (let i = 0; i < items.length; i++) {
          items[i].fading = true;
          items[i].vy = Math.max(items[i].vy, 95);
        }
        const freshWave = Math.min(10, Math.floor(itemCount * 0.35));
        for (let i = 0; i < freshWave; i++) {
          const it = createFallingItem(width, height, activeTheme, false);
          it.y = -20 - Math.random() * 110;
          items[i] = it;
        }
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        it.y += it.vy * dt;
        it.x += it.vx * dt;
        it.rot += it.vrot * dt;
        if (it.fading) {
          it.alpha = Math.max(0, it.alpha - dt * 1.4);
        }

        if (it.y > height + 70 || (it.fading && it.alpha <= 0.02)) {
          items[i] = createFallingItem(width, height, activeTheme, false);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = it.alpha;
        ctx.translate(it.x, it.y);
        ctx.rotate(it.rot);
        ctx.scale(it.scale, it.scale);

        switch (it.kind) {
          case 'poker':
            drawPixelPokerCard(ctx, it.variant);
            break;
          case 'chip':
            drawPixelChip(ctx, it.variant);
            break;
          case 'mahjong':
            drawPixelMahjong(ctx, it.variant);
            break;
          case 'dice':
            drawPixelDice(ctx, it.variant);
            break;
          case 'tarot':
            drawPixelTarot(ctx, it.variant);
            break;
          case 'star':
            drawPixelStar(ctx, it.variant);
            break;
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      className="title-hub-root"
      style={{ ['--hub-accent' as string]: selectedVenue.accent }}
      onTouchStart={(e) => {
        touchStartXRef.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartXRef.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
        const dx = endX - touchStartXRef.current;
        touchStartXRef.current = null;
        if (Math.abs(dx) >= 42) {
          selectVenueByIndex(selectedIdx + (dx < 0 ? 1 : -1), dx < 0 ? 'next' : 'prev');
        }
      }}
    >
      {/* 5 Crossfading Theme Background Layers (True Smooth Gradient Transition!) */}
      {VENUES.map((v) => (
        <div
          key={`bg-${v.id}`}
          className={`title-hub-bg-layer ${v.id === selectedVenue.id ? 'active' : ''}`}
          style={{ background: v.bgGradient }}
        />
      ))}

      {/* Crossfading Overhead Theme Spotlight Layers */}
      {VENUES.map((v) => (
        <div
          key={`spot-${v.id}`}
          className={`title-hub-spotlight-layer ${v.id === selectedVenue.id ? 'active' : ''}`}
          style={{
            background: `radial-gradient(ellipse at 50% 12%, ${v.spotlightColor} 0%, transparent 68%)`,
          }}
        />
      ))}

      {/* 60fps Pixel Falling Cards Canvas */}
      <canvas ref={canvasRef} className="title-hub-canvas" />

      {/* Top Utility Row */}
      <header className="title-hub-topbar">
        <div className="title-hub-meta">
          <span className="version-pill">{appVersion}</span>
          <span className="hub-dust-chip">
            <PixelIcon name="dust" size={14} /> 永久卡尘：{formatNumber(stage1Progress.dust)}
          </span>
        </div>
        <button
          className="icon-btn"
          onClick={() => onOpenSettings(selectedVenue.id)}
          title="打开游戏设置"
        >
          <PixelIcon name="gear" size={14} /> 设置
        </button>
      </header>

      {/* Center Hero Logo & Swipeable Carousel Venue Showcase */}
      <main className="title-hub-main">
        <div className="title-hub-logo-wrap">
          <div className="title-hub-logo-sub">BEAT THE DEALER</div>
          <h1 className="title-hub-logo-main">暴打发牌员</h1>
        </div>

        <div className="hub-carousel-row">
          <button
            type="button"
            className="hub-carousel-arrow"
            onClick={() => selectVenueByIndex(selectedIdx - 1, 'prev')}
            aria-label="上一场馆"
            title="上一场馆 (←)"
          >
            <ChevronLeft size={22} />
          </button>

          <section
            key={selectedVenue.id}
            className={`hub-venue-hero ${slideDir === 'next' ? 'slide-in-next' : slideDir === 'prev' ? 'slide-in-prev' : ''}`}
            style={{ borderColor: selectedVenue.accent }}
          >
            <div className="hub-venue-hero-top">
              <div>
                <div className="hub-venue-en" style={{ color: selectedVenue.accent }}>
                  {selectedVenue.subtitle}
                </div>
                <h2 className="hub-venue-title">{selectedVenue.title}</h2>
              </div>
              <span
                className={`hub-venue-status-pill ${
                  selectedVenue.playable
                    ? (
                        selectedVenue.id === 'mahjong'
                          ? stage2Progress.cleared
                          : selectedVenue.id === 'dice'
                            ? stage3Progress.cleared
                            : stage1Progress.cleared
                      )
                      ? 'cleared'
                      : 'open'
                    : 'locked'
                }`}
              >
                {selectedVenue.playable
                  ? (
                      selectedVenue.id === 'mahjong'
                        ? stage2Progress.cleared
                        : selectedVenue.id === 'dice'
                          ? stage3Progress.cleared
                          : stage1Progress.cleared
                    )
                    ? '已制霸'
                    : '已开放'
                  : '即将开放'}
              </span>
            </div>

            <p className="hub-venue-tagline">{selectedVenue.tagline}</p>

            <div className="hub-venue-stats">
              <div className="hub-stat-cell">
                <span className="hub-stat-label">卡池规模</span>
                <strong>{selectedVenue.cardCountLabel}</strong>
              </div>
              <div className="hub-stat-cell">
                <span className="hub-stat-label">图鉴进度</span>
                <strong>
                  {selectedVenue.id === 'poker'
                    ? `${stage1Progress.unlockedDexCount} / ${stage1Progress.totalDexCount}`
                    : selectedVenue.id === 'mahjong'
                      ? `${stage2Progress.unlockedDexCount} / ${stage2Progress.totalDexCount}`
                      : selectedVenue.id === 'dice'
                        ? `${stage3Progress.unlockedDexCount} / ${stage3Progress.totalDexCount}`
                        : '—'}
                </strong>
              </div>
              <div className="hub-stat-cell">
                <span className="hub-stat-label">最高一拳</span>
                <strong>
                  {(selectedVenue.id === 'poker' || selectedVenue.id === 'mahjong') &&
                  stage1Progress.bestDamage > 0
                    ? formatNumber(stage1Progress.bestDamage)
                    : '—'}
                </strong>
              </div>
            </div>

            <div className="hub-venue-actions">
              {selectedVenue.id === 'poker' ? (
                stage1Progress.hasActiveRun && !stage1Progress.runFailed ? (
                  <>
                    <button className="fight-btn hub-play-btn" onClick={onContinueStage1}>
                      <PixelIcon name="fist" size={17} /> 继续牌局（第 {stage1Progress.bossStageIdx + 1} / 8 关）
                    </button>
                    <button className="hub-secondary-btn" onClick={onStartFreshStage1}>
                      重新开局
                    </button>
                  </>
                ) : (
                  <button className="fight-btn hub-play-btn" onClick={onContinueStage1}>
                    <PixelIcon name="fist" size={17} /> 进入街头扑克局
                  </button>
                )
              ) : selectedVenue.id === 'mahjong' ? (
                stage2Progress.hasActiveRun && !stage2Progress.runFailed ? (
                  <>
                    <button className="fight-btn hub-play-btn" onClick={onContinueStage2}>
                      <PixelIcon name="fist" size={17} /> 继续雀局（第 {stage2Progress.bossStageIdx + 1} / 8 关）
                    </button>
                    <button className="hub-secondary-btn" onClick={onStartFreshStage2}>
                      重新开局
                    </button>
                  </>
                ) : (
                  <button className="fight-btn hub-play-btn" onClick={onContinueStage2}>
                    <PixelIcon name="fist" size={17} /> 进入东方雀神馆
                  </button>
                )
              ) : selectedVenue.id === 'dice' ? (
                stage3Progress.hasActiveRun && !stage3Progress.runFailed ? (
                  <>
                    <button className="fight-btn hub-play-btn" onClick={onContinueStage3}>
                      <PixelIcon name="fist" size={17} /> 继续骰局（第 {stage3Progress.bossStageIdx + 1} / 8 关）
                    </button>
                    <button className="hub-secondary-btn" onClick={onStartFreshStage3}>
                      重新开局
                    </button>
                  </>
                ) : (
                  <button className="fight-btn hub-play-btn" onClick={onContinueStage3}>
                    <PixelIcon name="fist" size={17} /> 进入霓虹骰盅坊
                  </button>
                )
              ) : (
                <button className="hub-locked-btn" disabled>
                  即将开放 · 左右滑动预览全部 5 大场馆
                </button>
              )}
            </div>
          </section>

          <button
            type="button"
            className="hub-carousel-arrow"
            onClick={() => selectVenueByIndex(selectedIdx + 1, 'next')}
            aria-label="下一场馆"
            title="下一场馆 (→)"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </main>

      {/* Bottom 5-Venue Indicator Dock */}
      <nav className="hub-venue-dock" aria-label="选择关卡场馆">
        {VENUES.map((v, idx) => {
          const active = idx === selectedIdx;
          return (
            <button
              key={v.id}
              type="button"
              className={`hub-dock-item ${active ? 'active' : ''} ${!v.playable ? 'coming' : ''}`}
              style={{ ['--venue-color' as string]: v.accent }}
              onClick={() => selectVenueByIndex(idx)}
            >
              <span className="hub-dock-num">第{v.numLabel}关</span>
              <span className="hub-dock-name">{v.shortName}</span>
              {!v.playable && <span className="hub-dock-soon">敬请期待</span>}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
