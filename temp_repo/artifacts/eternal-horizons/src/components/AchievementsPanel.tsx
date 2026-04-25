import type { Achievement } from "../gameData";

interface Props {
  achievements: Achievement[];
  className?: string;
}

export default function AchievementsPanel({ achievements, className = '' }: Props) {
  return (
    <div className={`panel flex flex-col overflow-hidden ${className}`}>
      <div className="panel-header justify-between">
        <span>Achievements</span>
        <div className="flex gap-1 text-[8px]">
          <button className="tab-btn active">N| Honbs</button>
          <button className="tab-btn">Ineputation</button>
        </div>
      </div>
      <div className="flex flex-col gap-[2px] p-1 overflow-y-auto flex-1">
        {achievements.map(ach => (
          <div key={ach.id} className="achievement-badge">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold" style={{ color: ach.completed ? 'hsl(43 90% 58%)' : 'hsl(38 50% 62%)' }}>
                {ach.name}
              </span>
              <span className="text-[8px] font-bold" style={{ color: 'hsl(43 80% 55%)' }}>
                {ach.points}pts
              </span>
            </div>
            <div className="stat-bar mt-[2px]" style={{ height: '3px' }}>
              <div
                className="stat-bar-fill"
                style={{
                  width: `${(ach.progress / ach.maxProgress) * 100}%`,
                  background: ach.completed ? 'hsl(43 85% 52%)' : 'hsl(38 60% 40%)',
                }}
              />
            </div>
            <div className="text-[7px] mt-[1px]" style={{ color: 'hsl(38 30% 48%)' }}>
              {ach.progress}/{ach.maxProgress} — {ach.description}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
