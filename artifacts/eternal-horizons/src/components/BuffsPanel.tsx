import { useState } from "react";
import type { Buff } from "../gameData";

interface Props {
  buffs: Buff[];
  className?: string;
}

export default function BuffsPanel({ buffs, className = '' }: Props) {
  const [hoveredBuff, setHoveredBuff] = useState<string | null>(null);
  const hovered = buffs.find(b => b.id === hoveredBuff);

  return (
    <div className={`panel overflow-hidden shrink-0 ${className}`} style={{ height: '82px' }}>
      <div className="panel-header justify-between">
        <span>Buffs</span>
        <div className="flex items-center gap-1 text-[8px]">
          <span style={{ color: 'hsl(38 50% 55%)' }}>A.7sv</span>
          <span style={{ color: 'hsl(38 60% 60%)' }}>▲</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-[3px] p-1 relative">
        {buffs.map(buff => (
          <div
            key={buff.id}
            className="buff-icon"
            style={{
              background: buff.type === 'debuff'
                ? 'linear-gradient(135deg, hsl(0 40% 18%), hsl(0 30% 12%))'
                : 'linear-gradient(135deg, hsl(220 30% 18%), hsl(220 20% 12%))',
              borderColor: buff.type === 'debuff' ? 'hsl(0 50% 35%)' : 'hsl(220 50% 35%)',
            }}
            onMouseEnter={() => setHoveredBuff(buff.id)}
            onMouseLeave={() => setHoveredBuff(null)}
          >
            {buff.icon}
            <span
              className="absolute bottom-0 right-0 text-[6px] font-bold rounded"
              style={{ background: 'hsl(220 20% 8%)', color: 'hsl(38 70% 65%)', padding: '0 1px' }}
            >
              {buff.duration >= 60 ? `${Math.floor(buff.duration / 60)}m` : `${buff.duration}s`}
            </span>
          </div>
        ))}

        {hoveredBuff && hovered && (
          <div className="tooltip" style={{ bottom: 'calc(100% + 4px)', right: 0, zIndex: 100 }}>
            <div className="font-bold text-[10px] mb-1" style={{ color: hovered.type === 'debuff' ? 'hsl(0 70% 60%)' : 'hsl(120 60% 58%)' }}>
              {hovered.name}
            </div>
            <div className="text-[9px]" style={{ color: 'hsl(38 40% 58%)' }}>{hovered.description}</div>
            <div className="text-[8px] mt-1" style={{ color: 'hsl(38 30% 48%)' }}>
              {hovered.duration >= 60 ? `${Math.floor(hovered.duration / 60)} min remaining` : `${hovered.duration}s remaining`}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
