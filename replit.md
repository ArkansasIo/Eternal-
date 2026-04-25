# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### Eternal Horizons MMORPG (`/`)
A full TypeScript MMORPG browser game UI built with React + Vite + Tailwind CSS.

**Features:**
- Dark fantasy themed UI matching the Eternal Horizons design from the reference screenshot
- Character panel with stats (STR/DEX/INT/VIT), HP/MP bars, portrait, subscription info
- Left navigation menu (Character, Quests, Map, Talents, Skills, Inventory, Crafting, Guild, Settings)
- Interactive inventory grid with item rarity colors and tooltips (Common/Uncommon/Rare/Epic/Legendary)
- Interactive world map with location nodes, fast travel, and location tooltips
- Quest log with progress bars, quest types (Main/Daily/Side/Guild), expandable details
- Dungeon Finder panel with ratings and difficulty indicators
- World Events panel with timers and rewards
- Guild panel with member roster, online status, and guild stats
- Live chat with multi-channel tabs (All/Char/Global/Party/Guild) and message input
- Buffs/Debuffs panel with duration timers and tooltips
- Achievements panel with progress tracking
- Premium Shop with item cards
- Events widget with honor/reputation stats
- Animated skill hotbar with cooldown timers, red HP orb, blue MP orb
- Real-time HP/MP regeneration simulation
- Interactive: clicking skills triggers cooldowns, clicking map nodes shows tooltips, chat is functional

**Stack:** React 18, TypeScript, Tailwind CSS v4, Vite, Cinzel/Cinzel Decorative fonts
**Path:** `artifacts/eternal-horizons/`
**Preview:** `/`
