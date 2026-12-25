import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, VolumeX, RotateCcw, Layers, Zap, Gift, Lock, ChevronRight } from 'lucide-react';
import { AlleySceneBackdrop } from './components/AlleySceneBackdrop';
import { MahjongSceneBackdrop } from './components/MahjongSceneBackdrop';
import { CardBack, CARD_BACK_OPTIONS, CardBackId } from './components/CardBack';
import { ImpactEvent, ImpactFX } from './components/ImpactFX';
import { MythicTriggerEvent, MythicTriggerFX } from './components/MythicTriggerFX';
import { PixelBoss } from './components/PixelBoss';
import { PixelIcon, PixelIconName } from './components/PixelIcon';
import { PokerCardFace } from './components/PokerCard';
import { RichDesc } from './components/RichDesc';
import { SpectatorCrowd } from './components/SpectatorCrowd';
import { TitleHub } from './components/TitleHub';
import { BOSS_STAGES, CARD_MAP, STAGE1_CARDS } from './data/cards';
import { computeDexBonuses, getSuitDexProgress } from './data/dexMilestones';
import {
  STAGE2_BOSSES,
  STAGE2_CARDS,
  STAGE2_STARTER_BOARD,
  STAGE2_STARTER_OWNED,
} from './data/mahjong';
import { rollStickerChoices, STICKER_MAP, STICKER_REWARD_STAGES } from './data/stickers';
import { getTalentCost, getUnlockedSlotIndices, TALENTS } from './data/talents';
import {
  formatWagerRewardText,
  getEffectiveWagerRewards,
  rollWagerChoicesForStage,
  WAGER_MAP,
} from './data/wagers';
import {
  buildOnePunchPlan,
  computePacksFromDamage,
  evaluateMahjongMelds,
  evaluateVenueSynergy,
  getEffectiveBoardForWager,
  MAHJONG_SYNERGY_TIERS,
  POKER_SYNERGY_TIERS,
  rollCardFromPack,
} from './engine/gameLogic';
import { FloatingText, OwnedCard, PackTier, PulledResult, Rarity, StickerId, VenueKey, WagerId } from './types';
import { computeOverdriveTier, formatNumber, RARITY_META, SUIT_META } from './utils/format';
import { soundFX } from './utils/sound';
import { useRollingNumber } from './utils/useRollingNumber';

const SAVE_KEY = 'beat_the_dealer_onepunch_v2';
const APP_VERSION = 'v0.34.1';
const MAHJONG_KIND_LABEL: Record<string, string> = {
  wan: '万子',
  tiao: '条子',
  tong: '筒子',
  zi: '字牌',
};
const SPEED_STORAGE_KEY = 'btd_speed_mult';
const ONBOARDING_STORAGE_KEY = 'btd_onboarding_done';

function getCardFrameUrl(def: { rarity: Rarity; venue?: VenueKey }): string {
  if (
    def.venue === 'mahjong' &&
    (def.rarity === 'common' ||
      def.rarity === 'uncommon' ||
      def.rarity === 'rare' ||
      def.rarity === 'epic' ||
      def.rarity === 'legendary' ||
      def.rarity === 'mythic')
  ) {
    return `url(assets/mahjong/mj_frame_${def.rarity}.png?v=${APP_VERSION})`;
  }
  return `url(assets/cards/frame_${def.rarity}.png)`;
}

function getCommunityPackTier(stageIdx: number): PackTier {
  if (stageIdx >= 6) return 'mythic';
  if (stageIdx >= 4) return 'gold';
  return 'basic';
}

function rollStage1CommunityCards(stageIdx: number, luckyLv = 0): string[] {
  const tier = getCommunityPackTier(stageIdx);
  // Slightly more generous than normal pack odds (+2 lucky levels)
  const boostedLucky = luckyLv + 2;
  return [
    rollCardFromPack(tier, boostedLucky, 'poker'),
    rollCardFromPack(tier, boostedLucky, 'poker'),
  ];
}

function stripCommunityCardsFromBoard(
  board: (string | null)[],
  communitySlots?: (number | null)[]
): (string | null)[] {
  if (!communitySlots || communitySlots.length === 0) return [...board];
  const next = [...board];
  for (const s of communitySlots) {
    if (typeof s === 'number' && s >= 0 && s < next.length) {
      next[s] = null;
    }
  }
  return next;
}

interface VenueRunSnapshot {
  owned: Record<string, OwnedCard>;
  board: (string | null)[];
  boardStickers: (StickerId | null)[];
  communityCards?: string[];
  communitySlots?: (number | null)[];
  communityRevealed?: boolean[];
  activeWagerId: WagerId | null;
  packs: { basic: number; gold: number; mythic: number };
  bossStageIdx: number;
  maxStageIdxReached: number;
  punchesLeft: number;
  runBestDamage: number;
  runPunchCount?: number;
  runCardUsage?: Record<string, number>;
  runFailed: boolean;
}

interface SaveState {
  activeVenue?: VenueKey;
  owned: Record<string, OwnedCard>;
  unlockedDex: string[];
  unlockedDex2?: string[];
  board: (string | null)[];
  boardStickers: (StickerId | null)[];
  communityCards?: string[];
  communitySlots?: (number | null)[];
  communityRevealed?: boolean[];
  activeWagerId: WagerId | null;
  packs: { basic: number; gold: number; mythic: number };
  dust: number;
  talents: Record<string, number>;
  bossStageIdx: number;
  maxStageIdxReached: number;
  stage1Cleared?: boolean;
  stage2Cleared?: boolean;
  venueRuns?: Partial<Record<VenueKey, VenueRunSnapshot>>;
  punchesLeft: number;
  bestDamage: number;
  runBestDamage: number;
  runPunchCount?: number;
  runCardUsage?: Record<string, number>;
  totalRuns: number;
  runFailed: boolean;
  autoDustLow: boolean;
  autoDustTier?: 'off' | 'uncommon' | 'rare';
}

const STARTER_OWNED: Record<string, OwnedCard> = {
  spade_2: { cardId: 'spade_2', level: 1, copies: 0, totalPulled: 1 },
  heart_3: { cardId: 'heart_3', level: 1, copies: 0, totalPulled: 1 },
  club_4: { cardId: 'club_4', level: 1, copies: 0, totalPulled: 1 },
};

const STARTER_BOARD: (string | null)[] = [
  null,
  null,
  null,
  'spade_2',
  'club_4',
  'heart_3',
  null,
  null,
  null,
];

const EMPTY_STICKERS: (StickerId | null)[] = Array(9).fill(null);

const INITIAL_SAVE: SaveState = {
  activeVenue: 'poker',
  owned: { ...STARTER_OWNED },
  unlockedDex: ['spade_2', 'heart_3', 'club_4'],
  unlockedDex2: ['mj_wan_2', 'mj_tiao_3', 'mj_tong_4'],
  board: [...STARTER_BOARD],
  boardStickers: [...EMPTY_STICKERS],
  communityCards: rollStage1CommunityCards(0, 0),
  communitySlots: [null, null],
  communityRevealed: [false, false],
  activeWagerId: null,
  packs: { basic: 2, gold: 0, mythic: 0 },
  dust: 10,
  talents: {},
  bossStageIdx: 0,
  maxStageIdxReached: 0,
  stage1Cleared: false,
  stage2Cleared: false,
  venueRuns: {},
  punchesLeft: 3,
  bestDamage: 0,
  runBestDamage: 0,
  runPunchCount: 0,
  runCardUsage: {},
  totalRuns: 0,
  runFailed: false,
  autoDustLow: false,
  autoDustTier: 'off',
};

function loadSave(): SaveState {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return INITIAL_SAVE;
    const parsed = JSON.parse(raw) as Partial<SaveState>;
    const rawOwned =
      parsed.owned && Object.keys(parsed.owned).length > 0 ? parsed.owned : INITIAL_SAVE.owned;
    const owned: Record<string, OwnedCard> = {};
    for (const [k, v] of Object.entries(rawOwned)) {
      if (CARD_MAP[k]) owned[k] = v;
    }
    if (Object.keys(owned).length === 0) Object.assign(owned, INITIAL_SAVE.owned);
    const dexSet = new Set<string>(
      [...(parsed.unlockedDex ?? []), ...Object.keys(owned)].filter((id) => Boolean(CARD_MAP[id]))
    );
    const maxP = 3 + (parsed.talents?.extra_punches ?? 0);
    const loadedStageIdx = Math.min(BOSS_STAGES.length - 1, Math.max(0, parsed.bossStageIdx ?? 0));
    const loadedMaxStage = Math.min(
      BOSS_STAGES.length - 1,
      Math.max(parsed.maxStageIdxReached ?? 0, loadedStageIdx)
    );
    const cleanBoard =
      Array.isArray(parsed.board) && parsed.board.length === 9
        ? parsed.board.map((cid) => (cid && CARD_MAP[cid] ? cid : null))
        : INITIAL_SAVE.board;
    const cleanStickers: (StickerId | null)[] =
      Array.isArray(parsed.boardStickers) && parsed.boardStickers.length === 9
        ? parsed.boardStickers.map((sid) => (sid && STICKER_MAP[sid as StickerId] ? (sid as StickerId) : null))
        : [...EMPTY_STICKERS];
    const cleanWager: WagerId | null =
      parsed.activeWagerId && WAGER_MAP[parsed.activeWagerId as WagerId]
        ? (parsed.activeWagerId as WagerId)
        : null;
    const isPokerLoaded = parsed.activeVenue !== 'mahjong';
    const rawCommCards = Array.isArray(parsed.communityCards)
      ? parsed.communityCards.filter((id): id is string => typeof id === 'string' && Boolean(CARD_MAP[id]))
      : [];
    const cleanCommunityCards = isPokerLoaded
      ? rawCommCards.length === 2
        ? rawCommCards
        : rollStage1CommunityCards(loadedStageIdx, parsed.talents?.lucky_pull ?? 0)
      : [];
    const cleanCommunitySlots: (number | null)[] = isPokerLoaded
      ? [0, 1].map((i) => {
          const s = parsed.communitySlots?.[i];
          return typeof s === 'number' && s >= 0 && s < 9 && cleanBoard[s] === cleanCommunityCards[i]
            ? s
            : null;
        })
      : [null, null];
    const cleanCommunityRevealed: boolean[] = isPokerLoaded
      ? [0, 1].map((i) => Boolean(parsed.communityRevealed?.[i]) || cleanCommunitySlots[i] !== null)
      : [false, false];
    const effectiveMaxP = cleanWager ? (WAGER_MAP[cleanWager].maxPunchesOverride ?? maxP) : maxP;
    return {
      ...INITIAL_SAVE,
      ...parsed,
      bossStageIdx: loadedStageIdx,
      maxStageIdxReached: loadedMaxStage,
      packs: { ...INITIAL_SAVE.packs, ...(parsed.packs ?? {}) },
      owned,
      unlockedDex: Array.from(dexSet),
      punchesLeft:
        typeof parsed.punchesLeft === 'number'
          ? Math.min(effectiveMaxP, Math.max(0, parsed.punchesLeft))
          : effectiveMaxP,
      board: cleanBoard,
      boardStickers: cleanStickers,
      communityCards: cleanCommunityCards,
      communitySlots: cleanCommunitySlots,
      communityRevealed: cleanCommunityRevealed,
      activeWagerId: cleanWager,
    };
  } catch {
    return INITIAL_SAVE;
  }
}

const RARITY_LIST: Rarity[] = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic'];

const RARITY_ORDER: Record<Rarity, number> = {
  mythic: 6,
  legendary: 5,
  epic: 4,
  rare: 3,
  uncommon: 2,
  common: 1,
};

interface RevealCardState {
  result: PulledResult;
  phase: 'facedown' | 'upgrading' | 'flipped';
  currentTierIdx: number; // 0..5 (common -> mythic)
  upgradeTick: number;
}

interface PackParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  tier: PackTier;
  life: number;
  maxLife: number;
  w: number;
  h: number;
}

interface StageUpEvent {
  clearedName: string;
  nextName: string;
  nextAvatar: string;
  nextStageIdx: number;
  nextGoal: number;
  bonusText: string;
  isAllClear: boolean;
  wagerChoices: WagerId[];
  autoOpenSummary?: string;
}

const TALENT_PIXEL_ICON: Record<string, PixelIconName> = {
  extra_punches: 'fist',
  unlock_slots: 'grid',
  punch_echo: 'echo',
  lucky_pull: 'clover',
  global_atk: 'flame',
  pack_multiplier: 'pack_gold',
  crit_mastery: 'crit',
};

interface DefeatEvent {
  bossName: string;
  stageNum: number;
  runBest: number;
  convertedPackDust: number;
  convertedCardDust: number;
  dismantledCardCount: number;
}

const ROLE_LABEL = {
  damage: '蓄力',
  buff: '乘区',
  engine: '引擎',
  mascot: '吉祥物',
  mythic: '彩卡',
} as const;

function getAdaptiveDescFontSize(text: string, maxPx = 11.5, minPx = 9.5): number {
  const plainLen = text.replace(/\{[bmck]:([^}]+)\}/g, '$1').length;
  if (plainLen <= 20) return maxPx;
  if (plainLen <= 32) return Math.max(minPx, maxPx - 0.8);
  if (plainLen <= 44) return Math.max(minPx, maxPx - 1.5);
  return minPx;
}

function getSlotCenterPct(idx: number): { x: string; y: string } {
  const row = Math.floor(idx / 3);
  const col = idx % 3;
  return {
    x: `${col * 33.333 + 16.666}%`,
    y: `${row * 33.333 + 16.666}%`,
  };
}

export default function App() {
  const [screen, setScreen] = useState<'hub' | 'game'>('hub');
  const [sceneCurtain, setSceneCurtain] = useState<{
    title: string;
    subtitle: string;
    phase: 'in' | 'out';
  } | null>(null);
  const [save, setSave] = useState<SaveState>(loadSave);
  const [activeTab, setActiveTab] = useState<'packs' | 'collection' | 'talents'>('packs');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dexModalOpen, setDexModalOpen] = useState(false);
  const [dexModalTab, setDexModalTab] = useState<'cards' | 'milestones'>('cards');
  const [dexUnlockToast, setDexUnlockToast] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [fontScale, setFontScale] = useState<'normal' | 'large' | 'xlarge'>(() => {
    try {
      const saved = localStorage.getItem('beat_the_dealer_font_scale');
      if (saved === 'large' || saved === 'xlarge') return saved;
    } catch {
      // ignore
    }
    return 'normal';
  });
  const [cardBack, setCardBack] = useState<CardBackId>(() => {
    try {
      const saved = localStorage.getItem('beat_the_dealer_card_back');
      if (saved === 'crimson' || saved === 'royal' || saved === 'emerald' || saved === 'cyber') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'crimson';
  });
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [selectedCommunityIdx, setSelectedCommunityIdx] = useState<number | null>(null);
  const [commFlipAnim, setCommFlipAnim] = useState<
    Record<number, { phase: 'upgrading' | 'flipped'; tierIdx: number; tick: number }>
  >({});
  const commFlipTimersRef = useRef<number[]>([]);
  const [multiSellMode, setMultiSellMode] = useState(false);
  const [multiSellIds, setMultiSellIds] = useState<string[]>([]);
  const [muted, setMuted] = useState(false);
  const [speedMult, setSpeedMult] = useState<1 | 2 | 4>(() => {
    try {
      const v = Number(localStorage.getItem(SPEED_STORAGE_KEY));
      if (v === 2 || v === 4) return v;
    } catch {
      // ignore
    }
    return 1;
  });
  const [onboardingDone, setOnboardingDone] = useState<boolean>(() => {
    try {
      if (localStorage.getItem(ONBOARDING_STORAGE_KEY) === '1') return true;
    } catch {
      // ignore
    }
    return false;
  });
  const [onboardingSeenCollection, setOnboardingSeenCollection] = useState(false);

  const cycleSpeedMult = () => {
    setSpeedMult((prev) => {
      const next: 1 | 2 | 4 = prev === 1 ? 2 : prev === 2 ? 4 : 1;
      try {
        localStorage.setItem(SPEED_STORAGE_KEY, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const completeOnboarding = () => {
    setOnboardingDone(true);
    try {
      localStorage.setItem(ONBOARDING_STORAGE_KEY, '1');
    } catch {
      // ignore
    }
  };
  const [hoveredCard, setHoveredCard] = useState<{
    cardId?: string;
    stickerId?: StickerId;
    slotIdx?: number;
    x: number;
    y: number;
  } | null>(null);
  const [stickerPickChoices, setStickerPickChoices] = useState<StickerId[] | null>(null);
  const [pendingSticker, setPendingSticker] = useState<StickerId | null>(null);
  const [selectedNextWagerId, setSelectedNextWagerId] = useState<WagerId | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 820px)').matches : false
  );
  const [mobileInspect, setMobileInspect] = useState<{
    cardId: string;
    slotIdx?: number;
  } | null>(null);
  const [cardDrag, setCardDrag] = useState<{
    cardId: string;
    fromSlot: number | null;
    fromCommunityIdx?: number | null;
    startX: number;
    startY: number;
    x: number;
    y: number;
    tilt: number;
    active: boolean;
    hoverSlot: number | null;
    hoverBinder: boolean;
  } | null>(null);
  const lastDragXRef = useRef(0);
  const suppressDragClickRef = useRef(false);

  // One-Punch Cascade State
  const [isPunching, setIsPunching] = useState(false);
  const [activeSlot, setActiveSlot] = useState<number | null>(null);
  const [linkedSlots, setLinkedSlots] = useState<number[]>([]);
  const [activeBadge, setActiveBadge] = useState<{ slot: number; text: string } | null>(null);
  const [mythicFxList, setMythicFxList] = useState<MythicTriggerEvent[]>([]);
  const [morphedMascots, setMorphedMascots] = useState<Record<number, string>>({});
  const [synergyLit, setSynergyLit] = useState(false);
  const [cascadeLog, setCascadeLog] = useState<string>('摆好九宫格位置，点击下方「蓄力出拳」逐格点亮轰爆发牌员！');

  // Formula Display State
  const [dispBase, setDispBase] = useState(0);
  const [dispMult, setDispMult] = useState(1);
  const [dispCritChance, setDispCritChance] = useState(0.1);
  const [dispCritMult, setDispCritMult] = useState(2.0);
  const [formulaBump, setFormulaBump] = useState<'base' | 'mult' | 'crit' | null>(null);
  const [formulaBumpHeavy, setFormulaBumpHeavy] = useState(false);
  const [boxPop, setBoxPop] = useState({
    baseTick: 0,
    baseHeavy: false,
    multTick: 0,
    multHeavy: false,
    critTick: 0,
    critHeavy: false,
  });
  const [lastPunchDamage, setLastPunchDamage] = useState(0);

  const rollDurationMs = speedMult === 4 ? 32 : speedMult === 2 ? 65 : 115;
  const shownBase = useRollingNumber(dispBase, rollDurationMs);
  const shownMult = useRollingNumber(dispMult, rollDurationMs);
  const shownCritMult = useRollingNumber(dispCritMult, rollDurationMs);

  // Impact Visual State
  const [impactEvent, setImpactEvent] = useState<ImpactEvent | null>(null);
  const [arenaShakeTier, setArenaShakeTier] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const [bossBrokenThisRun, setBossBrokenThisRun] = useState(false);
  const [runCleared, setRunCleared] = useState(false);
  const [floatingTexts, setFloatingTexts] = useState<FloatingText[]>([]);
  const [lastBattleBanner, setLastBattleBanner] = useState<string | null>(null);
  const [lootPillText, setLootPillText] = useState<string | null>(null);
  const [packTabPulse, setPackTabPulse] = useState(0);
  const [stageUpEvent, setStageUpEvent] = useState<StageUpEvent | null>(null);
  const [defeatEvent, setDefeatEvent] = useState<DefeatEvent | null>(null);
  const [bossEnterTick, setBossEnterTick] = useState(0);
  const [devMenuOpen, setDevMenuOpen] = useState(false);

  const packCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const packParticlesRef = useRef<PackParticle[]>([]);
  const packRafRef = useRef<number | null>(null);

  // Pack reveal state
  const [lastPulls, setLastPulls] = useState<PulledResult[]>([]);
  const [pullSummary, setPullSummary] = useState<string | null>(null);
  const [pendingSummary, setPendingSummary] = useState<string | null>(null);
  const [revealCards, setRevealCards] = useState<RevealCardState[] | null>(null);
  const [isRevealing, setIsRevealing] = useState(false);
  const [bulkShowcase, setBulkShowcase] = useState<{
    cards: RevealCardState[];
    totalHighCount: number;
    done: boolean;
  } | null>(null);

  const floatIdRef = useRef(1);
  const timersRef = useRef<number[]>([]);
  const packTimersRef = useRef<number[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    } catch {
      // ignore
    }
  }, [save]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 820px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('beat_the_dealer_font_scale', fontScale);
    } catch {
      // ignore
    }
  }, [fontScale]);

  useEffect(() => {
    try {
      localStorage.setItem('beat_the_dealer_card_back', cardBack);
    } catch {
      // ignore
    }
  }, [cardBack]);

  useEffect(() => {
    const warm = () => soundFX.warmUp();
    const onKeyDown = (e: KeyboardEvent) => {
      soundFX.warmUp();
      if (e.key === 'Escape') {
        setSettingsOpen(false);
        setDexModalOpen(false);
        setDrawerOpen(false);
        setSelectedCardId(null);
        setMultiSellMode(false);
        setMultiSellIds([]);
      }
    };
    window.addEventListener('mousedown', warm, true);
    window.addEventListener('click', warm, true);
    window.addEventListener('touchstart', warm, true);
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.removeEventListener('mousedown', warm, true);
      window.removeEventListener('click', warm, true);
      window.removeEventListener('touchstart', warm, true);
      window.removeEventListener('keydown', onKeyDown, true);
      timersRef.current.forEach((id) => window.clearTimeout(id));
      packTimersRef.current.forEach((id) => window.clearTimeout(id));
      if (packRafRef.current !== null) cancelAnimationFrame(packRafRef.current);
    };
  }, []);

  /** Silky 60fps Canvas Pack Fountain (zero DOM/Emoji repaint lag!) */
  const launchPackFountain = (basicCnt: number, goldCnt: number, mythicCnt: number) => {
    const canvas = packCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));

    const addBatch = (tier: PackTier, count: number, cap: number) => {
      const n = Math.min(cap, count);
      const originX = rect.width * 0.5;
      const originY = 128;
      for (let i = 0; i < n; i++) {
        const speedX = (Math.random() - 0.5) * 560;
        const speedY = -(220 + Math.random() * 240);
        packParticlesRef.current.push({
          x: originX + (Math.random() - 0.5) * 44,
          y: originY + (Math.random() - 0.5) * 20,
          vx: speedX,
          vy: speedY,
          rot: (Math.random() - 0.5) * 0.6,
          vrot: (Math.random() - 0.5) * 11,
          tier,
          life: 0,
          maxLife: 0.95 + Math.random() * 0.35,
          w: tier === 'mythic' ? 28 : tier === 'gold' ? 25 : 22,
          h: tier === 'mythic' ? 38 : tier === 'gold' ? 34 : 30,
        });
      }
    };

    addBatch('basic', basicCnt, 10);
    addBatch('gold', goldCnt, 6);
    addBatch('mythic', mythicCnt, 5);

    if (packRafRef.current !== null) return; // loop already running

    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const cvs = packCanvasRef.current;
      const ctx = cvs?.getContext('2d');
      if (!cvs || !ctx) {
        packRafRef.current = null;
        return;
      }

      const dprCur = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(dprCur, 0, 0, dprCur, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const alive: PackParticle[] = [];
      for (const p of packParticlesRef.current) {
        p.life += dt;
        if (p.life >= p.maxLife) continue;
        p.vy += 860 * dt; // crisp gravity
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;

        const t = p.life / p.maxLife;
        const alpha = t < 0.72 ? 1 : Math.max(0, 1 - (t - 0.72) / 0.28);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);

        // Draw crisp glowing foil card-pack silhouette
        const hw = p.w / 2;
        const hh = p.h / 2;
        if (p.tier === 'mythic') {
          const grad = ctx.createLinearGradient(-hw, -hh, hw, hh);
          grad.addColorStop(0, '#f472b6');
          grad.addColorStop(0.5, '#38bdf8');
          grad.addColorStop(1, '#fbbf24');
          ctx.fillStyle = grad;
          ctx.strokeStyle = '#ffffff';
        } else if (p.tier === 'gold') {
          const grad = ctx.createLinearGradient(-hw, -hh, hw, hh);
          grad.addColorStop(0, '#fde047');
          grad.addColorStop(1, '#ea580c');
          ctx.fillStyle = grad;
          ctx.strokeStyle = '#fef08a';
        } else {
          ctx.fillStyle = '#334155';
          ctx.strokeStyle = '#94a3b8';
        }

        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-hw, -hh, p.w, p.h, 4);
        ctx.fill();
        ctx.stroke();

        // Foil crimp strip across top & center shine bar
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.fillRect(-hw + 2, -hh + 3, p.w - 4, 3);
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(-hw + 4, -3, p.w - 8, 6);

        ctx.restore();
        alive.push(p);
      }

      packParticlesRef.current = alive;
      if (alive.length > 0) {
        packRafRef.current = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, rect.width, rect.height);
        packRafRef.current = null;
      }
    };

    packRafRef.current = requestAnimationFrame(tick);
  };

  const unlockedSlots = useMemo(
    () => new Set(getUnlockedSlotIndices(save.talents.unlock_slots ?? 0)),
    [save.talents.unlock_slots]
  );

  const activeVenue: VenueKey = save.activeVenue === 'mahjong' ? 'mahjong' : 'poker';
  const venueCards = activeVenue === 'mahjong' ? STAGE2_CARDS : STAGE1_CARDS;
  const venueBosses = activeVenue === 'mahjong' ? STAGE2_BOSSES : BOSS_STAGES;
  const venueUnlockedDex = useMemo(
    () => (activeVenue === 'mahjong' ? (save.unlockedDex2 ?? ['mj_wan_2', 'mj_tiao_3', 'mj_tong_4']).filter((id) => Boolean(CARD_MAP[id])) : save.unlockedDex),
    [activeVenue, save.unlockedDex, save.unlockedDex2]
  );

  const activeWager = save.activeWagerId ? WAGER_MAP[save.activeWagerId] ?? null : null;

  const maxPunches = activeWager?.maxPunchesOverride ?? 3 + (save.talents.extra_punches ?? 0);

  const wagerBoardInfo = useMemo(
    () => getEffectiveBoardForWager(save.board, activeWager?.rule),
    [save.board, activeWager?.rule]
  );

  const mjMeldInfo = useMemo(
    () =>
      activeVenue === 'mahjong'
        ? evaluateMahjongMelds(save.board, save.boardStickers, activeWager?.rule)
        : null,
    [activeVenue, save.board, save.boardStickers, activeWager?.rule]
  );

  const synergy = useMemo(
    () => evaluateVenueSynergy(activeVenue, save.board, save.boardStickers, activeWager?.rule),
    [activeVenue, save.board, save.boardStickers, activeWager?.rule]
  );

  const currentBoss = venueBosses[Math.min(save.bossStageIdx, venueBosses.length - 1)];
  const bossSpeechLine = useMemo(() => {
    const raw = bossBrokenThisRun
      ? currentBoss.tauntBroken
      : isPunching
        ? currentBoss.tauntHit
        : currentBoss.tauntIdle;
    if (Array.isArray(raw)) {
      return raw[Math.floor(Math.random() * raw.length)] ?? '';
    }
    return raw;
  }, [currentBoss, bossBrokenThisRun, isPunching, bossEnterTick, save.punchesLeft]);
  const baseBossGoal = currentBoss.hpGoal;
  const bossGoal = Math.floor(baseBossGoal * (activeWager?.hpMult ?? 1));

  const toggleMute = () => {
    soundFX.muted = !muted;
    setMuted(!muted);
  };

  const spawnFloat = (text: string, isCrit: boolean, isMythic?: boolean) => {
    const id = floatIdRef.current++;
    setFloatingTexts((prev) => [...prev.slice(-8), { id, text, isCrit, isMythic, x: 50, y: 42 }]);
    const tid = window.setTimeout(() => {
      setFloatingTexts((prev) => prev.filter((f) => f.id !== id));
    }, 950);
    timersRef.current.push(tid);
  };

  const dexBonus = useMemo(() => computeDexBonuses(venueUnlockedDex), [venueUnlockedDex]);
  const suitDexProgress = useMemo(() => getSuitDexProgress(venueUnlockedDex), [venueUnlockedDex]);

  const makeFreshRunForVenue = (
    targetVenue: VenueKey,
    talents: Record<string, number>,
    extraBasic: number,
    extraGold: number
  ): VenueRunSnapshot => ({
    owned: targetVenue === 'mahjong' ? { ...STAGE2_STARTER_OWNED } : { ...STARTER_OWNED },
    board: targetVenue === 'mahjong' ? [...STAGE2_STARTER_BOARD] : [...STARTER_BOARD],
    boardStickers: [...EMPTY_STICKERS],
    communityCards: targetVenue === 'poker' ? rollStage1CommunityCards(0, talents.lucky_pull ?? 0) : [],
    communitySlots: [null, null],
    communityRevealed: [false, false],
    activeWagerId: null,
    packs: {
      basic: 2 + extraBasic,
      gold: extraGold,
      mythic: 0,
    },
    bossStageIdx: 0,
    maxStageIdxReached: 0,
    punchesLeft: 3 + (talents.extra_punches ?? 0),
    runBestDamage: 0,
    runPunchCount: 0,
    runCardUsage: {},
    runFailed: false,
  });

  const switchToVenue = (targetVenue: VenueKey, forceFresh = false) => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    packTimersRef.current.forEach((id) => window.clearTimeout(id));
    packTimersRef.current = [];
    setDefeatEvent(null);
    setStageUpEvent(null);
    setIsPunching(false);
    setBossBrokenThisRun(false);
    setRunCleared(false);
    setLastPunchDamage(0);
    setDispBase(0);
    setDispMult(1);
    setRevealCards(null);
    setBulkShowcase(null);
    setLastPulls([]);
    setPullSummary(null);
    setMultiSellMode(false);
    setMultiSellIds([]);
    setStickerPickChoices(null);
    setPendingSticker(null);
    setSelectedNextWagerId(null);
    setSelectedCardId(null);
    setSelectedCommunityIdx(null);
    commFlipTimersRef.current.forEach((id) => window.clearTimeout(id));
    commFlipTimersRef.current = [];
    setCommFlipAnim({});
    setHoveredCard(null);
    setDrawerOpen(false);

    setSave((prev) => {
      const curVenue: VenueKey = prev.activeVenue === 'mahjong' ? 'mahjong' : 'poker';
      const currentSnapshot: VenueRunSnapshot = {
        owned: prev.owned,
        board: prev.board,
        boardStickers: prev.boardStickers,
        communityCards: prev.communityCards,
        communitySlots: prev.communitySlots,
        communityRevealed: prev.communityRevealed,
        activeWagerId: prev.activeWagerId,
        packs: prev.packs,
        bossStageIdx: prev.bossStageIdx,
        maxStageIdxReached: prev.maxStageIdxReached,
        punchesLeft: prev.punchesLeft,
        runBestDamage: prev.runBestDamage,
        runPunchCount: prev.runPunchCount ?? 0,
        runCardUsage: prev.runCardUsage ?? {},
        runFailed: prev.runFailed,
      };
      const nextRuns: Partial<Record<VenueKey, VenueRunSnapshot>> = {
        ...(prev.venueRuns ?? {}),
        [curVenue]: currentSnapshot,
      };
      const targetDex =
        targetVenue === 'mahjong'
          ? (prev.unlockedDex2 ?? ['mj_wan_2', 'mj_tiao_3', 'mj_tong_4']).filter((id) => Boolean(CARD_MAP[id]))
          : prev.unlockedDex;
      const targetDexBonus = computeDexBonuses(targetDex);

      const savedTarget = !forceFresh ? nextRuns[targetVenue] : undefined;
      let loadedTarget =
        savedTarget && !savedTarget.runFailed
          ? {
              ...savedTarget,
              owned: Object.fromEntries(
                Object.entries(savedTarget.owned).filter(([k]) => Boolean(CARD_MAP[k]))
              ),
              board: savedTarget.board.map((c) => (c && CARD_MAP[c] ? c : null)),
            }
          : makeFreshRunForVenue(
              targetVenue,
              prev.talents,
              targetDexBonus.startBasicPacks,
              targetDexBonus.startGoldPacks
            );
      if (Object.keys(loadedTarget.owned).length === 0) {
        loadedTarget = makeFreshRunForVenue(
          targetVenue,
          prev.talents,
          targetDexBonus.startBasicPacks,
          targetDexBonus.startGoldPacks
        );
      }
      nextRuns[targetVenue] = loadedTarget;

      return {
        ...prev,
        activeVenue: targetVenue,
        venueRuns: nextRuns,
        owned: loadedTarget.owned,
        board: loadedTarget.board,
        boardStickers: loadedTarget.boardStickers,
        communityCards:
          targetVenue === 'poker'
            ? loadedTarget.communityCards && loadedTarget.communityCards.length === 2
              ? loadedTarget.communityCards
              : rollStage1CommunityCards(loadedTarget.bossStageIdx, prev.talents.lucky_pull ?? 0)
            : [],
        communitySlots:
          targetVenue === 'poker'
            ? loadedTarget.communitySlots && loadedTarget.communitySlots.length === 2
              ? loadedTarget.communitySlots
              : [null, null]
            : [null, null],
        communityRevealed:
          targetVenue === 'poker'
            ? loadedTarget.communityRevealed && loadedTarget.communityRevealed.length === 2
              ? loadedTarget.communityRevealed
              : [false, false]
            : [false, false],
        activeWagerId: loadedTarget.activeWagerId,
        packs: loadedTarget.packs,
        bossStageIdx: loadedTarget.bossStageIdx,
        maxStageIdxReached: loadedTarget.maxStageIdxReached,
        punchesLeft: loadedTarget.punchesLeft,
        runBestDamage: loadedTarget.runBestDamage,
        runPunchCount: loadedTarget.runPunchCount ?? 0,
        runCardUsage: loadedTarget.runCardUsage ?? {},
        runFailed: loadedTarget.runFailed,
      };
    });
    setBossEnterTick((t) => t + 1);
  };

  const startNewRoguelikeRun = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    packTimersRef.current.forEach((id) => window.clearTimeout(id));
    packTimersRef.current = [];
    setDefeatEvent(null);
    setStageUpEvent(null);
    setIsPunching(false);
    setBossBrokenThisRun(false);
    setRunCleared(false);
    setLastPunchDamage(0);
    setDispBase(0);
    setDispMult(1);
    setRevealCards(null);
    setBulkShowcase(null);
    setLastPulls([]);
    setPullSummary(null);
    setMultiSellMode(false);
    setMultiSellIds([]);
    setStickerPickChoices(null);
    setPendingSticker(null);
    setSelectedNextWagerId(null);
    setSelectedCommunityIdx(null);
    commFlipTimersRef.current.forEach((id) => window.clearTimeout(id));
    commFlipTimersRef.current = [];
    setCommFlipAnim({});
    const bonusPackMsg =
      dexBonus.startBasicPacks > 0 || dexBonus.startGoldPacks > 0
        ? `（图鉴开局福利：+${dexBonus.startBasicPacks}纸包${dexBonus.startGoldPacks > 0 ? ` +${dexBonus.startGoldPacks}金包` : ''}）`
        : '';
    setLastBattleBanner(`全新一轮挑战开始！卡尘、天赋与图鉴加成已继承${bonusPackMsg}`);
    setSave((prev) => {
      const curVenue: VenueKey = prev.activeVenue === 'mahjong' ? 'mahjong' : 'poker';
      const fresh = makeFreshRunForVenue(
        curVenue,
        prev.talents,
        dexBonus.startBasicPacks,
        dexBonus.startGoldPacks
      );
      return {
        ...prev,
        ...fresh,
        venueRuns: {
          ...(prev.venueRuns ?? {}),
          [curVenue]: fresh,
        },
      };
    });
    setBossEnterTick((t) => t + 1);
    soundFX.playUpgrade();
  };

  const triggerOnePunch = () => {
    soundFX.warmUp();
    if (isPunching || bossBrokenThisRun || stageUpEvent || save.runFailed || save.punchesLeft <= 0) return;
    const hasCard = save.board.some((c) => c !== null);
    if (!hasCard) {
      setLastBattleBanner('请先从右侧「阵容/卡库」放至少 1 张牌到九宫格里！');
      setActiveTab('collection');
      setDrawerOpen(true);
      return;
    }

    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    const plan = buildOnePunchPlan(
      save.board,
      save.owned,
      save.talents,
      unlockedSlots.size,
      dexBonus,
      save.boardStickers,
      activeWager?.rule,
      activeVenue,
      save.punchesLeft === 1,
      save.punchesLeft === maxPunches
    );
    const stepDelay = speedMult === 4 ? 62 : speedMult === 2 ? 135 : 290;
    if (!onboardingDone) completeOnboarding();

    setIsPunching(true);
    setBossBrokenThisRun(false);
    setLastBattleBanner(null);
    setLastPunchDamage(0);
    setDispBase(dexBonus.flatBaseBonus);
    setDispMult(1);
    setDispCritChance(0.1 + (save.talents.crit_mastery ?? 0) * 0.1 + dexBonus.critChanceBonus);
    setDispCritMult(2.0 + (save.talents.crit_mastery ?? 0) * 0.6 + dexBonus.critMultBonus);
    setActiveSlot(null);
    setLinkedSlots([]);
    setActiveBadge(null);
    setMythicFxList([]);
    setMorphedMascots({});
    setSynergyLit(false);

    // Schedule each card light-up step!
    let prevBase = dexBonus.flatBaseBonus;
    let prevMult = 1;
    let prevCritC = 0.1 + (save.talents.crit_mastery ?? 0) * 0.1 + dexBonus.critChanceBonus;
    let prevCritM = 2.0 + (save.talents.crit_mastery ?? 0) * 0.6 + dexBonus.critMultBonus;

    plan.steps.forEach((step, i) => {
      const baseChanged = step.baseAfter > prevBase;
      const baseHeavy = baseChanged && prevBase > 0 && step.baseAfter / prevBase >= 1.5;
      const multChanged = step.multAfter > prevMult;
      const multHeavy =
        multChanged &&
        (step.kind === 'mult' ||
          step.kind === 'synergy' ||
          step.kind === 'mythic' ||
          (prevMult > 0 && step.multAfter / prevMult >= 1.35));
      const critChanged = step.critChanceAfter > prevCritC || step.critMultAfter > prevCritM;
      const critHeavy = critChanged && (step.critMultAfter - prevCritM >= 0.5 || step.kind === 'mythic');
      const stepOdTier = computeOverdriveTier(step.baseAfter * step.multAfter, bossGoal);

      prevBase = step.baseAfter;
      prevMult = step.multAfter;
      prevCritC = step.critChanceAfter;
      prevCritM = step.critMultAfter;

      const tid = window.setTimeout(() => {
        soundFX.playStep(i, plan.steps.length, step.kind, stepOdTier);
        setActiveSlot(step.slotIndex);
        setLinkedSlots(step.linkedSlots ?? []);
        setSynergyLit(step.kind === 'synergy');
        if (step.slotIndex !== null) {
          setActiveBadge({ slot: step.slotIndex, text: step.badge });
        } else {
          setActiveBadge(null);
        }
        if (step.mirrorCardId && step.slotIndex !== null && CARD_MAP[step.mirrorCardId]?.role === 'mascot') {
          setMorphedMascots((prev) => ({ ...prev, [step.slotIndex!]: step.mirrorCardId! }));
        }
        if (step.mythicFxCardId && step.slotIndex !== null) {
          const fxId = floatIdRef.current++;
          const newFx: MythicTriggerEvent = {
            id: fxId,
            slotIndex: step.slotIndex,
            cardId: step.mythicFxCardId,
            mythicTier: step.mythicTier,
            mythicCount: step.mythicCount,
            mimicGoldId: step.mimicGoldId,
            mirrorCardId: step.mirrorCardId,
            diceValues: step.diceValues,
            slotSymbols: step.slotSymbols,
          };
          setMythicFxList((prev) => {
            // Cleanly replace previous mimic/mirror transform on the same slot so icons/morphs never stack!
            const filtered =
              step.mythicFxCardId === 'thousand_mask' && step.mimicGoldId
                ? prev.filter(
                    (item) =>
                      !(
                        item.slotIndex === step.slotIndex &&
                        item.cardId === 'thousand_mask' &&
                        item.mimicGoldId
                      )
                  )
                : step.mythicFxCardId === 'quantum_mirror' && step.mirrorCardId
                  ? prev.filter(
                      (item) =>
                        !(
                          item.slotIndex === step.slotIndex &&
                          item.cardId === 'quantum_mirror' &&
                          item.mirrorCardId
                        )
                    )
                  : step.mythicFxCardId === 'lucky_cat'
                    ? prev.filter(
                        (item) => !(item.slotIndex === step.slotIndex && item.cardId === 'lucky_cat')
                      )
                    : prev;
            return [...filtered, newFx];
          });
          const ttlScale = speedMult === 4 ? 0.42 : speedMult === 2 ? 0.62 : 1;
          const ttl =
            step.mythicFxCardId === 'crazy_joker'
              ? Math.round(720 * ttlScale)
              : step.mythicFxCardId === 'lucky_cat'
                ? Math.round(520 * ttlScale)
                : step.mythicFxCardId === 'fate_dice' ||
                    step.mythicFxCardId === 'slot_machine' ||
                    step.mirrorCardId === 'slot_machine'
                  ? Math.round(760 * ttlScale)
                  : step.mythicFxCardId === 'mj_lvyise'
                    ? Math.round((step.mythicTier === 'awakened' ? 780 : 620) * ttlScale)
                    : step.mythicFxCardId === 'mj_gangshangkaihua'
                    ? Math.round((step.mythicTier === 'awakened' ? 580 : 380) * ttlScale)
                    : step.mythicFxCardId === 'mj_tianhu' ||
                        step.mythicFxCardId === 'mj_haidi' ||
                        step.mythicFxCardId === 'mj_jingoudiao' ||
                        step.mythicFxCardId === 'mj_shisanyao' ||
                        step.mythicFxCardId === 'mj_jiulian' ||
                        step.mythicFxCardId === 'mj_lvyise'
                      ? Math.round((step.mythicTier === 'awakened' ? 760 : 540) * ttlScale)
                    : step.mythicFxCardId === 'overcrit_nova' || step.mythicFxCardId === 'pack_god_hand'
                  ? Math.round(640 * ttlScale)
                  : (step.mythicFxCardId === 'thousand_mask' && step.mimicGoldId) ||
                      (step.mythicFxCardId === 'quantum_mirror' && step.mirrorCardId)
                    ? stepDelay + (speedMult === 4 ? 65 : 120)
                    : Math.round(460 * ttlScale);
          const clrTid = window.setTimeout(() => {
            setMythicFxList((prev) => prev.filter((item) => item.id !== fxId));
          }, ttl);
          timersRef.current.push(clrTid);
        }
        setDispBase(step.baseAfter);
        setDispMult(step.multAfter);
        setDispCritChance(step.critChanceAfter);
        setDispCritMult(step.critMultAfter);
        setCascadeLog(step.logText);

        setBoxPop((prev) => ({
          baseTick: baseChanged ? prev.baseTick + 1 : prev.baseTick,
          baseHeavy: baseChanged ? baseHeavy : prev.baseHeavy,
          multTick: multChanged ? prev.multTick + 1 : prev.multTick,
          multHeavy: multChanged ? multHeavy : prev.multHeavy,
          critTick: critChanged ? prev.critTick + 1 : prev.critTick,
          critHeavy: critChanged ? critHeavy : prev.critHeavy,
        }));

        const primaryBump: 'base' | 'mult' | 'crit' = critChanged && !multChanged && !baseChanged
          ? 'crit'
          : multChanged
            ? 'mult'
            : 'base';
        setFormulaBump(primaryBump);
        setFormulaBumpHeavy(primaryBump === 'mult' ? multHeavy : primaryBump === 'crit' ? critHeavy : baseHeavy);
        const bTid = window.setTimeout(() => {
          setFormulaBump(null);
          setFormulaBumpHeavy(false);
        }, 150);
        timersRef.current.push(bTid);
      }, i * stepDelay);
      timersRef.current.push(tid);
    });

    // Brief dramatic pause before THE PUNCH!
    const punchTime = plan.steps.length * stepDelay + (speedMult === 4 ? 65 : speedMult === 2 ? 120 : 240);
    const punchTid = window.setTimeout(() => {
      setActiveSlot(null);
      setLinkedSlots([]);
      setActiveBadge(null);
      setMorphedMascots({});
      setSynergyLit(false);

      // Compute 5-Tier Escalating Impact Level + Dual-Track Overdrive Tier!
      const brokeSeal = plan.finalDamage >= bossGoal;
      const finalOverdrive = computeOverdriveTier(plan.finalDamage, bossGoal);
      const overkillRatio = bossGoal > 0 ? plan.finalDamage / bossGoal : 0;
      let rawTier: 1 | 2 | 3 | 4 | 5 =
        plan.finalDamage >= 500_000_000
          ? 5
          : plan.finalDamage >= 5_000_000
            ? 4
            : plan.finalDamage >= 50_000
              ? 3
              : plan.finalDamage >= 2_000
                ? 2
                : 1;
      const odMappedTier = Math.min(5, finalOverdrive + 1) as 1 | 2 | 3 | 4 | 5;
      if (odMappedTier > rawTier) rawTier = odMappedTier;
      if (brokeSeal && rawTier < 5) {
        rawTier = (rawTier + 1) as 1 | 2 | 3 | 4 | 5;
      }

      // IMPACT!!
      setImpactEvent({
        id: floatIdRef.current++,
        tier: rawTier,
        brokeSeal,
        isCrit: plan.isCrit,
        damage: plan.finalDamage,
        overdriveTier: finalOverdrive,
        overkillRatio,
      });
      setArenaShakeTier(rawTier);
      setLastPunchDamage(plan.finalDamage);
      if (plan.isCrit) {
        setFormulaBump('crit');
        setFormulaBumpHeavy(true);
        setBoxPop((prev) => ({ ...prev, critTick: prev.critTick + 1, critHeavy: true }));
      }

      soundFX.playPunch(rawTier, { overdriveTier: finalOverdrive, isCrit: plan.isCrit });
      if (overkillRatio >= 2) {
        const stampTid = window.setTimeout(() => soundFX.playStamp(), 180);
        timersRef.current.push(stampTid);
      }
      if (brokeSeal) {
        setBossBrokenThisRun(true);
        const brkTid = window.setTimeout(() => soundFX.playBossBreak(), rawTier === 5 ? 240 : 160);
        timersRef.current.push(brkTid);
      }

      setCascadeLog(
        plan.isCrit
          ? `会心核爆一拳！${formatNumber(plan.finalBase)} × ${formatNumber(plan.finalMult)} × 暴击${plan.finalCritMult >= 100 ? formatNumber(plan.finalCritMult) : plan.finalCritMult.toFixed(1)} = ${formatNumber(plan.finalDamage)}！！`
          : `重拳命中！${formatNumber(plan.finalBase)} × ${formatNumber(plan.finalMult)} = ${formatNumber(plan.finalDamage)}！`
      );

      const rewardPacks = computePacksFromDamage(
        plan.finalDamage,
        save.talents.pack_multiplier ?? 0,
        save.bossStageIdx
      );
      const remainingAfter = Math.max(0, save.punchesLeft - 1);
      const speedBonusPacks = brokeSeal ? remainingAfter : 0;
      const speedBonusDust = brokeSeal ? remainingAfter * 15 : 0;
      const bonusBasic = (brokeSeal && save.bossStageIdx < 2 ? 1 : 0) + speedBonusPacks;
      const bonusGold = brokeSeal && save.bossStageIdx >= 2 ? 1 : 0;
      const bonusMythic = brokeSeal && save.bossStageIdx >= 5 ? 1 : 0;
      const wagerRewards =
        brokeSeal && activeWager ? getEffectiveWagerRewards(activeWager, save.bossStageIdx) : null;
      const wagerBonusDust = wagerRewards?.dust ?? 0;
      const isDefeat = !brokeSeal && remainingAfter === 0;

      const totalBasicDrop = rewardPacks.basic + bonusBasic;
      const totalGoldDrop = rewardPacks.gold + bonusGold + (wagerRewards?.gold ?? 0);
      const totalMythicDrop = rewardPacks.mythic + bonusMythic + (wagerRewards?.mythic ?? 0);

      const nextUsageDelta: Record<string, number> = {};
      save.board.forEach((cid) => {
        if (cid) nextUsageDelta[cid] = (nextUsageDelta[cid] ?? 0) + 1;
      });
      const mergeUsage = (prevUsage?: Record<string, number>) => {
        const merged: Record<string, number> = { ...(prevUsage ?? {}) };
        for (const [cid, cnt] of Object.entries(nextUsageDelta)) {
          merged[cid] = (merged[cid] ?? 0) + cnt;
        }
        return merged;
      };

      if (isDefeat) {
        // Defeat penalty: Talents & Dex are permanently kept, unspent Dust & leftover Packs reset to 0!
        const nextRunBest = Math.max(save.runBestDamage, plan.finalDamage);
        setSelectedCardId(null);

        setSave((prev) => ({
          ...prev,
          packs: { basic: 0, gold: 0, mythic: 0 },
          dust: 0,
          punchesLeft: 0,
          bestDamage: Math.max(prev.bestDamage, plan.finalDamage),
          runBestDamage: nextRunBest,
          runPunchCount: (prev.runPunchCount ?? 0) + 1,
          runCardUsage: mergeUsage(prev.runCardUsage),
          totalRuns: prev.totalRuns + 1,
          runFailed: true,
        }));

        const defeatTid = window.setTimeout(() => {
          soundFX.playDefeat();
          setDefeatEvent({
            bossName: currentBoss.name,
            stageNum: save.bossStageIdx + 1,
            runBest: nextRunBest,
            convertedPackDust: 0,
            convertedCardDust: 0,
            dismantledCardCount: 0,
          });
          setIsPunching(false);
        }, 1150);
        timersRef.current.push(defeatTid);
      } else {
        setSave((prev) => ({
          ...prev,
          packs: {
            basic: prev.packs.basic + totalBasicDrop,
            gold: prev.packs.gold + totalGoldDrop,
            mythic: prev.packs.mythic + totalMythicDrop,
          },
          dust: prev.dust + speedBonusDust + wagerBonusDust,
          punchesLeft: remainingAfter,
          bestDamage: Math.max(prev.bestDamage, plan.finalDamage),
          runBestDamage: Math.max(prev.runBestDamage, plan.finalDamage),
          runPunchCount: (prev.runPunchCount ?? 0) + 1,
          runCardUsage: mergeUsage(prev.runCardUsage),
          totalRuns: prev.totalRuns + 1,
        }));
      }

      const parts = [`纸包 ×${totalBasicDrop}`];
      if (totalGoldDrop > 0) parts.push(`金包 ×${totalGoldDrop}`);
      if (totalMythicDrop > 0) parts.push(`彩光神包 ×${totalMythicDrop}`);

      // Trigger 60fps Canvas Pack Fountain Explosion from Boss!
      const lootIcons: string[] = [];
      if (totalBasicDrop > 0) lootIcons.push(`+${totalBasicDrop} 📦`);
      if (totalGoldDrop > 0) lootIcons.push(`+${totalGoldDrop} ✨`);
      if (totalMythicDrop > 0) lootIcons.push(`+${totalMythicDrop} 🌈`);

      const burstTid = window.setTimeout(() => {
        soundFX.playPackBurst(
          Math.min(10, totalBasicDrop + totalGoldDrop + totalMythicDrop),
          totalGoldDrop > 0 || totalMythicDrop > 0
        );
        launchPackFountain(totalBasicDrop, totalGoldDrop, totalMythicDrop);
        setLootPillText(`爆出 ${lootIcons.join('  ')}`);
        setPackTabPulse((p) => p + 1);
      }, 100);
      timersRef.current.push(burstTid);

      const clearBurstTid = window.setTimeout(() => {
        setLootPillText(null);
      }, 1500);
      timersRef.current.push(clearBurstTid);

      // Trigger Stage Clear / Final Stage All-Clear Overlay (no endless mode in Stages 1~4!)
      if (brokeSeal) {
        const nextIdx = save.bossStageIdx + 1;
        const isFinalClear = nextIdx >= venueBosses.length;
        const nextBoss = venueBosses[Math.min(nextIdx, venueBosses.length - 1)];

        const clearItems: string[] = [];
        if (bonusBasic > 0) clearItems.push(`+${bonusBasic} 纸包`);
        if (bonusGold > 0) clearItems.push(`+${bonusGold} 镀金包`);
        if (bonusMythic > 0) clearItems.push(`+${bonusMythic} 彩光神包`);
        if (speedBonusDust > 0) clearItems.push(`+${speedBonusDust} 尘`);

        const bonusParts: string[] = [];
        if (clearItems.length > 0) {
          bonusParts.push(`破盾奖励：${clearItems.join(' ')}`);
        }
        if (activeWager && wagerRewards) {
          bonusParts.push(`对赌【${activeWager.name}】胜利：${formatWagerRewardText(activeWager, save.bossStageIdx)}`);
        }

        const nextWagerChoices = isFinalClear ? [] : rollWagerChoicesForStage(nextIdx);
        const stageTid = window.setTimeout(() => {
          setSelectedNextWagerId(null);
          let autoOpenSummary: string | undefined;
          if (isFinalClear) {
            setRunCleared(true);
            // Auto-open all remaining packs (including final-stage drops) directly into Dex & Dust!
            const finalPacks = {
              basic: save.packs.basic + totalBasicDrop,
              gold: save.packs.gold + totalGoldDrop,
              mythic: save.packs.mythic + totalMythicDrop,
            };
            const autoPackCount = finalPacks.basic + finalPacks.gold + finalPacks.mythic;
            const luckyLv = (save.talents.lucky_pull ?? 0) + dexBonus.extraLuckyLv;
            const nextOwned: Record<string, OwnedCard> = {};
            for (const [k, v] of Object.entries(save.owned)) {
              nextOwned[k] = { ...v };
            }
            const nextDexSet = new Set(venueUnlockedDex);
            let newDexCount = 0;
            let autoDustEarned = 0;

            const rollAllTier = (tier: PackTier, count: number) => {
              for (let i = 0; i < count * 3; i++) {
                const cid = rollCardFromPack(tier, luckyLv, activeVenue);
                const def = CARD_MAP[cid];
                if (!def) continue;
                if (!nextDexSet.has(cid)) {
                  nextDexSet.add(cid);
                  newDexCount += 1;
                }
                const existing = nextOwned[cid];
                if (!existing) {
                  nextOwned[cid] = { cardId: cid, level: 1, copies: 0, totalPulled: 1 };
                } else {
                  existing.totalPulled += 1;
                  autoDustEarned += RARITY_META[def.rarity].dust;
                }
              }
            };

            if (autoPackCount > 0) {
              rollAllTier('basic', finalPacks.basic);
              rollAllTier('gold', finalPacks.gold);
              rollAllTier('mythic', finalPacks.mythic);
              autoOpenSummary = `已自动开启剩余 ${autoPackCount} 个卡包：新收录 ${newDexCount} 张图鉴，转化 +${formatNumber(autoDustEarned)} 卡尘`;
            }
            const nextDexArr = Array.from(nextDexSet);

            setSave((prev) => ({
              ...prev,
              ...(activeVenue === 'mahjong'
                ? { stage2Cleared: true, unlockedDex2: nextDexArr }
                : { stage1Cleared: true, unlockedDex: nextDexArr }),
              owned: nextOwned,
              packs: { basic: 0, gold: 0, mythic: 0 },
              dust: prev.dust + autoDustEarned,
            }));
          }
          setStageUpEvent({
            clearedName: currentBoss.name,
            nextName: isFinalClear
              ? activeVenue === 'mahjong'
                ? '第二关：东方雀神馆'
                : '第一关：街头扑克局'
              : nextBoss.name,
            nextAvatar: nextBoss.avatar,
            nextStageIdx: Math.min(nextIdx, venueBosses.length - 1),
            nextGoal: isFinalClear ? 0 : nextBoss.hpGoal,
            bonusText: bonusParts.join(' · '),
            isAllClear: isFinalClear,
            wagerChoices: nextWagerChoices,
            autoOpenSummary,
          });
          setIsPunching(false);
        }, finalOverdrive >= 4 ? 1550 : 1380);
        timersRef.current.push(stageTid);
      }

      setLastBattleBanner(
        isDefeat
          ? `最后一拳未能破盾（${formatNumber(plan.finalDamage)} / ${formatNumber(bossGoal)}），本轮挑战失败！`
          : (brokeSeal ? `一拳击碎封印！晋级下一位发牌员！` : `重拳结算（剩余 ${remainingAfter} 拳）！`) +
              ` 伤害 ${formatNumber(plan.finalDamage)}，爆出：${parts.join('、')}`
      );

      const impactLingerMs = finalOverdrive >= 4 ? 1320 : finalOverdrive >= 2 ? 1080 : 840;
      const cleanupTid = window.setTimeout(() => {
        setImpactEvent(null);
        setArenaShakeTier(0);
        setFormulaBump(null);
        setFormulaBumpHeavy(false);
        if (!brokeSeal && !isDefeat) setIsPunching(false);
      }, impactLingerMs);
      timersRef.current.push(cleanupTid);
    }, punchTime);
    timersRef.current.push(punchTid);
  };

  // Unified Physical Card Drag Engine (Desktop Mouse + Mobile Touch — replaces flat HTML5 ghost image!)
  const beginPhysicalCardDrag = (
    e: React.PointerEvent,
    cardId: string,
    fromSlot: number | null,
    fromCommunityIdx: number | null = null
  ) => {
    if (isPunching || pendingSticker) return;
    // Only primary mouse button or touch
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    // On mobile binder scrolling, let users scroll the card list normally (board & mini-board always support drag!)
    if (isMobile && fromSlot === null && fromCommunityIdx === null) return;
    lastDragXRef.current = e.clientX;
    setCardDrag({
      cardId,
      fromSlot,
      fromCommunityIdx,
      startX: e.clientX,
      startY: e.clientY,
      x: e.clientX,
      y: e.clientY,
      tilt: 0,
      active: false,
      hoverSlot: fromSlot,
      hoverBinder: false,
    });
  };

  useEffect(() => {
    if (!cardDrag) return;
    const onMove = (e: PointerEvent) => {
      const dx = e.clientX - cardDrag.startX;
      const dy = e.clientY - cardDrag.startY;
      const dist = Math.hypot(dx, dy);
      if (!cardDrag.active && dist < 6) return;
      if (e.cancelable) e.preventDefault();
      if (!cardDrag.active) {
        setHoveredCard(null);
      }
      const vx = e.clientX - lastDragXRef.current;
      lastDragXRef.current = e.clientX;
      const nextTilt = Math.max(-18, Math.min(18, vx * 1.15));
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const slotEl = el?.closest('[data-drop-slot]') as HTMLElement | null;
      const hoverSlot = slotEl ? Number(slotEl.dataset.dropSlot) : null;
      const binderEl = el?.closest('[data-drop-binder]') as HTMLElement | null;
      const hoverBinder = Boolean(binderEl && cardDrag.fromSlot !== null && hoverSlot === null);
      setCardDrag((prev) =>
        prev
          ? {
              ...prev,
              active: true,
              x: e.clientX,
              y: e.clientY,
              tilt: prev.tilt * 0.55 + nextTilt * 0.45,
              hoverSlot: Number.isInteger(hoverSlot) ? hoverSlot : null,
              hoverBinder,
            }
          : null
      );
    };
    const onEnd = () => {
      if (cardDrag.active) {
        suppressDragClickRef.current = true;
        window.setTimeout(() => {
          suppressDragClickRef.current = false;
        }, 120);
        if (cardDrag.hoverSlot !== null && unlockedSlots.has(cardDrag.hoverSlot)) {
          if (cardDrag.fromCommunityIdx !== undefined && cardDrag.fromCommunityIdx !== null) {
            placeCommunityCardOnSlot(cardDrag.hoverSlot, cardDrag.fromCommunityIdx);
            soundFX.playStep(2, 12, 'base');
          } else if (cardDrag.hoverSlot !== cardDrag.fromSlot) {
            placeCardOnSlot(cardDrag.hoverSlot, cardDrag.cardId, cardDrag.fromSlot);
            soundFX.playStep(2, 12, 'base');
          }
          setMobileInspect(null);
        } else if (cardDrag.hoverBinder && cardDrag.fromSlot !== null) {
          const removeIdx = cardDrag.fromSlot;
          removeCardFromSlot(removeIdx);
          soundFX.playStep(0, 12, 'base');
          setMobileInspect(null);
        }
      }
      setCardDrag(null);
    };
    window.addEventListener('pointermove', onMove, { passive: false });
    window.addEventListener('pointerup', onEnd);
    window.addEventListener('pointercancel', onEnd);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onEnd);
      window.removeEventListener('pointercancel', onEnd);
    };
  }, [cardDrag, unlockedSlots]);

  const communityCards = activeVenue === 'poker' ? (save.communityCards ?? []) : [];
  const communitySlots = activeVenue === 'poker' ? (save.communitySlots ?? [null, null]) : [null, null];
  const communityRevealed =
    activeVenue === 'poker' ? (save.communityRevealed ?? [false, false]) : [false, false];
  const communitySlotSet = useMemo(() => {
    const s = new Set<number>();
    for (const slot of communitySlots) {
      if (typeof slot === 'number') s.add(slot);
    }
    return s;
  }, [communitySlots]);

  const revealCommunityCard = (cIdx: number) => {
    if (isPunching) return;
    if (communityRevealed[cIdx] || commFlipAnim[cIdx]) return;
    const cid = communityCards[cIdx];
    const def = cid ? CARD_MAP[cid] : null;
    if (!def) return;

    const targetTier = RARITY_LIST.indexOf(def.rarity);
    soundFX.warmUp();
    soundFX.playPackTear();

    setCommFlipAnim((prev) => ({
      ...prev,
      [cIdx]: { phase: 'upgrading', tierIdx: 0, tick: 0 },
    }));

    const packSpeedFactor = speedMult === 4 ? 0.36 : speedMult === 2 ? 0.62 : 1;
    let cursorMs = Math.round(90 * packSpeedFactor);
    for (let t = 1; t <= targetTier; t++) {
      const stepTime = cursorMs;
      const tierVal = t;
      const tid = window.setTimeout(() => {
        soundFX.playRarityUpgrade(tierVal);
        setCommFlipAnim((prev) => ({
          ...prev,
          [cIdx]: {
            phase: 'upgrading',
            tierIdx: tierVal,
            tick: (prev[cIdx]?.tick ?? 0) + 1,
          },
        }));
      }, stepTime);
      commFlipTimersRef.current.push(tid);
      const rawStep =
        tierVal >= 5 ? 920 : tierVal === 4 ? 760 : tierVal === 3 ? 600 : tierVal === 2 ? 480 : 420;
      cursorMs += Math.round(rawStep * packSpeedFactor);
    }

    const flipTime = cursorMs + Math.round((targetTier > 0 ? 260 : 50) * packSpeedFactor);
    const flipTid = window.setTimeout(() => {
      soundFX.playCardFlip(def.rarity);
      setCommFlipAnim((prev) => ({
        ...prev,
        [cIdx]: { phase: 'flipped', tierIdx: targetTier, tick: (prev[cIdx]?.tick ?? 0) + 1 },
      }));
      setSave((prev) => {
        const nextRev = [
          Boolean(prev.communityRevealed?.[0]),
          Boolean(prev.communityRevealed?.[1]),
        ];
        nextRev[cIdx] = true;
        return { ...prev, communityRevealed: nextRev };
      });
    }, flipTime);
    commFlipTimersRef.current.push(flipTid);
  };

  // Board management (supports temporary Stage 1 community cards & duplicate IDs with zero conflicts!)
  const removeCardFromSlot = (slotIdx: number) => {
    setSave((prev) => {
      const nextBoard = [...prev.board];
      nextBoard[slotIdx] = null;
      const nextCommSlots = (prev.communitySlots ?? [null, null]).map((s) => (s === slotIdx ? null : s));
      return { ...prev, board: nextBoard, communitySlots: nextCommSlots };
    });
  };

  const placeCommunityCardOnSlot = (slotIdx: number, commIdx: number) => {
    if (isPunching || !unlockedSlots.has(slotIdx)) return;
    setSave((prev) => {
      const cCards = prev.communityCards ?? [];
      const cid = cCards[commIdx];
      if (!cid || !CARD_MAP[cid]) return prev;
      const nextBoard = [...prev.board];
      const nextCommSlots: (number | null)[] = [
        prev.communitySlots?.[0] ?? null,
        prev.communitySlots?.[1] ?? null,
      ];
      const prevSlot = nextCommSlots[commIdx];
      if (prevSlot === slotIdx) return prev;
      const targetCommIdx = nextCommSlots.indexOf(slotIdx);

      if (prevSlot !== null) {
        // Swap with target slot on board
        const targetCard = nextBoard[slotIdx];
        nextBoard[slotIdx] = cid;
        nextBoard[prevSlot] = targetCard;
        nextCommSlots[commIdx] = slotIdx;
        if (targetCommIdx !== -1) {
          nextCommSlots[targetCommIdx] = prevSlot;
        }
      } else {
        // Place from community tray onto target slot
        if (targetCommIdx !== -1) {
          nextCommSlots[targetCommIdx] = null;
        }
        nextBoard[slotIdx] = cid;
        nextCommSlots[commIdx] = slotIdx;
      }
      return { ...prev, board: nextBoard, communitySlots: nextCommSlots };
    });
    setSelectedCardId(null);
    setSelectedCommunityIdx(null);
  };

  const placeCardOnSlot = (slotIdx: number, cardId: string, fromSlot: number | null = null) => {
    if (isPunching || !unlockedSlots.has(slotIdx)) return;
    setSave((prev) => {
      const nextBoard = [...prev.board];
      const nextCommSlots: (number | null)[] = [
        prev.communitySlots?.[0] ?? null,
        prev.communitySlots?.[1] ?? null,
      ];
      // If dragging directly from a board slot that holds a community card, swap cleanly
      if (fromSlot !== null) {
        const fromCommIdx = nextCommSlots.indexOf(fromSlot);
        if (fromCommIdx !== -1) {
          const targetCommIdx = nextCommSlots.indexOf(slotIdx);
          const targetCard = nextBoard[slotIdx];
          nextBoard[slotIdx] = nextBoard[fromSlot];
          nextBoard[fromSlot] = targetCard;
          nextCommSlots[fromCommIdx] = slotIdx;
          if (targetCommIdx !== -1) {
            nextCommSlots[targetCommIdx] = fromSlot;
          }
          return { ...prev, board: nextBoard, communitySlots: nextCommSlots };
        }
      }

      const commSet = new Set<number>(
        nextCommSlots.filter((s): s is number => typeof s === 'number')
      );
      // Locate player's OWN copy on board (strictly ignoring temporary community slots!)
      const existingOwnedIdx =
        fromSlot !== null && !commSet.has(fromSlot)
          ? fromSlot
          : nextBoard.findIndex((c, i) => c === cardId && !commSet.has(i));
      const targetCommIdx = nextCommSlots.indexOf(slotIdx);

      if (existingOwnedIdx !== -1) {
        const targetCard = nextBoard[slotIdx];
        nextBoard[slotIdx] = cardId;
        nextBoard[existingOwnedIdx] = targetCard;
        if (targetCommIdx !== -1) {
          nextCommSlots[targetCommIdx] = existingOwnedIdx;
        }
      } else {
        if (targetCommIdx !== -1) {
          nextCommSlots[targetCommIdx] = null;
        }
        nextBoard[slotIdx] = cardId;
      }
      return { ...prev, board: nextBoard, communitySlots: nextCommSlots };
    });
    setSelectedCardId(null);
    setSelectedCommunityIdx(null);
  };

  const applyPendingStickerToSlot = (slotIdx: number) => {
    if (!pendingSticker || !unlockedSlots.has(slotIdx)) return;
    const def = STICKER_MAP[pendingSticker];
    setSave((prev) => {
      const nextStickers = [...prev.boardStickers];
      nextStickers[slotIdx] = pendingSticker;
      return { ...prev, boardStickers: nextStickers };
    });
    soundFX.playUpgrade();
    setPendingSticker(null);
    setStickerPickChoices(null);
    setLastBattleBanner(`已将【${def.name}】贴纸贴到 #${slotIdx + 1} 号格！`);
  };

  const handleSlotClick = (slotIdx: number) => {
    if (suppressDragClickRef.current) return;
    if (isPunching || !unlockedSlots.has(slotIdx)) return;
    if (pendingSticker) {
      applyPendingStickerToSlot(slotIdx);
      return;
    }
    if (selectedCommunityIdx !== null) {
      placeCommunityCardOnSlot(slotIdx, selectedCommunityIdx);
      setMobileInspect(null);
      return;
    }
    if (selectedCardId) {
      placeCardOnSlot(slotIdx, selectedCardId);
      setMobileInspect(null);
      return;
    }
    const existing = save.board[slotIdx];
    if (existing) {
      // On mobile (no hover!), tapping a card on the board opens the touch inspector instead of blindly removing it
      if (isMobile) {
        setMobileInspect({ cardId: existing, slotIdx });
        return;
      }
      removeCardFromSlot(slotIdx);
    } else {
      setMobileInspect(null);
      setActiveTab('collection');
      setDrawerOpen(true);
    }
  };

  const revealSingleCard = (cardIdx: number) => {
    if (!revealCards) return;
    const target = revealCards[cardIdx];
    if (!target || target.phase !== 'facedown') return;

    const res = target.result;
    const targetTier = RARITY_LIST.indexOf(res.rarity);

    // Mark as upgrading immediately so double-clicks don't re-trigger
    setRevealCards((prev) =>
      prev ? prev.map((c, idx) => (idx === cardIdx ? { ...c, phase: 'upgrading' } : c)) : null
    );

    const packSpeedFactor = speedMult === 4 ? 0.36 : speedMult === 2 ? 0.62 : 1;
    let cursorMs = Math.round(80 * packSpeedFactor);
    for (let t = 1; t <= targetTier; t++) {
      const stepTime = cursorMs;
      const tierVal = t;
      const tid = window.setTimeout(() => {
        soundFX.playRarityUpgrade(tierVal);
        setRevealCards((prev) =>
          prev
            ? prev.map((c, idx) =>
                idx === cardIdx
                  ? {
                      ...c,
                      phase: 'upgrading',
                      currentTierIdx: tierVal,
                      upgradeTick: c.upgradeTick + 1,
                    }
                  : c
              )
            : null
        );
      }, stepTime);
      packTimersRef.current.push(tid);
      const rawStep = tierVal >= 5 ? 1150 : tierVal === 4 ? 950 : tierVal === 3 ? 740 : tierVal === 2 ? 580 : 520;
      cursorMs += Math.round(rawStep * packSpeedFactor);
    }

    const flipTime = cursorMs + Math.round((targetTier > 0 ? 340 : 40) * packSpeedFactor);
    const flipTid = window.setTimeout(() => {
      soundFX.playCardFlip(res.rarity);
      setRevealCards((prev) => {
        if (!prev) return null;
        const next = prev.map((c, idx) => (idx === cardIdx ? { ...c, phase: 'flipped' as const } : c));
        if (next.every((c) => c.phase === 'flipped')) {
          setIsRevealing(false);
          setPullSummary((cur) => cur ?? pendingSummary);
        }
        return next;
      });
    }, flipTime);
    packTimersRef.current.push(flipTid);
  };

  // Pack ripping (locked while current 3 single-rip cards haven't all been flipped!)
  const openPacks = (tier: PackTier, count: number, isBulk = false) => {
    if (isRevealing || bulkShowcase) return;
    const available = save.packs[tier];
    const toOpen = Math.min(available, count);
    if (toOpen <= 0) return;

    // Clear any in-flight pack reveal timers
    packTimersRef.current.forEach((id) => window.clearTimeout(id));
    packTimersRef.current = [];

    const cardsPerPack = 3;
    const totalCards = toOpen * cardsPerPack;
    const luckyLv = (save.talents.lucky_pull ?? 0) + dexBonus.extraLuckyLv;

    const nextOwned: Record<string, OwnedCard> = {};
    for (const [k, v] of Object.entries(save.owned)) {
      nextOwned[k] = { ...v };
    }

    let dustEarned = 0;
    const results: PulledResult[] = [];
    let bestRarity: Rarity = 'common';

    for (let i = 0; i < totalCards; i++) {
      const cid = rollCardFromPack(tier, luckyLv, activeVenue);
      const def = CARD_MAP[cid];
      if (RARITY_ORDER[def.rarity] > RARITY_ORDER[bestRarity]) {
        bestRarity = def.rarity;
      }

      const existing = nextOwned[cid];
      if (!existing) {
        nextOwned[cid] = { cardId: cid, level: 1, copies: 0, totalPulled: 1 };
        results.push({
          cardId: cid,
          rarity: def.rarity,
          isNew: true,
          leveledUp: false,
          autoDusted: false,
          dustGained: 0,
        });
      } else {
        // Duplicate card -> automatically convert into full dust!
        existing.totalPulled += 1;
        const d = RARITY_META[def.rarity].dust;
        dustEarned += d;
        results.push({
          cardId: cid,
          rarity: def.rarity,
          isNew: false,
          leveledUp: false,
          autoDusted: true,
          dustGained: d,
        });
      }
    }

    const prevDexBonus = computeDexBonuses(venueUnlockedDex);
    const nextDexSet = new Set(venueUnlockedDex);
    Object.keys(nextOwned).forEach((id) => nextDexSet.add(id));
    const nextDexArr = Array.from(nextDexSet);
    const nextDexBonus = computeDexBonuses(nextDexArr);
    const newlyAchieved = nextDexBonus.milestones.filter(
      (m, i) => m.achieved && !prevDexBonus.milestones[i]?.achieved
    );
    if (newlyAchieved.length > 0) {
      const names = newlyAchieved.map((m) => `【${m.title}】`).join(' ');
      setDexUnlockToast(`图鉴里程碑达成：${names} 永久加成已生效！`);
      window.setTimeout(() => setDexUnlockToast(null), 4200);
    }

    setSave((prev) => ({
      ...prev,
      owned: nextOwned,
      unlockedDex: activeVenue === 'mahjong' ? prev.unlockedDex : nextDexArr,
      unlockedDex2: activeVenue === 'mahjong' ? nextDexArr : prev.unlockedDex2,
      dust: prev.dust + dustEarned,
      packs: {
        ...prev.packs,
        [tier]: prev.packs[tier] - toOpen,
      },
    }));

    const mythicCount = results.filter((r) => r.rarity === 'mythic').length;
    const legCount = results.filter((r) => r.rarity === 'legendary').length;
    const summaryText =
      `撕开 ${toOpen} 包（共 ${totalCards} 张）！获得卡尘 +${formatNumber(dustEarned)}` +
      (mythicCount > 0 ? ` · 🌈 炸出 ${mythicCount} 张彩卡！` : '') +
      (legCount > 0 ? ` · ✨ ${legCount} 张金卡` : '');

    // Single pack button -> deal 3 face-down mystery cards for manual click-to-reveal!
    if (!isBulk) {
      soundFX.playPackTear();
      setLastPulls([]);
      setPullSummary(null);
      setPendingSummary(summaryText);
      setIsRevealing(true);
      setRevealCards(
        results.map((r) => ({
          result: r,
          phase: 'facedown',
          currentTierIdx: 0,
          upgradeTick: 0,
        }))
      );
      return;
    }

    // Bulk open -> summary grid + floating high-rarity showcase if any Epic/Gold/Mythic pulled!
    setRevealCards(null);
    setIsRevealing(false);
    results.sort((a, b) => {
      const diff = RARITY_ORDER[b.rarity] - RARITY_ORDER[a.rarity];
      if (diff !== 0) return diff;
      return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    });
    setLastPulls(results.slice(0, 18));
    setPullSummary(summaryText);

    const highPulls = results.filter((r) => RARITY_ORDER[r.rarity] >= RARITY_ORDER.epic);
    if (highPulls.length > 0) {
      const featured = highPulls.slice(0, 3);
      // Shuffle display order so flipping a Purple first never spoils Gold/Mythic behind it!
      for (let i = featured.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [featured[i], featured[j]] = [featured[j], featured[i]];
      }
      // If the same newly-unlocked card appears multiple times in featured, ensure the FIRST displayed copy gets NEW and later copies show +dust!
      const newCardIdsInFeatured = new Set(featured.filter((r) => r.isNew).map((r) => r.cardId));
      const assignedNew = new Set<string>();
      for (let i = 0; i < featured.length; i++) {
        const r = featured[i];
        if (!newCardIdsInFeatured.has(r.cardId)) continue;
        if (!assignedNew.has(r.cardId)) {
          assignedNew.add(r.cardId);
          featured[i] = { ...r, isNew: true, autoDusted: false, dustGained: 0 };
        } else {
          featured[i] = {
            ...r,
            isNew: false,
            autoDusted: true,
            dustGained: RARITY_META[r.rarity].dust,
          };
        }
      }
      soundFX.playPackTear();
      setBulkShowcase({
        cards: featured.map((r) => ({
          result: r,
          phase: 'facedown',
          currentTierIdx: 0,
          upgradeTick: 0,
        })),
        totalHighCount: highPulls.length,
        done: false,
      });

      const packSpeedFactor = speedMult === 4 ? 0.36 : speedMult === 2 ? 0.62 : 1;
      let cursorMs = Math.round(450 * packSpeedFactor);
      featured.forEach((res, cardIdx) => {
        const targetTier = RARITY_LIST.indexOf(res.rarity);
        for (let t = 1; t <= targetTier; t++) {
          const stepTime = cursorMs;
          const tierVal = t;
          const tid = window.setTimeout(() => {
            soundFX.playRarityUpgrade(tierVal);
            setBulkShowcase((prev) =>
              prev
                ? {
                    ...prev,
                    cards: prev.cards.map((c, idx) =>
                      idx === cardIdx
                        ? {
                            ...c,
                            phase: 'upgrading',
                            currentTierIdx: tierVal,
                            upgradeTick: c.upgradeTick + 1,
                          }
                        : c
                    ),
                  }
                : null
            );
          }, stepTime);
          packTimersRef.current.push(tid);
          const rawStep = tierVal >= 5 ? 1150 : tierVal === 4 ? 950 : tierVal === 3 ? 740 : tierVal === 2 ? 580 : 520;
          cursorMs += Math.round(rawStep * packSpeedFactor);
        }

        const flipTime = cursorMs + Math.round(380 * packSpeedFactor);
        const flipTid = window.setTimeout(() => {
          soundFX.playCardFlip(res.rarity);
          setBulkShowcase((prev) =>
            prev
              ? {
                  ...prev,
                  cards: prev.cards.map((c, idx) =>
                    idx === cardIdx ? { ...c, phase: 'flipped' } : c
                  ),
                }
              : null
          );
        }, flipTime);
        packTimersRef.current.push(flipTid);
        cursorMs =
          cardIdx === featured.length - 1
            ? flipTime + Math.round(240 * packSpeedFactor)
            : flipTime + Math.round((targetTier >= 4 ? 820 : 560) * packSpeedFactor);
      });

      const doneTid = window.setTimeout(() => {
        setBulkShowcase((prev) => (prev ? { ...prev, done: true } : null));
      }, cursorMs);
      packTimersRef.current.push(doneTid);
    } else {
      soundFX.playPackRip(bestRarity);
    }
  };

  const skipBulkShowcase = () => {
    packTimersRef.current.forEach((id) => window.clearTimeout(id));
    packTimersRef.current = [];
    if (bulkShowcase) {
      const unflipped = bulkShowcase.cards.filter((c) => c.phase !== 'flipped');
      if (unflipped.length > 0) {
        let best: Rarity = 'epic';
        unflipped.forEach((c) => {
          if (RARITY_ORDER[c.result.rarity] > RARITY_ORDER[best]) best = c.result.rarity;
        });
        soundFX.playCardFlip(best);
      }
    }
    setBulkShowcase((prev) =>
      prev
        ? {
            ...prev,
            done: true,
            cards: prev.cards.map((c) =>
              c.phase === 'flipped'
                ? c
                : {
                    ...c,
                    phase: 'flipped',
                    currentTierIdx: RARITY_LIST.indexOf(c.result.rarity),
                  }
            ),
          }
        : null
    );
  };

  const getCardSellValue = (cardId: string): number => {
    const def = CARD_MAP[cardId];
    if (!def) return 0;
    return RARITY_META[def.rarity].dust;
  };

  const ownedOnBoardSet = useMemo(() => {
    const s = new Set<string>();
    save.board.forEach((cid, i) => {
      if (cid && !communitySlotSet.has(i)) s.add(cid);
    });
    return s;
  }, [save.board, communitySlotSet]);

  const bulkLowRarityInfo = useMemo(() => {
    const ownedKeys = Object.keys(save.owned);
    const sellable: string[] = [];
    let dust = 0;
    for (const cid of ownedKeys) {
      if (ownedOnBoardSet.has(cid)) continue;
      const def = CARD_MAP[cid];
      if (!def) continue;
      if (def.rarity === 'common' || def.rarity === 'uncommon' || def.rarity === 'rare') {
        sellable.push(cid);
      }
    }
    if (ownedKeys.length - sellable.length < 1 && sellable.length > 0) {
      sellable.pop();
    }
    for (const cid of sellable) {
      dust += getCardSellValue(cid);
    }
    return { ids: sellable, dust };
  }, [save.owned, save.board]);

  const sellAllLowRarityCards = () => {
    if (bulkLowRarityInfo.ids.length === 0) return;
    soundFX.playUpgrade();
    const toRemove = new Set(bulkLowRarityInfo.ids);
    if (selectedCardId && toRemove.has(selectedCardId)) setSelectedCardId(null);
    setSave((prev) => {
      const nextOwned = { ...prev.owned };
      let gained = 0;
      for (const cid of toRemove) {
        if (nextOwned[cid]) {
          gained += getCardSellValue(cid);
          delete nextOwned[cid];
        }
      }
      return { ...prev, owned: nextOwned, dust: prev.dust + gained };
    });
  };

  const sellWholeCard = (cardId: string) => {
    const own = save.owned[cardId];
    const def = CARD_MAP[cardId];
    if (!own || !def) return;
    if (ownedOnBoardSet.has(cardId)) return;
    if (Object.keys(save.owned).length <= 1) return;

    const val = getCardSellValue(cardId);
    if (
      (def.rarity === 'legendary' || def.rarity === 'mythic') &&
      !window.confirm(`确定出售【${def.name}】换取 +${formatNumber(val)} 卡尘吗？`)
    ) {
      return;
    }

    soundFX.playUpgrade();
    if (selectedCardId === cardId) setSelectedCardId(null);
    setSave((prev) => {
      const nextOwned = { ...prev.owned };
      delete nextOwned[cardId];
      return {
        ...prev,
        owned: nextOwned,
        dust: prev.dust + val,
      };
    });
  };

  const multiSellSummary = useMemo(() => {
    const validIds = multiSellIds.filter((id) => Boolean(save.owned[id]) && !ownedOnBoardSet.has(id));
    let dust = 0;
    for (const id of validIds) {
      dust += getCardSellValue(id);
    }
    const maxSelectable = Math.max(0, Object.keys(save.owned).length - 1);
    return { ids: validIds, dust, maxSelectable };
  }, [multiSellIds, save.owned, save.board]);

  const toggleMultiSellMode = () => {
    setMultiSellMode((prev) => {
      const next = !prev;
      setMultiSellIds([]);
      if (next) {
        setSelectedCardId(null);
        setMobileInspect(null);
      }
      return next;
    });
  };

  const toggleMultiSellCard = (cardId: string) => {
    setMultiSellIds((prev) => {
      if (prev.includes(cardId)) {
        return prev.filter((id) => id !== cardId);
      }
      if (multiSellSummary.ids.length >= multiSellSummary.maxSelectable) {
        setLastBattleBanner('⚠️ 至少需要保留 1 张卡牌！');
        return prev;
      }
      return [...prev, cardId];
    });
  };

  const confirmMultiSell = () => {
    const { ids, dust } = multiSellSummary;
    if (ids.length === 0) return;
    const highCards = ids
      .map((id) => CARD_MAP[id])
      .filter((d) => d && (d.rarity === 'legendary' || d.rarity === 'mythic'));
    if (highCards.length > 0) {
      const names = highCards.map((d) => `【${d.name}】`).join('、');
      if (
        !window.confirm(
          `选中的卡牌中包含高稀有度卡牌 ${names}，确定分解这 ${ids.length} 张牌换取 +${formatNumber(dust)} 卡尘吗？`
        )
      ) {
        return;
      }
    }
    soundFX.playUpgrade();
    const toRemove = new Set(ids);
    if (selectedCardId && toRemove.has(selectedCardId)) setSelectedCardId(null);
    setSave((prev) => {
      const nextOwned = { ...prev.owned };
      let gained = 0;
      for (const cid of toRemove) {
        if (nextOwned[cid]) {
          gained += getCardSellValue(cid);
          delete nextOwned[cid];
        }
      }
      return { ...prev, owned: nextOwned, dust: prev.dust + gained };
    });
    setMultiSellMode(false);
    setMultiSellIds([]);
  };

  const buyTalent = (talentId: string) => {
    const def = TALENTS.find((t) => t.id === talentId);
    if (!def) return;
    const curLv = save.talents[talentId] ?? 0;
    if (curLv >= def.maxLevel) return;
    const cost = getTalentCost(def, curLv);
    if (save.dust < cost) return;

    soundFX.playUpgrade();
    setSave((prev) => ({
      ...prev,
      dust: prev.dust - cost,
      punchesLeft: talentId === 'extra_punches' ? prev.punchesLeft + 1 : prev.punchesLeft,
      talents: {
        ...prev.talents,
        [talentId]: curLv + 1,
      },
    }));
  };

  const triggerDevUnlockAll = () => {
    const allOwned: Record<string, OwnedCard> = {};
    const allDex: string[] = [];
    for (const c of venueCards) {
      allOwned[c.id] = { cardId: c.id, level: 1, copies: 0, totalPulled: 1 };
      allDex.push(c.id);
    }
    setSave((prev) => ({
      ...prev,
      owned: allOwned,
      unlockedDex: activeVenue === 'mahjong' ? prev.unlockedDex : allDex,
      unlockedDex2: activeVenue === 'mahjong' ? allDex : prev.unlockedDex2,
      dust: prev.dust + 50_000,
      packs: {
        basic: prev.packs.basic + 10,
        gold: prev.packs.gold + 10,
        mythic: prev.packs.mythic + 10,
      },
      maxStageIdxReached: Math.max(prev.maxStageIdxReached ?? 0, 7),
    }));
    setLastBattleBanner(`测试模式已激活：本馆全 ${venueCards.length} 张卡牌与图鉴已解锁，并附赠 +50K 卡尘及各卡包 ×10！`);
    soundFX.playUpgrade();
  };

  const triggerDevJumpStage = (targetIdx: number) => {
    if (isPunching) return;
    const clamped = Math.max(0, Math.min(targetIdx, BOSS_STAGES.length - 1));
    setSave((prev) => {
      const curVenue: VenueKey = prev.activeVenue === 'mahjong' ? 'mahjong' : 'poker';
      const cleanedBoard = stripCommunityCardsFromBoard(prev.board, prev.communitySlots);
      const nextCommCards =
        curVenue === 'poker'
          ? rollStage1CommunityCards(clamped, (prev.talents.lucky_pull ?? 0) + dexBonus.extraLuckyLv)
          : [];
      return {
        ...prev,
        board: cleanedBoard,
        communityCards: nextCommCards,
        communitySlots: [null, null],
        communityRevealed: [false, false],
        bossStageIdx: clamped,
        punchesLeft: maxPunches,
        activeWagerId: null,
        maxStageIdxReached: Math.max(prev.maxStageIdxReached ?? 0, clamped),
      };
    });
    setSelectedCommunityIdx(null);
    commFlipTimersRef.current.forEach((id) => window.clearTimeout(id));
    commFlipTimersRef.current = [];
    setCommFlipAnim({});
    setBossBrokenThisRun(false);
    setStageUpEvent(null);
    setRunCleared(false);
    setLastPunchDamage(0);
    setBossEnterTick((t) => t + 1);
    soundFX.playUpgrade();
  };

  const resetProgress = () => {
    if (!window.confirm('确定重置存档从头开始体验吗？')) return;
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    packTimersRef.current.forEach((id) => window.clearTimeout(id));
    packTimersRef.current = [];
    localStorage.removeItem(SAVE_KEY);
    localStorage.removeItem(ONBOARDING_STORAGE_KEY);
    setOnboardingDone(false);
    setOnboardingSeenCollection(false);
    setSave(INITIAL_SAVE);
    setIsPunching(false);
    setImpactEvent(null);
    setArenaShakeTier(0);
    setStageUpEvent(null);
    setRunCleared(false);
    setRevealCards(null);
    setBulkShowcase(null);
    setLastPulls([]);
    setPullSummary(null);
    setMultiSellMode(false);
    setMultiSellIds([]);
    setStickerPickChoices(null);
    setPendingSticker(null);
    setLastBattleBanner(null);
    setLastPunchDamage(0);
    setDispBase(0);
    setDispMult(1);
    soundFX.warmUp();
  };

  const sortedCollection = useMemo(() => {
    return venueCards.filter((c) => !ownedOnBoardSet.has(c.id)).sort((a, b) => {
      const aOwned = save.owned[a.id] ? 1 : 0;
      const bOwned = save.owned[b.id] ? 1 : 0;
      if (aOwned !== bOwned) return bOwned - aOwned;
      return RARITY_ORDER[b.rarity] - RARITY_ORDER[a.rarity];
    });
  }, [venueCards, save.owned, ownedOnBoardSet]);

  const equippedCount = useMemo(() => save.board.filter(Boolean).length, [save.board]);
  const standbyCount = useMemo(() => {
    return Object.keys(save.owned).filter((id) => !ownedOnBoardSet.has(id)).length;
  }, [save.owned, ownedOnBoardSet]);

  const totalPacks = save.packs.basic + save.packs.gold + save.packs.mythic;
  const highestStageIdx = Math.max(save.maxStageIdxReached ?? 0, save.bossStageIdx);
  const canBulkBasic = highestStageIdx >= 3; // Stage 4+
  const canBulkGold = highestStageIdx >= 6; // Stage 7+
  const canBulkMythic = highestStageIdx >= 7; // Stage 8+
  const affordableTalentCount = useMemo(() => {
    return TALENTS.filter((t) => {
      const lv = save.talents[t.id] ?? 0;
      return lv < t.maxLevel && save.dust >= getTalentCost(t, lv);
    }).length;
  }, [save.talents, save.dust]);

  const toggleDrawerTab = (tab: 'packs' | 'collection' | 'talents') => {
    if (tab === 'collection') setOnboardingSeenCollection(true);
    if (drawerOpen && activeTab === tab) {
      setDrawerOpen(false);
      setMultiSellMode(false);
      setMultiSellIds([]);
    } else {
      if (tab !== 'collection') {
        setMultiSellMode(false);
        setMultiSellIds([]);
      }
      setActiveTab(tab);
      setDrawerOpen(true);
    }
  };

  const hpPct = Math.min(100, (lastPunchDamage / bossGoal) * 100);

  const transitionToScreen = (
    target: 'hub' | 'game',
    title: string,
    subtitle: string,
    onMidpoint?: () => void
  ) => {
    if (sceneCurtain) return;
    setSceneCurtain({ title, subtitle, phase: 'in' });
    const midMs = target === 'game' ? 280 : 180;
    const outMs = target === 'game' ? 340 : 240;
    window.setTimeout(() => {
      onMidpoint?.();
      setScreen(target);
      setSceneCurtain({ title, subtitle, phase: 'out' });
      window.setTimeout(() => {
        setSceneCurtain(null);
      }, outMs);
    }, midMs);
  };

  const stage1Run = activeVenue === 'poker' ? save : save.venueRuns?.poker;
  const stage2Run = activeVenue === 'mahjong' ? save : save.venueRuns?.mahjong;

  // Lightweight 3-step first-time onboarding hint (auto-completes on first punch)
  const onboardingStep: 0 | 1 | 2 | 3 =
    screen === 'game' &&
    !onboardingDone &&
    save.totalRuns === 0 &&
    save.bossStageIdx === 0 &&
    !stageUpEvent &&
    !defeatEvent
      ? Object.keys(save.owned).length <= 3 && totalPacks > 0
        ? 1
        : !onboardingSeenCollection
          ? 2
          : 3
      : 0;

  // Compute Run MVP card for Stage Clear Highlight Report
  const mvpCardDef = useMemo(() => {
    const usage = save.runCardUsage ?? {};
    const entries = Object.entries(usage).filter(([id]) => Boolean(CARD_MAP[id]));
    if (entries.length === 0) {
      const firstBoardId = save.board.find((id) => Boolean(id && CARD_MAP[id]));
      return firstBoardId ? CARD_MAP[firstBoardId] : null;
    }
    const rarityRank: Record<Rarity, number> = {
      common: 1,
      uncommon: 2,
      rare: 3,
      epic: 4,
      legendary: 5,
      mythic: 6,
    };
    entries.sort((a, b) => {
      if (b[1] !== a[1]) return b[1] - a[1];
      return rarityRank[CARD_MAP[b[0]].rarity] - rarityRank[CARD_MAP[a[0]].rarity];
    });
    return CARD_MAP[entries[0][0]] ?? null;
  }, [save.runCardUsage, save.board]);

  return (
    <div
      className={`app-shell casino-room venue-${activeVenue} font-scale-${fontScale} ${
        cardDrag?.active ? 'is-dragging-card' : ''
      }`}
    >
      {screen === 'hub' ? (
        <TitleHub
          appVersion={APP_VERSION}
          stage1Progress={{
            bossStageIdx: stage1Run?.bossStageIdx ?? 0,
            hasActiveRun: Boolean(
              stage1Run &&
                (stage1Run.bossStageIdx > 0 ||
                  Object.keys(stage1Run.owned).length > 3 ||
                  (activeVenue === 'poker' && save.totalRuns > 0))
            ),
            runFailed: Boolean(stage1Run?.runFailed),
            unlockedDexCount: save.unlockedDex.length,
            totalDexCount: STAGE1_CARDS.length,
            bestDamage: save.bestDamage,
            dust: save.dust,
            cleared: Boolean(save.stage1Cleared),
          }}
          stage2Progress={{
            bossStageIdx: stage2Run?.bossStageIdx ?? 0,
            hasActiveRun: Boolean(
              stage2Run && (stage2Run.bossStageIdx > 0 || Object.keys(stage2Run.owned).length > 3)
            ),
            runFailed: Boolean(stage2Run?.runFailed),
            unlockedDexCount: (save.unlockedDex2 ?? ['mj_wan_2', 'mj_tiao_3', 'mj_tong_4']).filter((id) => Boolean(CARD_MAP[id])).length,
            totalDexCount: STAGE2_CARDS.length,
            bestDamage: save.bestDamage,
            cleared: Boolean(save.stage2Cleared),
          }}
          onContinueStage1={() => {
            soundFX.warmUp();
            soundFX.playStep(4, 12, 'mult');
            transitionToScreen('game', '第一关 · 街头扑克局', 'STREET POKER TABLE', () => {
              switchToVenue('poker', Boolean(stage1Run?.runFailed) || (activeVenue === 'poker' && runCleared));
            });
          }}
          onStartFreshStage1={() => {
            soundFX.warmUp();
            soundFX.playStep(4, 12, 'mult');
            transitionToScreen('game', '第一关 · 街头扑克局', 'NEW RUN · 重新开局', () => {
              switchToVenue('poker', true);
            });
          }}
          onContinueStage2={() => {
            soundFX.warmUp();
            soundFX.playStep(4, 12, 'mult');
            transitionToScreen('game', '第二关 · 东方雀神馆', 'ORIENTAL MAHJONG HALL', () => {
              switchToVenue('mahjong', Boolean(stage2Run?.runFailed) || (activeVenue === 'mahjong' && runCleared));
            });
          }}
          onStartFreshStage2={() => {
            soundFX.warmUp();
            soundFX.playStep(4, 12, 'mult');
            transitionToScreen('game', '第二关 · 东方雀神馆', 'NEW RUN · 重新开局', () => {
              switchToVenue('mahjong', true);
            });
          }}
          onOpenSettings={() => setSettingsOpen((o) => !o)}
        />
      ) : (
        <>
      {/* Overhead Hanging Lamp Spotlight & Room Vignette / Stage 1 Back-Alley Scene */}
      {activeVenue === 'poker' ? (
        <AlleySceneBackdrop
          stageIdx={save.bossStageIdx}
          shakeTier={arenaShakeTier}
          appVersion={APP_VERSION}
          overdriveTier={computeOverdriveTier(
            isPunching ? (lastPunchDamage > 0 ? lastPunchDamage : dispBase * dispMult) : lastPunchDamage,
            bossGoal
          )}
        />
      ) : (
        <MahjongSceneBackdrop
          stageIdx={save.bossStageIdx}
          shakeTier={arenaShakeTier}
          overdriveTier={computeOverdriveTier(
            isPunching ? (lastPunchDamage > 0 ? lastPunchDamage : dispBase * dispMult) : lastPunchDamage,
            bossGoal
          )}
        />
      )}

      {/* Top Bar */}
      <header className="topbar">
        <div className="brand">
          <button
            className="hub-back-btn"
            onClick={() => {
              setDrawerOpen(false);
              setHoveredCard(null);
              transitionToScreen('hub', '暴打发牌员', '返回选关大厅');
            }}
            title="返回选关大厅（当前牌局自动存档）"
          >
            大厅
          </button>
          <span className="stage-pill">
            {activeVenue === 'mahjong' ? '第二关：东方雀神馆' : '第一关：街头扑克局'}
          </span>
          <span className="version-pill">{APP_VERSION}</span>
        </div>

        <div className="top-stats">
          <div className="stat-chip" style={{ color: '#c084fc' }}>
            <PixelIcon name="dust" size={15} /> 卡尘: {formatNumber(save.dust)}
          </div>
          <button
            className="stat-chip dex-chip-btn"
            style={{ color: '#fde68a' }}
            onClick={() => setDexModalOpen(true)}
            title="点击查看永久图鉴收集里程碑奖励"
          >
            <PixelIcon name="dex" size={15} /> 图鉴: {venueUnlockedDex.length}/{venueCards.length}
            {dexBonus.achievedCount > 0 && (
              <span className="dex-chip-badge">✓{dexBonus.achievedCount}</span>
            )}
          </button>
          <div className="stat-chip" style={{ color: '#fb7185' }}>
            <PixelIcon name="flame" size={15} /> 最高一拳: {formatNumber(save.bestDamage)}
          </div>
          <button
            className={`icon-btn ${settingsOpen ? 'settings-btn-active' : ''}`}
            onClick={() => setSettingsOpen((o) => !o)}
            title="打开游戏设置"
          >
            <PixelIcon name="gear" size={14} /> 设置
          </button>
        </div>
      </header>

      {/* Lightweight Non-Blocking 3-Step New Player Onboarding Bar */}
      {onboardingStep > 0 && (
        <div className="onboarding-banner" role="status">
          <span className="onboarding-step-pill">新手引导 {onboardingStep}/3</span>
          <span className="onboarding-text">
            {onboardingStep === 1
              ? '先点击右侧「卡包」按钮，拆开你的新手卡包！'
              : onboardingStep === 2
                ? '点击右侧「阵容」将新卡牌拖入棋盘格子（可直接替换或填满空位）！'
                : '最初只有 3 次出拳机会，每次独立结算（非累加），单拳打穿护盾即通关！点左侧「蓄力出拳！」'}
          </span>
          <button
            className="onboarding-skip-btn"
            onClick={completeOnboarding}
            title="不再显示新手引导"
          >
            跳过
          </button>
        </div>
      )}

      <div className={`game-stage ${drawerOpen ? 'drawer-shifted mobile-scroll-locked' : ''}`}>
        {/* Left HUD Column: Scoreboard, Synergy, Punch Counter & Controls */}
        <aside className="hud-sidebar">
          <div className="hud-card hud-stepper-card">
            <div className="hud-section-title">
              <span>封印进度</span>
              <span style={{ color: '#fbbf24' }}>
                第 {Math.min(save.bossStageIdx + 1, BOSS_STAGES.length)} / {BOSS_STAGES.length} 关
              </span>
            </div>
            <div className="stage-stepper" style={{ marginBottom: 0 }}>
              {BOSS_STAGES.map((b, i) => (
                <div
                  key={b.stage}
                  className={`stage-pip ${
                    i < save.bossStageIdx ? 'cleared' : i === save.bossStageIdx ? 'current' : ''
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Balatro-style Live Formula Scoreboard with 5-Tier Overdrive */}
          {(() => {
            const baseStr = formatNumber(shownBase);
            const multStr = `×${formatNumber(shownMult)}`;
            const critStr = `×${shownCritMult >= 100 ? formatNumber(shownCritMult) : shownCritMult.toFixed(1)}`;
            const sizeCls = (s: string) => (s.length >= 9 ? 'val-xs' : s.length >= 7 ? 'val-sm' : '');
            const livePower = isPunching
              ? lastPunchDamage > 0
                ? lastPunchDamage
                : dispBase * dispMult
              : lastPunchDamage;
            const odTier = computeOverdriveTier(livePower, bossGoal);
            const odBadgeText =
              livePower > 0
                ? `${isPunching && lastPunchDamage === 0 ? '蓄力' : '本拳'} ${formatNumber(livePower)}`
                : '基础 × 倍率 × 暴击';
            return (
              <div className={`hud-card hud-formula-card overdrive-t${odTier}`}>
                {odTier >= 2 && <div className="od-flame-layer" aria-hidden="true" />}
                {odTier >= 3 && <div className="od-arc-layer" aria-hidden="true" />}
                <div className="hud-section-title">
                  <span>本拳实时结算</span>
                  <span className={`hud-od-readout od-t${odTier}`}>{odBadgeText}</span>
                </div>
                <div className="hud-formula-stack">
                  <div
                    className={`formula-box base ${
                      formulaBump === 'base' ? (formulaBumpHeavy ? 'bump bump-heavy' : 'bump') : ''
                    }`}
                  >
                    <div className="formula-label">基础蓄力</div>
                    <div
                      key={`b-${boxPop.baseTick}`}
                      className={`formula-val ${sizeCls(baseStr)} ${
                        boxPop.baseTick > 0 ? (boxPop.baseHeavy ? 'pop-mul' : 'pop-add') : ''
                      }`}
                      style={{ color: '#38bdf8' }}
                    >
                      {baseStr}
                    </div>
                  </div>
                  <div className="hud-formula-row-bottom">
                    <div
                      className={`formula-box mult ${
                        formulaBump === 'mult' ? (formulaBumpHeavy ? 'bump bump-heavy' : 'bump') : ''
                      }`}
                    >
                      <div className="formula-label">总倍率</div>
                      <div
                        key={`m-${boxPop.multTick}`}
                        className={`formula-val ${sizeCls(multStr)} ${
                          boxPop.multTick > 0 ? (boxPop.multHeavy ? 'pop-mul' : 'pop-add') : ''
                        }`}
                        style={{ color: '#fb7185' }}
                      >
                        {multStr}
                      </div>
                    </div>
                    <span className="formula-op">×</span>
                    <div
                      className={`formula-box crit ${
                        formulaBump === 'crit' ? (formulaBumpHeavy ? 'bump bump-heavy' : 'bump') : ''
                      }`}
                    >
                      <div className="formula-label">暴击 ({Math.round(dispCritChance * 100)}%)</div>
                      <div
                        key={`c-${boxPop.critTick}`}
                        className={`formula-val ${sizeCls(critStr)} ${
                          boxPop.critTick > 0 ? (boxPop.critHeavy ? 'pop-mul' : 'pop-add') : ''
                        }`}
                        style={{ color: '#fbbf24' }}
                      >
                        {critStr}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Active Poker Synergy */}
          <div className={`synergy-bar hud-synergy ${synergyLit ? 'synergy-lit' : ''}`}>
            <div className="synergy-head-row">
              <span className="synergy-badge">
                {activeVenue === 'mahjong' ? '役' : '♠'} {synergy.name} (×{synergy.multiplier})
              </span>
              <span className="synergy-guide-hint">速查</span>
            </div>
            <div style={{ fontSize: 11.5, color: '#cbd5e1', marginTop: 4 }}>{synergy.desc}</div>
            <div className="synergy-hover-guide">
              <div className="synergy-guide-title">
                {activeVenue === 'mahjong' ? '东方雀神馆 · 役种倍率表' : '街头扑克局 · 牌型倍率表'}
              </div>
              <div className="synergy-guide-sub">出拳结算最终乘区（从高到低取最高 1 档）</div>
              {activeVenue === 'mahjong' && (
                <div className="synergy-meld-rule-box">
                  <div className="synergy-meld-rule-title">面子规则（横行 / 竖列 3 格）</div>
                  <div>1. 同门顺子：同种类万/条/筒且点数连续（如 四五六万）</div>
                  <div>2. 三色同刻：点数相同的万+条+筒（如 五万/五条/五筒）</div>
                  <div className="synergy-meld-rule-note">字牌不计入面子，赖子格可补缺任意数牌</div>
                </div>
              )}
              <div className="synergy-guide-list">
                {(activeVenue === 'mahjong' ? MAHJONG_SYNERGY_TIERS : POKER_SYNERGY_TIERS).map((tier) => {
                  const isActive = synergy.name === tier.name;
                  return (
                    <div
                      key={tier.name}
                      className={`synergy-guide-row ${isActive ? 'active' : ''}`}
                    >
                      <div className="synergy-guide-row-main">
                        <span className="synergy-guide-name">
                          {tier.name}
                          {isActive && <span className="synergy-guide-active-pill">当前</span>}
                        </span>
                        <span className="synergy-guide-mult">×{tier.multiplier.toFixed(1)}</span>
                      </div>
                      <div className="synergy-guide-cond">{tier.condition}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Roguelike Punch Counter & Big Punch Action */}
          <div className="hud-card hud-action-card">
            <div className={`punch-counter-bar hud-punch-counter ${save.punchesLeft <= 1 ? 'danger' : ''}`}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>
                {save.runFailed
                  ? '本轮已失败'
                  : `本关剩余：${save.punchesLeft} / ${maxPunches} 拳`}
              </div>
              <div className="punch-pips">
                {Array.from({ length: maxPunches }).map((_, i) => (
                  <span key={i} className={`punch-pip ${i >= save.punchesLeft ? 'used' : ''}`}>
                    <PixelIcon name="fist" size={14} />
                  </span>
                ))}
              </div>
            </div>

            <div className="fight-controls" style={{ marginTop: 10 }}>
              {save.runFailed || runCleared ? (
                <button
                  className="fight-btn"
                  style={{ marginTop: 0, background: 'linear-gradient(135deg, #7c3aed, #db2777)' }}
                  onClick={startNewRoguelikeRun}
                >
                  <PixelIcon name="bolt" size={16} />{' '}
                  {runCleared ? '本关已制霸 · 开启新一轮挑战' : '带着强化天赋 · 开启新一轮！'}
                </button>
              ) : (
                <button
                  className={`fight-btn ${onboardingStep === 3 ? 'guide-pulse' : ''}`}
                  style={{ marginTop: 0 }}
                  onClick={triggerOnePunch}
                  disabled={
                    isPunching ||
                    bossBrokenThisRun ||
                    Boolean(stageUpEvent) ||
                    Boolean(stickerPickChoices) ||
                    Boolean(pendingSticker) ||
                    save.punchesLeft <= 0
                  }
                >
                  {bossBrokenThisRun || stageUpEvent ? (
                    <>
                      <PixelIcon name="crown" size={16} /> 护盾已破 · 确认进阶
                    </>
                  ) : isPunching ? (
                    <>
                      <PixelIcon name="bolt" size={16} /> 逐格蓄力中...
                    </>
                  ) : (
                    <>
                      <PixelIcon name="fist" size={17} /> 蓄力出拳！
                    </>
                  )}
                </button>
              )}
              <button
                className={`speed-btn ${speedMult === 4 ? 'speed-4x' : speedMult === 2 ? 'speed-2x' : ''}`}
                onClick={cycleSpeedMult}
                title="切换结算与拆包倍速 (1× / 2× / 4×)"
              >
                {speedMult}×
              </button>
            </div>
          </div>
        </aside>

        {/* Center Main Stage: First-Person Buckshot-Style Boss Across Perspective Poker Table */}
        <main className={`battle-stage first-person-room ${arenaShakeTier > 0 ? `shake-t${arenaShakeTier}` : ''}`}>
          {/* 5-Tier Escalating Pixel Impact FX Layer (ZERO goofy emoji!) */}
          <ImpactFX event={impactEvent} />
          <canvas ref={packCanvasRef} className="pack-burst-canvas" />
          {lootPillText && <div className="pack-loot-pill">{lootPillText}</div>}

          <div className="floating-layer">
            {floatingTexts.map((f) => (
              <div
                key={f.id}
                className={`floating-dmg ${f.isCrit ? 'crit' : ''} ${f.isMythic ? 'mythic' : ''}`}
                style={{ left: `${f.x}%`, top: `${f.y}%` }}
              >
                {f.text}
              </div>
            ))}
          </div>

          {/* Stage Clear / Next Boss Promotion Overlay (Arcade Casino Report Card!) */}
          {stageUpEvent && (
            <div className="stage-up-overlay">
              <div className="stage-up-card">
                <div className="stage-up-stamp">
                  <PixelIcon name="crown" size={18} />
                  <span>
                    {stageUpEvent.isAllClear
                      ? activeVenue === 'mahjong'
                        ? 'ALL CLEAR · 第二关制霸'
                        : 'ALL CLEAR · 第一关制霸'
                      : 'STAGE CLEAR · 封印击碎'}
                  </span>
                  <PixelIcon name="crown" size={18} />
                </div>

                <div className="stage-up-cleared-line">
                  已轰飞 <strong>【{stageUpEvent.clearedName}】</strong>
                </div>
                {stageUpEvent.bonusText && (
                  <div className="stage-up-bonus-pill">{stageUpEvent.bonusText}</div>
                )}

                {stageUpEvent.isAllClear ? (
                  <>
                    <div className="all-clear-summary-box highlight-report">
                      <div className="highlight-report-grid">
                        <div className="highlight-stat-cell best">
                          <span className="highlight-stat-label">本局最高一拳</span>
                          <strong className="highlight-stat-val">{formatNumber(save.runBestDamage)}</strong>
                        </div>
                        <div className="highlight-stat-cell">
                          <span className="highlight-stat-label">总出拳数</span>
                          <strong className="highlight-stat-val">{save.runPunchCount ?? 1} 拳</strong>
                        </div>
                        <div className="highlight-stat-cell">
                          <span className="highlight-stat-label">MVP 王牌卡</span>
                          <strong
                            className="highlight-stat-val"
                            style={{
                              color: mvpCardDef ? RARITY_META[mvpCardDef.rarity].color : '#f8fafc',
                            }}
                          >
                            {mvpCardDef ? mvpCardDef.name : '—'}
                          </strong>
                        </div>
                        <div className="highlight-stat-cell">
                          <span className="highlight-stat-label">本馆图鉴收集</span>
                          <strong className="highlight-stat-val">
                            {venueUnlockedDex.length} / {venueCards.length}
                          </strong>
                        </div>
                      </div>
                      {stageUpEvent.autoOpenSummary && (
                        <div className="all-clear-auto-open-note">
                          {stageUpEvent.autoOpenSummary}
                        </div>
                      )}
                      <div className="all-clear-next-hint">
                        {activeVenue === 'mahjong' ? (
                          <>
                            下一场馆：<strong>第三关 · 霓虹骰盅坊（筹备中）</strong>
                          </>
                        ) : (
                          <>
                            已解锁下一场馆：<strong>第二关 · 东方雀神馆</strong>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="all-clear-actions">
                      {activeVenue === 'poker' && (
                        <button
                          className="fight-btn stage-up-go-btn next-venue-go-btn"
                          onClick={() => {
                            setStageUpEvent(null);
                            switchToVenue('mahjong', false);
                          }}
                        >
                          前往第二大关 · 东方雀神馆
                        </button>
                      )}
                      <button
                        className="fight-btn stage-up-go-btn"
                        onClick={startNewRoguelikeRun}
                      >
                        开启新一轮挑战（继承卡尘/天赋/图鉴）
                      </button>
                      <button
                        className="sticker-skip-btn"
                        style={{ width: '100%' }}
                        onClick={() => {
                          setStageUpEvent(null);
                          transitionToScreen('hub', '暴打发牌员', 'BEAT THE DEALER');
                        }}
                      >
                        返回主页
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="stage-up-next-card">
                      <div className="stage-up-boss-preview">
                        <PixelBoss
                          stageIdx={stageUpEvent.nextStageIdx}
                          isHit={false}
                          isBroken={false}
                          venue={activeVenue}
                        />
                      </div>
                      <div className="stage-up-next-info">
                        <div className="stage-up-next-tag">NEXT DEALER · 下一位发牌员</div>
                        <div className="stage-up-next-name">{stageUpEvent.nextName}</div>
                        <div className="stage-up-next-goal">
                          护盾目标{' '}
                          <strong
                            style={
                              selectedNextWagerId && WAGER_MAP[selectedNextWagerId].hpMult > 1
                                ? { color: '#fb7185' }
                                : undefined
                            }
                          >
                            {formatNumber(
                              Math.floor(
                                stageUpEvent.nextGoal *
                                  (selectedNextWagerId ? WAGER_MAP[selectedNextWagerId].hpMult : 1)
                              )
                            )}
                          </strong>
                          {selectedNextWagerId && WAGER_MAP[selectedNextWagerId].hpMult > 1 && (
                            <span className="wager-goal-mult-tag">
                              ×{WAGER_MAP[selectedNextWagerId].hpMult}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {stageUpEvent.wagerChoices.length > 0 && (
                      <div className="wager-pick-section">
                        <div className="wager-pick-head">
                          <span>发牌员对赌协议</span>
                          <span className="wager-pick-sub">自选签下高风险赌约，破盾赢取额外赏金</span>
                        </div>
                        <div className="wager-pick-grid">
                          <button
                            type="button"
                            className={`wager-option-card safe ${selectedNextWagerId === null ? 'selected' : ''}`}
                            onClick={() => setSelectedNextWagerId(null)}
                          >
                            <div className="wager-opt-name">普通开打</div>
                            <div className="wager-opt-cond">无额外限制，稳健推进</div>
                            <div className="wager-opt-reward muted">常规掉落</div>
                          </button>

                          {stageUpEvent.wagerChoices.map((wid) => {
                            const w = WAGER_MAP[wid];
                            const isPicked = selectedNextWagerId === wid;
                            return (
                              <button
                                type="button"
                                key={wid}
                                className={`wager-option-card ${isPicked ? 'selected' : ''}`}
                                style={{ '--wager-color': w.accentColor } as React.CSSProperties}
                                onClick={() => setSelectedNextWagerId(wid)}
                              >
                                <div className="wager-opt-name" style={{ color: w.accentColor }}>
                                  {w.name}
                                </div>
                                <div className="wager-opt-cond">{w.conditionText}</div>
                                <div className="wager-opt-reward">
                                  胜奖：{formatWagerRewardText(w, stageUpEvent.nextStageIdx)}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <button
                      className="fight-btn stage-up-go-btn"
                      onClick={() => {
                        const clearedStageIdx = save.bossStageIdx;
                        const chosenWager = selectedNextWagerId ? WAGER_MAP[selectedNextWagerId] : null;
                        setStageUpEvent(null);
                        setSelectedNextWagerId(null);
                        setSave((prev) => {
                          const nextIdx = Math.min(BOSS_STAGES.length - 1, prev.bossStageIdx + 1);
                          const baseP = 3 + (prev.talents.extra_punches ?? 0);
                          const curVenue: VenueKey = prev.activeVenue === 'mahjong' ? 'mahjong' : 'poker';
                          const cleanedBoard = stripCommunityCardsFromBoard(prev.board, prev.communitySlots);
                          const nextCommCards =
                            curVenue === 'poker'
                              ? rollStage1CommunityCards(
                                  nextIdx,
                                  (prev.talents.lucky_pull ?? 0) + dexBonus.extraLuckyLv
                                )
                              : [];
                          return {
                            ...prev,
                            board: cleanedBoard,
                            communityCards: nextCommCards,
                            communitySlots: [null, null],
                            communityRevealed: [false, false],
                            bossStageIdx: nextIdx,
                            maxStageIdxReached: Math.max(prev.maxStageIdxReached ?? 0, nextIdx),
                            activeWagerId: chosenWager ? chosenWager.id : null,
                            punchesLeft: chosenWager?.maxPunchesOverride ?? baseP,
                          };
                        });
                        setSelectedCommunityIdx(null);
                        commFlipTimersRef.current.forEach((id) => window.clearTimeout(id));
                        commFlipTimersRef.current = [];
                        setCommFlipAnim({});
                        setBossBrokenThisRun(false);
                        setLastPunchDamage(0);
                        setBossEnterTick((t) => t + 1);
                        if (STICKER_REWARD_STAGES.has(clearedStageIdx)) {
                          setDrawerOpen(false);
                          setStickerPickChoices(rollStickerChoices(3, activeVenue));
                        }
                      }}
                    >
                      <PixelIcon name="flame" size={16} />{' '}
                      {selectedNextWagerId
                        ? `签下【${WAGER_MAP[selectedNextWagerId].name}】· 迎战下一位`
                        : STICKER_REWARD_STAGES.has(save.bossStageIdx)
                          ? '迎战下一位发牌员 · 领取牌桌贴纸'
                          : '迎战下一位发牌员（出拳回满）'}
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Roguelike Defeat Overlay */}
          {defeatEvent && (
            <div className="defeat-overlay">
              <div className="defeat-title">拳数耗尽 · 被发牌员踢出牌桌！</div>
              <div className="defeat-stats">
                <div>
                  止步于：<strong>第 {defeatEvent.stageNum} 关 · {defeatEvent.bossName}</strong>
                </div>
                <div>
                  本轮最高一拳：<strong>{formatNumber(defeatEvent.runBest)}</strong>
                </div>
                <div style={{ color: '#fb7185' }}>
                  失败结算：<strong>卡尘与本轮未拆卡包已重置清零</strong>
                </div>
                <div style={{ fontSize: 11.5, color: '#fde68a', marginTop: 4 }}>
                  已升级的全局天赋树与图鉴解锁进度永久保留！
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
                <button
                  className="pack-btn primary"
                  style={{ padding: '9px 20px', fontSize: 13 }}
                  onClick={startNewRoguelikeRun}
                >
                  带着天赋 · 立刻开启新一轮挑战
                </button>
              </div>
            </div>
          )}

          {/* Progressive Shadow-Pixel Spectator Crowd (scales with stage + reacts to punches & shield breaks!) */}
          <SpectatorCrowd
            stageIdx={save.bossStageIdx}
            isPunching={isPunching}
            bossBroken={bossBrokenThisRun}
            impactEvent={impactEvent}
          />

          {/* Opponent Standing Across the Table */}
          <section className="dealer-across">
            <div className="dealer-hud-plate">
              <div className="dealer-name-line">
                <span className="boss-name">{currentBoss.name}</span>
                <span className="boss-title">{currentBoss.title}</span>
              </div>
              <div className="dealer-hp-wrap">
                <div className="hp-bar-track dealer-hp-track">
                  <div className="hp-bar-fill" style={{ width: `${hpPct}%` }} />
                </div>
                <div className="hp-bar-labels" style={{ marginTop: 3 }}>
                  <span>上拳：{formatNumber(lastPunchDamage)}</span>
                  <span>
                    护盾：{formatNumber(bossGoal)} ({hpPct.toFixed(1)}%)
                  </span>
                </div>
              </div>
              {activeWager && (
                <div
                  className="active-wager-pill"
                  style={{ borderColor: activeWager.accentColor }}
                >
                  <strong style={{ color: activeWager.accentColor }}>
                    对赌 · {activeWager.name}
                  </strong>
                  <span>{activeWager.conditionText}</span>
                  <span className="active-wager-prize">
                    胜奖 {formatWagerRewardText(activeWager, save.bossStageIdx)}
                  </span>
                </div>
              )}
            </div>

            <div className="dealer-center-stage">
              <div key={bossEnterTick} className={bossEnterTick > 0 ? 'boss-enter' : ''}>
                <PixelBoss
                  stageIdx={save.bossStageIdx}
                  isHit={arenaShakeTier > 0}
                  isBroken={bossBrokenThisRun}
                  venue={activeVenue}
                />
              </div>
              <div className="dealer-speech-bubble">
                {bossSpeechLine}
              </div>
            </div>
          </section>

          {/* 3D Perspective Pixel Gambling Table (Flatter Buckshot-style depth!) */}
          <section className="table-perspective-wrap">
            <div className={`poker-table-surface ${mythicFxList.length > 0 ? 'table-mythic-pulse' : ''}`}>
              <div className="table-felt-inlay" />
              <div className="table-watermark">
                {activeVenue === 'mahjong' ? '中 發 白' : '♠ ♥ ♦ ♣'}
              </div>

              {/* Far Side of Table: Dealer's Zone (Chips, Felt Emblem, Pack Stack) */}
              <div className="table-dealer-zone">
                <div className="table-prop-chips" title="庄家筹码堆">
                  <span className="chip-stack chip-red" />
                  <span className="chip-stack chip-blue" />
                  <span className="chip-stack chip-gold" />
                </div>

                <div className="table-felt-emblem">
                  <div className="table-emblem-main">
                    {activeVenue === 'mahjong' ? 'ORIENTAL MAHJONG HALL' : 'STREET POKER TABLE'}
                  </div>
                  <div className="table-emblem-sub">
                    {activeVenue === 'mahjong'
                      ? '东方雀神馆 · 横竖成排胡牌赌局'
                      : '♠ 街头扑克局 · 一拳破盾赌局 ♠'}
                  </div>
                </div>

                <div className="table-prop-spacer" aria-hidden="true" />
              </div>

              <div className="table-midline" />

              {/* Stage 1 Exclusive: Vertical 2-Card Community Hole Cards Column on Right Felt (zero table distortion!) */}
              {activeVenue === 'poker' && communityCards.length > 0 && (
                <div className="table-community-rail">
                  <div className="table-community-rail-label">本关底牌</div>
                  {communityCards.map((cid, cIdx) => {
                    const cDef = CARD_MAP[cid];
                    if (!cDef) return null;
                    const placedSlot = communitySlots[cIdx];
                    const isPlaced = typeof placedSlot === 'number';
                    const isRevealed = Boolean(communityRevealed[cIdx]) || isPlaced;
                    const anim = commFlipAnim[cIdx];
                    const isUpgrading = !isRevealed && anim?.phase === 'upgrading';
                    const isFaceDown = !isRevealed;
                    const tierRarity = RARITY_LIST[anim?.tierIdx ?? 0] ?? 'common';
                    const tierColor = RARITY_META[tierRarity].color;
                    const isSel = selectedCommunityIdx === cIdx;
                    const isDraggingThis = Boolean(
                      cardDrag?.active && cardDrag.fromCommunityIdx === cIdx
                    );

                    return (
                      <div
                        key={`rail-${cid}-${cIdx}`}
                        className={`comm-rail-slot ${isFaceDown ? 'facedown' : ''} ${
                          isUpgrading ? `upgrading tier-${tierRarity}` : ''
                        } ${!isFaceDown && !isPlaced && !isDraggingThis ? 'revealed' : ''} ${
                          isPlaced ? 'deployed' : ''
                        } ${isSel ? 'selected' : ''}`}
                        style={
                          isUpgrading
                            ? ({ '--tier-glow': tierColor } as React.CSSProperties)
                            : undefined
                        }
                        onPointerDown={(e) => {
                          if (isRevealed && !isPlaced) beginPhysicalCardDrag(e, cid, null, cIdx);
                        }}
                        onClick={() => {
                          if (suppressDragClickRef.current || isPunching) return;
                          if (!isRevealed) {
                            revealCommunityCard(cIdx);
                            return;
                          }
                          if (isPlaced && placedSlot !== null) {
                            removeCardFromSlot(placedSlot);
                            return;
                          }
                          setSelectedCardId(null);
                          setSelectedCommunityIdx((prev) => (prev === cIdx ? null : cIdx));
                        }}
                        onMouseEnter={(e) => {
                          if (isRevealed && !cardDrag?.active) {
                            const rect = e.currentTarget.getBoundingClientRect();
                            setHoveredCard({
                              cardId: cid,
                              x: rect.left - 275,
                              y: rect.top,
                            });
                          }
                        }}
                        onMouseLeave={() => setHoveredCard(null)}
                      >
                        {isPlaced ? (
                          <span className="comm-deployed-label">#{placedSlot! + 1}</span>
                        ) : (
                          <div
                            className={`comm-flip-inner ${isRevealed ? 'is-flipped' : ''} ${
                              isUpgrading ? 'is-upgrading' : ''
                            }`}
                          >
                            <div
                              className={`comm-flip-face comm-flip-back ${isUpgrading ? 'upgrading-pulse' : ''}`}
                              style={
                                isUpgrading
                                  ? {
                                      boxShadow: `0 0 18px ${tierColor}, inset 0 0 10px ${tierColor}`,
                                      borderColor: tierColor,
                                    }
                                  : undefined
                              }
                            >
                              <CardBack styleId={cardBack} />
                              {!isUpgrading && <span className="comm-tap-hint">翻开</span>}
                            </div>
                            <div
                              className={`comm-flip-face comm-flip-front pixel-card-frame ${
                                cDef.rarity === 'mythic'
                                  ? 'mythic-glow'
                                  : cDef.rarity === 'legendary'
                                    ? 'legendary-shimmer'
                                    : ''
                              }`}
                              style={
                                !isDraggingThis
                                  ? {
                                      backgroundImage: getCardFrameUrl(cDef),
                                      borderColor: 'transparent',
                                    }
                                  : { opacity: 0.25 }
                              }
                            >
                              {!isDraggingThis && (
                                <>
                                  <PokerCardFace def={cDef} size="md" />
                                  <span className="comm-temp-pill">临</span>
                                </>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Near Side of Table: Player's Compact 3x3 Board right in front of you */}
              <div className="table-player-zone">
                <div className="table-top-label">
                  <span>我的棋盘</span>
                </div>

                <div className="board-wrap player-board-wrap">
              {activeSlot !== null && linkedSlots.length > 0 && (
                <svg className="board-laser-svg">
                  {linkedSlots.map((targetIdx) => {
                    const from = getSlotCenterPct(activeSlot);
                    const to = getSlotCenterPct(targetIdx);
                    return (
                      <line
                        key={`${activeSlot}-${targetIdx}`}
                        x1={from.x}
                        y1={from.y}
                        x2={to.x}
                        y2={to.y}
                        className="laser-line"
                      />
                    );
                  })}
                </svg>
              )}

              <div className="board-grid">
              {save.board.map((cid, idx) => {
                const isUnlocked = unlockedSlots.has(idx);
                if (!isUnlocked) {
                  return (
                    <div key={idx} className="board-slot locked" title="可在天赋树中解锁此格">
                      <Lock size={20} />
                    </div>
                  );
                }

                const def = cid ? CARD_MAP[cid] : null;
                const own = cid ? save.owned[cid] : null;
                const rar = def ? RARITY_META[def.rarity] : null;
                const isActive = activeSlot === idx;
                const isLinked = linkedSlots.includes(idx);
                const isMaskMimicking = mythicFxList.some(
                  (fx) =>
                    fx.slotIndex === idx &&
                    (Boolean(fx.mimicGoldId) ||
                      fx.cardId === 'crazy_joker' ||
                      fx.mirrorCardId === 'crazy_joker')
                );
                const isCatTriggering = mythicFxList.some(
                  (fx) => fx.slotIndex === idx && fx.cardId === 'lucky_cat'
                );
                const mirrorFx = mythicFxList.find(
                  (fx) => fx.slotIndex === idx && fx.cardId === 'quantum_mirror' && Boolean(fx.mirrorCardId)
                );
                const morphedMascotId = morphedMascots[idx];
                const effectiveMirrorId = mirrorFx?.mirrorCardId ?? morphedMascotId;
                const displayDef =
                  effectiveMirrorId && CARD_MAP[effectiveMirrorId]
                    ? CARD_MAP[effectiveMirrorId]
                    : def;
                const isQuantumMorphed = Boolean(effectiveMirrorId && displayDef);

                const isPickedUp = Boolean(cardDrag?.active && cardDrag.fromSlot === idx);
                const slotStickerId = save.boardStickers[idx];
                const slotStickerDef = slotStickerId ? STICKER_MAP[slotStickerId] : null;
                const isWagerDisabled = wagerBoardInfo.disabledSlots.has(idx);
                const isStickerMuted = activeWager?.rule === 'disable_stickers';
                const isMeldLit = Boolean(mjMeldInfo?.meldSlots.has(idx));
                const isCommunityOnSlot = communitySlotSet.has(idx);

                return (
                  <div
                    key={idx}
                    data-drop-slot={idx}
                    className={`board-slot unlocked ${displayDef && !isPickedUp ? 'filled pixel-card-frame' : ''} ${
                      !isPickedUp && displayDef?.rarity === 'mythic'
                        ? 'mythic-glow'
                        : !isPickedUp && displayDef?.rarity === 'legendary'
                          ? 'legendary-shimmer'
                          : ''
                    } ${isActive ? 'active-step' : ''} ${isLinked ? 'linked-step' : ''} ${
                      isMaskMimicking ? 'mask-mimicking' : ''
                    } ${isCatTriggering ? 'cat-triggering' : ''} ${isQuantumMorphed ? 'quantum-morphed' : ''} ${
                      isPickedUp ? 'drag-picked-origin' : ''
                    } ${
                      cardDrag?.active && cardDrag.hoverSlot === idx ? 'drag-hover-target' : ''
                    } ${slotStickerDef && !isStickerMuted ? `has-sticker sticker-${slotStickerDef.id}` : ''} ${
                      pendingSticker ? 'sticker-placeable' : ''
                    } ${isWagerDisabled ? 'wager-disabled-slot' : ''} ${isMeldLit ? 'mj-meld-lit' : ''}`}
                    style={
                      {
                        ...(displayDef && rar && !isPickedUp
                          ? {
                              backgroundImage: getCardFrameUrl(displayDef),
                              borderColor: 'transparent',
                            }
                          : undefined),
                        ...(slotStickerDef ? { '--sticker-color': slotStickerDef.color } : undefined),
                      } as React.CSSProperties
                    }
                    onPointerDown={(e) => {
                      if (cid) beginPhysicalCardDrag(e, cid, idx);
                    }}
                    onClick={() => handleSlotClick(idx)}
                    onMouseEnter={(e) => {
                      if ((cid || slotStickerId) && !cardDrag?.active) {
                        const rect = e.currentTarget.getBoundingClientRect();
                        setHoveredCard({
                          cardId: cid ?? undefined,
                          stickerId: slotStickerId ?? undefined,
                          slotIdx: idx,
                          x: rect.right,
                          y: rect.top,
                        });
                      }
                    }}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    {activeBadge && activeBadge.slot === idx && (
                      <div className="step-pop-badge">{activeBadge.text}</div>
                    )}
                    {mythicFxList
                      .filter((fx) => fx.slotIndex === idx)
                      .map((fx) => (
                        <MythicTriggerFX key={fx.id} event={fx} fast={speedMult >= 2} />
                      ))}

                    {displayDef && (own || isCommunityOnSlot) && rar && !isPickedUp ? (
                      <>
                        <PokerCardFace def={displayDef} size="md" />
                        {isCommunityOnSlot && <span className="board-temp-badge" title="本关临时公共底牌（过关回收）">临</span>}
                        {isWagerDisabled && <span className="wager-ban-badge">禁</span>}
                        {slotStickerDef && (
                          <span
                            className={`slot-sticker-tag ${isStickerMuted ? 'muted' : ''}`}
                            style={{
                              borderColor: isStickerMuted ? '#64748b' : slotStickerDef.color,
                              color: isStickerMuted ? '#64748b' : slotStickerDef.color,
                            }}
                          >
                            {slotStickerDef.badge}
                          </span>
                        )}
                      </>
                    ) : slotStickerDef ? (
                      <div
                        className={`empty-sticker-emblem ${isStickerMuted ? 'muted' : ''}`}
                        style={{ color: isStickerMuted ? '#64748b' : slotStickerDef.color }}
                      >
                        <span className="empty-sticker-name">{slotStickerDef.name}</span>
                        <span className="empty-sticker-num">#{idx + 1}</span>
                      </div>
                    ) : (
                      <span className="empty-card-outline">
                        {isWagerDisabled ? '禁用' : `#${idx + 1}`}
                      </span>
                    )}
                  </div>
                );
              })}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Right-Edge Collapsible Drawer Dock (Packs / Deck+Board / Talents) */}
      {drawerOpen && (
        <div className="side-drawer-backdrop" onClick={() => setDrawerOpen(false)} />
      )}

      <aside className={`side-drawer ${drawerOpen ? 'open' : ''}`}>
        {/* Floating Vertical Handle Tabs pinned to right edge */}
        <div className="right-edge-dock">
          <button
            key={`dock-packs-${packTabPulse}`}
            className={`edge-tab ${drawerOpen && activeTab === 'packs' ? 'active' : ''} ${packTabPulse > 0 ? 'pack-pulse' : ''} ${onboardingStep === 1 ? 'guide-pulse' : ''}`}
            onClick={() => toggleDrawerTab('packs')}
            title="狂撕卡包"
          >
            <Gift size={18} />
            <span className="edge-tab-label">卡包</span>
            {totalPacks > 0 && <span className="edge-badge">{totalPacks}</span>}
          </button>

          <button
            className={`edge-tab ${drawerOpen && activeTab === 'collection' ? 'active' : ''} ${onboardingStep === 2 ? 'guide-pulse' : ''}`}
            onClick={() => toggleDrawerTab('collection')}
            title="阵容与卡库"
          >
            <Layers size={18} />
            <span className="edge-tab-label">阵容</span>
            <span className="edge-badge subtle">{Object.keys(save.owned).length}</span>
          </button>

          <button
            className={`edge-tab ${drawerOpen && activeTab === 'talents' ? 'active' : ''} ${affordableTalentCount > 0 ? 'talent-ready' : ''}`}
            onClick={() => toggleDrawerTab('talents')}
            title="全局天赋树"
          >
            <Zap size={18} />
            <span className="edge-tab-label">天赋</span>
            {affordableTalentCount > 0 && <span className="edge-badge gold">{affordableTalentCount}</span>}
          </button>
        </div>

        {/* Drawer Body */}
        <div className="side-drawer-body">
          <div className="side-drawer-header">
            <div className="tabs" style={{ flex: 1, marginBottom: 0 }}>
              <button
                key={`packs-tab-${packTabPulse}`}
                className={`tab-btn ${activeTab === 'packs' ? 'active' : ''} ${packTabPulse > 0 ? 'pack-pulse' : ''}`}
                onClick={() => setActiveTab('packs')}
              >
                <Gift size={14} style={{ verticalAlign: -2, marginRight: 4 }} />
                卡包 ({totalPacks})
              </button>
              <button
                className={`tab-btn ${activeTab === 'collection' ? 'active' : ''}`}
                onClick={() => setActiveTab('collection')}
              >
                <Layers size={14} style={{ verticalAlign: -2, marginRight: 4 }} />
                阵容/卡库
              </button>
              <button
                className={`tab-btn ${activeTab === 'talents' ? 'active' : ''}`}
                onClick={() => setActiveTab('talents')}
              >
                <Zap size={14} style={{ verticalAlign: -2, marginRight: 4 }} />
                天赋
              </button>
            </div>
            <button
              className="drawer-close-btn"
              onClick={() => setDrawerOpen(false)}
              title="收起右侧栏 (ESC)"
            >
              <ChevronRight size={16} />
              收起
            </button>
          </div>

          <div className="side-drawer-scroll">

          {activeTab === 'packs' && (
            <div>
              <div className="pack-grid">
                <div className="pack-card">
                  <div className="pack-icon-hero">
                    <PixelIcon name="pack_basic" size={34} />
                  </div>
                  <strong style={{ fontSize: 13 }}>街头纸包</strong>
                  <div style={{ fontSize: 12, color: '#94a3b8' }}>拥有：{save.packs.basic}</div>
                  <button
                    className="pack-btn primary"
                    disabled={isRevealing || save.packs.basic <= 0}
                    onClick={() => openPacks('basic', 1)}
                  >
                    开包
                  </button>
                  <button
                    className="pack-btn"
                    disabled={isRevealing || !canBulkBasic || save.packs.basic <= 0}
                    onClick={() => canBulkBasic && openPacks('basic', save.packs.basic, true)}
                    title={canBulkBasic ? '一键开启所有街头纸包' : '历史到达第 4 关永久解锁纸包一键开包'}
                  >
                    {canBulkBasic ? `一键开包 (${save.packs.basic})` : '🔒 第4关解锁'}
                  </button>
                </div>

                <div className="pack-card gold">
                  <div className="pack-icon-hero">
                    <PixelIcon name="pack_gold" size={34} />
                  </div>
                  <strong style={{ fontSize: 13, color: '#fde68a' }}>镀金卡包</strong>
                  <div style={{ fontSize: 12, color: '#cbd5e1' }}>拥有：{save.packs.gold}</div>
                  <button
                    className="pack-btn primary"
                    disabled={isRevealing || save.packs.gold <= 0}
                    onClick={() => openPacks('gold', 1)}
                  >
                    开包
                  </button>
                  <button
                    className="pack-btn"
                    disabled={isRevealing || !canBulkGold || save.packs.gold <= 0}
                    onClick={() => canBulkGold && openPacks('gold', save.packs.gold, true)}
                    title={canBulkGold ? '一键开启所有镀金卡包' : '历史到达第 7 关永久解锁金包一键开包'}
                  >
                    {canBulkGold ? `一键开包 (${save.packs.gold})` : '🔒 第7关解锁'}
                  </button>
                </div>

                <div className="pack-card mythic">
                  <div className="pack-icon-hero">
                    <PixelIcon name="pack_mythic" size={34} />
                  </div>
                  <strong style={{ fontSize: 13, color: '#f9a8d4' }}>彩光神包</strong>
                  <div style={{ fontSize: 12, color: '#e2e8f0' }}>拥有：{save.packs.mythic}</div>
                  <button
                    className="pack-btn primary"
                    disabled={isRevealing || save.packs.mythic <= 0}
                    onClick={() => openPacks('mythic', 1)}
                  >
                    开包
                  </button>
                  <button
                    className="pack-btn"
                    disabled={isRevealing || !canBulkMythic || save.packs.mythic <= 0}
                    onClick={() => canBulkMythic && openPacks('mythic', save.packs.mythic, true)}
                    title={canBulkMythic ? '一键开启所有彩光神包' : '历史到达第 8 关永久解锁彩包一键开包'}
                  >
                    {canBulkMythic ? `一键开包 (${save.packs.mythic})` : '🔒 第8关解锁'}
                  </button>
                </div>
              </div>

              <div className="auto-dust-row">
                <span>抽到已拥有的重复卡会自动全额分解为卡尘</span>
              </div>

              {revealCards ? (
                <>
                  <div className="reveal-stage">
                    <div className="reveal-stage-header">
                      <span>
                        {isRevealing ? '点击任意卡背逐张翻开！' : '开包完成！'}
                      </span>
                    </div>

                  <div className="reveal-cards-row">
                    {revealCards.map((rc, idx) => {
                      const def = CARD_MAP[rc.result.cardId];
                      const curRarKey = RARITY_LIST[rc.currentTierIdx];
                      const curRar = RARITY_META[curRarKey];
                      const finalRar = RARITY_META[rc.result.rarity];
                      const isFlipped = rc.phase === 'flipped';
                      const isFacedown = rc.phase === 'facedown';
                      const hiddenTier = RARITY_LIST.indexOf(rc.result.rarity);
                      const teaseClass = isFacedown && hiddenTier >= 3 ? 'mystery-tease' : '';

                      return (
                        <div
                          key={idx}
                          className={`flip-card ${isFlipped ? 'flipped' : ''} ${isFacedown ? 'clickable' : ''}`}
                          onClick={() => isFacedown && revealSingleCard(idx)}
                        >
                          <div className="flip-card-inner">
                            {/* Back of card: Crisp Pixel CardBack + glowing rarity upgrade border! */}
                            <div
                              key={rc.upgradeTick}
                              className={`flip-face flip-back pure-pixel-back ${rc.phase === 'upgrading' ? 'upgrading' : ''} ${rc.currentTierIdx >= 4 ? 'high-tier' : ''} ${rc.currentTierIdx >= 5 ? 'mythic-back' : ''} ${teaseClass}`}
                              style={{
                                borderColor: rc.currentTierIdx > 0 && rc.currentTierIdx < 5 ? curRar.color : undefined,
                                color: curRar.color,
                                boxShadow:
                                  rc.currentTierIdx > 0 && rc.currentTierIdx < 5
                                    ? `0 0 ${14 + rc.currentTierIdx * 6}px ${curRar.color}`
                                    : undefined,
                              }}
                            >
                              <CardBack styleId={cardBack} />
                              {rc.phase === 'upgrading' && <div className="upgrade-ring" />}
                              {!isFlipped && rc.currentTierIdx > 0 && (
                                <div className="upgrade-banner" style={{ color: curRar.color }}>
                                  {rc.currentTierIdx >= 5
                                    ? '神话彩卡!'
                                    : rc.currentTierIdx === 4
                                      ? '进阶·金!'
                                      : `进阶·${curRar.label}!`}
                                </div>
                              )}
                            </div>

                            {/* Front of card (pure playing-card face, NO Chinese text!) */}
                            <div
                              className={`flip-face flip-front pixel-card-frame pure-poker-front ${
                                rc.result.rarity === 'mythic' ? 'mythic-glow' : rc.result.rarity === 'legendary' ? 'legendary-shimmer' : ''
                              }`}
                              style={{
                                backgroundImage: getCardFrameUrl(def),
                                borderColor: 'transparent',
                              }}
                              onMouseEnter={(e) => {
                                if (isFlipped) {
                                  const rect = e.currentTarget.getBoundingClientRect();
                                  setHoveredCard({ cardId: def.id, x: rect.left - 275, y: rect.top });
                                }
                              }}
                              onMouseLeave={() => setHoveredCard(null)}
                            >
                              {rc.result.isNew && <span className="card-corner-pill new">NEW</span>}
                              {!rc.result.isNew && rc.result.dustGained > 0 && (
                                <span className="card-corner-pill dust">+{rc.result.dustGained}</span>
                              )}
                              <PokerCardFace def={def} size="lg" />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  </div>

                  <div className="reveal-summary-slot">
                    {pullSummary && <div className="toast-banner">{pullSummary}</div>}
                  </div>
                </>
              ) : (
                <>
                  {!bulkShowcase && pullSummary && (
                    <div className="toast-banner" style={{ marginTop: 10 }}>
                      {pullSummary}
                    </div>
                  )}

                  {!bulkShowcase && lastPulls.length > 0 ? (
                    <div className="pull-results">
                      {lastPulls.map((p, i) => {
                        const def = CARD_MAP[p.cardId];
                        return (
                          <div
                            key={i}
                            className={`pull-item pure-poker-pull pixel-card-frame ${p.rarity === 'mythic' ? 'mythic-glow' : p.rarity === 'legendary' ? 'legendary-shimmer' : ''}`}
                            style={{
                              backgroundImage: getCardFrameUrl(def),
                              borderColor: 'transparent',
                              cursor: 'pointer',
                            }}
                            onMouseEnter={(e) => {
                              const rect = e.currentTarget.getBoundingClientRect();
                              setHoveredCard({ cardId: def.id, x: rect.left - 275, y: rect.top });
                            }}
                            onMouseLeave={() => setHoveredCard(null)}
                          >
                            {p.isNew && <span className="card-corner-pill new">NEW</span>}
                            {!p.isNew && p.dustGained > 0 && (
                              <span className="card-corner-pill dust">+{p.dustGained}</span>
                            )}
                            <PokerCardFace def={def} size="md" />
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div style={{ textAlign: 'center', padding: '42px 12px', color: '#64748b', fontSize: 13 }}>
                      点击上方「开包」体验逐张变色进阶 + 3D 翻牌！<br />
                      重复卡自动升星并附赠卡尘，一拳轰爆发牌员可掉落大量镀金包与彩光神包。
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {activeTab === 'collection' && (
            <div>
              {/* Integrated 3x3 Lineup Editor inside the Drawer */}
              <div className="drawer-lineup-box">
                <div className="drawer-lineup-head">
                  <div>
                    <strong style={{ fontSize: 13 }}>当前 3×3 出战阵容 ({unlockedSlots.size}/9 格)</strong>
                    <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>
                      <span style={{ color: '#7dd3fc', fontWeight: 700 }}>
                        {synergy.name} (×{synergy.multiplier})
                      </span>
                      {' · '}
                      {selectedCommunityIdx !== null && communityCards[selectedCommunityIdx]
                        ? `点上方格子放入临时底牌【${CARD_MAP[communityCards[selectedCommunityIdx]]?.name}】`
                        : selectedCardId
                          ? `点上方格子放入【${CARD_MAP[selectedCardId]?.name}】`
                          : '拖拽换位 / 点已上阵牌下阵'}
                    </div>
                  </div>
                  {(selectedCardId || selectedCommunityIdx !== null) && (
                    <button
                      className="icon-btn"
                      style={{ fontSize: 11, padding: '4px 8px' }}
                      onClick={() => {
                        setSelectedCardId(null);
                        setSelectedCommunityIdx(null);
                      }}
                    >
                      取消选中
                    </button>
                  )}
                </div>

                <div className="mini-board-grid">
                  {save.board.map((cid, idx) => {
                    const isUnlocked = unlockedSlots.has(idx);
                    if (!isUnlocked) {
                      return (
                        <div key={idx} className="mini-slot locked">
                          <Lock size={13} />
                          <span>未解锁</span>
                        </div>
                      );
                    }
                    const def = cid ? CARD_MAP[cid] : null;
                    const rar = def ? RARITY_META[def.rarity] : null;
                    const isPickedUp = Boolean(cardDrag?.active && cardDrag.fromSlot === idx);
                    const miniStickerId = save.boardStickers[idx];
                    const miniStickerDef = miniStickerId ? STICKER_MAP[miniStickerId] : null;
                    const isMiniCommunity = communitySlotSet.has(idx);
                    return (
                      <div
                        key={idx}
                        data-drop-slot={idx}
                        className={`mini-slot unlocked ${def && !isPickedUp ? 'filled pixel-card-frame' : ''} ${
                          selectedCardId || selectedCommunityIdx !== null ? 'targetable' : ''
                        } ${!isPickedUp && def?.rarity === 'mythic' ? 'mythic-glow' : !isPickedUp && def?.rarity === 'legendary' ? 'legendary-shimmer' : ''} ${
                          isPickedUp ? 'drag-picked-origin' : ''
                        } ${
                          cardDrag?.active && cardDrag.hoverSlot === idx ? 'drag-hover-target' : ''
                        } ${miniStickerDef ? `has-sticker sticker-${miniStickerDef.id}` : ''}`}
                        style={
                          {
                            ...(def && rar && !isPickedUp
                              ? {
                                  backgroundImage: getCardFrameUrl(def),
                                  borderColor: 'transparent',
                                }
                              : undefined),
                            ...(miniStickerDef ? { '--sticker-color': miniStickerDef.color } : undefined),
                          } as React.CSSProperties
                        }
                        onPointerDown={(e) => {
                          if (cid) beginPhysicalCardDrag(e, cid, idx);
                        }}
                        onClick={() => {
                          if (suppressDragClickRef.current || isPunching) return;
                          if (pendingSticker) {
                            applyPendingStickerToSlot(idx);
                            return;
                          }
                          if (selectedCommunityIdx !== null) {
                            placeCommunityCardOnSlot(idx, selectedCommunityIdx);
                            setMobileInspect(null);
                          } else if (selectedCardId) {
                            placeCardOnSlot(idx, selectedCardId);
                            setMobileInspect(null);
                          } else if (cid) {
                            if (isMobile) {
                              setMobileInspect({ cardId: cid, slotIdx: idx });
                              return;
                            }
                            removeCardFromSlot(idx);
                          }
                        }}
                        onMouseEnter={(e) => {
                          if ((cid || miniStickerId) && !cardDrag?.active) {
                            const rect = e.currentTarget.getBoundingClientRect();
                            setHoveredCard({
                              cardId: cid ?? undefined,
                              stickerId: miniStickerId ?? undefined,
                              slotIdx: idx,
                              x: rect.left - 280,
                              y: rect.top,
                            });
                          }
                        }}
                        onMouseLeave={() => setHoveredCard(null)}
                      >
                        {def && rar && !isPickedUp ? (
                          <>
                            <PokerCardFace def={def} size="md" />
                            {isMiniCommunity && <span className="board-temp-badge mini">临</span>}
                            {miniStickerDef && (
                              <span
                                className="slot-sticker-tag mini"
                                style={{
                                  borderColor: miniStickerDef.color,
                                  color: miniStickerDef.color,
                                }}
                              >
                                {miniStickerDef.badge}
                              </span>
                            )}
                          </>
                        ) : miniStickerDef ? (
                          <div className="empty-sticker-emblem mini" style={{ color: miniStickerDef.color }}>
                            <span className="empty-sticker-name">{miniStickerDef.name}</span>
                          </div>
                        ) : (
                          <span className="mini-slot-empty">#{idx + 1}</span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {activeVenue === 'poker' && communityCards.length > 0 && (
                  <div className="drawer-community-strip">
                    <div className="drawer-community-head">
                      <span>本关临时底牌（点击翻开后可换上阵）</span>
                    </div>
                    <div className="drawer-community-row">
                      {communityCards.map((cid, cIdx) => {
                        const cDef = CARD_MAP[cid];
                        if (!cDef) return null;
                        const placedSlot = communitySlots[cIdx];
                        const isPlaced = typeof placedSlot === 'number';
                        const isRevealed = Boolean(communityRevealed[cIdx]) || isPlaced;
                        const anim = commFlipAnim[cIdx];
                        const isUpgrading = !isRevealed && anim?.phase === 'upgrading';
                        const tierRarity = RARITY_LIST[anim?.tierIdx ?? 0] ?? 'common';
                        const tierColor = RARITY_META[tierRarity].color;
                        const isSel = selectedCommunityIdx === cIdx;
                        return (
                          <div
                            key={`drawer-comm-${cid}-${cIdx}`}
                            className={`drawer-comm-card ${
                              isRevealed && !isPlaced ? 'filled pixel-card-frame' : ''
                            } ${isPlaced ? 'deployed' : ''} ${!isRevealed ? 'facedown' : ''} ${
                              isSel ? 'selected' : ''
                            } ${
                              isRevealed && !isPlaced && cDef.rarity === 'mythic'
                                ? 'mythic-glow'
                                : isRevealed && !isPlaced && cDef.rarity === 'legendary'
                                  ? 'legendary-shimmer'
                                  : ''
                            }`}
                            style={
                              isRevealed && !isPlaced
                                ? {
                                    backgroundImage: getCardFrameUrl(cDef),
                                    borderColor: 'transparent',
                                  }
                                : isUpgrading
                                  ? {
                                      boxShadow: `0 0 14px ${tierColor}`,
                                      borderColor: tierColor,
                                    }
                                  : undefined
                            }
                            onPointerDown={(e) => {
                              if (isRevealed && !isPlaced) beginPhysicalCardDrag(e, cid, null, cIdx);
                            }}
                            onClick={() => {
                              if (suppressDragClickRef.current || isPunching) return;
                              if (!isRevealed) {
                                revealCommunityCard(cIdx);
                                return;
                              }
                              if (isPlaced && placedSlot !== null) {
                                removeCardFromSlot(placedSlot);
                                return;
                              }
                              setSelectedCardId(null);
                              setSelectedCommunityIdx((prev) => (prev === cIdx ? null : cIdx));
                            }}
                            onMouseEnter={(e) => {
                              if (isRevealed && !cardDrag?.active) {
                                const rect = e.currentTarget.getBoundingClientRect();
                                setHoveredCard({
                                  cardId: cid,
                                  x: rect.left - 280,
                                  y: rect.top,
                                });
                              }
                            }}
                            onMouseLeave={() => setHoveredCard(null)}
                          >
                            {isPlaced ? (
                              <span className="comm-deployed-label">已在 #{placedSlot! + 1}</span>
                            ) : !isRevealed ? (
                              <>
                                <CardBack styleId={cardBack} />
                                {!isUpgrading && <span className="comm-tap-hint">翻开</span>}
                              </>
                            ) : (
                              <>
                                <PokerCardFace def={cDef} size="sm" />
                                <span className="comm-temp-pill">临</span>
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div
                data-drop-binder="true"
                className={`binder-drop-zone ${
                  cardDrag?.active && cardDrag.fromSlot !== null ? 'accepting-return' : ''
                } ${cardDrag?.hoverBinder ? 'drag-binder-drop-active' : ''}`}
              >
                <div className="coll-toolbar">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#e2e8f0' }}>
                      {multiSellMode
                        ? `多选分解：已选 ${multiSellSummary.ids.length} 张 (+${formatNumber(multiSellSummary.dust)}尘)`
                        : `待命牌库 (${standbyCount}) · 已上阵 (${equippedCount})`}
                    </span>
                    <span style={{ fontSize: 11, color: '#94a3b8' }}>
                      {multiSellMode
                        ? '点击下方待命牌勾选 / 取消勾选'
                        : cardDrag?.active && cardDrag.fromSlot !== null
                          ? '松手即可将卡牌退回牌库'
                          : '拖牌上阵 / 从牌阵拖回此处下阵'}
                    </span>
                  </div>
                  <div className="coll-toolbar-actions">
                    {multiSellMode ? (
                      <>
                        <button
                          className={`pack-btn ${multiSellSummary.ids.length > 0 ? 'primary' : ''}`}
                          disabled={multiSellSummary.ids.length === 0}
                          onClick={confirmMultiSell}
                          style={{ fontSize: 11, padding: '6px 10px' }}
                        >
                          确认分解 ({multiSellSummary.ids.length})
                        </button>
                        <button
                          className="pack-btn"
                          onClick={toggleMultiSellMode}
                          style={{ fontSize: 11, padding: '6px 10px' }}
                        >
                          取消
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="pack-btn"
                          disabled={standbyCount === 0 || Object.keys(save.owned).length <= 1}
                          onClick={toggleMultiSellMode}
                          style={{ fontSize: 11, padding: '6px 10px' }}
                          title="开启多选模式，自由挑选多张待命牌一起分解"
                        >
                          多选分解
                        </button>
                        <button
                          className={`pack-btn ${bulkLowRarityInfo.ids.length > 0 ? 'primary' : ''}`}
                          disabled={bulkLowRarityInfo.ids.length === 0}
                          onClick={sellAllLowRarityCards}
                          style={{ fontSize: 11, padding: '6px 10px' }}
                          title="一键卖掉所有未上阵的白/绿/蓝卡换取卡尘（已上阵卡牌受保护）"
                        >
                          一键分解白/绿/蓝 (+{formatNumber(bulkLowRarityInfo.dust)}尘)
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {standbyCount === 0 && (
                  <div className="binder-all-equipped-banner">
                    当前拥有的卡牌已全部上阵！可将牌阵中的卡牌拖回此处下阵
                  </div>
                )}

                <div className="collection-grid poker-binder-grid">
                  {sortedCollection.map((def) => {
                    const own = save.owned[def.id];
                    const isSelected = selectedCardId === def.id;
                    const isMultiPicked = multiSellMode && multiSellSummary.ids.includes(def.id);
                    const sellVal = own ? getCardSellValue(def.id) : 0;
                    const isPickedUp = Boolean(
                      cardDrag?.active && cardDrag.fromSlot === null && cardDrag.cardId === def.id
                    );

                    return (
                      <div key={def.id} className="binder-cell">
                        <div
                          className={`binder-card ${
                            own && !isPickedUp ? 'owned pixel-card-frame' : isPickedUp ? 'drag-picked-origin' : 'unowned'
                          } ${!multiSellMode && isSelected && !isPickedUp ? 'selected' : ''} ${
                            isMultiPicked ? 'multi-sell-picked' : ''
                          } ${
                            own && !isPickedUp && def.rarity === 'mythic'
                              ? 'mythic-glow'
                              : own && !isPickedUp && def.rarity === 'legendary'
                                ? 'legendary-shimmer'
                                : ''
                          }`}
                          style={
                            own && !isPickedUp
                              ? {
                                  backgroundImage: getCardFrameUrl(def),
                                }
                              : undefined
                          }
                          onPointerDown={(e) => {
                            if (own && !multiSellMode) beginPhysicalCardDrag(e, def.id, null);
                          }}
                          onClick={() => {
                            if (suppressDragClickRef.current || !own || isPunching) return;
                            if (multiSellMode) {
                              toggleMultiSellCard(def.id);
                              return;
                            }
                            const nextSel = isSelected ? null : def.id;
                            setSelectedCardId(nextSel);
                            if (isMobile) {
                              setMobileInspect(nextSel ? { cardId: def.id } : null);
                            }
                          }}
                          onMouseEnter={(e) => {
                            if (own && !cardDrag?.active) {
                              const rect = e.currentTarget.getBoundingClientRect();
                              setHoveredCard({ cardId: def.id, x: rect.left - 275, y: rect.top });
                            }
                          }}
                          onMouseLeave={() => setHoveredCard(null)}
                        >
                          {own && !isPickedUp ? (
                            <>
                              {isMultiPicked && <span className="multi-sell-check">✓</span>}
                              <PokerCardFace def={def} size="md" />
                            </>
                          ) : isPickedUp ? null : (
                            <span className="binder-locked-q">?</span>
                          )}
                        </div>

                        {own && !isPickedUp && !multiSellMode && Object.keys(save.owned).length > 1 && (
                          <button
                            className="binder-sell-pill"
                            onClick={(e) => {
                              e.stopPropagation();
                              sellWholeCard(def.id);
                            }}
                            title={`出售【${def.name}】换取 +${formatNumber(sellVal)} 卡尘`}
                          >
                            +{formatNumber(sellVal)}尘
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

                {activeVenue === 'poker' && communityCards.length > 0 && (
                  <div className="drawer-community-strip">
                    <div className="drawer-community-head">
                      <span>本关临时底牌（点击翻开后可换上阵）</span>
                    </div>
                    <div className="drawer-community-row">
                      {communityCards.map((cid, cIdx) => {
                        const cDef = CARD_MAP[cid];
                        if (!cDef) return null;
                        const placedSlot = communitySlots[cIdx];
                        const isPlaced = typeof placedSlot === 'number';
                        const isRevealed = Boolean(communityRevealed[cIdx]) || isPlaced;
                        const anim = commFlipAnim[cIdx];
                        const isUpgrading = !isRevealed && anim?.phase === 'upgrading';
                        const tierRarity = RARITY_LIST[anim?.tierIdx ?? 0] ?? 'common';
                        const tierColor = RARITY_META[tierRarity].color;
                        const isSel = selectedCommunityIdx === cIdx;
                        return (
                          <div
                            key={`drawer-comm-${cid}-${cIdx}`}
                            className={`drawer-comm-card ${
                              isRevealed && !isPlaced ? 'filled pixel-card-frame' : ''
                            } ${isPlaced ? 'deployed' : ''} ${!isRevealed ? 'facedown' : ''} ${
                              isSel ? 'selected' : ''
                            } ${
                              isRevealed && !isPlaced && cDef.rarity === 'mythic'
                                ? 'mythic-glow'
                                : isRevealed && !isPlaced && cDef.rarity === 'legendary'
                                  ? 'legendary-shimmer'
                                  : ''
                            }`}
                            style={
                              isRevealed && !isPlaced
                                ? {
                                    backgroundImage: getCardFrameUrl(cDef),
                                    borderColor: 'transparent',
                                  }
                                : isUpgrading
                                  ? {
                                      boxShadow: `0 0 14px ${tierColor}`,
                                      borderColor: tierColor,
                                    }
                                  : undefined
                            }
                            onPointerDown={(e) => {
                              if (isRevealed && !isPlaced) beginPhysicalCardDrag(e, cid, null, cIdx);
                            }}
                            onClick={() => {
                              if (suppressDragClickRef.current || isPunching) return;
                              if (!isRevealed) {
                                revealCommunityCard(cIdx);
                                return;
                              }
                              if (isPlaced && placedSlot !== null) {
                                removeCardFromSlot(placedSlot);
                                return;
                              }
                              setSelectedCardId(null);
                              setSelectedCommunityIdx((prev) => (prev === cIdx ? null : cIdx));
                            }}
                            onMouseEnter={(e) => {
                              if (isRevealed && !cardDrag?.active) {
                                const rect = e.currentTarget.getBoundingClientRect();
                                setHoveredCard({
                                  cardId: cid,
                                  x: rect.left - 280,
                                  y: rect.top,
                                });
                              }
                            }}
                            onMouseLeave={() => setHoveredCard(null)}
                          >
                            {isPlaced ? (
                              <span className="comm-deployed-label">已在 #{placedSlot! + 1}</span>
                            ) : !isRevealed ? (
                              <>
                                <CardBack styleId={cardBack} />
                                {!isUpgrading && <span className="comm-tap-hint">翻开</span>}
                              </>
                            ) : (
                              <>
                                <PokerCardFace def={cDef} size="sm" />
                                <span className="comm-temp-pill">临</span>
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'talents' && (
            <div className="talent-list">
              <div className="talent-dust-banner">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <PixelIcon name="dust" size={16} />
                  当前可用卡尘
                </span>
                <strong>{formatNumber(save.dust)} 尘</strong>
              </div>
              {TALENTS.map((t) => {
                const lv = save.talents[t.id] ?? 0;
                const isMax = lv >= t.maxLevel;
                const cost = getTalentCost(t, lv);
                const canAfford = !isMax && save.dust >= cost;
                const pIcon = TALENT_PIXEL_ICON[t.id] ?? 'bolt';
                return (
                  <div key={t.id} className="talent-item">
                    <div className="talent-icon-box">
                      <PixelIcon name={pIcon} size={22} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="talent-name" style={{ fontWeight: 800, fontSize: 14 }}>
                        {t.name}{' '}
                        <span style={{ color: '#fbbf24', fontSize: 12 }}>
                          Lv.{lv}/{t.maxLevel}
                        </span>
                      </div>
                      <div className="talent-desc" style={{ fontSize: 12, color: '#94a3b8', marginTop: 3 }}>
                        {t.desc}
                      </div>
                    </div>
                    <button
                      className={`pack-btn talent-buy-btn ${canAfford ? 'primary' : ''}`}
                      disabled={!canAfford}
                      onClick={() => buyTalent(t.id)}
                      style={{ minWidth: 86 }}
                    >
                      {isMax ? '已满级' : `${formatNumber(cost)} 卡尘`}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
          </div>
        </div>
      </aside>

      {/* Bulk-Open Floating High-Rarity Showcase */}
      {bulkShowcase && (
        <div
          className="bulk-showcase-backdrop"
          onClick={() => bulkShowcase.done && setBulkShowcase(null)}
        >
          <div className="bulk-showcase-title">极品出货！HIGH RARITY PULL!</div>
          <div className="bulk-showcase-sub">
            本次全撕共炸出 <strong>{bulkShowcase.totalHighCount}</strong> 张紫/金/彩极品卡
            {bulkShowcase.totalHighCount > 3 ? '（展示最高品阶 3 张）' : ''}
          </div>

          <div className="bulk-showcase-row" onClick={(e) => e.stopPropagation()}>
            {bulkShowcase.cards.map((rc, idx) => {
              const def = CARD_MAP[rc.result.cardId];
              const curRarKey = RARITY_LIST[rc.currentTierIdx];
              const curRar = RARITY_META[curRarKey];
              const finalRar = RARITY_META[rc.result.rarity];
              const isFlipped = rc.phase === 'flipped';

              return (
                <div key={idx} className="floating-card-wrap">
                  <div className={`flip-card ${isFlipped ? 'flipped' : ''}`}>
                    <div className="flip-card-inner">
                      <div
                        key={rc.upgradeTick}
                        className={`flip-face flip-back pure-pixel-back ${rc.phase === 'upgrading' ? 'upgrading' : ''} ${rc.currentTierIdx >= 4 ? 'high-tier' : ''} ${rc.currentTierIdx >= 5 ? 'mythic-back' : ''}`}
                        style={{
                          borderColor: rc.currentTierIdx < 5 ? curRar.color : undefined,
                          color: curRar.color,
                          boxShadow:
                            rc.currentTierIdx > 0 && rc.currentTierIdx < 5
                              ? `0 0 ${18 + rc.currentTierIdx * 8}px ${curRar.color}`
                              : rc.currentTierIdx === 0
                                ? '0 0 18px rgba(255,255,255,0.2)'
                                : undefined,
                        }}
                      >
                        <CardBack styleId={cardBack} />
                        {rc.phase === 'upgrading' && <div className="upgrade-ring" />}
                        {!isFlipped && rc.currentTierIdx > 0 && (
                          <div className="upgrade-banner" style={{ color: curRar.color }}>
                            {rc.currentTierIdx >= 5
                              ? '神话彩卡!'
                              : rc.currentTierIdx === 4
                                ? '进阶·金!'
                                : `进阶·${curRar.label}!`}
                          </div>
                        )}
                      </div>

                      <div
                        className={`flip-face flip-front pixel-card-frame pure-poker-front ${
                          rc.result.rarity === 'mythic' ? 'mythic-glow' : rc.result.rarity === 'legendary' ? 'legendary-shimmer' : ''
                        }`}
                        style={{
                          backgroundImage: getCardFrameUrl(def),
                          borderColor: 'transparent',
                          boxShadow: `0 0 28px ${finalRar.color}`,
                        }}
                        onMouseEnter={(e) => {
                          if (isFlipped) {
                            const rect = e.currentTarget.getBoundingClientRect();
                            setHoveredCard({ cardId: def.id, x: rect.right + 12, y: rect.top });
                          }
                        }}
                        onMouseLeave={() => setHoveredCard(null)}
                      >
                        {rc.result.isNew && <span className="card-corner-pill new">NEW</span>}
                        {!rc.result.isNew && rc.result.dustGained > 0 && (
                          <span className="card-corner-pill dust">+{rc.result.dustGained}</span>
                        )}
                        <PokerCardFace def={def} size="lg" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bulk-showcase-actions" onClick={(e) => e.stopPropagation()}>
            <button
              className={`showcase-action-btn ${bulkShowcase.done ? 'ready' : ''}`}
              onClick={() => (bulkShowcase.done ? setBulkShowcase(null) : skipBulkShowcase())}
            >
              {bulkShowcase.done ? '收下极品，查看完整汇总' : '立刻全翻'}
            </button>
          </div>
        </div>
      )}

      {/* Dex Milestone Unlock Toast (hidden during bulkShowcase so it never spoils rarity) */}
      {!bulkShowcase && dexUnlockToast && (
        <div
          className="dex-unlock-toast"
          onClick={() => {
            setDexModalTab('milestones');
            setDexModalOpen(true);
          }}
        >
          {dexUnlockToast}
        </div>
      )}

      {/* Dex Collection Modal: Full 38-Card Gallery + Permanent Milestones */}
      {dexModalOpen && (() => {
        const unlockedSet = new Set(venueUnlockedDex);
        const rarityGroups: Rarity[] = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic'];
        return (
          <div className="dex-modal-overlay" onClick={() => setDexModalOpen(false)}>
            <div className="dex-modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="dex-modal-header">
                <div>
                  <div className="dex-modal-title">
                    {activeVenue === 'mahjong' ? '东方雀神馆图鉴与里程碑' : '街头扑克局图鉴与里程碑'}
                  </div>
                  <div className="dex-modal-sub">
                    已收集 {venueUnlockedDex.length} / {venueCards.length} 张 · 所有已达成里程碑跨轮次永久生效
                  </div>
                </div>
                <button className="icon-btn" onClick={() => setDexModalOpen(false)}>
                  关闭
                </button>
              </div>

              {/* Active Permanent Bonuses Summary Bar */}
              <div className="dex-active-summary">
                <span>总倍率 ×{dexBonus.totalMultBonus.toFixed(2)}</span>
                <span>基础蓄力 +{dexBonus.flatBaseBonus}</span>
                <span>暴击 +{Math.round(dexBonus.critChanceBonus * 100)}%</span>
                <span>爆伤 +{dexBonus.critMultBonus.toFixed(1)}×</span>
                <span>
                  开局送包 +{dexBonus.startBasicPacks}纸
                  {dexBonus.startGoldPacks > 0 ? ` +${dexBonus.startGoldPacks}金` : ''}
                </span>
              </div>

              {/* Modal Sub-Tabs */}
              <div className="dex-modal-tabs">
                <button
                  className={`dex-tab-btn ${dexModalTab === 'cards' ? 'active' : ''}`}
                  onClick={() => setDexModalTab('cards')}
                >
                  全部卡牌 ({venueUnlockedDex.length}/{venueCards.length})
                </button>
                <button
                  className={`dex-tab-btn ${dexModalTab === 'milestones' ? 'active' : ''}`}
                  onClick={() => setDexModalTab('milestones')}
                >
                  收集里程碑 ({dexBonus.achievedCount}/{dexBonus.milestones.length})
                </button>
              </div>

              {dexModalTab === 'cards' ? (
                <div className="dex-gallery-scroll">
                  {rarityGroups.map((rarKey) => {
                    const groupCards = venueCards.filter((c) => c.rarity === rarKey);
                    const unlockedInGroup = groupCards.filter((c) => unlockedSet.has(c.id)).length;
                    const rMeta = RARITY_META[rarKey];
                    return (
                      <div key={rarKey} className="dex-rarity-section">
                        <div className="dex-rarity-header">
                          <span style={{ color: rMeta.color, fontWeight: 900 }}>
                            {rMeta.name}（{rMeta.label}）
                          </span>
                          <span className="dex-rarity-count">
                            {unlockedInGroup} / {groupCards.length}
                          </span>
                        </div>
                        <div className="dex-cards-grid">
                          {groupCards.map((def) => {
                            const isUnlocked = unlockedSet.has(def.id);
                            const isHiddenMythic = !isUnlocked && def.rarity === 'mythic';
                            return (
                              <div key={def.id} className="dex-card-cell">
                                {isUnlocked ? (
                                  <div
                                    className={`dex-card-box unlocked pixel-card-frame ${
                                      def.rarity === 'mythic'
                                        ? 'mythic-glow'
                                        : def.rarity === 'legendary'
                                          ? 'legendary-shimmer'
                                          : ''
                                    }`}
                                    style={{
                                      backgroundImage: getCardFrameUrl(def),
                                    }}
                                    onMouseEnter={(e) => {
                                      const rect = e.currentTarget.getBoundingClientRect();
                                      setHoveredCard({ cardId: def.id, x: rect.right, y: rect.top });
                                    }}
                                    onMouseLeave={() => setHoveredCard(null)}
                                    onClick={() => {
                                      if (isMobile) setMobileInspect({ cardId: def.id });
                                    }}
                                  >
                                    <PokerCardFace def={def} size="md" />
                                  </div>
                                ) : (
                                  <div
                                    className={`dex-card-box locked ${isHiddenMythic ? 'locked-mythic' : ''}`}
                                    style={{ borderColor: isHiddenMythic ? undefined : `${rMeta.color}44` }}
                                    title={
                                      isHiddenMythic
                                        ? '？？？ · 未知神话卡牌（从彩光神包中发掘）'
                                        : `未收集：${def.name}（从卡包中抽取解锁）`
                                    }
                                  >
                                    <div className="dex-locked-q">{isHiddenMythic ? '？？？' : '?'}</div>
                                    <div className="dex-locked-sub">
                                      {isHiddenMythic
                                        ? '未知神话'
                                        : def.venue === 'mahjong'
                                          ? `${MAHJONG_KIND_LABEL[def.mjSuit ?? 'zi']} 待收集`
                                          : `${SUIT_META[def.suit].icon} 待收集`}
                                    </div>
                                  </div>
                                )}
                                <div
                                  className={`dex-card-label ${isUnlocked ? 'lit' : 'dim'}`}
                                  style={isUnlocked ? { color: rMeta.color } : undefined}
                                >
                                  {isHiddenMythic ? '？？？' : def.name}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <>
                  {/* Four Suits Completion Strip */}
                  <div className="dex-suits-row">
                    {suitDexProgress.map((sp) => {
                      const done = sp.unlocked >= sp.total;
                      const sm = SUIT_META[sp.suit];
                      return (
                        <div key={sp.suit} className={`dex-suit-pill ${done ? 'done' : 'locked'}`}>
                          <span style={{ color: done ? sm.color : '#64748b', fontSize: 15 }}>{sm.icon}</span>
                          <span>
                            {sm.name} {sp.unlocked}/{sp.total}
                          </span>
                          {done && <span className="dex-suit-check">×1.25</span>}
                        </div>
                      );
                    })}
                  </div>

                  {/* Milestones Grid (Locked = Dim/Grayscale, Achieved = Bright Gold Glow) */}
                  <div className="dex-milestone-list">
                    {dexBonus.milestones.map((m) => (
                      <div key={m.id} className={`dex-milestone-item ${m.achieved ? 'achieved' : 'locked'}`}>
                        <div className="dex-m-icon">{m.icon}</div>
                        <div className="dex-m-body">
                          <div className="dex-m-top">
                            <strong>{m.title}</strong>
                            <span className={`dex-m-status ${m.achieved ? 'done' : ''}`}>
                              {m.achieved ? '✓ 已生效' : `${m.current} / ${m.target}`}
                            </span>
                          </div>
                          <div className="dex-m-cond">{m.conditionText}</div>
                          <div className="dex-m-reward">{m.rewardText}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        );
      })()}
        </>
      )}

      {/* Settings Popover anchored directly below top-right Settings button (shared across Hub & Game!) */}
      {settingsOpen && (
        <div
          className="settings-dismiss-layer"
          onClick={() => setSettingsOpen(false)}
          aria-hidden="true"
        />
      )}
      <div
        className={`settings-popover ${settingsOpen ? 'open' : ''}`}
        aria-hidden={!settingsOpen}
      >
        <div className="settings-popover-arrow" />
        <div className="settings-popover-head">
          <span className="settings-popover-title">⚙️ 游戏设置</span>
          <button
            className="settings-popover-close"
            onClick={() => setSettingsOpen(false)}
            aria-label="关闭设置"
          >
            ✕
          </button>
        </div>

        <div className="settings-body">
          <div className="settings-row">
            <div className="settings-row-info">
              <div className="settings-row-label">🔊 游戏音效</div>
              <div className="settings-row-desc">开关出拳、翻牌与连携音效</div>
            </div>
            <button
              className={`settings-toggle-btn ${muted ? 'muted' : 'active'}`}
              onClick={toggleMute}
            >
              {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              {muted ? '已静音' : '已开启'}
            </button>
          </div>

          <div className="settings-row settings-row-col">
            <div className="settings-row-info">
              <div className="settings-row-label">🔤 阅读文字大小</div>
              <div className="settings-row-desc">
                仅放大卡牌详情、台词、日志与抽屉文字
              </div>
            </div>
            <div className="settings-seg-group full-width">
              {(
                [
                  { key: 'normal', label: '标准' },
                  { key: 'large', label: '偏大' },
                  { key: 'xlarge', label: '超大' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.key}
                  className={`settings-seg-btn ${fontScale === opt.key ? 'active' : ''}`}
                  onClick={() => setFontScale(opt.key)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="settings-row settings-row-col">
            <div className="settings-row-info">
              <div className="settings-row-label">🃏 像素卡背样式</div>
              <div className="settings-row-desc">更换撕卡包时的扑克背面图案</div>
            </div>
            <div className="settings-cardback-grid">
              {CARD_BACK_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  className={`settings-cardback-btn ${cardBack === opt.id ? 'active' : ''}`}
                  onClick={() => setCardBack(opt.id)}
                >
                  <div className="settings-cardback-thumb">
                    <CardBack styleId={opt.id} />
                  </div>
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="settings-divider" />

          <div className="settings-row">
            <div className="settings-row-info">
              <div className="settings-row-label" style={{ color: '#fda4af' }}>
                ⚠️ 重置全部存档
              </div>
              <div className="settings-row-desc">清空进度从头开始</div>
            </div>
            <button
              className="settings-danger-btn"
              onClick={() => {
                setSettingsOpen(false);
                resetProgress();
              }}
            >
              <RotateCcw size={13} /> 重置
            </button>
          </div>
        </div>
      </div>

      {/* Discreet Bottom-Right Dev/GM Menu & Stage Switcher */}
      {screen === 'game' && (
        <div className="dev-tools-wrap">
          {devMenuOpen && (
            <div className="dev-menu-popover">
              <div className="dev-menu-header">
                <span>开发者测试面板</span>
                <button
                  className="dev-menu-close"
                  onClick={() => setDevMenuOpen(false)}
                  aria-label="关闭"
                >
                  ×
                </button>
              </div>
              <button
                className="dev-action-unlock"
                onClick={triggerDevUnlockAll}
              >
                解锁全卡 + 50K尘 + 各包×10
              </button>
              <div className="dev-stage-label">快速跳转关卡（1~8关）</div>
              <div className="dev-stage-grid">
                {BOSS_STAGES.map((st, idx) => (
                  <button
                    key={st.stage}
                    className={`dev-stage-btn ${save.bossStageIdx === idx ? 'active' : ''}`}
                    onClick={() => triggerDevJumpStage(idx)}
                  >
                    <span className="dev-stage-num">1-{st.stage}</span>
                    <span className="dev-stage-name">{st.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          <button
            className={`dev-unlock-btn ${devMenuOpen ? 'open' : ''}`}
            onClick={() => setDevMenuOpen((v) => !v)}
            title="开发者测试面板"
          >
            🔧
          </button>
        </div>
      )}

      {/* Physical Held Card Floating Under Cursor/Finger (Full-opacity real card + velocity tilt + deep shadow!) */}
      {cardDrag?.active && CARD_MAP[cardDrag.cardId] && (() => {
        const def = CARD_MAP[cardDrag.cardId];
        return (
          <div
            className={`physical-drag-card pixel-card-frame ${
              def.rarity === 'mythic' ? 'mythic-glow' : def.rarity === 'legendary' ? 'legendary-shimmer' : ''
            }`}
            style={{
              left: cardDrag.x,
              top: cardDrag.y,
              transform: `translate(-50%, -55%) scale(1.12) rotate(${cardDrag.tilt.toFixed(1)}deg)`,
              backgroundImage: getCardFrameUrl(def),
            }}
          >
            <PokerCardFace def={def} size="md" />
          </div>
        );
      })()}

      {/* Mobile Touch Card Inspector Sheet (ONLY shown on mobile <= 820px; desktop uses Hover Tooltip untouched!) */}
      {isMobile && mobileInspect && CARD_MAP[mobileInspect.cardId] && (() => {
        const def = CARD_MAP[mobileInspect.cardId];
        const rar = RARITY_META[def.rarity];
        const slotIdx = mobileInspect.slotIdx;
        return (
          <div className="mobile-inspect-sheet" style={{ borderColor: rar.color }}>
            <div className="mobile-inspect-head">
              <div className="mobile-inspect-title-row">
                <strong style={{ color: rar.color, fontSize: 15 }}>{def.name}</strong>
                <span className="role-tag">
                  {rar.name} · {ROLE_LABEL[def.role]}
                </span>
              </div>
              <button
                className="settings-popover-close"
                onClick={() => setMobileInspect(null)}
                aria-label="关闭详情"
              >
                ✕
              </button>
            </div>
            <div className="mobile-inspect-desc">
              <RichDesc text={def.description} />
            </div>
            {slotIdx !== undefined && save.boardStickers[slotIdx] && (() => {
              const sdef = STICKER_MAP[save.boardStickers[slotIdx]!];
              return (
                <div className="tooltip-sticker-box with-divider" style={{ marginBottom: 6 }}>
                  <div className="tooltip-sticker-head">
                    <span className="tooltip-sticker-pill" style={{ borderColor: sdef.color, color: sdef.color }}>
                      {sdef.badge}
                    </span>
                    <strong style={{ color: sdef.color }}>牌桌贴纸 · {sdef.name}</strong>
                  </div>
                  <div className="tooltip-sticker-desc">
                    <RichDesc text={sdef.desc} />
                  </div>
                </div>
              );
            })()}
            <div className="mobile-inspect-foot">
              <span className="mobile-inspect-flavor">{def.flavor}</span>
              {slotIdx !== undefined && !isPunching && (
                <div className="mobile-inspect-actions">
                  <button
                    className="mobile-inspect-btn swap"
                    onClick={() => {
                      setSelectedCardId(def.id);
                      setMobileInspect(null);
                    }}
                  >
                    换位
                  </button>
                  <button
                    className="mobile-inspect-btn remove"
                    onClick={() => {
                      setSave((prev) => {
                        const nextBoard = [...prev.board];
                        nextBoard[slotIdx] = null;
                        return { ...prev, board: nextBoard };
                      });
                      setMobileInspect(null);
                    }}
                  >
                    下阵
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {/* 3-Pick Roguelike Board Sticker Modal (Awarded after clearing Stages 1, 3, 5, 7!) */}
      {stickerPickChoices && !pendingSticker && (
        <div className="sticker-modal-overlay">
          <div className="sticker-modal-card">
            <div className="sticker-modal-stamp">BOARD MOD · 改装九宫格贴纸</div>
            <div className="sticker-modal-sub">
              挑选 1 张牌桌贴纸，贴到任意已解锁的九宫格中（本轮生效，可覆盖旧贴纸）
            </div>
            <div className="sticker-choices-grid">
              {stickerPickChoices.map((sid) => {
                const sdef = STICKER_MAP[sid];
                return (
                  <button
                    key={sid}
                    className="sticker-choice-card"
                    style={{ '--sticker-color': sdef.color } as React.CSSProperties}
                    onClick={() => {
                      soundFX.playStep(3, 12, 'mult');
                      setPendingSticker(sid);
                    }}
                  >
                    <div className="sticker-choice-badge" style={{ borderColor: sdef.color, color: sdef.color }}>
                      {sdef.badge}
                    </div>
                    <div className="sticker-choice-body">
                      <div className="sticker-choice-name" style={{ color: sdef.color }}>
                        {sdef.name}
                      </div>
                      <div className="sticker-choice-desc">
                        <RichDesc text={sdef.desc} />
                      </div>
                      <div className="sticker-choice-flavor">“{sdef.flavor}”</div>
                    </div>
                  </button>
                );
              })}
            </div>
            <button
              className="sticker-skip-btn"
              onClick={() => {
                soundFX.playUpgrade();
                setSave((prev) => ({ ...prev, dust: prev.dust + 30 }));
                setStickerPickChoices(null);
                setPendingSticker(null);
                setLastBattleBanner('已跳过贴纸改装，获得 +30 卡尘！');
              }}
            >
              跳过改装（换取 +30 卡尘）
            </button>
          </div>
        </div>
      )}

      {/* Instant Floating Card / Sticker Tooltip (Desktop Hover ONLY) */}
      {!isMobile && hoveredCard && (hoveredCard.cardId || hoveredCard.stickerId) && (() => {
        const def = hoveredCard.cardId ? CARD_MAP[hoveredCard.cardId] : null;
        const rar = def ? RARITY_META[def.rarity] : null;
        const sdef = hoveredCard.stickerId ? STICKER_MAP[hoveredCard.stickerId] : null;
        if (!def && !sdef) return null;
        const tipW = fontScale === 'xlarge' ? 324 : fontScale === 'large' ? 290 : 268;
        const hasBoth = Boolean(def && sdef);
        const tipH = hasBoth
          ? fontScale === 'xlarge'
            ? 360
            : fontScale === 'large'
              ? 320
              : 285
          : fontScale === 'xlarge'
            ? 250
            : fontScale === 'large'
              ? 225
              : 195;
        const tipLeft = Math.max(12, Math.min(window.innerWidth - tipW - 12, hoveredCard.x + 16));
        const anchorBottom = hoveredCard.y > window.innerHeight * 0.52;
        const tipPosStyle: React.CSSProperties = anchorBottom
          ? {
              left: tipLeft,
              bottom: Math.max(12, Math.min(window.innerHeight - tipH - 12, window.innerHeight - hoveredCard.y - 72)),
              borderColor: rar ? rar.color : sdef!.color,
            }
          : {
              left: tipLeft,
              top: Math.max(12, Math.min(window.innerHeight - tipH - 12, hoveredCard.y - 14)),
              borderColor: rar ? rar.color : sdef!.color,
            };
        return (
          <div className="card-tooltip" style={tipPosStyle}>
            {def && rar ? (
              <>
                <div className="tooltip-header">
                  <span className="tooltip-title" style={{ color: rar.color }}>
                    {def.name}
                  </span>
                  <span className="role-tag">
                    {rar.name} · {ROLE_LABEL[def.role]}
                  </span>
                </div>
                <div className="tooltip-desc">
                  <RichDesc text={def.description} />
                </div>
                <div className="tooltip-meta">
                  <span>
                    {def.venue === 'mahjong'
                      ? `种类：${MAHJONG_KIND_LABEL[def.mjSuit ?? 'zi']}`
                      : `花色：${SUIT_META[def.suit].icon} ${SUIT_META[def.suit].name}`}
                  </span>
                  <span>
                    {typeof hoveredCard.slotIdx === 'number'
                      ? `槽位 #${hoveredCard.slotIdx + 1}`
                      : `分解价值：${rar.dust} 尘`}
                  </span>
                </div>
                <div className="tooltip-flavor">“{def.flavor}”</div>
              </>
            ) : null}

            {sdef && (
              <div className={`tooltip-sticker-box ${def ? 'with-divider' : ''}`}>
                <div className="tooltip-sticker-head">
                  <span className="tooltip-sticker-pill" style={{ borderColor: sdef.color, color: sdef.color }}>
                    {sdef.badge}
                  </span>
                  <strong style={{ color: sdef.color }}>牌桌贴纸 · {sdef.name}</strong>
                </div>
                <div className="tooltip-sticker-desc">
                  <RichDesc text={sdef.desc} />
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {/* Smooth Arcade Curtain Transition between Hub & Stage */}
      {sceneCurtain && (
        <div className={`scene-transition-curtain ${sceneCurtain.phase}`} aria-hidden="true">
          <div className="scene-curtain-banner">
            <div className="scene-curtain-sub">{sceneCurtain.subtitle}</div>
            <div className="scene-curtain-title">{sceneCurtain.title}</div>
          </div>
        </div>
      )}
    </div>
  );
}
