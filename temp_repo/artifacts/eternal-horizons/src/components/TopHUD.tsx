import type { Character } from "../gameData";

interface Props {
  character: Character;
}

export default function TopHUD({ character }: Props) {
  return (
    <div className="hud-bar flex flex-col shrink-0">
      {/* News Banner */}
      <div className="news-banner flex items-center px-3 py-[2px] gap-2">
        <div className="text-[10px] font-bold" style={{ color: 'hsl(38 90% 65%)', fontFamily: 'Cinzel, Georgia, serif' }}>
          New Expansion!
        </div>
        <div className="text-[9px]" style={{ color: 'hsl(38 50% 65%)' }}>
          The Abyssal Depths now open! Discover new dungeons and adventures, and face the might of the infamous Abyssal Fiend, Level 55!
        </div>
        <div className="ml-auto text-[9px]" style={{ color: 'hsl(38 45% 55%)' }}>
          Season Duration: 23.54%
        </div>
      </div>

      {/* Main HUD Row */}
      <div className="flex items-center px-2 py-1 gap-2">
        {/* Game Title */}
        <div className="title-text text-lg font-bold tracking-widest" style={{ fontFamily: 'Cinzel Decorative, Cinzel, Georgia, serif', fontSize: '18px' }}>
          Eternal Horizons
        </div>
        
        <div className="flex-1" />

        {/* Currency Row */}
        <div className="flex items-center gap-3 text-[10px]">
          <div className="flex items-center gap-1">
            <span style={{ color: 'hsl(43 90% 52%)' }}>🪙</span>
            <span style={{ color: 'hsl(43 90% 65%)' }} className="font-bold">{character.gold}</span>
          </div>
          <div className="flex items-center gap-1">
            <span style={{ color: 'hsl(280 70% 65%)' }}>💎</span>
            <span style={{ color: 'hsl(280 70% 75%)' }} className="font-bold">{character.gems}</span>
          </div>
          <div className="flex items-center gap-1">
            <span style={{ color: 'hsl(200 70% 65%)' }}>🔵</span>
            <span style={{ color: 'hsl(200 70% 75%)' }} className="font-bold">{character.tokens}</span>
          </div>

          <div style={{ width: '1px', height: '16px', background: 'hsl(38 30% 25%)' }} />

          {/* Stamina */}
          <div className="flex items-center gap-1">
            <span style={{ color: 'hsl(120 60% 55%)' }}>⚡</span>
            <span style={{ color: 'hsl(120 60% 70%)' }} className="font-bold">Stamina 120/120</span>
          </div>

          <div style={{ width: '1px', height: '16px', background: 'hsl(38 30% 25%)' }} />

          {/* Icon buttons */}
          {['📬', '⚙️', '🔔', '❓'].map((icon, i) => (
            <button key={i} className="nav-btn px-2 py-1 text-xs">{icon}</button>
          ))}
        </div>

        {/* Currency Excalbe (exchange) */}
        <div className="flex items-center gap-1 px-2 py-1 rounded text-[9px]" style={{ background: 'hsl(38 30% 15%)', border: '1px solid hsl(38 40% 25%)' }}>
          <span style={{ color: 'hsl(43 90% 52%)' }}>🪙</span>
          <span style={{ color: 'hsl(38 50% 60%)' }}>Currency Excalbe</span>
          <span style={{ color: 'hsl(38 60% 65%)' }}>0</span>
        </div>
        <div className="flex items-center gap-2 text-[9px]">
          <span style={{ color: 'hsl(38 60% 60%)' }}>🍀</span>
          <span style={{ color: 'hsl(120 60% 55%)' }}>100</span>
          <span style={{ color: 'hsl(38 70% 55%)' }}>❤️ 200</span>
          <span style={{ color: 'hsl(280 60% 65%)' }}>⭐ 35</span>
        </div>
      </div>
    </div>
  );
}
