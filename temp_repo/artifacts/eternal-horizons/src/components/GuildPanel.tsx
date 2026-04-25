import type { GuildMember } from "../gameData";

interface Props {
  guildMembers: GuildMember[];
}

export default function GuildPanel({ guildMembers }: Props) {
  return (
    <div className="panel flex flex-col overflow-hidden h-full">
      <div className="panel-header justify-between">
        <div className="flex gap-1">
          <button className="tab-btn active">Guild</button>
          <button className="tab-btn">Journeys</button>
        </div>
        <div className="flex items-center gap-1 text-[8px] ml-auto">
          <span style={{ color: 'hsl(38 60% 60%)' }}>Lv 27 |</span>
          <span style={{ color: 'hsl(120 60% 55%)' }}>5%</span>
        </div>
      </div>

      <div className="flex flex-col gap-[2px] p-[4px] overflow-y-auto flex-1">
        {[
          { name: 'Conksion Laer', note: 'therness ot', icon: '⚔️', online: true },
          { name: 'Blackrathing', note: 'Findeméndes: this', icon: '🏚️', online: true },
          { name: 'Frekenting', note: 'findlentess of renna', icon: '🌍', online: false },
          { name: 'Well', note: 'feep prges', icon: '💧', online: false },
        ].map((m, i) => (
          <div key={i} className="event-entry">
            <div className="rounded flex items-center justify-center shrink-0" style={{ width: '20px', height: '20px', background: 'hsl(220 20% 16%)', border: `1px solid ${m.online ? 'hsl(120 50% 35%)' : 'hsl(0 0% 22%)'}`, fontSize: '11px' }}>
              {m.icon}
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <span className="text-[9px] font-bold truncate" style={{ color: m.online ? 'hsl(38 75% 68%)' : 'hsl(38 35% 48%)' }}>{m.name}</span>
              <span className="text-[7px]" style={{ color: 'hsl(38 25% 44%)' }}>{m.note}</span>
            </div>
          </div>
        ))}

        <div className="flex justify-between text-[8px] mt-1">
          <span style={{ color: 'hsl(43 80% 55%)' }}>Dungeon Quote:</span>
          <span style={{ color: 'hsl(43 80% 55%)' }}>Earr: 225,005</span>
        </div>
        <div className="flex gap-1 mt-1">
          <button className="nav-btn flex-1 text-[8px]">Easy Efire</button>
          <button className="nav-btn flex-1 text-[8px]">Guild</button>
        </div>
      </div>
    </div>
  );
}
