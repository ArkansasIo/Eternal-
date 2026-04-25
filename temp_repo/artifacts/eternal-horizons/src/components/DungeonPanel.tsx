import type { DungeonEntry } from "../gameData";

interface Props {
  dungeons: DungeonEntry[];
}

const difficultyColor: Record<string, string> = {
  Normal: 'hsl(120 50% 50%)',
  Hard: 'hsl(38 80% 55%)',
  Elite: 'hsl(0 70% 55%)',
  Raid: 'hsl(280 65% 60%)',
  Mythic: 'hsl(38 100% 55%)',
  Easy: 'hsl(120 60% 45%)',
};

export default function DungeonPanel({ dungeons }: Props) {
  return (
    <div className="panel flex flex-col overflow-hidden flex-1">
      <div className="panel-header">Dungeon Finder</div>
      <div className="flex flex-col gap-[1px] p-[4px] overflow-y-auto flex-1">
        {dungeons.map(dungeon => (
          <div key={dungeon.id} className="dungeon-entry" style={{ borderBottom: '1px solid hsl(38 16% 13%)' }}>
            <span style={{ fontSize: '12px' }}>{dungeon.icon}</span>
            <div className="flex flex-col flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold truncate" style={{ color: 'hsl(38 70% 68%)' }}>
                  {dungeon.name}
                </span>
                <span
                  className="text-[7px] font-bold shrink-0 ml-1"
                  style={{ color: difficultyColor[dungeon.difficulty] ?? 'hsl(38 50% 55%)' }}
                >
                  {dungeon.difficulty}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[8px]">
                <span style={{ color: 'hsl(38 28% 48%)' }}>Lv.{dungeon.level}</span>
                <span style={{ color: 'hsl(38 28% 45%)' }}>👥{dungeon.players}</span>
                {dungeon.status && (
                  <span className="truncate" style={{ color: 'hsl(38 22% 42%)' }}>{dungeon.status}</span>
                )}
                {dungeon.rating && (
                  <span style={{ color: 'hsl(43 80% 52%)' }}>★{dungeon.rating}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="p-[4px] border-t" style={{ borderColor: 'hsl(38 22% 17%)' }}>
        <div className="flex items-center justify-between text-[8px] mb-1">
          <span style={{ color: 'hsl(38 28% 46%)' }}>Tinnt</span>
          <span style={{ color: 'hsl(38 50% 58%)' }}>Erready: AUT</span>
        </div>
        <button className="nav-btn w-full text-[9px]">Join Queue</button>
      </div>
    </div>
  );
}
