export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic';

export type Suit = 'spade' | 'heart' | 'diamond' | 'club' | 'joker';

export type MahjongSuit = 'wan' | 'tiao' | 'tong' | 'zi';

export type DiceSuit = 'red' | 'blue' | 'green' | 'gold';

export type VenueKey = 'poker' | 'mahjong' | 'dice';

export type DiceGuess = 'big' | 'small';

export type CardRole = 'damage' | 'buff' | 'engine' | 'mascot' | 'mythic';

export type PackTier = 'basic' | 'gold' | 'mythic';

export type StickerId =
  | 'double_cast'
  | 'mult_boost'
  | 'spotlight_crit'
  | 'wild_suit'
  | 'siphon_right'
  | 'charge_base'
  | 'mj_dora'
  | 'mj_dealer'
  | 'mj_kong'
  | 'mj_wild'
  | 'mj_riichi'
  | 'mj_wind'
  | 'dice_loaded'
  | 'dice_reroll'
  | 'dice_resonance'
  | 'dice_echo'
  | 'dice_six_crown'
  | 'dice_neon_color';

export interface StickerDef {
  id: StickerId;
  name: string;
  badge: string;
  shortTag: string;
  color: string;
  desc: string;
  flavor: string;
}

export type WagerId =
  | 's5_one_punch'
  | 's5_double_shield'
  | 's5_ban_front'
  | 's6_triple_shield'
  | 's6_one_punch'
  | 's6_ban_mythic'
  | 's7_all_in'
  | 's7_no_crit'
  | 's7_max_five'
  | 's8_god_shield'
  | 's8_no_stickers'
  | 's8_one_strike_god';

export type WagerRule =
  | 'none'
  | 'ban_front_row'
  | 'ban_mythic_3x'
  | 'no_crit'
  | 'max_5_cards'
  | 'disable_stickers';

export interface WagerDef {
  id: WagerId;
  bossStageIdx: number; // 4 = Stage 5, 5 = Stage 6, 6 = Stage 7, 7 = Stage 8
  name: string;
  conditionText: string;
  hpMult: number;
  maxPunchesOverride?: number;
  rule: WagerRule;
  rewardGoldPacks: number;
  rewardMythicPacks: number;
  rewardDust: number;
  accentColor: string;
}

export interface CardDef {
  id: string;
  name: string;
  suit: Suit;
  mjSuit?: MahjongSuit;
  diceSuit?: DiceSuit;
  diceFaces?: number[];
  diceDisplayFace?: number;
  dicePipVariant?: 'std' | 'alt';
  diceCustomPrefix?: string;
  diceColor?: 'red' | 'green' | 'blue' | 'purple' | 'gold' | 'mythic';
  venue?: VenueKey;
  rarity: Rarity;
  role: CardRole;
  symbol: string;
  baseDamage: number; // 0 if pure buff/engine
  baseCooldown: number; // seconds, 0 if passive-only
  baseCritChance: number; // 0..1
  baseCritMult: number; // default 2
  description: string;
  flavor: string;
  // Structured passive/active hooks
  adjDamageFlatPct?: number; // e.g. 0.6 => +60% damage to orthogonal neighbors
  adjDamageMult?: number; // e.g. 2.2 => x2.2 damage to orthogonal neighbors
  adjCritBonus?: number; // e.g. 0.2 => +20% crit to orthogonal neighbors
  rowColDamageMult?: number; // x2.5 to same row & col
  globalDamageMult?: number; // e.g. 3.5 to all cards
  globalCritMultBonus?: number; // e.g. x2 crit mult globally
  perSuitDamagePct?: number; // e.g. +40% per same suit on board
  onCritSelfDmgPct?: number; // grows self dmg per crit in battle
  onTriggerSelfMult?: number; // grows self dmg multiplicatively per trigger
  engineType?: 'haste_adj' | 'retrigger_lr' | 'crit_stack_all' | 'retrigger_all_dmg';
  perDistinctSuitGlobalMult?: number; // e.g. x2.8 per distinct suit
  onAnyCritGlobalMult?: number; // e.g. x1.06 global mult every time any card crits
}

export interface OwnedCard {
  cardId: string;
  level: number;
  copies: number;
  totalPulled: number;
}

export interface TalentDef {
  id: string;
  name: string;
  desc: string;
  maxLevel: number;
  baseCost: number;
  costScale: number;
  icon: string;
}

export interface BossStage {
  stage: number;
  name: string;
  title: string;
  hpGoal: number;
  avatar: string;
  tauntIdle: string | string[];
  tauntHit: string | string[];
  tauntBroken: string | string[];
}

export interface PokerSynergy {
  name: string;
  desc: string;
  multiplier: number;
}

export interface FloatingText {
  id: number;
  text: string;
  isCrit: boolean;
  isMythic?: boolean;
  x: number; // 0..100 %
  y: number; // 0..100 %
}

export interface PulledResult {
  cardId: string;
  rarity: Rarity;
  isNew: boolean;
  leveledUp: boolean;
  autoDusted: boolean;
  dustGained: number;
}
