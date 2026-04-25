import type { Character } from "../gameData";

interface Props {
  character: Character;
}

export default function CharacterPanel({ character }: Props) {
  const hpPercent = (character.hp / character.maxHp) * 100;
  const mpPercent = (character.mp / character.maxMp) * 100;

  return (
    <div className="panel overflow-hidden shrink-0" style={{ height: '225px' }}>
      <div className="panel-header">Level {character.level} Hero</div>
      {/* Portrait LEFT, Stats RIGHT — matching the reference */}
      <div className="flex gap-[6px] p-[5px]">

        {/* LEFT: Portrait */}
        <div className="flex flex-col items-center gap-1 shrink-0">
          <div
            className="flex items-center justify-center rounded"
            style={{
              width: '60px',
              height: '82px',
              background: 'linear-gradient(160deg, hsl(220 22% 16%), hsl(30 18% 10%))',
              border: '2px solid hsl(38 50% 35%)',
              fontSize: '34px',
              boxShadow: 'inset 0 0 12px hsl(0 0% 0% / 0.5)',
            }}
          >
            🧙
          </div>
          <div className="text-[8px] font-bold text-center" style={{ color: 'hsl(38 60% 65%)' }}>
            {character.class}
          </div>
          <div className="text-[7px] text-center" style={{ color: 'hsl(38 35% 48%)' }}>
            {character.race}
          </div>
        </div>

        {/* RIGHT: Stats + bars */}
        <div className="flex flex-col flex-1 gap-[2px] text-[9px] min-w-0">
          {[
            { label: 'Strength', value: character.strength },
            { label: 'Dexterity', value: character.dexterity },
            { label: 'Intelligence', value: character.intelligence },
            { label: 'Vitality', value: character.vitality },
          ].map(s => (
            <div key={s.label} className="flex justify-between">
              <span style={{ color: 'hsl(38 28% 52%)' }}>{s.label}</span>
              <span style={{ color: 'hsl(38 80% 72%)' }} className="font-bold">{s.value}</span>
            </div>
          ))}

          <div className="separator-gold my-[1px]" />

          {/* HP */}
          <div>
            <div className="text-[8px] mb-[1px]" style={{ color: 'hsl(0 70% 60%)' }}>
              HP {character.hp}/{character.maxHp}
            </div>
            <div className="stat-bar">
              <div className="stat-bar-fill hp-bar" style={{ width: `${hpPercent}%` }} />
            </div>
          </div>
          {/* MP */}
          <div>
            <div className="text-[8px] mb-[1px]" style={{ color: 'hsl(220 70% 65%)' }}>
              MP {character.mp}/{character.maxMp}
            </div>
            <div className="stat-bar">
              <div className="stat-bar-fill mp-bar" style={{ width: `${mpPercent}%` }} />
            </div>
          </div>

          <div className="separator-gold my-[1px]" />

          <div className="flex justify-between text-[9px]">
            <span style={{ color: 'hsl(38 35% 50%)' }}>Suscrption Leve:</span>
            <span style={{ color: 'hsl(38 80% 68%)' }} className="font-bold">{character.subscriptionLevel}</span>
          </div>
        </div>
      </div>

      {/* Bottom row: Currency + buttons */}
      <div className="px-[5px] flex flex-col gap-[3px]">
        <div className="flex items-center gap-2 text-[9px]">
          <span style={{ color: 'hsl(43 90% 52%)' }}>🪙</span>
          <span style={{ color: 'hsl(43 85% 60%)' }} className="font-bold">{character.gold}</span>
          <span style={{ color: 'hsl(280 70% 65%)' }}>💎</span>
          <span style={{ color: 'hsl(280 70% 72%)' }} className="font-bold">{character.gems}</span>
          <span style={{ color: 'hsl(200 70% 65%)' }}>🔵</span>
          <span style={{ color: 'hsl(200 70% 72%)' }} className="font-bold">{character.tokens}</span>
        </div>
        <div className="flex gap-1">
          <button className="nav-btn flex-1 text-[8px] py-1">Party Finder ▼</button>
          <button className="nav-btn flex-1 text-[8px] py-1">Trade</button>
        </div>
      </div>
    </div>
  );
}
