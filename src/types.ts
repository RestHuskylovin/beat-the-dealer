export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic';

export type Suit = 'spade' | 'heart' | 'diamond' | 'club' | 'joker';

export type CardRole = 'damage' | 'buff' | 'engine' | 'mythic';

export type PackTier = 'basic' | 'gold' | 'mythic';

export interface CardDef {
  id: string;
  name: string;
  suit: Suit;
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

export type BossSkillId =
  | 'card_counting'
  | 'lock_center'
  | 'chip_tax'
  | 'iron_wall'
  | 'shadow_devour'
  | 'neon_tax'
  | 'god_judgment';

export interface BossSkillDef {
  id: BossSkillId;
  name: string;
  shortDesc: string;
  blockedSlots?: number[];
  /** Cards strictly below this rarity are disabled during this boss fight */
  minRarity?: Rarity;
}

export interface BossStage {
  stage: number;
  name: string;
  title: string;
  hpGoal: number;
  avatar: string;
  tauntIdle: string;
  tauntHit: string;
  tauntBroken: string;
  skill?: BossSkillDef;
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
