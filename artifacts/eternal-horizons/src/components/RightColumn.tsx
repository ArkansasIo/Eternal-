import { useState } from "react";
import type { Achievement, GuildMember, Buff, PremiumItem } from "../gameData";

interface Props {
  achievements: Achievement[];
  guildMembers: GuildMember[];
  buffs: Buff[];
  premiumItems: PremiumItem[];
}

export default function RightColumn({ achievements, guildMembers, buffs, premiumItems }: Props) {
  const [hoveredBuff, setHoveredBuff] = useState<string | null>(null);
  const hovered = buffs.find(b => b.id === hoveredBuff);

  const eventsData = [
    { name: 'Darkmtogen Festival', status: 'Ratorers', value: '48', icon: '🎉' },
    { name: 'Isveltale Wargrond', status: 'Frinolity', value: '1369/2006 🔷', icon: '⚔️' },
    { name: 'Teamail Gotals', status: '', value: '25 ★ 50/0 🔷', icon: '👥' },
  ];

  return (
    <div className="flex flex-col gap-[2px] h-full overflow-hidden">

      {/* EVENTS panel */}
      <div className="panel shrink-0 overflow-hidden" style={{ height: '130px' }}>
        <div className="panel-header justify-between">
          <span>Events</span>
          <div className="flex items-center gap-1 text-[8px]">
            <span style={{ color: 'hsl(38 55% 58%)' }}>Query</span>
            <span style={{ color: 'hsl(38 40% 48%)' }}>▼</span>
          </div>
        </div>
        <div className="flex flex-col gap-[1px] p-[4px] overflow-y-auto">
          {eventsData.map((e, i) => (
            <div key={i} className="event-entry">
              <span style={{ fontSize: '12px' }}>{e.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="text-[9px] font-bold truncate" style={{ color: 'hsl(38 70% 66%)' }}>{e.name}</div>
                {e.status && <div className="text-[8px]" style={{ color: 'hsl(38 35% 50%)' }}>{e.status}</div>}
                <div className="text-[8px]" style={{ color: 'hsl(43 75% 55%)' }}>{e.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* GUILD panel */}
      <div className="panel shrink-0 overflow-hidden" style={{ height: '110px' }}>
        <div className="panel-header justify-between">
          <span>Quild</span>
          <div className="flex items-center gap-1 text-[8px]">
            <span style={{ color: 'hsl(38 60% 60%)' }}>Lv</span>
            <span style={{ color: 'hsl(38 80% 68%)' }} className="font-bold">27</span>
            <span style={{ color: 'hsl(38 40% 50%)' }}>|</span>
            <span style={{ color: 'hsl(120 60% 55%)' }}>5%</span>
          </div>
        </div>
        <div className="flex flex-col gap-[2px] p-[4px] overflow-y-auto">
          {[
            { name: 'Trampensum of the Rendfall', note: 'AAFE', color: 'hsl(38 75% 68%)' },
            { name: 'Iporig', note: 'AAfe', color: 'hsl(38 60% 60%)' },
            { name: 'Othey', note: '', color: 'hsl(38 45% 52%)' },
          ].map((m, i) => (
            <div key={i} className="flex items-center justify-between text-[8px]">
              <span style={{ color: m.color }}>{m.name}</span>
              {m.note && <span style={{ color: 'hsl(38 40% 48%)' }}>{m.note}</span>}
            </div>
          ))}
          <div className="flex justify-between mt-1 text-[8px]">
            <span style={{ color: 'hsl(43 80% 55%)' }}>🪙 12,300</span>
            <span style={{ color: 'hsl(38 45% 52%)' }}>5 | Soros: 231</span>
          </div>
        </div>
      </div>

      {/* ACHIEVEMENTS */}
      <div className="panel shrink-0 overflow-hidden" style={{ height: '135px' }}>
        <div className="panel-header justify-between">
          <span>Achievements</span>
          <div className="flex gap-1">
            <button className="tab-btn active" style={{ fontSize: '7px' }}>N| Honbs</button>
            <button className="tab-btn" style={{ fontSize: '7px' }}>Ineputation</button>
          </div>
        </div>
        <div className="flex flex-col gap-[3px] p-[4px] overflow-y-auto">
          {achievements.slice(0, 4).map(ach => (
            <div key={ach.id} className="achievement-badge" style={{ padding: '3px 5px' }}>
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-bold" style={{ color: ach.completed ? 'hsl(43 90% 58%)' : 'hsl(38 50% 62%)' }}>
                  {ach.name}
                </span>
                <span className="text-[7px] font-bold" style={{ color: 'hsl(43 80% 55%)' }}>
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
                {ach.description}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BUFFS (compact) */}
      <div className="panel shrink-0 overflow-hidden" style={{ height: '68px' }}>
        <div className="panel-header justify-between">
          <span>Buffs</span>
          <span className="text-[8px]" style={{ color: 'hsl(38 50% 55%)' }}>A.7sv ▲</span>
        </div>
        <div className="flex flex-wrap gap-[3px] p-[4px] relative">
          {buffs.map(buff => (
            <div
              key={buff.id}
              className="buff-icon"
              style={{
                width: '22px',
                height: '22px',
                fontSize: '12px',
                background: buff.type === 'debuff'
                  ? 'linear-gradient(135deg, hsl(0 40% 18%), hsl(0 30% 12%))'
                  : 'linear-gradient(135deg, hsl(220 30% 18%), hsl(220 20% 12%))',
                borderColor: buff.type === 'debuff' ? 'hsl(0 50% 35%)' : 'hsl(220 50% 35%)',
              }}
              onMouseEnter={() => setHoveredBuff(buff.id)}
              onMouseLeave={() => setHoveredBuff(null)}
            >
              {buff.icon}
              {hovered?.id === buff.id && hoveredBuff === buff.id && (
                <div className="tooltip" style={{ bottom: 'calc(100% + 4px)', right: 0, zIndex: 200 }}>
                  <div className="font-bold text-[10px] mb-1" style={{ color: buff.type === 'debuff' ? 'hsl(0 70% 60%)' : 'hsl(120 60% 58%)' }}>
                    {buff.name}
                  </div>
                  <div className="text-[9px]" style={{ color: 'hsl(38 40% 58%)' }}>{buff.description}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* PREMIUM SHOP (right column version) */}
      <div className="panel flex-1 overflow-hidden">
        <div className="panel-header">Premium Shop ◆</div>
        <div className="flex flex-col gap-[3px] p-[4px] overflow-y-auto h-[calc(100%-22px)]">
          {premiumItems.map(item => (
            <div key={item.id} className="premium-card flex items-center gap-2" style={{ padding: '4px 6px' }}>
              <span style={{ fontSize: '18px' }}>{item.icon}</span>
              <div className="flex flex-col flex-1 min-w-0">
                <span className="text-[9px] font-bold truncate" style={{ color: 'hsl(38 75% 68%)' }}>{item.name}</span>
                {item.boost && (
                  <span className="text-[8px]" style={{ color: 'hsl(120 60% 55%)' }}>+{item.boost}</span>
                )}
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
  );
}
