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
} from "./gameData";
import TopHUD from "./components/TopHUD";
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

type LeftNavTab = 'character' | 'quests' | 'map' | 'talents' | 'skills' | 'inventory' | 'crafting' | 'guild' | 'settings';

const NAV_ITEMS: { key: LeftNavTab; label: string; icon: string }[] = [
  { key: 'character', label: 'Character', icon: '⚔️' },
  { key: 'quests', label: 'Quests', icon: '📜' },
  { key: 'map', label: 'Map', icon: '🗺️' },
  { key: 'talents', label: 'Talents', icon: '⭐' },
  { key: 'skills', label: 'Skills', icon: '✨' },
  { key: 'inventory', label: 'Inventory', icon: '🎒' },
  { key: 'crafting', label: 'Crafting', icon: '⚒️' },
  { key: 'guild', label: 'Guild', icon: '🏰' },
  { key: 'settings', label: 'Settings', icon: '⚙️' },
];

export default function App() {
  const [character, setCharacter] = useState(initialCharacter);
  const [activeNav, setActiveNav] = useState<LeftNavTab>('character');
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialChat);
  const [activeChatTab, setActiveChatTab] = useState<'all' | 'char' | 'global' | 'party' | 'guild'>('all');
  const [selectedQuest, setSelectedQuest] = useState<string | null>(quests[0]?.id ?? null);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [cooldowns, setCooldowns] = useState<Record<string, number>>({});

  useEffect(() => {
    const timer = setInterval(() => {
      setCharacter(prev => ({
        ...prev,
        hp: Math.min(prev.maxHp, prev.hp + 2),
        mp: Math.min(prev.maxMp, prev.mp + 5),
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
    if (skillCd > 0 && cooldowns[key] > 0) return;
    if (skillCd > 0) setCooldowns(prev => ({ ...prev, [key]: skillCd }));
    const skill = hotbarSkills.find(s => s.key === key);
    if (skill) {
      setChatMessages(prev => [...prev.slice(-30), {
        id: `cd-${Date.now()}`,
        channel: 'combat' as const,
        message: `You used ${skill.name}!`,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      }]);
    }
  };

  return (
    <div className="flex flex-col w-screen h-screen overflow-hidden bg-background" style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", fontSize: '11px' }}>

      {/* ── TOP HUD ── */}
      <TopHUD character={character} />

      {/* ── MAIN PANEL ROW ── */}
      <div className="flex flex-1 min-h-0 gap-[2px] px-[2px] pt-[2px] overflow-hidden">

        {/* ─ COL 1: Left nav ─ */}
        <nav className="panel flex flex-col shrink-0" style={{ width: '68px' }}>
          <div className="panel-header justify-center text-[8px] py-[3px]">Menu</div>
          <div className="flex flex-col gap-[2px] p-1 flex-1 overflow-y-auto">
            {NAV_ITEMS.map(item => (
              <button
                key={item.key}
                onClick={() => setActiveNav(item.key)}
                className={`nav-btn flex-col gap-[1px] py-[5px] px-1 text-[8px] ${activeNav === item.key ? 'active' : ''}`}
              >
                <span style={{ fontSize: '13px' }}>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </nav>

        {/* ─ COL 2: Character panel (top) + Dungeon Finder (bottom) ─ */}
        <div className="flex flex-col gap-[2px] shrink-0 overflow-hidden" style={{ width: '178px' }}>
          <CharacterPanel character={character} />
          <DungeonPanel dungeons={dungeons} />
        </div>

        {/* ─ COL 3: Inventory (top) + Guild (mid) + World Events (bottom) ─
              This matches the reference: inventory grid fills top half,
              guild member list + world events fill the lower half         ─ */}
        <div className="flex flex-col gap-[2px] shrink-0 overflow-hidden" style={{ width: '178px' }}>
          {/* Inventory occupies the top portion */}
          <div className="flex overflow-hidden" style={{ height: '52%' }}>
            <InventoryPanel
              items={inventoryItems}
              hoveredItem={hoveredItem}
              setHoveredItem={setHoveredItem}
            />
          </div>
          {/* Guild fills the middle */}
          <div className="shrink-0 overflow-hidden" style={{ height: '24%' }}>
            <GuildPanel guildMembers={guildMembers} />
          </div>
          {/* World Events fills the rest */}
          <div className="flex-1 overflow-hidden min-h-0">
            <WorldEventsPanel worldEvents={worldEvents} />
          </div>
        </div>

        {/* ─ COL 4+5 CENTER: Map terrain (left) + Quest list (right), then Premium + Chat below ─
              This matches the reference: map terrain on left side of center area,
              quest list on right side, with premium shop and chat below         ─ */}
        <div className="flex flex-col gap-[2px] flex-1 min-w-0 overflow-hidden">
          {/* Upper: Map terrain + quest list side by side */}
          <div className="flex gap-[2px] flex-1 min-h-0 overflow-hidden">
            <MapPanel
              locations={mapLocations}
              selectedLocation={selectedLocation}
              setSelectedLocation={setSelectedLocation}
            />
            {/* Quest entries panel — to the right of the terrain map, matching the reference */}
            <div className="panel flex flex-col shrink-0 overflow-hidden" style={{ width: '178px' }}>
              <div className="panel-header">Quests</div>
              <div className="flex flex-col overflow-y-auto flex-1">
                {[
                  { icon: '🏟️', title: 'Solo Arena', sub: 'Trial Experiments, Slickpus roppwlor', id: 'A4933' },
                  { icon: '⚔️', title: 'Team Arena', sub: 'Ranked Matches, Slupson Maesters', id: '' },
                  { icon: '🏰', title: 'Dungeon Raids', sub: 'Conted Dungeons, dungeon this Digest!', id: '' },
                  { icon: '📋', title: 'Daily Guests', sub: '', id: 'A5933' },
                  { icon: '🎉', title: 'Plascies Festival', sub: 'Fierenced or Godliness i and in Poroon lens', id: '' },
                  { icon: '⚒️', title: 'Crafting Buff', sub: 'Frement: atterppting crafting', id: '' },
                  { icon: '🏦', title: 'Bank Burt', sub: 'Free permutable Coar arg burfts', id: '' },
                ].map((entry, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-[5px] py-[4px] px-[5px]"
                    style={{ borderBottom: '1px solid hsl(38 20% 14%)', cursor: 'pointer' }}
                    onClick={() => setSelectedQuest(quests[i % quests.length]?.id ?? null)}
                  >
                    <div className="shrink-0 flex items-center justify-center rounded" style={{ width: '26px', height: '26px', background: 'hsl(220 20% 14%)', border: '1px solid hsl(38 28% 20%)', fontSize: '13px' }}>
                      {entry.icon}
                    </div>
                    <div className="flex flex-col flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold truncate text-[9px]" style={{ color: 'hsl(38 80% 70%)' }}>{entry.title}</span>
                        {entry.id && <span className="text-[8px] shrink-0" style={{ color: 'hsl(43 80% 55%)' }}>{entry.id}</span>}
                      </div>
                      {entry.sub && <div className="text-[8px] leading-tight" style={{ color: 'hsl(38 25% 48%)' }}>{entry.sub}</div>}
                      {i === 0 && <div className="text-[7px] mt-[1px]" style={{ color: 'hsl(120 55% 50%)' }}>● Active</div>}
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
            </div>
          </div>

          {/* Lower: Premium Shop (fixed height) */}
          <div className="panel shrink-0" style={{ height: '105px' }}>
            <div className="panel-header">Premium Srop</div>
            <div className="flex gap-[3px] p-[3px] overflow-x-auto" style={{ height: 'calc(100% - 22px)' }}>
              {premiumItems.map(item => <PremiumShopPanel key={item.id} item={item} />)}
            </div>
          </div>

          {/* Chat fills remaining height */}
          <div className="flex-1 min-h-0 overflow-hidden">
            <ChatPanel
              messages={chatMessages}
              input={chatInput}
              setInput={setChatInput}
              onSend={sendChat}
              activeTab={activeChatTab}
              setActiveTab={setActiveChatTab}
            />
          </div>
        </div>

        {/* ─ COL 6: Events (top) + Achievements (flex-1 bottom) ─ */}
        <div className="flex flex-col gap-[2px] shrink-0 overflow-hidden" style={{ width: '168px' }}>
          {/* Events */}
          <div className="panel shrink-0 overflow-hidden" style={{ height: '115px' }}>
            <div className="panel-header justify-between">
              <span>Events</span>
              <span className="text-[8px]" style={{ color: 'hsl(38 50% 55%)' }}>Query ▼</span>
            </div>
            <div className="flex flex-col gap-[2px] p-[4px] overflow-y-auto h-[calc(100%-22px)]">
              {[
                { icon: '🎉', name: 'Darkmtogen Festival', detail: 'Ratorers', value: '48' },
                { icon: '⚔️', name: 'Isveltale Wargrond', detail: 'Frinolity', value: '1369/2006 🔷' },
                { icon: '👥', name: 'Teamail Gotals', detail: '', value: '25 ★ 50/0 🔷' },
              ].map((e, i) => (
                <div key={i} className="event-entry">
                  <span style={{ fontSize: '12px' }}>{e.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-[9px] font-bold truncate" style={{ color: 'hsl(38 70% 66%)' }}>{e.name}</div>
                    {e.detail && <div className="text-[8px]" style={{ color: 'hsl(38 35% 50%)' }}>{e.detail}</div>}
                    <div className="text-[8px]" style={{ color: 'hsl(43 75% 55%)' }}>{e.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Achievements fills remaining height */}
          <AchievementsPanel achievements={achievements} className="flex-1" />
        </div>

        {/* ─ COL 7: Guild info (top) + Buffs (mid) + Premium Shop items (flex-1 bottom) ─ */}
        <div className="flex flex-col gap-[2px] shrink-0 overflow-hidden" style={{ width: '168px' }}>
          {/* Guild */}
          <div className="panel shrink-0 overflow-hidden" style={{ height: '115px' }}>
            <div className="panel-header justify-between">
              <span>Quild</span>
              <div className="flex items-center gap-1 text-[8px]">
                <span style={{ color: 'hsl(38 60% 60%)' }}>Lv</span>
                <span style={{ color: 'hsl(38 80% 68%)' }} className="font-bold">27</span>
                <span style={{ color: 'hsl(38 40% 50%)' }}>|</span>
                <span style={{ color: 'hsl(120 60% 55%)' }}>5%</span>
              </div>
            </div>
            <div className="flex flex-col gap-[2px] p-[4px] overflow-y-auto h-[calc(100%-22px)]">
              {[
                { name: 'Trampensum of the Rendfall', note: 'AAFE' },
                { name: 'Iporig', note: 'AAfe' },
                { name: 'Othey', note: '' },
              ].map((m, i) => (
                <div key={i} className="flex items-center justify-between text-[8px]">
                  <span style={{ color: 'hsl(38 70% 65%)' }}>{m.name}</span>
                  {m.note && <span style={{ color: 'hsl(38 40% 48%)' }}>{m.note}</span>}
                </div>
              ))}
              <div className="flex justify-between mt-1 text-[8px]">
                <span style={{ color: 'hsl(43 80% 55%)' }}>🪙 12,300</span>
                <span style={{ color: 'hsl(38 45% 52%)' }}>5 | Soros: 231</span>
              </div>
            </div>
          </div>

          {/* Buffs — uses its own panel wrapper */}
          <BuffsPanel buffs={buffs} />

          {/* Premium Shop items */}
          <div className="panel flex-1 overflow-hidden">
            <div className="panel-header">Premium Shop ◆</div>
            <div className="flex flex-col gap-[3px] p-[4px] overflow-y-auto h-[calc(100%-22px)]">
              {premiumItems.map(item => (
                <div key={item.id} className="premium-card flex items-center gap-2" style={{ padding: '3px 5px' }}>
                  <span style={{ fontSize: '16px' }}>{item.icon}</span>
                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="text-[9px] font-bold truncate" style={{ color: 'hsl(38 75% 68%)' }}>{item.name}</span>
                    {item.boost && <span className="text-[8px]" style={{ color: 'hsl(120 60% 55%)' }}>+{item.boost}</span>}
                    {item.price > 0 ? (
                      <div className="flex items-center gap-1 text-[8px]">
                        <span>{item.currency === 'gems' ? '💎' : '🔵'}</span>
                        <span style={{ color: 'hsl(43 80% 60%)' }}>{item.price}</span>
                      </div>
                    ) : (
                      <span className="text-[8px]" style={{ color: 'hsl(120 60% 55%)' }}>FREE</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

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
