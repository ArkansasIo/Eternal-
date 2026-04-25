export interface Weapon {
  id: string;
  name: string;
  type: string;
  subtype: string;
  damage?: string;
  armorClassValue?: number;
  element?: string;
  subElement?: string;
  levelReq: number;
  rarity: string;
  effects?: string[];
  upgradeLevel?: number;
  enchantment?: string;
  slot?: string;
}

export interface Armor {
  id: string;
  name: string;
  slot: string;
  armorClassValue?: number;
  damage?: string;
  levelReq: number;
  rarity: string;
  effects?: string[];
  upgradeLevel?: number;
  enchantment?: string;
}

export interface Character {
  name: string;
  level: number;
  class: string;
  subclass?: string;
  race: string;
  type?: string;
  subtype?: string;
  strength: number;
  dexterity: number;
  constitution: number;
  intelligence: number;
  wisdom: number;
  charisma: number;
  armorClass: number;
  initiative: number;
  speed: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  stamina?: number;
  maxStamina?: number;
  
  // Sub-stats
  critRate?: number;
  critDamage?: number;
  haste?: number;
  armorPenetration?: number;
  magicPenetration?: number;
  blockChance?: number;

  equipment?: {
    head?: Armor;
    neck?: Armor;
    shoulders?: Armor;
    chest?: Armor;
    back?: Armor;
    chest_over?: Armor;
    wrists?: Armor;
    hands?: Armor;
    waist?: Armor;
    legs?: Armor;
    feet?: Armor;
    finger1?: Armor;
    finger2?: Armor;
    mainHand?: Weapon;
    offHand?: Weapon | Armor;
    ranged?: Weapon;
    relic?: Armor;
  };

  gold: number;
  gems: number;
  tokens: number;
  xp: number;
  xpRequired: number;
  subscriptionLevel: number;
  portrait: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  icon: string;
  quality: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  type: string;
  stats?: string;
  count?: number;
  upgradeLevel?: number;
  enchantment?: string;
}

export interface Quest {
  id: string;
  name: string;
  description: string;
  progress: number;
  maxProgress: number;
  xpReward: number;
  goldReward: number;
  type: 'main' | 'side' | 'daily' | 'guild';
  active: boolean;
}

export interface Mob {
  name: string;
  level: number;
  hp: number;
  type: string;
  element?: string;
}

export interface Boss {
  name: string;
  level: number;
  hp: number;
  type: string;
  element?: string;
  lootTable?: string[];
}

export interface DungeonEntry {
  id: string;
  name: string;
  type?: 'Dungeon' | 'Trial' | 'Raid';
  level: number;
  maxLevel?: number;
  players: string;
  difficulty: string;
  icon: string;
  rating?: number;
  status?: string;
  mobs?: Mob[];
  bosses?: Boss[];
}

export interface WorldEvent {
  id: string;
  name: string;
  description: string;
  timeLeft: string;
  type: string;
  reward: string;
  icon: string;
}

export interface MapLocation {
  id: string;
  name: string;
  x: number;
  y: number;
  type: 'continent' | 'kingdom' | 'city' | 'dungeon' | 'boss' | 'zone';
  level: string;
  active?: boolean;
  continent?: string;
  country?: string;
  biome?: string;
  subBiome?: string;
  zoneClass?: string;
  zoneSubClass?: string;
}

export interface ChatMessage {
  id: string;
  channel: 'all' | 'party' | 'guild' | 'system' | 'combat';
  sender?: string;
  message: string;
  timestamp: string;
}

export interface Buff {
  id: string;
  name: string;
  icon: string;
  duration: number;
  type: 'buff' | 'debuff';
  description: string;
}

export interface GuildMember {
  id: string;
  name: string;
  class: string;
  level: number;
  online: boolean;
  rank: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  progress: number;
  maxProgress: number;
  points: number;
  completed: boolean;
}

export interface PremiumItem {
  id: string;
  name: string;
  icon: string;
  price: number;
  currency: 'gems' | 'tokens';
  boost?: string;
  description: string;
}

export const initialCharacter: Character = {
  name: "Hero",
  level: 11,
  class: "Warrior",
  subclass: "Champion",
  race: "Human",
  type: "Humanoid",
  subtype: "Mortal",
  strength: 16,
  dexterity: 14,
  constitution: 15,
  intelligence: 9,
  wisdom: 10,
  charisma: 11,
  armorClass: 16,
  initiative: 2,
  speed: 30,
  hp: 125,
  maxHp: 125,
  mp: 48,
  maxMp: 48,
  stamina: 100,
  maxStamina: 100,

  critRate: 5,
  critDamage: 150,
  haste: 0,
  armorPenetration: 5,
  magicPenetration: 0,
  blockChance: 15,

  equipment: {
    mainHand: {
      id: "w1",
      name: "Longsword",
      type: "Weapon",
      subtype: "Martial Melee",
      damage: "1d8+3",
      levelReq: 1,
      rarity: "common"
    },
    chest: {
      id: "a1",
      name: "Chain Mail",
      slot: "Chest",
      armorClassValue: 16,
      levelReq: 1,
      rarity: "common"
    }
  },

  gold: 0,
  gems: 0,
  tokens: 0,
  xp: 0,
  xpRequired: 1420,
  subscriptionLevel: 5,
  portrait: "⚔️",
};

export const inventoryItems: (InventoryItem | null)[][] = [
  [
    { id: 'i1', name: 'Sun Blade', icon: '🔆', quality: 'legendary', type: 'weapon', stats: '1d8+2 Radiant' },
    { id: 'i2', name: 'Staff of Power', icon: '🪄', quality: 'epic', type: 'weapon', stats: '+2 AC, +2 Spell Attack' },
    { id: 'i3', name: 'Mithral Armor', icon: '🛡️', quality: 'epic', type: 'armor', stats: 'AC 18, No Stealth Disadvantage' },
    { id: 'i4', name: 'Amulet of Health', icon: '📿', quality: 'rare', type: 'accessory', stats: 'Constitution set to 19' },
    { id: 'i5', name: 'Wand of Magic Missiles', icon: '🌟', quality: 'rare', type: 'weapon', stats: 'Casts Magic Missile' },
    { id: 'i6', name: 'Helm of Telepathy', icon: '⛑️', quality: 'epic', type: 'helmet', stats: 'Read Thoughts' },
  ],
  [
    { id: 'i7', name: 'Potion of Healing', icon: '🧪', quality: 'common', type: 'consumable', count: 14 },
    { id: 'i8', name: 'Potion of Mana', icon: '💧', quality: 'common', type: 'consumable', count: 4 },
    { id: 'i9', name: 'Scroll of Revivify', icon: '📜', quality: 'rare', type: 'consumable', count: 2 },
    { id: 'i10', name: 'Diamond', icon: '💎', quality: 'epic', type: 'material', count: 2 },
    { id: 'i11', name: 'Goodberry', icon: '🍒', quality: 'common', type: 'material', count: 10 },
    { id: 'i12', name: 'Thieves\' Tools', icon: '🗝️', quality: 'uncommon', type: 'tool', count: 1 },
  ],
  [
    { id: 'i13', name: 'Elven Bread', icon: '🥖', quality: 'uncommon', type: 'material', count: 6 },
    { id: 'i14', name: 'Arrows', icon: '🏹', quality: 'common', type: 'material', count: 42 },
    { id: 'i15', name: 'Torch', icon: '🔥', quality: 'common', type: 'material', count: 3 },
    null,
    { id: 'i16', name: 'Dragon Scale', icon: '🐉', quality: 'legendary', type: 'quest' },
    null,
  ],
  [
    null,
    { id: 'i17', name: 'Throwing Dagger', icon: '🗡️', quality: 'common', type: 'consumable', count: 40 },
    null,
    { id: 'i18', name: 'Map to the Lair', icon: '🗺️', quality: 'rare', type: 'quest' },
    null,
    null,
  ],
];

export const quests: Quest[] = Array.from({ length: 40 }).map((_, i) => {
  const isMain = i < 25;
  
  if (isMain) {
    const act = Math.min(12, Math.floor(i / (25 / 12)) + 1);
    const chapter = (act - 1) * 10 + (i % 2) * 5 + 1;
    const DND_REGIONS = ["Sword Coast", "Neverwinter", "Waterdeep", "Baldur's Gate", "Icewind Dale", "Chult", "Underdark", "Avernus", "Feywild", "Shadowfell", "City of Brass", "Mount Celestia"];
    const region = DND_REGIONS[act - 1];
    
    return {
      id: `m${i+1}`,
      name: `Campaign ${act} - Ch ${chapter}: Journey to ${region}`,
      description: `Embark on an adventure to ${region} and uncover its secrets.`,
      progress: i === 0 ? 1 : 0,
      maxProgress: 5,
      xpReward: 1000 * act,
      goldReward: 500 * act,
      type: 'main',
      active: i === 0,
    };
  } else {
    const sideId = i - 25;
    const ER_NPCS = ["Ranni", "Blaidd", "Alexander", "Millicent", "Patches"];
    return {
      id: `s${sideId+1}`,
      name: `Side Quest: ${ER_NPCS[sideId % 5]}'s Request`,
      description: `Assist ${ER_NPCS[sideId % 5]} with their journey in the Lands Between.`,
      progress: 0,
      maxProgress: 10,
      xpReward: 1500,
      goldReward: 800,
      type: 'side',
      active: sideId < 3,
    };
  }
});

export const dungeons: DungeonEntry[] = [
  { 
    id: 'd1', name: 'Goblin Caves', type: 'Dungeon', level: 1, maxLevel: 10, players: '1-3', difficulty: 'Normal', icon: '🏕️', rating: 4.2, status: 'Beginner',
    mobs: [{ name: 'Cave Goblin', level: 2, hp: 50, type: 'Humanoid', element: 'Earth' }],
    bosses: [{ name: 'Goblin Chief', level: 5, hp: 300, type: 'Humanoid', element: 'Earth', lootTable: ['Rusty Sword', 'Goblin Coins'] }]
  },
  { 
    id: 't1', name: 'Trial of the Initiate', type: 'Trial', level: 10, players: '1', difficulty: 'Hard', icon: '⚔️', rating: 3.8, status: 'Test',
    mobs: [],
    bosses: [{ name: 'Swordmaster Illusion', level: 10, hp: 800, type: 'Construct', element: 'Light', lootTable: ['Initiate Badge'] }]
  },
  { 
    id: 'd2', name: 'Erdorspring Ruins', type: 'Dungeon', level: 15, maxLevel: 30, players: '5', difficulty: 'Hard', icon: '🏔️', rating: 3.8, status: 'Popular',
    mobs: [{ name: 'Stone Golem', level: 18, hp: 450, type: 'Elemental', element: 'Earth' }],
    bosses: [{ name: 'Ancient Guardian', level: 25, hp: 2000, type: 'Elemental', element: 'Earth', lootTable: ['Guardian Fragment', 'Earth Rune'] }]
  },
  { 
    id: 'r1', name: 'Blackrathing Citadel', type: 'Raid', level: 30, maxLevel: 50, players: '10', difficulty: 'Elite', icon: '🏰', rating: 4.5, status: 'Weekly',
    mobs: [{ name: 'Citadel Guard', level: 35, hp: 1200, type: 'Humanoid', element: 'Dark' }],
    bosses: [{ name: 'Lord Blackrath', level: 50, hp: 15000, type: 'Undead', element: 'Dark', lootTable: ['Blackwood Blade', 'Citadel Armor'] }]
  },
  { 
    id: 't2', name: 'Crucible of Fire', type: 'Trial', level: 100, players: '5', difficulty: 'Mythic', icon: '🔥', rating: 4.8, status: 'High Tier',
    mobs: [{ name: 'Lava Spawn', level: 100, hp: 8000, type: 'Elemental', element: 'Fire' }],
    bosses: [{ name: 'Ignis the Charred', level: 120, hp: 120000, type: 'Elemental', element: 'Fire', lootTable: ['Molten Core', 'Flame Woven Robes'] }]
  },
  { 
    id: 'd3', name: 'Miar Deep', type: 'Dungeon', level: 250, maxLevel: 350, players: '5', difficulty: 'Legendary', icon: '☠️', status: 'Endgame',
    mobs: [{ name: 'Deep Lurker', level: 280, hp: 45000, type: 'Aberration', element: 'Water' }],
    bosses: [{ name: 'Leviathan of Miar', level: 350, hp: 850000, type: 'Beast', element: 'Water', lootTable: ['Leviathan Scale', 'Tidal Wand'] }]
  },
  { 
    id: 'r2', name: 'Celestial Spire', type: 'Raid', level: 500, maxLevel: 600, players: '25', difficulty: 'Divine', icon: '✨', rating: 4.9, status: 'Guild Raid',
    mobs: [{ name: 'Spire Warden', level: 520, hp: 150000, type: 'Celestial', element: 'Light' }],
    bosses: [{ name: 'Archangel Seraphim', level: 600, hp: 5000000, type: 'Celestial', element: 'Light', lootTable: ['Halo of Grace', 'Seraphic Wings'] }]
  },
  { 
    id: 't3', name: 'Void Nexus End', type: 'Trial', level: 720, players: '1-10', difficulty: 'Infinite', icon: '🌌', rating: 5.0, status: 'Pinnacle',
    mobs: [{ name: 'Void Manifest', level: 720, hp: 500000, type: 'Aberration', element: 'Dark' }],
    bosses: [{ name: 'The Entropy Matrix', level: 720, hp: 99999999, type: 'Outer', element: 'Dark', lootTable: ['Amulet of the End', 'Singularity Edge'] }]
  },
];

export const worldEvents: WorldEvent[] = [
  { id: 'e1', name: 'Conksion Laer', description: 'therness ot', timeLeft: '2h 15m', type: 'guild', reward: '500 XP', icon: '⚔️' },
  { id: 'e2', name: 'Blackrathing', description: 'Findemendes: this', timeLeft: '45m', type: 'dungeon', reward: '1200 XP + Gear', icon: '🏚️' },
  { id: 'e3', name: 'Frekenting', description: 'findlentess of renna', timeLeft: '3h 30m', type: 'world', reward: '800 XP', icon: '🌍' },
  { id: 'e4', name: 'Well', description: 'feep prges', timeLeft: '1h 20m', type: 'event', reward: '600 XP', icon: '💧' },
  { id: 'e5', name: 'Errant', description: 'Final Boss: Easy Efire', timeLeft: '6h', type: 'boss', reward: '3000 XP + Legendary', icon: '🐉' },
];

export const mapLocations: MapLocation[] = [
  // Continent 1: Gilenor
  { id: 'c1', name: 'Gilinora', x: 20, y: 30, type: 'continent', level: '1-100', continent: 'Gilinora' },
  { id: 'k1', name: 'Kingdom of Misthalin', x: 22, y: 32, type: 'kingdom', level: '1-20', continent: 'Gilinora', country: 'Misthalin' },
  { id: 'k2', name: 'Asgarnia', x: 18, y: 28, type: 'kingdom', level: '20-40', continent: 'Gilinora', country: 'Asgarnia' },
  { id: 'l1', name: 'Lumbridge Castle', x: 22, y: 34, type: 'city', level: '1-10', continent: 'Gilinora', country: 'Misthalin', biome: 'Grassland', subBiome: 'Plains', zoneClass: 'Safe', active: true },
  { id: 'l2', name: 'Varrock Center', x: 24, y: 28, type: 'city', level: '10-20', continent: 'Gilinora', country: 'Misthalin', biome: 'Grassland', subBiome: 'Urban', zoneClass: 'Safe' },
  { id: 'l3', name: 'Falador Square', x: 16, y: 29, type: 'city', level: '20-30', continent: 'Gilinora', country: 'Asgarnia', biome: 'Forest', subBiome: 'Urban' },
  
  // Continent 2: The Lands Between
  { id: 'c2', name: 'The Lands Between', x: 70, y: 50, type: 'continent', level: '1-150', continent: 'The Lands Between' },
  { id: 'k3', name: 'Limgrave', x: 65, y: 70, type: 'kingdom', level: '1-40', continent: 'The Lands Between', country: 'Limgrave' },
  { id: 'k4', name: 'Liurnia of the Lakes', x: 60, y: 50, type: 'kingdom', level: '40-70', continent: 'The Lands Between', country: 'Liurnia' },
  { id: 'k5', name: 'Caelid', x: 85, y: 65, type: 'kingdom', level: '60-100', continent: 'The Lands Between', country: 'Caelid' },
  { id: 'k6', name: 'Altus Plateau', x: 70, y: 35, type: 'kingdom', level: '80-120', continent: 'The Lands Between', country: 'Altus' },
  { id: 'k7', name: 'Mountaintops of the Giants', x: 80, y: 20, type: 'kingdom', level: '120-150', continent: 'The Lands Between', country: 'Mountaintops' },
  
  // Specific ER Locations
  { id: 'l4', name: 'Church of Elleh', x: 65, y: 72, type: 'zone', level: '1-10', continent: 'The Lands Between', country: 'Limgrave', biome: 'Forest', subBiome: 'Ruins', zoneClass: 'Safe', active: true },
  { id: 'l5', name: 'Stormveil Castle', x: 62, y: 65, type: 'dungeon', level: '30-40', continent: 'The Lands Between', country: 'Limgrave', biome: 'Mountain', subBiome: 'Castle', zoneClass: 'Legacy Dungeon' },
  { id: 'l6', name: 'Raya Lucaria Academy', x: 60, y: 45, type: 'dungeon', level: '50-70', continent: 'The Lands Between', country: 'Liurnia', biome: 'Lake', subBiome: 'Magic Academy', zoneClass: 'Legacy Dungeon' },
  { id: 'l7', name: 'Redmane Castle', x: 90, y: 70, type: 'boss', level: '70-90', continent: 'The Lands Between', country: 'Caelid', biome: 'Wasteland', subBiome: 'Rot', zoneClass: 'Festival' },
  { id: 'l8', name: 'Leyndell, Royal Capital', x: 72, y: 35, type: 'city', level: '90-120', continent: 'The Lands Between', country: 'Altus', biome: 'Plateau', subBiome: 'Golden City', zoneClass: 'Legacy Dungeon' },
  
  // Continent 3: Azerothian Reaches
  { id: 'c3', name: 'Kalimos', x: 15, y: 80, type: 'continent', level: '1-80', continent: 'Kalimos' },
  { id: 'k8', name: 'Durotar Wastes', x: 18, y: 75, type: 'kingdom', level: '1-20', continent: 'Kalimos', country: 'Durotar' },
  { id: 'l9', name: 'Orgrim\'s Hold', x: 18, y: 72, type: 'city', level: '10-80', continent: 'Kalimos', country: 'Durotar', biome: 'Desert', subBiome: 'Canyon', zoneClass: 'Horde Capital' },

  // Continent 4: Oseria
  { id: 'c4', name: 'Oseria', x: 80, y: 85, type: 'continent', level: '1-60', continent: 'Oseria' },
  { id: 'k9', name: 'Victoria Island', x: 85, y: 85, type: 'kingdom', level: '10-30', continent: 'Oseria', country: 'Victoria' },
  { id: 'l10', name: 'Henesys', x: 85, y: 88, type: 'city', level: '10-20', continent: 'Oseria', country: 'Victoria', biome: 'Forest', subBiome: 'Mushroom Village' },
  
  // Continent 5: Valisthea
  { id: 'c5', name: 'Valisthea', x: 40, y: 15, type: 'continent', level: '100-200', continent: 'Valisthea' },
  { id: 'l11', name: 'The Crystalline Dominion', x: 40, y: 15, type: 'city', level: '150-200', continent: 'Valisthea', country: 'Dominion', biome: 'Crystal', subBiome: 'Aetherial' },
];

export const chatMessages: ChatMessage[] = [
  { id: 'c1', channel: 'all', sender: 'Alex', message: 'Heading to Emberfrost!', timestamp: '10:43' },
  { id: 'c2', channel: 'guild', sender: 'Mira', message: 'Need backup at Darkwood..', timestamp: '10:48' },
  { id: 'c3', channel: 'all', sender: 'Red', message: 'ONG, Alcot |Quest: Last Reltc updated.', timestamp: '10:77' },
  { id: 'c4', channel: 'party', sender: 'Kare', message: 'On my way!', timestamp: '12:46' },
  { id: 'c5', channel: 'all', sender: 'Htorm', message: 'Hiahu. Erci canino', timestamp: '12:46' },
  { id: 'c6', channel: 'guild', sender: 'Alex', message: 'Heading to Emberfrost!', timestamp: '12:48' },
  { id: 'c7', channel: 'guild', sender: 'Mira', message: 'Need backup at Darkwood..', timestamp: '12:48' },
  { id: 'c8', channel: 'all', sender: 'Red', message: 'ONG, Alcot |Quest: Last Reltc updated.', timestamp: '12:43' },
  { id: 'c9', channel: 'all', sender: 'Stre', message: 'On my way!', timestamp: '12:48' },
];

export const buffs: Buff[] = [
  { id: 'b1', name: 'Poisoned', icon: '☠️', duration: 30, type: 'debuff', description: 'Disadvantage on attack rolls and ability checks' },
  { id: 'b2', name: 'Charmed', icon: '💕', duration: 60, type: 'debuff', description: 'Cannot attack the charmer' },
  { id: 'b3', name: 'Frightened', icon: '😱', duration: 45, type: 'debuff', description: 'Disadvantage on ability checks and attack rolls' },
  { id: 'b4', name: 'Bless', icon: '✨', duration: 90, type: 'buff', description: 'Roll 1d4 and add to attack rolls or saving throws' },
  { id: 'b5', name: 'Haste', icon: '⚡', duration: 30, type: 'buff', description: 'Double speed, +2 AC, advantage on DEX saves, 1 extra action' },
  { id: 'b6', name: 'Shield of Faith', icon: '🛡️', duration: 120, type: 'buff', description: '+2 bonus to AC' },
  { id: 'b7', name: 'Mage Armor', icon: '🔵', duration: 60, type: 'buff', description: 'Base AC becomes 13 + DEX modifier' },
];

export const guildMembers: GuildMember[] = [
  { id: 'g1', name: 'Trampensum', level: 45, class: 'Paladin', online: true, rank: 'Officer' },
  { id: 'g2', name: 'Iporig', level: 38, class: 'Mage', online: true, rank: 'Member' },
  { id: 'g3', name: 'Othey', level: 52, class: 'Ranger', online: false, rank: 'Elder' },
];

export const achievements: Achievement[] = [
  { id: 'a1', name: 'Passages', description: 'Complete 50 dungeons', progress: 43, maxProgress: 50, points: 150, completed: false },
  { id: 'a2', name: 'Berathades', description: 'Defeat 100 elite monsters', progress: 100, maxProgress: 100, points: 200, completed: true },
  { id: 'a3', name: 'Kerathos', description: 'Reach Level 50', progress: 11, maxProgress: 50, points: 500, completed: false },
  { id: 'a4', name: 'Betzaflion', description: 'Win 25 PvP matches', progress: 18, maxProgress: 25, points: 300, completed: false },
  { id: 'a5', name: 'Freendy', description: 'Join a guild', progress: 1, maxProgress: 1, points: 50, completed: true },
];

export const premiumItems: PremiumItem[] = [
  { id: 'p1', name: 'EXP Boost', icon: '⭐', price: 0, currency: 'gems', boost: '3.5%', description: 'Boost experience gain for 7 days' },
  { id: 'p2', name: 'Mount: War Bear', icon: '🐻', price: 1200, currency: 'gems', description: 'Epic War Bear mount with +30% speed' },
  { id: 'p3', name: 'Pet: Ember Wolf', icon: '🐺', price: 2500, currency: 'gems', description: 'Loyal Ember Wolf pet companion' },
  { id: 'p4', name: 'Ender Wolf', icon: '🐺', price: 800, currency: 'tokens', description: 'Dark variant Ender Wolf' },
  { id: 'p5', name: 'Toner Lisca', icon: '🔮', price: 650, currency: 'tokens', description: 'Magical toner for gear enhancement' },
];

export const dndSpells = [
  // Level 0 (Cantrips)
  { name: 'Magma Burst', level: 0, school: 'Evocation', damage: '1d10 Fire', element: 'Fire', subElement: 'Magma' },
  { name: 'Plasma Arc', level: 0, school: 'Evocation', damage: '1d12 Fire', element: 'Fire', subElement: 'Plasma' },
  { name: 'Ray of Frost', level: 0, school: 'Evocation', damage: '1d8 Water', element: 'Water', subElement: 'Ice' },
  { name: 'Sacred Flame', level: 0, school: 'Evocation', damage: '1d8 Light', element: 'Light', subElement: 'Holy' },
  { name: 'Eldritch Blast', level: 0, school: 'Evocation', damage: '1d10 Dark', element: 'Dark', subElement: 'Void' },
  { name: 'Thaumaturgy', level: 0, school: 'Transmutation', damage: 'Utility', element: 'Nature', subElement: 'Flora' },
  { name: 'Guidance', level: 0, school: 'Divination', damage: 'Buff', element: 'Light', subElement: 'Holy' },
  // Level 1
  { name: 'Ash Cloud', level: 1, school: 'Conjuration', damage: 'Utility', element: 'Fire', subElement: 'Ash' },
  { name: 'Ice Shard', level: 1, school: 'Evocation', damage: '2d8 Water', element: 'Water', subElement: 'Ice' },
  { name: 'Cure Wounds', level: 1, school: 'Evocation', damage: 'Healing', element: 'Light', subElement: 'Holy' },
  { name: 'Inflict Wounds', level: 1, school: 'Necromancy', damage: '3d10 Dark', element: 'Dark', subElement: 'Abyssal' },
  { name: 'Thunderwave', level: 1, school: 'Evocation', damage: '2d8 Air', element: 'Air', subElement: 'Storm' },
  { name: 'Burning Hands', level: 1, school: 'Evocation', damage: '3d6 Fire', element: 'Fire', subElement: 'Magma' },
  { name: 'Mage Armor', level: 1, school: 'Abjuration', damage: 'Utility', element: 'Earth', subElement: 'Crystal' },
  { name: 'Sleep', level: 1, school: 'Enchantment', damage: 'Utility', element: 'Dark', subElement: 'Shadow' },
  { name: 'Shield', level: 1, school: 'Abjuration', damage: '+5 AC', element: 'Air', subElement: 'Vacuum' },
  // Level 2
  { name: 'Vapor Form', level: 2, school: 'Transmutation', damage: '+10 AC', element: 'Water', subElement: 'Vapor' },
  { name: 'Crystalize', level: 2, school: 'Abjuration', damage: '+15 Block', element: 'Earth', subElement: 'Crystal' },
  { name: 'Holy Smite', level: 2, school: 'Evocation', damage: '5d8 Light', element: 'Light', subElement: 'Holy' },
  { name: 'Venom Fangs', level: 2, school: 'Transmutation', damage: '4d4 Nature', element: 'Nature', subElement: 'Venom' },
  { name: 'Spiritual Weapon', level: 2, school: 'Evocation', damage: '1d8 Light', element: 'Light', subElement: 'Holy' },
  { name: 'Hold Person', level: 2, school: 'Enchantment', damage: 'Utility', element: 'Dark', subElement: 'Shadow' },
  { name: 'Misty Step', level: 2, school: 'Conjuration', damage: 'Utility', element: 'Air', subElement: 'Vacuum' },
  { name: 'Web', level: 2, school: 'Conjuration', damage: 'Utility', element: 'Nature', subElement: 'Flora' },
  // Level 3
  { name: 'Blood Rend', level: 3, school: 'Necromancy', damage: '4d6 Water', element: 'Water', subElement: 'Blood' },
  { name: 'Lightning Strike', level: 3, school: 'Evocation', damage: '8d6 Air', element: 'Air', subElement: 'Lightning' },
  { name: 'Fungal Bloom', level: 3, school: 'Necromancy', damage: 'Healing', element: 'Nature', subElement: 'Fungal' },
  { name: 'Fireball', level: 3, school: 'Evocation', damage: '8d6 Fire', element: 'Fire', subElement: 'Magma' },
  { name: 'Dispel Magic', level: 3, school: 'Abjuration', damage: 'Utility', element: 'Light', subElement: 'Radiant' },
  { name: 'Revivify', level: 3, school: 'Necromancy', damage: 'Healing', element: 'Light', subElement: 'Radiant' },
  { name: 'Haste', level: 3, school: 'Transmutation', damage: 'Utility', element: 'Air', subElement: 'Lightning' },
  { name: 'Spirit Guardians', level: 3, school: 'Conjuration', damage: '3d8 Light', element: 'Light', subElement: 'Holy' },
  { name: 'Fly', level: 3, school: 'Transmutation', damage: 'Utility', element: 'Air', subElement: 'Storm' },
  // Level 4
  { name: 'Storm Call', level: 4, school: 'Evocation', damage: '10d6 Air', element: 'Air', subElement: 'Storm' },
  { name: 'Abyssal Gaze', level: 4, school: 'Divination', damage: 'Utility', element: 'Dark', subElement: 'Abyssal' },
  { name: 'Polymorph', level: 4, school: 'Transmutation', damage: 'Utility', element: 'Nature', subElement: 'Flora' },
  { name: 'Dimension Door', level: 4, school: 'Conjuration', damage: 'Utility', element: 'Air', subElement: 'Vacuum' },
  { name: 'Wall of Fire', level: 4, school: 'Evocation', damage: '5d8 Fire', element: 'Fire', subElement: 'Plasma' },
  { name: 'Banishment', level: 4, school: 'Abjuration', damage: 'Utility', element: 'Light', subElement: 'Radiant' },
  // Level 5
  { name: 'Radiant Dawn', level: 5, school: 'Evocation', damage: '12d10 Light', element: 'Light', subElement: 'Radiant' },
  { name: 'Void Eruption', level: 5, school: 'Conjuration', damage: '15d8 Dark', element: 'Dark', subElement: 'Void' },
  { name: 'Cone of Cold', level: 5, school: 'Evocation', damage: '8d8 Water', element: 'Water', subElement: 'Ice' },
  { name: 'Mass Cure Wounds', level: 5, school: 'Evocation', damage: 'Healing', element: 'Light', subElement: 'Holy' },
  { name: 'Hold Monster', level: 5, school: 'Enchantment', damage: 'Utility', element: 'Dark', subElement: 'Shadow' },
  { name: 'Scrying', level: 5, school: 'Divination', damage: 'Utility', element: 'Dark', subElement: 'Void' },
  // Level 6
  { name: 'Chain Lightning', level: 6, school: 'Evocation', damage: '10d8 Air', element: 'Air', subElement: 'Lightning' },
  { name: 'Heal', level: 6, school: 'Evocation', damage: 'Healing', element: 'Light', subElement: 'Radiant' },
  { name: 'Sunbeam', level: 6, school: 'Evocation', damage: '6d8 Light', element: 'Light', subElement: 'Solar' },
  { name: 'Disintegrate', level: 6, school: 'Transmutation', damage: '10d6+40 Earth', element: 'Earth', subElement: 'Sand' },
  // Level 7
  { name: 'Finger of Death', level: 7, school: 'Necromancy', damage: '7d8+30 Dark', element: 'Dark', subElement: 'Void' },
  { name: 'Teleport', level: 7, school: 'Conjuration', damage: 'Utility', element: 'Air', subElement: 'Vacuum' },
  { name: 'Fire Storm', level: 7, school: 'Evocation', damage: '7d10 Fire', element: 'Fire', subElement: 'Ash' },
  { name: 'Divine Word', level: 7, school: 'Evocation', damage: 'Utility/Kill', element: 'Light', subElement: 'Holy' },
  // Level 8
  { name: 'Sunburst', level: 8, school: 'Evocation', damage: '12d6 Light', element: 'Light', subElement: 'Solar' },
  { name: 'Earthquake', level: 8, school: 'Evocation', damage: '50 Earth', element: 'Earth', subElement: 'Metal' },
  { name: 'Power Word Stun', level: 8, school: 'Enchantment', damage: 'Utility', element: 'Dark', subElement: 'Void' },
  { name: 'Mind Blank', level: 8, school: 'Abjuration', damage: 'Utility', element: 'Air', subElement: 'Vacuum' },
  // Level 9
  { name: 'Meteor Swarm', level: 9, school: 'Evocation', damage: '40d6 Fire', element: 'Fire', subElement: 'Magma' },
  { name: 'Power Word Kill', level: 9, school: 'Enchantment', damage: 'Fatal', element: 'Dark', subElement: 'Void' },
  { name: 'Time Stop', level: 9, school: 'Transmutation', damage: 'Utility', element: 'Air', subElement: 'Vacuum' },
  { name: 'Wish', level: 9, school: 'Conjuration', damage: 'Infinite', element: 'Light', subElement: 'Radiant' },
];

export const hotbarSkills = [
  { key: '1',  name: 'Action Surge',        icon: '⚔️',   type: 'melee', cooldown: 3 },
  { key: '2',  name: 'Fireball',            icon: '☄️',   type: 'magic', cooldown: 8 },
  { key: '3',  name: 'Magic Missile',       icon: '🌟',   type: 'magic', cooldown: 2 },
  { key: '4',  name: 'Misty Step',          icon: '💨',   type: 'utility', cooldown: 1 },
  { key: '5',  name: 'Bless',               icon: '✨',   type: 'buff', cooldown: 15 },
  { key: 'Q',  name: 'Potion of Healing',   icon: '🧪',   type: 'heal', cooldown: 1 },
  { key: 'E',  name: 'Second Wind',         icon: '🛡️',   type: 'heal', cooldown: 1 },
  { key: 'R',  name: 'Meteor Swarm',        icon: '🌠',   type: 'magic', cooldown: 5 },
  { key: 'T',  name: 'Haste',               icon: '⚡', type: 'buff', cooldown: 12 },
  { key: 'F',  name: 'Sneak Attack',        icon: '🩸',   type: 'melee', cooldown: 2 },
  { key: 'F1', name: 'Summon Steed',        icon: '🐎',   type: 'mount', cooldown: 2 },
  { key: 'F2', name: 'Find Familiar',       icon: '🦉',   type: 'summon', cooldown: 30 },
];

export const dndSkills = [
  { name: 'Acrobatics', stat: 'dexterity' },
  { name: 'Animal Handling', stat: 'wisdom' },
  { name: 'Arcana', stat: 'intelligence' },
  { name: 'Athletics', stat: 'strength' },
  { name: 'Deception', stat: 'charisma' },
  { name: 'History', stat: 'intelligence' },
  { name: 'Insight', stat: 'wisdom' },
  { name: 'Intimidation', stat: 'charisma' },
  { name: 'Investigation', stat: 'intelligence' },
  { name: 'Medicine', stat: 'wisdom' },
  { name: 'Nature', stat: 'intelligence' },
  { name: 'Perception', stat: 'wisdom' },
  { name: 'Performance', stat: 'charisma' },
  { name: 'Persuasion', stat: 'charisma' },
  { name: 'Religion', stat: 'intelligence' },
  { name: 'Sleight of Hand', stat: 'dexterity' },
  { name: 'Stealth', stat: 'dexterity' },
  { name: 'Survival', stat: 'wisdom' },
];

export const GAME_RACES = [
  'Human', 'Elf', 'Dwarf', 'Dragonborn', 'Half-Elf', 'Half-Orc', 'Halfling', 'Gnome', 'Tiefling'
];

export const GAME_CLASSES: Record<string, string[]> = {
  Barbarian: ['Path of the Berserker', 'Path of the Totem Warrior'],
  Bard: ['College of Lore', 'College of Valor'],
  Cleric: ['Life Domain', 'Light Domain', 'Trickery Domain'],
  Druid: ['Circle of the Land', 'Circle of the Moon'],
  Fighter: ['Champion', 'Battle Master', 'Eldritch Knight'],
  Monk: ['Way of the Open Hand', 'Way of Shadow'],
  Paladin: ['Oath of Devotion', 'Oath of Vengeance'],
  Ranger: ['Hunter', 'Beast Master'],
  Rogue: ['Thief', 'Assassin', 'Arcane Trickster'],
  Sorcerer: ['Draconic Bloodline', 'Wild Magic'],
  Warlock: ['The Fiend', 'The Archfey', 'The Great Old One'],
  Wizard: ['School of Evocation', 'School of Abjuration']
};

export const GAME_TYPES: Record<string, string[]> = {
  'Humanoid': ['Mortal', 'Fey-touched', 'Cursed'],
  'Undead': ['Skeletal', 'Spectral', 'Vampiric'],
  'Beast': ['Feral', 'Awakened', 'Lycanthrope'],
  'Dragon': ['Wyvren', 'Drake', 'Ancient'],
  'Celestial': ['Divine', 'Fallen', 'Watcher']
};

export const ELEMENTS: Record<string, string[]> = {
  'Fire': ['Magma', 'Plasma', 'Ash'],
  'Water': ['Ice', 'Vapor', 'Blood'],
  'Earth': ['Crystal', 'Metal', 'Sand'],
  'Air': ['Lightning', 'Storm', 'Vacuum'],
  'Light': ['Radiant', 'Holy', 'Solar'],
  'Dark': ['Void', 'Shadow', 'Abyssal'],
  'Nature': ['Venom', 'Flora', 'Fungal']
};

export const SPELL_SCHOOLS: Record<string, string[]> = {
  'Evocation': ['Destruction', 'Channeling'],
  'Conjuration': ['Summoning', 'Creation'],
  'Abjuration': ['Warding', 'Banishment'],
  'Necromancy': ['Reanimation', 'Soul-binding'],
  'Illusion': ['Phantasm', 'Glamour'],
  'Transmutation': ['Alteration', 'Enhancement'],
  'Divination': ['Scrying', 'Foresight'],
  'Enchantment': ['Compulsion', 'Charm']
};

export const WEAPON_TYPES: Record<string, string[]> = {
  'Sword': ['Longsword', 'Greatsword', 'Rapier', 'Katana'],
  'Axe': ['Hand Axe', 'Battleaxe', 'Halberd'],
  'Mace': ['Morningstar', 'Warhammer', 'Flail'],
  'Dagger': ['Stiletto', 'Kris', 'Dirk'],
  'Bow': ['Longbow', 'Shortbow', 'Crossbow'],
  'Staff': ['Quarterstaff', 'Wand', 'Scepter'],
  'Catalyst': ['Tome', 'Orb', 'Talisman']
};

export const ARMOR_TYPES: Record<string, string[]> = {
  'Cloth': ['Robe', 'Tunic', 'Vestments'],
  'Leather': ['Jerkin', 'Brigandine', 'Hide'],
  'Mail': ['Chainmail', 'Scale', 'Ringmail'],
  'Plate': ['Full Plate', 'Half Plate', 'Splint']
};

export const STATUS_EFFECTS: Record<string, string> = {
  'Bleed': 'Deals physical damage over time and reduces healing.',
  'Burn': 'Deals fire damage over time and reduces armor by 15%.',
  'Freeze': 'Stops movement and increases physical damage taken by 20%.',
  'Shock': 'Micro-stuns and reduces attack speed by 30%.',
  'Poison': 'Deals nature damage over time.',
  'Stun': 'Incapacitates the target completely.',
  'Silence': 'Prevents the casting of magical spells.',
  'Blind': 'Reduces hit chance by 50%.',
  'Curse': 'Reduces all stats and sub-stats by 10%.'
};
