import type { Quest } from "../gameData";

interface Props {
  quests: Quest[];
  selectedQuest: string | null;
  setSelectedQuest: (id: string | null) => void;
}

const questTypeColor: Record<string, string> = {
  main: 'hsl(38 90% 60%)',
  side: 'hsl(38 60% 55%)',
  daily: 'hsl(120 60% 50%)',
  guild: 'hsl(220 70% 60%)',
};

const questTypeLabel: Record<string, string> = {
  main: 'MAIN',
  side: 'SIDE',
  daily: 'DAILY',
  guild: 'GUILD',
};

export default function QuestPanel({ quests, selectedQuest, setSelectedQuest }: Props) {
  const selected = quests.find(q => q.id === selectedQuest);

  return (
    <div className="panel flex flex-col overflow-hidden flex-1">
      <div className="panel-header">Quests</div>
      <div className="flex flex-col gap-[2px] overflow-y-auto p-1 flex-1">
        {quests.map(quest => (
          <div
            key={quest.id}
            className="quest-entry cursor-pointer rounded"
            style={{
              borderLeftColor: selectedQuest === quest.id ? 'hsl(38 70% 50%)' : undefined,
              background: selectedQuest === quest.id ? 'hsl(38 25% 13%)' : undefined,
            }}
            onClick={() => setSelectedQuest(quest.id === selectedQuest ? null : quest.id)}
          >
            <div className="flex items-center justify-between gap-1">
              <span
                className="text-[8px] font-bold px-1 rounded"
                style={{ background: questTypeColor[quest.type] + '33', color: questTypeColor[quest.type] }}
              >
                {questTypeLabel[quest.type]}
              </span>
              <span className="text-[9px] font-bold flex-1 truncate" style={{ color: 'hsl(38 70% 70%)' }}>
                {quest.name}
              </span>
            </div>
            {/* Progress bar */}
            <div className="stat-bar mt-1" style={{ height: '4px' }}>
              <div
                className="stat-bar-fill"
                style={{
                  width: `${(quest.progress / quest.maxProgress) * 100}%`,
                  background: questTypeColor[quest.type],
                }}
              />
            </div>
            <div className="flex justify-between text-[8px] mt-[1px]">
              <span style={{ color: 'hsl(38 30% 50%)' }}>
                {quest.progress}/{quest.maxProgress}
              </span>
              <span style={{ color: 'hsl(43 80% 55%)' }}>+{quest.xpReward} XP</span>
            </div>

            {/* Expanded details */}
            {selectedQuest === quest.id && (
              <div className="mt-1 pt-1 border-t" style={{ borderColor: 'hsl(38 25% 18%)' }}>
                <div className="text-[9px]" style={{ color: 'hsl(38 40% 58%)' }}>
                  {quest.description}
                </div>
                <div className="flex gap-3 mt-1">
                  <span className="text-[9px]" style={{ color: 'hsl(43 80% 55%)' }}>
                    🪙 {quest.goldReward}
                  </span>
                  <span className="text-[9px]" style={{ color: 'hsl(120 60% 50%)' }}>
                    ⭐ {quest.xpReward} XP
                  </span>
                </div>
                <button className="nav-btn w-full mt-1 text-[9px]" style={{ fontSize: '8px' }}>
                  Track Quest
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
