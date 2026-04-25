import { useState, useEffect } from "react";
import {
  initialCharacter,
  inventoryItems,
  quests,
  dungeons,
  worldEvents,
  mapLocations,
  chatMessages as initialChat,
  buffs,
  guildMembers,
  achievements,
  premiumItems,
  hotbarSkills,
  type ChatMessage,
  type InventoryItem,
  type Character,
} from "./gameData";
import { MainMenu, CharacterSelection, CharacterCreation } from './components/StartScreens';
import { soundManager } from './SoundManager';
import TopHUD from "./components/TopHUD";
import DraggableWindow from "./components/DraggableWindow";
import CharacterPanel from "./components/CharacterPanel";
import InventoryPanel from "./components/InventoryPanel";
import MapPanel from "./components/MapPanel";
import DungeonPanel from "./components/DungeonPanel";
import WorldEventsPanel from "./components/WorldEventsPanel";
import GuildPanel from "./components/GuildPanel";
import ChatPanel from "./components/ChatPanel";
import PremiumShopPanel from "./components/PremiumShopPanel";
import HotBar from "./components/HotBar";
import BuffsPanel from "./components/BuffsPanel";
import AchievementsPanel from "./components/AchievementsPanel";
import SkillsPanel from "./components/SkillsPanel";
import SpellbookPanel from "./components/SpellbookPanel";
import SettingsPanel from "./components/SettingsPanel";
import WorldViewport from "./components/WorldViewport";
import SkillTreePanel from "./components/SkillTreePanel";

type LeftNavTab = 'character' | 'quests' | 'map' | 'talents' | 'skills' | 'spellbook' | 'inventory' | 'crafting' | 'guild' | 'dungeons' | 'achievements' | 'premium' | 'encounter' | 'settings' | 'chat' | 'smithing' | 'groupFinder' | 'runeBook';

const NAV_ITEMS: { key: LeftNavTab; label: string; icon: string }[] = [
  { key: 'character', label: 'Character', icon: '⚔️' },
  { key: 'inventory', label: 'Inventory', icon: '🎒' },
  { key: 'quests', label: 'Quests', icon: '📜' },
  { key: 'skills', label: 'Skills', icon: '✨' },
  { key: 'talents', label: 'Talents', icon: '⭐' },
  { key: 'spellbook', label: 'Spells', icon: '📖' },
  { key: 'runeBook', label: 'Runes', icon: '🗿' },
  { key: 'smithing', label: 'Smithing', icon: '⚒️' },
  { key: 'groupFinder', label: 'Groups', icon: '👥' },
  { key: 'map', label: 'Map', icon: '🗺️' },
  { key: 'guild', label: 'Guild', icon: '🛡️' },
  { key: 'dungeons', label: 'Dungeons', icon: '🏰' },
  { key: 'achievements', label: 'Trophies', icon: '🏆' },
  { key: 'premium', label: 'Store', icon: '💎' },
  { key: 'settings', label: 'Settings', icon: '⚙️' },
  { key: 'chat', label: 'Chat', icon: '💬' },
];

import SmithingPanel from './components/SmithingPanel';
import GroupFinderPanel from './components/GroupFinderPanel';
import RuneBookPanel from './components/RuneBookPanel';

export default function App() {
  const [gameState, setGameState] = useState<'menu' | 'select' | 'create' | 'playing'>('menu');
  const [character, setCharacter] = useState(initialCharacter);
  const [windows, setWindows] = useState<Record<string, boolean>>({
    character: true,
    inventory: false,
    quests: true,
    guild: false,
    dungeons: false,
    achievements: false,
    premium: false,
    skills: false,
    talents: false,
    spellbook: false,
    runeBook: false,
    smithing: false,
    groupFinder: false,
    map: false,
    encounter: false,
    settings: false,
    chat: true,
  });

  const toggleWindow = (key: LeftNavTab) => {
    soundManager.playUIClick();
    setWindows(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialChat);
  
  const handleRoll = (name: string, modifier: number) => {
    const roll = Math.floor(Math.random() * 20) + 1;
    const total = roll + modifier;
    const sign = modifier >= 0 ? '+' : '';
    const newMsg: ChatMessage = {
      id: `roll-${Date.now()}`,
      channel: 'system',
      sender: 'System',
      message: `[Actions] You rolled ${name}: ${roll} ${sign}${modifier} = ${total}`,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
    };
    setChatMessages(prev => [...prev.slice(-49), newMsg]);
  };

  const handleCastSpell = (spellName: string, damageStr: string) => {
    const newMsg: ChatMessage = {
      id: `cast-${Date.now()}`,
      channel: 'combat',
      sender: 'System',
      message: `[Combat] You cast ${spellName}! (${damageStr})`,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
    };
    setChatMessages(prev => [...prev.slice(-49), newMsg]);
  };
  const [inventoryState, setInventoryState] = useState<(InventoryItem | null)[][]>(inventoryItems);

  const handleMoveItem = (fromRow: number, fromCol: number, toRow: number, toCol: number) => {
    setInventoryState(prev => {
       const newInv = prev.map(row => [...row]);
       const temp = newInv[fromRow][fromCol];
       newInv[fromRow][fromCol] = newInv[toRow][toCol];
       newInv[toRow][toCol] = temp;
       return newInv;
    });
  };

  const handleEquipItem = (invRow: number, invCol: number, targetSlot: string) => {
    const item = inventoryState[invRow][invCol] as NonNullable<InventoryItem>;
    if (!item) return;

    // Validate simple item type constraints roughly
    // In a real app we'd map inventory 'weapon' to slot 'mainHand' / 'offHand'
    // For now we allow anything mapped for simplicity

    setInventoryState(prev => {
        const newInv = prev.map(row => [...row]);
        const currentEquip = character.equipment ? character.equipment[targetSlot as keyof NonNullable<Character['equipment']>] : undefined;
        
        let invItemToPutBack: InventoryItem | null = null;
        if (currentEquip) {
            invItemToPutBack = {
                id: currentEquip.id,
                name: currentEquip.name,
                icon: targetSlot === 'mainHand' ? '⚔️' : '🛡️',
                quality: currentEquip.rarity as any,
                type: (targetSlot === 'helmet' || targetSlot === 'legs' || targetSlot === 'chest') ? 'armor' : 'weapon' as any,
                stats: currentEquip.damage || `AC ${currentEquip.armorClassValue}`,
                upgradeLevel: currentEquip.upgradeLevel,
                enchantment: currentEquip.enchantment,
            };
        }
        newInv[invRow][invCol] = invItemToPutBack;
        return newInv;
    });

    setCharacter(prev => {
        const newEquipment = { ...(prev.equipment || {}) };
        (newEquipment as any)[targetSlot] = {
            id: item.id,
            name: item.name,
            type: item.type === 'weapon' ? 'Weapon' : 'Armor',
            subtype: 'Equipped',
            damage: item.stats || '1d4',
            armorClassValue: parseInt((item.stats || '').replace('AC ', '')) || 10,
            levelReq: 1,
            rarity: item.quality,
            slot: targetSlot,
            upgradeLevel: item.upgradeLevel,
            enchantment: item.enchantment,
        };
        return { ...prev, equipment: newEquipment };
    });
  };

  const handleUnequipItem = (slot: string, toRow: number, toCol: number) => {
      const equipKey = slot as keyof NonNullable<Character['equipment']>;
      const equip = character.equipment?.[equipKey];
      if (!equip) return;
      
      const targetInvItem = inventoryState[toRow][toCol];
      if (targetInvItem) {
          handleEquipItem(toRow, toCol, slot);
          return;
      }

      const invItemToPutBack: InventoryItem = {
          id: equip.id,
          name: equip.name,
          icon: equip.damage ? '⚔️' : '🛡️',
          quality: equip.rarity as any,
          type: equip.damage ? 'weapon' : 'armor',
          stats: equip.damage || `AC ${equip.armorClassValue}`,
          upgradeLevel: equip.upgradeLevel,
          enchantment: equip.enchantment,
      };

      setInventoryState(prev => {
          const newInv = prev.map(row => [...row]);
          newInv[toRow][toCol] = invItemToPutBack;
          return newInv;
      });

      setCharacter(prev => {
          const newEquipment = { ...(prev.equipment || {}) };
          delete newEquipment[equipKey];
          return { ...prev, equipment: newEquipment };
      });
  };

  const [activeChatTab, setActiveChatTab] = useState<'all' | 'char' | 'global' | 'party' | 'guild'>('all');
  const [selectedQuest, setSelectedQuest] = useState<string | null>(quests[0]?.id ?? null);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [cooldowns, setCooldowns] = useState<Record<string, number>>({});
  const [enemy, setEnemy] = useState<{name: string, hp: number, maxHp: number, ac: number, modifier: number, log: string[]} | null>(null);

  const startEncounter = (customEnemy?: {name: string, hp: number}) => {
    soundManager.playMagicSpell();
    let picked;
    if (customEnemy) {
       picked = { name: customEnemy.name, maxHp: customEnemy.hp, ac: 15, modifier: +5 };
    } else {
      const enemies = [
        { name: "Margit, the Fell Omen", maxHp: 800, ac: 15, modifier: +6 },
        { name: "Godrick the Grafted", maxHp: 1200, ac: 14, modifier: +5 },
        { name: "Rennala, Queen of the Full Moon", maxHp: 1500, ac: 12, modifier: +7 },
        { name: "Starscourge Radahn", maxHp: 2500, ac: 18, modifier: +9 },
        { name: "Astel, Naturalborn of the Void", maxHp: 2400, ac: 16, modifier: +8 },
        { name: "Morgott, the Omen King", maxHp: 2600, ac: 17, modifier: +10 },
        { name: "Fire Giant", maxHp: 4000, ac: 14, modifier: +11 },
        { name: "Godskin Duo", maxHp: 3200, ac: 16, modifier: +10 },
        { name: "Malekith, the Black Blade", maxHp: 2800, ac: 18, modifier: +13 },
        { name: "Sir Gideon Ofnir, the All-Knowing", maxHp: 1800, ac: 14, modifier: +8 },
        { name: "Godfrey, First Elden Lord", maxHp: 3500, ac: 19, modifier: +12 },
        { name: "Radagon of the Golden Order", maxHp: 3800, ac: 20, modifier: +14 },
        { name: "Elden Beast", maxHp: 4400, ac: 18, modifier: +15 },
        { name: "Malenia, Blade of Miquella", maxHp: 3000, ac: 16, modifier: +12 },
        { name: "Mohg, Lord of Blood", maxHp: 2800, ac: 17, modifier: +11 },
        { name: "Dragonlord Placidusax", maxHp: 4200, ac: 19, modifier: +13 },
        { name: "Rykard, Lord of Blasphemy", maxHp: 3600, ac: 15, modifier: +9 },
        { name: "Tree Sentinel", maxHp: 600, ac: 18, modifier: +5 },
        { name: "Crucible Knight", maxHp: 500, ac: 22, modifier: +7 },
        { name: "Godrick Soldier", maxHp: 120, ac: 12, modifier: +2 },
        { name: "Omen", maxHp: 400, ac: 13, modifier: +5 }
      ];
      picked = enemies[Math.floor(Math.random() * enemies.length)];
    }
    setEnemy({ ...picked, hp: picked.maxHp, log: [`You encountered a ${picked.name}!`] });
    if (!windows.encounter) toggleWindow('encounter' as LeftNavTab);
  };

  const handleLootAndExit = () => {
    soundManager.playUIHover();
    if (enemy) {
      setChatMessages(prev => [...prev.slice(-49), {
        id: `loot-${Date.now()}`,
        channel: 'system',
        sender: 'System',
        message: `You looted the ${enemy.name}! Found some shiny coins.`,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      }]);
    }
    setEnemy(null);
    setWindows(prev => ({ ...prev, encounter: false }));
  };

  const handleAttack = () => {
    if (!enemy) return;
    if ((character.stamina ?? 100) < 15) {
      soundManager.playError();
      setChatMessages(prev => [...prev.slice(-49), {
        id: `sys-${Date.now()}`,
        channel: 'system',
        sender: 'System',
        message: 'Not enough stamina to attack!',
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      }]);
      return;
    }

    soundManager.playSwordSwing();

    setCharacter(prev => ({
      ...prev,
      stamina: Math.max(0, (prev.stamina ?? 100) - 15)
    }));

    const roll = Math.floor(Math.random() * 20) + 1;
    const modifier = Math.floor((character.strength - 10) / 2);
    const total = roll + modifier;
    
    let msg = `[You] Rolled 1d20 + ${modifier} = ${total} vs AC ${enemy.ac}.`;
    let damage = 0;
    if (total >= enemy.ac || roll === 20) {
      // Hit!
      damage = Math.floor(Math.random() * 8) + 1 + modifier; // 1d8 + str
      msg += ` HIT! Dealt ${damage} damage.`;
    } else {
      msg += ` MISS.`;
    }

    const newHp = Math.max(0, enemy.hp - damage);
    let logAdd = [msg];

    if (newHp <= 0) {
      logAdd.push(`You defeated the ${enemy.name}! Gained 50 XP & 10 Gold.`);
      setCharacter(prev => ({
        ...prev,
        xp: prev.xp + 50,
        gold: prev.gold + 10,
      }));
    } else {
      // Enemy attack back
      const eRoll = Math.floor(Math.random() * 20) + 1;
      const eTotal = eRoll + enemy.modifier;
      let eDamage = 0;
      let eMsg = `[Enemy] Rolled 1d20 + ${enemy.modifier} = ${eTotal} vs AC ${character.armorClass}.`;
      if (eTotal >= character.armorClass || eRoll === 20) {
        eDamage = Math.floor(Math.random() * 6) + 1; // 1d6 damage
        eMsg += ` HIT! Took ${eDamage} dmg.`;
        setCharacter(prev => ({ ...prev, hp: Math.max(0, prev.hp - eDamage) }));
      } else {
        eMsg += ` MISS.`;
      }
      logAdd.push(eMsg);
    }
    
    setEnemy({
      ...enemy,
      hp: newHp,
      log: [...enemy.log, ...logAdd].slice(-10) // keep last 10 messages
    });
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCharacter(prev => ({
        ...prev,
        hp: Math.min(prev.maxHp, prev.hp + 2),
        mp: Math.min(prev.maxMp, prev.mp + 5),
        stamina: Math.min(prev.maxStamina ?? 100, (prev.stamina ?? 100) + 10),
      }));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCooldowns(prev => {
        const updated = { ...prev };
        for (const key of Object.keys(updated)) {
          if (updated[key] > 0) updated[key] = Math.max(0, updated[key] - 1);
        }
        return updated;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in chat or input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      const num = parseInt(e.key);
      if (!isNaN(num) && num >= 1 && num <= 9) {
        const idx = num - 1;
        const skill = hotbarSkills[idx];
        if (skill) {
          triggerSkill(skill.key, skill.cooldown);
        }
      } else if (e.key === '0') {
        const skill = hotbarSkills[9];
        if (skill) {
          triggerSkill(skill.key, skill.cooldown);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cooldowns]);

  const sendChat = () => {
    if (!chatInput.trim()) return;
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      channel: activeChatTab === 'guild' ? 'guild' : activeChatTab === 'party' ? 'party' : 'all',
      sender: character.name,
      message: chatInput,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
    };
    setChatMessages(prev => [...prev, newMsg]);
    setChatInput('');
  };

  const triggerSkill = (key: string, skillCd: number) => {
    if (skillCd > 0 && cooldowns[key] > 0) {
      soundManager.playError();
      return;
    }
    const skill = hotbarSkills.find(s => s.key === key);
    
    if (skill) {
      if (skill.type === 'magic') soundManager.playMagicSpell();
      else if (skill.type === 'heal') soundManager.playHeal();
      else if (skill.type === 'buff') soundManager.playBuff();
      else soundManager.playSwordSwing();

      setChatMessages(prev => [...prev.slice(-30), {
        id: `cd-${Date.now()}`,
        channel: 'combat' as const,
        sender: 'System',
        message: `[Action] You used ${skill.name}!`,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      }]);
    } else {
      soundManager.playSwordSwing();
    }

    if (skillCd > 0) setCooldowns(prev => ({ ...prev, [key]: skillCd }));
  };

  if (gameState === 'menu') return <MainMenu onPlay={() => setGameState('select')} />;
  if (gameState === 'select') return <CharacterSelection onSelect={(c) => { setCharacter(c); setGameState('playing'); }} onCreate={() => setGameState('create')} />;
  if (gameState === 'create') return <CharacterCreation onFinish={(c) => { setCharacter(c); setGameState('playing'); }} onBack={() => setGameState('select')} />;

  return (
    <div className="flex flex-col w-screen h-screen overflow-hidden bg-background" style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", fontSize: '11px' }}>

      {/* ── TOP HUD ── */}
      <TopHUD character={character} />

      {/* ── MAIN PANEL ROW ── */}
      <div className="flex flex-1 min-h-0 gap-[2px] px-[2px] pt-[2px] overflow-hidden">
        {/* ── CENTER / WORLD AREA ── */}
        <div className="flex-1 relative flex overflow-hidden bg-black border border-[hsl(38,30%,22%)] shadow-[inset_0_0_20px_rgba(0,0,0,1)]">
          {/* Base Layer: 3D Viewport fills everything */}
          <div className="absolute inset-0 z-0">
             <WorldViewport />
          </div>

          {/* Absolute Overlays (Fixed UI Elements) */}
          <div className="absolute top-2 right-2 z-10">
            <BuffsPanel buffs={buffs} />
          </div>
          {windows.chat && (
            <div className="absolute bottom-2 left-2 z-10 w-[300px] h-[200px] flex flex-col bg-black/60 rounded border border-[hsl(38,30%,22%)] overflow-hidden">
              <ChatPanel
                messages={chatMessages}
                input={chatInput}
                setInput={setChatInput}
                onSend={sendChat}
                activeTab={activeChatTab}
                setActiveTab={setActiveChatTab}
              />
            </div>
          )}

          {/* Draggable Windows Layer */}
          <div className="absolute inset-0 pointer-events-none z-30">
            <DraggableWindow id="character" title="Character" isOpen={windows.character} onClose={() => toggleWindow('character')} defaultX={80} defaultY={20} width={180}>
              <CharacterPanel character={character} onUpdate={(updates) => setCharacter((prev) => ({ ...prev, ...updates }))} onRollStat={handleRoll} onEquipItem={handleEquipItem} />
            </DraggableWindow>

            <DraggableWindow id="skills" title="Proficiencies (Skills)" isOpen={windows.skills} onClose={() => toggleWindow('skills')} defaultX={300} defaultY={50} width={180} height={300}>
              <div className="flex flex-col h-full bg-black/50">
                <SkillsPanel character={character} onRollSkill={handleRoll} />
              </div>
            </DraggableWindow>

            <DraggableWindow id="talents" title="Talent Tree" isOpen={windows.talents} onClose={() => toggleWindow('talents')} defaultX={350} defaultY={80} width={420} height={350}>
              <SkillTreePanel />
            </DraggableWindow>

            <DraggableWindow id="spellbook" title="Spellbook" isOpen={windows.spellbook} onClose={() => toggleWindow('spellbook')} defaultX={320} defaultY={70} width={200} height={250}>
              <div className="flex flex-col h-full bg-black/50">
                <SpellbookPanel character={character} onCastSpell={handleCastSpell} />
              </div>
            </DraggableWindow>

            <DraggableWindow id="map" title="World Map" isOpen={windows.map} onClose={() => toggleWindow('map')} defaultX={150} defaultY={100} width={500} height={350}>
              <div className="flex flex-col h-full bg-black/50 overflow-hidden">
                <MapPanel
                  locations={mapLocations}
                  selectedLocation={selectedLocation}
                  setSelectedLocation={setSelectedLocation}
                />
              </div>
            </DraggableWindow>

            <DraggableWindow id="inventory" title="Backpack" isOpen={windows.inventory} onClose={() => toggleWindow('inventory')} defaultX={900} defaultY={100} width={180} height={300}>
              <div className="flex flex-col h-full bg-black/50">
                <InventoryPanel items={inventoryState} hoveredItem={hoveredItem} setHoveredItem={setHoveredItem} onMoveItem={handleMoveItem} onUnequipItem={handleUnequipItem} />
              </div>
            </DraggableWindow>

            <DraggableWindow id="dungeons" title="Dungeon Finder" isOpen={windows.dungeons} onClose={() => toggleWindow('dungeons')} defaultX={280} defaultY={20} width={180} height={200}>
              <DungeonPanel dungeons={dungeons} onEnter={startEncounter} />
            </DraggableWindow>

            <DraggableWindow id="guild" title="Guild" isOpen={windows.guild} onClose={() => toggleWindow('guild')} defaultX={500} defaultY={100} width={200} height={250}>
              <div className="flex flex-col h-full bg-[hsl(220,18%,11%)]">
                <div className="p-2 border-b border-[hsl(38,30%,22%)] flex justify-between items-center bg-black/30 text-[9px]">
                  <span style={{ color: 'hsl(38 75% 65%)' }}>Eternal Vanguard</span>
                  <div className="flex items-center gap-1">
                    <span style={{ color: 'hsl(38 60% 60%)' }}>Lv</span>
                    <span style={{ color: 'hsl(38 80% 68%)' }} className="font-bold">27</span>
                  </div>
                </div>
                <div className="flex-1 overflow-auto bg-black/50">
                  <GuildPanel guildMembers={guildMembers} />
                </div>
              </div>
            </DraggableWindow>

            <DraggableWindow id="encounter" title="Combat Encounter" isOpen={windows.encounter} onClose={() => toggleWindow('encounter')} defaultX={400} defaultY={300} width={250} height={200}>
              <div className="flex flex-col h-full bg-[hsl(220,18%,11%)] p-2">
                {enemy ? (
                  <>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold" style={{ color: 'hsl(0,70%,60%)' }}>{enemy.name}</span>
                      <span className="text-[9px]">AC: {enemy.ac}</span>
                    </div>
                    <div className="stat-bar bg-red-950 mb-2">
                      <div className="stat-bar-fill hp-bar transition-all" style={{ width: `${Math.max(0, (enemy.hp / enemy.maxHp) * 100)}%` }} />
                    </div>
                    <div className="text-[9px] mb-1 flex justify-between">
                      <span>HP: {enemy.hp}/{enemy.maxHp}</span>
                    </div>
                    <div className="flex-1 overflow-y-auto mb-2 bg-black/50 p-1 rounded text-[8px] flex flex-col gap-[2px]">
                      {enemy.log.map((l, i) => (
                        <span key={i} style={{ color: l.includes('HIT') ? 'hsl(38,80%,60%)' : 'hsl(0,0%,70%)' }}>{l}</span>
                       ))}
                    </div>
                    {enemy.hp > 0 ? (
                      <button className="nav-btn py-1 font-bold text-[9px]" onClick={() => { soundManager.playUIClick(); handleAttack(); }}>Swing Weapon (1d20)</button>
                    ) : (
                      <button className="nav-btn py-1 font-bold text-[9px] bg-[hsl(120,40%,30%)]" onClick={handleLootAndExit}>Loot & Exit</button>
                    )}
                  </>
                ) : (
                  <div className="flex items-center justify-center h-full text-[10px]">No active encounter.</div>
                )}
              </div>
            </DraggableWindow>

            <DraggableWindow id="achievements" title="Achievements" isOpen={windows.achievements} onClose={() => toggleWindow('achievements')} defaultX={700} defaultY={50} width={180} height={300}>
              <AchievementsPanel achievements={achievements} />
            </DraggableWindow>

            <DraggableWindow id="settings" title="Options / Keybinds" isOpen={windows.settings} onClose={() => toggleWindow('settings')} defaultX={200} defaultY={100} width={320} height={400}>
              <SettingsPanel onClose={() => toggleWindow('settings')} />
            </DraggableWindow>

            <DraggableWindow id="premium" title="Premium Shop" isOpen={windows.premium} onClose={() => toggleWindow('premium')} defaultX={350} defaultY={200} width={300} height={150}>
              <div className="flex gap-[3px] p-[3px] overflow-x-auto h-full">
                {premiumItems.map(item => <PremiumShopPanel key={item.id} item={item} />)}
              </div>
            </DraggableWindow>

            <DraggableWindow id="quests" title="Quests Log" isOpen={windows.quests} onClose={() => toggleWindow('quests')} defaultX={window.innerWidth - 250 > 800 ? 800 : window.innerWidth - 220} defaultY={50} width={200} height={300}>
              <div className="flex flex-col overflow-y-auto h-full">
                {quests.map((entry, i) => (
                  <div
                    key={entry.id}
                    className="flex items-start gap-[5px] py-[4px] px-[5px]"
                    style={{ borderBottom: '1px solid hsl(38 20% 14%)', cursor: 'pointer', background: selectedQuest === entry.id ? 'hsl(38 20% 20%)' : 'transparent' }}
                    onClick={() => setSelectedQuest(entry.id)}
                  >
                    <div className="shrink-0 flex items-center justify-center rounded" style={{ width: '26px', height: '26px', background: 'hsl(220 20% 14%)', border: '1px solid hsl(38 28% 20%)', fontSize: '13px' }}>
                      {entry.type === 'main' ? '📖' : '📜'}
                    </div>
                    <div className="flex flex-col flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold truncate text-[9px]" style={{ color: 'hsl(38 80% 70%)' }}>{entry.name}</span>
                      </div>
                      <div className="text-[8px] leading-tight mt-0.5" style={{ color: 'hsl(38 25% 48%)' }}>{entry.description}</div>
                      {entry.active && <div className="text-[7px] mt-[1px]" style={{ color: 'hsl(120 55% 50%)' }}>● Active ({entry.progress}/{entry.maxProgress})</div>}
                    </div>
                  </div>
                ))}
                {/* Silver Knights section */}
                <div className="p-[4px] border-t" style={{ borderColor: 'hsl(38 22% 17%)' }}>
                  <div className="flex items-center justify-between mb-[3px]">
                    <span className="text-[9px] font-bold" style={{ color: 'hsl(38 75% 65%)' }}>Silver Knights</span>
                    <span className="text-[8px]" style={{ color: 'hsl(120 55% 52%)' }}>Priority ↑</span>
                  </div>
                  {['Rennierting', 'Coming Battle Salla', 'Dawond'].map((item, i) => (
                    <div key={i} className="flex items-center gap-1 py-[1px]">
                      <span style={{ color: 'hsl(43 80% 52%)', fontSize: '8px' }}>◆</span>
                      <span className="text-[8px]" style={{ color: 'hsl(38 45% 58%)' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </DraggableWindow>

          </div>
        </div>
      </div>

      {/* ── BOTTOM NAV MENU ── */}
      <nav className="flex shrink-0 z-40 bg-[hsl(220,18%,11%)] border-t border-[hsl(38,30%,22%)] overflow-x-auto justify-center p-1 gap-1 custom-scrollbar">
        {NAV_ITEMS.map(item => (
          <button
            key={item.key}
            onClick={() => toggleWindow(item.key)}
            onMouseEnter={() => soundManager.playUIHover()}
            className={`nav-btn flex items-center gap-[4px] py-[4px] px-[8px] text-[10px] ${windows[item.key] ? 'active' : ''}`}
            style={{ flexShrink: 0 }}
          >
            <span style={{ fontSize: '14px' }}>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* ── BOTTOM HOTBAR ── */}
      <HotBar
        skills={hotbarSkills}
        cooldowns={cooldowns}
        onSkillUse={triggerSkill}
        character={character}
      />
    </div>
  );
}
