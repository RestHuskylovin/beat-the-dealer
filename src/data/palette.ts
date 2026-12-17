/**
 * Master 32-Color "Neon Retro Casino" Palette (CASINO-32)
 * Shared across all pixel art cards (Stage 1-5), Mahjong tiles, Gold emblems, Mythic holograms, and HUD icons.
 * Matching Aseprite/GIMP palette file exported at: public/assets/palette_casino32.gpl
 */
export const PALETTE = {
  // 1. Ink & Neutrals (7)
  ink: '#181425',        // Universal pixel outline & dark ink
  slateDark: '#262b44',  // Dark obsidian / gunmetal shadow
  slate: '#3a4466',      // Mid steel / gunmetal
  silver: '#8b9bb4',     // Cool silver / steel highlight
  ivoryShade: '#e4d5b7', // Card bevel / ivory shadow
  ivory: '#fbf5e6',      // Warm Mahjong & Poker tile face
  white: '#ffffff',      // Pure specular glint

  // 2. Reds & Crimsons (4)
  redDark: '#8b1d30',    // Deep crimson shadow
  red: '#cf2638',        // Universal Mahjong/Poker crimson (红中, 萬, 红桃, 幺鸡红)
  redBright: '#f04f58',  // Crimson highlight
  pink: '#f7769b',       // Mythic neon pink

  // 3. Golds & Ambers (4)
  goldDark: '#9e5320',   // Warm mahogany / bronze shadow
  gold: '#e89c2e',       // Rich casino gold
  goldBright: '#f7d046', // Bright gold highlight
  goldPale: '#fef3a0',   // Specular gold gleam

  // 4. Greens & Jades (4)
  greenDark: '#0f4f3c',  // Bamboo contour & deep jade
  green: '#19874c',      // Universal Mahjong jade (条子, 发财, 一饼外环, 梅花)
  greenBright: '#38b764',// Jade highlight / emerald glow
  greenPale: '#a7f070',  // Bamboo joint / neon mint

  // 5. Blues & Cyans (5)
  blueDark: '#162d73',   // Deep cobalt shadow
  blue: '#1f51b5',       // Universal Mahjong cobalt (白板, 一饼蓝环, 幺鸡蓝身, 筒子蓝)
  blueBright: '#3b82e6', // Sapphire highlight / diamond blue
  cyan: '#42c6f5',       // Ice diamond / neon cyan
  cyanPale: '#b8f2ff',   // Ice glint

  // 6. Purples & Magentas (4)
  purpleDark: '#4a246d', // Royal purple shadow
  purple: '#8a3cc4',     // Royal purple / epic inlay
  purpleBright: '#c66ef0',// Mythic violet glow
  magenta: '#e03c8a',    // Arcade neon magenta

  // 7. Casino Felt & Table Tones (4)
  feltDark: '#0d2b24',
  feltMid: '#15473a',
  feltBright: '#1e6650',
  feltTrim: '#2d8a68',
} as const;

export type PaletteKey = keyof typeof PALETTE;
