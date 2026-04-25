export interface Character {
  name: string;
  level: number;
  class: string;
  race: string;
  strength: number;
  dexterity: number;
  intelligence: number;
  vitality: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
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

export interface DungeonEntry {
  id: string;
  name: string;
  level: number;
  players: string;
  difficulty: string;
  icon: string;
  rating?: number;
  status?: string;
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
  type: 'city' | 'dungeon' | 'boss' | 'zone';
  level: string;
  active?: boolean;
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
  race: "Human",
  strength: 25,
  dexterity: 22,
  intelligence: 18,
  vitality: 20,
  hp: 1250,
  maxHp: 1350,
  mp: 480,
  maxMp: 480,
  gold: 257,
  gems: 35,
  tokens: 35,
  xp: 21375,
  xpRequired: 44000,
  subscriptionLevel: 5,
  portrait: "⚔️",
};

export const inventoryItems: (InventoryItem | null)[][] = [
  [
    { id: 'i1', name: 'Shadowsteel Sword', icon: '⚔️', quality: 'rare', type: 'weapon', stats: '+120 ATK, +15 STR' },
    { id: 'i2', name: 'Ironclad Armor', icon: '🛡️', quality: 'uncommon', type: 'armor', stats: '+200 DEF' },
    { id: 'i3', name: 'Amulet of Fate', icon: '📿', quality: 'epic', type: 'accessory', stats: '+35 INT, +20 CRIT' },
    { id: 'i4', name: 'Speed Boots', icon: '👢', quality: 'rare', type: 'boots', stats: '+45 AGI' },
    { id: 'i5', name: 'Ring of Power', icon: '💍', quality: 'legendary', type: 'ring', stats: '+50 all stats' },
    { id: 'i6', name: 'War Helm', icon: '⛑️', quality: 'uncommon', type: 'helmet', stats: '+80 DEF' },
  ],
  [
    { id: 'i7', name: 'Health Potion', icon: '🧪', quality: 'common', type: 'consumable', count: 8 },
    { id: 'i8', name: 'Mana Elixir', icon: '💧', quality: 'uncommon', type: 'consumable', count: 5 },
    { id: 'i9', name: 'Fire Scroll', icon: '📜', quality: 'rare', type: 'consumable', count: 3 },
    { id: 'i10', name: 'Dragon Scale', icon: '🐉', quality: 'epic', type: 'material', count: 2 },
    { id: 'i11', name: 'Moonstone', icon: '💎', quality: 'rare', type: 'gem', count: 6 },
    { id: 'i12', name: 'Ancient Key', icon: '🗝️', quality: 'epic', type: 'quest' },
  ],
  [
    { id: 'i13', name: 'Iron Ore', icon: '⛏️', quality: 'common', type: 'material', count: 24 },
    { id: 'i14', name: 'Silk Thread', icon: '🧵', quality: 'common', type: 'material', count: 12 },
    { id: 'i15', name: 'Darkwood', icon: '🪵', quality: 'uncommon', type: 'material', count: 7 },
    null,
    { id: 'i16', name: 'Chaos Shard', icon: '🔮', quality: 'legendary', type: 'material' },
    null,
  ],
  [
    null,
    { id: 'i17', name: 'Smoke Bomb', icon: '💨', quality: 'common', type: 'consumable', count: 4 },
    null,
    { id: 'i18', name: 'Binding Stone', icon: '🪨', quality: 'rare', type: 'quest' },
    null,
    null,
  ],
];

export const quests: Quest[] = [
  { id: 'q1', name: 'The Abyssal Depths', description: 'Explore the newly opened Abyssal Depths dungeon and defeat the final boss.', progress: 2, maxProgress: 5, xpReward: 5000, goldReward: 200, type: 'main', active: true },
  { id: 'q2', name: 'Guild Contract: Supplies', description: 'Collect 10 Iron Ore and 5 Darkwood for the Guild.', progress: 8, maxProgress: 10, xpReward: 1500, goldReward: 75, type: 'guild', active: true },
  { id: 'q3', name: 'Daily: Arena Battles', description: 'Win 3 matches in the Solo Arena today.', progress: 1, maxProgress: 3, xpReward: 800, goldReward: 50, type: 'daily', active: true },
  { id: 'q4', name: 'Hunt: Ember Wolves', description: 'Kill 20 Ember Wolves in the Emberfrost region.', progress: 12, maxProgress: 20, xpReward: 2200, goldReward: 100, type: 'side', active: true },
  { id: 'q5', name: 'Grim Coast Secrets', description: 'Discover all hidden locations along the Grim Coast.', progress: 3, maxProgress: 8, xpReward: 3000, goldReward: 150, type: 'side', active: false },
];

export const dungeons: DungeonEntry[] = [
  { id: 'd1', name: 'World Lore', level: 10, players: '1', difficulty: 'Normal', icon: '📖', rating: 4.2, status: 'Training' },
  { id: 'd2', name: 'Erdorspring', level: 15, players: '5', difficulty: 'Hard', icon: '🏔️', rating: 3.8, status: 'Favorites' },
  { id: 'd3', name: 'Blackrathing', level: 22, players: '5', difficulty: 'Elite', icon: '⚫', rating: 4.5, status: 'Recommended: this' },
  { id: 'd4', name: 'Borce Fluions', level: 18, players: '10', difficulty: 'Raid', icon: '🏰', rating: 4.0 },
  { id: 'd5', name: 'Miar', level: 30, players: '25', difficulty: 'Mythic', icon: '☠️', status: 'Ranked Favorites borders' },
  { id: 'd6', name: 'Barh', level: 12, players: '3', difficulty: 'Easy', icon: '🏕️', status: 'Linrior' },
];

export const worldEvents: WorldEvent[] = [
  { id: 'e1', name: 'Conksion Laer', description: 'therness ot', timeLeft: '2h 15m', type: 'guild', reward: '500 XP', icon: '⚔️' },
  { id: 'e2', name: 'Blackrathing', description: 'Findemendes: this', timeLeft: '45m', type: 'dungeon', reward: '1200 XP + Gear', icon: '🏚️' },
  { id: 'e3', name: 'Frekenting', description: 'findlentess of renna', timeLeft: '3h 30m', type: 'world', reward: '800 XP', icon: '🌍' },
  { id: 'e4', name: 'Well', description: 'feep prges', timeLeft: '1h 20m', type: 'event', reward: '600 XP', icon: '💧' },
  { id: 'e5', name: 'Errant', description: 'Final Boss: Easy Efire', timeLeft: '6h', type: 'boss', reward: '3000 XP + Legendary', icon: '🐉' },
];

export const mapLocations: MapLocation[] = [
  { id: 'l1', name: 'Sundale', x: 62, y: 18, type: 'city', level: '1-10' },
  { id: 'l2', name: 'Emberfrost', x: 82, y: 22, type: 'city', level: '20-30', active: true },
  { id: 'l3', name: 'Blackfern', x: 45, y: 38, type: 'city', level: '10-20' },
  { id: 'l4', name: 'Everfall', x: 88, y: 40, type: 'dungeon', level: '25-35' },
  { id: 'l5', name: 'Geetin Coast', x: 72, y: 48, type: 'zone', level: '15-25', active: true },
  { id: 'l6', name: 'Mythreach', x: 38, y: 58, type: 'dungeon', level: '30-40' },
  { id: 'l7', name: 'Grim Coast', x: 68, y: 72, type: 'zone', level: '35-45' },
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
  { id: 'b1', name: 'Terror Rouse', icon: '💀', duration: 8.9, type: 'debuff', description: 'Reduces defense by 25%' },
  { id: 'b2', name: 'Solitet Roses', icon: '🌹', duration: 225, type: 'buff', description: 'Increases healing by 30%' },
  { id: 'b3', name: 'Red Buff', icon: '🔴', duration: 120, type: 'buff', description: 'Attack +50% for 2 minutes' },
  { id: 'b4', name: 'Fortify', icon: '🛡️', duration: 45, type: 'buff', description: 'Defense +40' },
  { id: 'b5', name: 'Swift Feet', icon: '⚡', duration: 30, type: 'buff', description: 'Movement +25%' },
  { id: 'b6', name: 'Ancient Blessing', icon: '✨', duration: 600, type: 'buff', description: 'XP gain +15%' },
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

export const hotbarSkills = [
  { key: '1', icon: '⚔️', name: 'Slash', cooldown: 0 },
  { key: '2', icon: '🛡️', name: 'Shield Bash', cooldown: 3 },
  { key: '3', icon: '🔥', name: 'Fireball', cooldown: 0 },
  { key: '4', icon: '⚡', name: 'Lightning', cooldown: 8 },
  { key: '5', icon: '💊', name: 'Heal', cooldown: 0 },
  { key: '6', icon: '🌀', name: 'Whirlwind', cooldown: 0 },
  { key: '7', icon: '🗡️', name: 'Stab', cooldown: 0 },
  { key: '8', icon: '💣', name: 'Bomb', cooldown: 12 },
  { key: '9', icon: '🔮', name: 'Arcane', cooldown: 0 },
  { key: '0', icon: '🧪', name: 'Potion', cooldown: 0 },
];
