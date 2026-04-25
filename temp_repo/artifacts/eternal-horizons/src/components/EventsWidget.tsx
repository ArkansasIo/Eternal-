import type { WorldEvent } from "../gameData";

interface Props {
  worldEvents: WorldEvent[];
}

export default function EventsWidget({ worldEvents }: Props) {
  return (
    <div className="panel flex flex-col overflow-hidden" style={{ height: '160px' }}>
      <div className="panel-header justify-between">
        <span>Events</span>
        <div className="flex items-center gap-1 text-[8px]">
          <span style={{ color: 'hsl(38 60% 58%)' }}>Query</span>
          <span style={{ color: 'hsl(38 40% 48%)' }}>▼</span>
        </div>
      </div>
      <div className="flex flex-col gap-[2px] p-1 overflow-y-auto flex-1">
        {[
          { name: 'Darkmtogen Festival', status: 'Ratorers', value: '48', icon: '🎉' },
          { name: 'Isveltale Wargrond', status: 'Frinolity', value: '1369/2006 🔷', icon: '⚔️' },
          { name: 'Teamail Gotals', value: '25 ★ 50/0 🔷', icon: '👥' },
        ].map((e, i) => (
          <div key={i} className="event-entry">
            <span className="text-sm">{e.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="text-[9px] font-bold truncate" style={{ color: 'hsl(38 70% 66%)' }}>{e.name}</div>
              {e.status && <div className="text-[8px]" style={{ color: 'hsl(38 35% 50%)' }}>{e.status}</div>}
              <div className="text-[8px]" style={{ color: 'hsl(43 75% 55%)' }}>{e.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Honors/Rep section */}
      <div className="panel-header text-[8px] justify-between">
        <span>Honors</span>
        <span style={{ color: 'hsl(38 50% 55%)' }}>Reputation</span>
      </div>
      <div className="flex flex-col gap-1 p-1 text-[8px]">
        {[
          { label: 'Attack Power', value: '2000 32%', extra: '1177' },
          { label: 'Defense Colony', value: '900 16%', extra: 'Keat Mening: 311,25%' },
        ].map((stat, i) => (
          <div key={i} className="flex justify-between">
            <span style={{ color: 'hsl(38 35% 52%)' }}>{stat.label}:</span>
            <span style={{ color: 'hsl(38 65% 65%)' }}>{stat.value}</span>
            <span style={{ color: 'hsl(38 45% 52%)' }}>{stat.extra}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
