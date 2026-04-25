import type { Quest } from "../gameData";

interface Props {
  quests: Quest[];
  selectedQuest: string | null;
  setSelectedQuest: (id: string | null) => void;
}

const questTypeColor: Record<string, string> = {
  main: 'hsl(38 90% 60%)',
  side: 'hsl(200 70% 60%)',
  daily: 'hsl(120 60% 50%)',
  guild: 'hsl(38 60% 55%)',
};

const questEntries = [
  { icon: '🏟️', title: 'Solo Arena', sub: 'Trial Experiments, Slickpus roppwlor', id: 'A4933' },
  { icon: '⚔️', title: 'Team Arena', sub: 'Ranked Matches, Slupson Maesters', id: '' },
  { icon: '🏰', title: 'Dungeon Raids', sub: 'Conted Dungeons, dungeon this Digest!', id: '' },
  { icon: '📋', title: 'Daily Guests', sub: '', id: 'A5933' },
  { icon: '🎉', title: 'Plascies Festival', sub: 'Fierenced or Godliness i and in Poroon lens', id: '' },
  { icon: '⚒️', title: 'Crafting Buff', sub: 'Frement: atterppting crafting', id: '' },
  { icon: '🏦', title: 'Bank Burt', sub: 'Free permutable Coar arg burfts', id: '' },
];

export default function QuestSidePanel({ quests, selectedQuest, setSelectedQuest }: Props) {
  const selected = quests.find(q => q.id === selectedQuest);

  return (
    <div className="panel flex flex-col overflow-hidden h-full">
      <div className="panel-header">Quests</div>

      {/* Quest entries list — matches the reference exactly */}
      <div className="flex flex-col overflow-y-auto flex-1">
        {questEntries.map((entry, i) => (
          <div
            key={i}
            className="quest-entry flex items-start gap-[5px] py-[4px] px-[5px]"
            style={{
              borderBottom: '1px solid hsl(38 20% 14%)',
              cursor: 'pointer',
            }}
            onClick={() => setSelectedQuest(quests[i % quests.length]?.id ?? null)}
          >
            <div
              className="shrink-0 flex items-center justify-center rounded"
              style={{
                width: '28px',
                height: '28px',
                background: 'hsl(220 20% 14%)',
                border: '1px solid hsl(38 30% 22%)',
                fontSize: '14px',
              }}
            >
              {entry.icon}
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <div className="flex items-center justify-between gap-1">
                <span className="font-bold truncate text-[9px]" style={{ color: 'hsl(38 80% 70%)' }}>
                  {entry.title}
                </span>
                {entry.id && (
                  <span className="text-[8px] shrink-0" style={{ color: 'hsl(43 80% 55%)' }}>{entry.id}</span>
                )}
              </div>
              {entry.sub && (
                <div className="text-[8px] leading-tight" style={{ color: 'hsl(38 25% 48%)' }}>
                  {entry.sub}
                </div>
              )}
              {/* Small priority indicator on some */}
              {i === 0 && (
                <div className="text-[7px] mt-[1px]" style={{ color: 'hsl(120 55% 50%)' }}>
                  ● Active
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Quest progress details */}
        {selected && (
          <div className="p-[5px] border-t" style={{ borderColor: 'hsl(38 25% 18%)' }}>
            <div className="font-bold text-[9px] mb-1" style={{ color: 'hsl(38 80% 68%)' }}>
              {selected.name}
            </div>
            <div className="text-[8px] mb-1" style={{ color: 'hsl(38 35% 52%)' }}>
              {selected.description}
            </div>
            <div className="stat-bar mb-1">
              <div
                className="stat-bar-fill"
                style={{
                  width: `${(selected.progress / selected.maxProgress) * 100}%`,
                  background: questTypeColor[selected.type],
                }}
              />
            </div>
            <div className="flex justify-between text-[8px]">
              <span style={{ color: 'hsl(38 30% 48%)' }}>{selected.progress}/{selected.maxProgress}</span>
              <span style={{ color: 'hsl(43 80% 55%)' }}>+{selected.xpReward} XP</span>
            </div>
          </div>
        )}
      </div>

      {/* Silver Knights / Premium section at bottom (matching reference) */}
      <div className="p-[4px] border-t" style={{ borderColor: 'hsl(38 25% 18%)' }}>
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
  );
}
