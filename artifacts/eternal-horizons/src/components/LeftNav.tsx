type LeftNavTab = 'character' | 'quests' | 'map' | 'talents' | 'skills' | 'inventory' | 'crafting' | 'guild' | 'settings';

interface Props {
  activeNav: LeftNavTab;
  setActiveNav: (tab: LeftNavTab) => void;
}

const navItems: { key: LeftNavTab; label: string; icon: string }[] = [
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

export default function LeftNav({ activeNav, setActiveNav }: Props) {
  return (
    <div className="panel flex flex-col w-[60px] shrink-0 overflow-hidden">
      <div className="panel-header justify-center text-[8px] py-2">Menu</div>
      <div className="flex flex-col gap-[2px] p-1 flex-1 overflow-y-auto">
        {navItems.map(item => (
          <button
            key={item.key}
            onClick={() => setActiveNav(item.key)}
            className={`nav-btn flex-col gap-[1px] py-2 px-1 text-[9px] ${activeNav === item.key ? 'active' : ''}`}
            style={{ minHeight: '44px' }}
          >
            <span className="text-base">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
