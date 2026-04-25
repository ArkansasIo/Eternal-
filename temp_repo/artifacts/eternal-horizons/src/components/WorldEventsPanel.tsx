import type { WorldEvent } from "../gameData";

interface Props {
  worldEvents: WorldEvent[];
}

const eventTypeColor: Record<string, string> = {
  guild: 'hsl(220 70% 60%)',
  dungeon: 'hsl(0 65% 55%)',
  world: 'hsl(120 55% 50%)',
  event: 'hsl(38 80% 55%)',
  boss: 'hsl(280 65% 60%)',
};

export default function WorldEventsPanel({ worldEvents }: Props) {
  return (
    <div className="panel flex flex-col overflow-hidden flex-1">
      <div className="panel-header justify-between">
        <span>World Events</span>
        <div className="flex items-center gap-1 text-[8px]">
          <span style={{ color: 'hsl(43 80% 55%)' }}>◆</span>
          <span style={{ color: 'hsl(38 50% 58%)' }}>Guild Journeys</span>
        </div>
      </div>
      <div className="flex flex-col gap-[1px] p-[4px] overflow-y-auto flex-1">
        {worldEvents.map(event => (
          <div key={event.id} className="event-entry" style={{ borderBottom: '1px solid hsl(38 18% 13%)', paddingBottom: '3px' }}>
            <span style={{ fontSize: '12px' }}>{event.icon}</span>
            <div className="flex flex-col flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold truncate" style={{ color: 'hsl(38 72% 68%)' }}>
                  {event.name}
                </span>
                <span
                  className="text-[7px] font-bold shrink-0 ml-1"
                  style={{ color: eventTypeColor[event.type] ?? 'hsl(38 50% 55%)' }}
                >
                  {event.timeLeft}
                </span>
              </div>
              <div className="text-[8px] truncate" style={{ color: 'hsl(38 25% 46%)' }}>
                {event.description}
              </div>
              <div className="text-[8px]" style={{ color: 'hsl(43 70% 52%)' }}>
                {event.reward}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
