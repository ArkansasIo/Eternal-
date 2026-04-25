import { useState } from "react";
import type { DungeonEntry } from "../gameData";

interface Props {
  dungeons: DungeonEntry[];
  onEnter?: (customEnemy?: {name: string, hp: number}) => void;
}

const difficultyColor: Record<string, string> = {
  Normal: 'hsl(120 50% 50%)',
  Hard: 'hsl(38 80% 55%)',
  Elite: 'hsl(0 70% 55%)',
  Raid: 'hsl(280 65% 60%)',
  Mythic: 'hsl(38 100% 55%)',
  Legendary: 'hsl(38, 90%, 65%)',
  Divine: 'hsl(180, 80%, 75%)',
  Infinite: 'hsl(0, 0%, 50%)',
  Easy: 'hsl(120 60% 45%)',
};

const typeColor: Record<string, string> = {
  Dungeon: 'hsl(200, 60%, 50%)',
  Trial: 'hsl(38, 70%, 50%)',
  Raid: 'hsl(280, 60%, 60%)',
};

export default function DungeonPanel({ dungeons, onEnter }: Props) {
  const [hoveredDungeonId, setHoveredDungeonId] = useState<string | null>(null);

  return (
    <div className="flex flex-col h-full bg-black/50 overflow-hidden text-[9px]">
      <div className="flex flex-col gap-[1px] p-[4px] overflow-y-auto flex-1 hide-scrollbar">
        {dungeons.map((dungeon, idx) => (
          <div 
            key={dungeon.id} 
            className={`relative flex justify-between items-center group hover:bg-[hsl(38,20%,15%)] rounded p-1 transition-colors ${idx !== dungeons.length - 1 ? "border-b border-[hsl(38,16%,13%)]" : ""}`}
            onMouseEnter={() => setHoveredDungeonId(dungeon.id)}
            onMouseLeave={() => setHoveredDungeonId(null)}
          >
            <div className="flex items-start gap-1 flex-1 min-w-0">
              <span style={{ fontSize: '12px' }}>{dungeon.icon}</span>
              <div className="flex flex-col flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 min-w-0">
                     <span className="text-[9px] font-bold truncate" style={{ color: 'hsl(38 70% 68%)' }}>
                       {dungeon.name}
                     </span>
                     {dungeon.type && (
                       <span className="text-[6px] uppercase px-[3px] rounded" style={{ backgroundColor: 'rgba(0,0,0,0.5)', color: typeColor[dungeon.type] || 'white', border: `1px solid ${typeColor[dungeon.type]}` }}>
                         {dungeon.type}
                       </span>
                     )}
                  </div>
                  <span
                    className="text-[7px] font-bold shrink-0 ml-1 drop-shadow-md"
                    style={{ color: difficultyColor[dungeon.difficulty] ?? 'hsl(38 50% 55%)' }}
                  >
                    {dungeon.difficulty}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-[1px]">
                  <div className="flex items-center gap-2 text-[8px]">
                     <span style={{ color: 'hsl(38 28% 48%)' }}>Lv.{dungeon.level}{dungeon.maxLevel ? `-${dungeon.maxLevel}` : ''}</span>
                     <span style={{ color: 'hsl(38 28% 45%)' }}>👥{dungeon.players}</span>
                  </div>
                  {dungeon.rating && (
                     <span style={{ color: 'hsl(40 80% 60%)', fontSize: '7px' }}>★ {dungeon.rating.toFixed(1)}</span>
                  )}
                </div>
              </div>
            </div>
            {onEnter && (
               <button 
                  onClick={() => onEnter(dungeon.bosses?.[0] || dungeon.mobs?.[0] || undefined)}
                  className="ml-2 px-2 py-1 bg-[hsl(38,40%,25%)] hover:bg-[hsl(38,60%,35%)] rounded text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity"
               >
                 ENTER
               </button>
            )}

            {/* Tooltip containing Bosses and Mobs */}
            {hoveredDungeonId === dungeon.id && Math.max((dungeon.bosses?.length || 0), (dungeon.mobs?.length || 0)) > 0 && (
              <div className="absolute top-[80%] left-0 z-50 bg-black/95 p-2 rounded border border-[hsl(38,30%,30%)] shadow-[0_0_10px_rgba(0,0,0,0.8)] min-w-[150px] w-full max-w-[200px] pointer-events-none">
                {dungeon.bosses && dungeon.bosses.length > 0 && (
                  <div className="mb-2">
                    <div className="text-[8px] font-bold uppercase mb-[2px]" style={{ color: 'hsl(0, 60%, 50%)' }}>Bosses</div>
                    {dungeon.bosses.map((boss, i) => (
                      <div key={i} className="flex justify-between items-center text-[7px]">
                         <span style={{ color: 'hsl(38 60% 70%)' }}>{boss.name}</span>
                         <span style={{ color: 'hsl(38 30% 50%)' }}>Lv.{boss.level} ({boss.element})</span>
                      </div>
                    ))}
                  </div>
                )}
                {dungeon.mobs && dungeon.mobs.length > 0 && (
                  <div>
                    <div className="text-[8px] font-bold uppercase mb-[2px]" style={{ color: 'hsl(38, 50%, 50%)' }}>Notorious Mobs</div>
                    {dungeon.mobs.map((mob, i) => (
                      <div key={i} className="flex justify-between items-center text-[7px]">
                         <span style={{ color: 'hsl(38 40% 60%)' }}>{mob.name}</span>
                         <span style={{ color: 'hsl(38 30% 40%)' }}>Lv.{mob.level}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="p-[4px] border-t" style={{ borderColor: 'hsl(38 22% 17%)' }}>
        <button 
          onClick={() => {
             if (onEnter && dungeons.length > 0) {
                const rand = dungeons[Math.floor(Math.random() * dungeons.length)];
                onEnter(rand.bosses?.[0] || rand.mobs?.[0] || undefined);
             }
          }} 
          className="nav-btn w-full text-[9px] py-1"
        >
          Quick Join Random
        </button>
      </div>
    </div>
  );
}
