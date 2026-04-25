import type { Character } from "../gameData";
import { calculateModifier, formatModifier } from "../utils";
import { GAME_RACES, GAME_CLASSES, GAME_TYPES } from "../gameData";

interface Props {
  character: Character;
  onUpdate?: (updates: Partial<Character>) => void;
  onRollStat?: (statName: string, modifier: number) => void;
  onEquipItem?: (invRow: number, invCol: number, slot: 'weapon' | 'armor') => void;
}

export default function CharacterPanel({ character, onUpdate, onRollStat, onEquipItem }: Props) {
  const hpPercent = (character.hp / character.maxHp) * 100;
  const mpPercent = (character.mp / character.maxMp) * 100;
  const staminaPercent = ((character.stamina ?? 100) / (character.maxStamina ?? 100)) * 100;

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, slot: string) => {
    e.preventDefault();
    try {
      const data = JSON.parse(e.dataTransfer.getData('text/plain'));
      if (data.type === 'inventory' && onEquipItem) {
        onEquipItem(data.row, data.col, slot as any);
      }
    } catch(err) {}
  };

  const handleDragStart = (e: React.DragEvent, slot: string) => {
    e.dataTransfer.setData('text/plain', JSON.stringify({ type: 'equipment', slot }));
  };

  const statsList = [
    { label: 'STR', full: 'Strength', value: character.strength },
    { label: 'DEX', full: 'Dexterity', value: character.dexterity },
    { label: 'CON', full: 'Constitution', value: character.constitution },
    { label: 'INT', full: 'Intelligence', value: character.intelligence },
    { label: 'WIS', full: 'Wisdom', value: character.wisdom },
    { label: 'CHA', full: 'Charisma', value: character.charisma },
  ];

  const subStatsList = [
    { label: 'CRIT RT', value: `${character.critRate ?? 0}%` },
    { label: 'CRIT DMG', value: `${character.critDamage ?? 0}%` },
    { label: 'HASTE', value: `${character.haste ?? 0}%` },
    { label: 'ARM PEN', value: character.armorPenetration ?? 0 },
    { label: 'MAG PEN', value: character.magicPenetration ?? 0 },
    { label: 'BLOCK', value: `${character.blockChance ?? 0}%` },
  ];

  return (
    <div className="flex flex-col h-full bg-black/50 overflow-y-auto text-[9px] hide-scrollbar" style={{ paddingBottom: '4px' }}>
      <div className="flex gap-[6px] p-[5px]">

        {/* LEFT: Portrait & Role */}
        <div className="flex flex-col items-center gap-1 shrink-0 w-[60px]">
          <div
            className="flex flex-col items-center justify-center rounded"
            style={{
              width: '60px',
              height: '60px',
              background: 'linear-gradient(160deg, hsl(220 22% 16%), hsl(30 18% 10%))',
              border: '2px solid hsl(38 50% 35%)',
              boxShadow: 'inset 0 0 12px hsl(0 0% 0% / 0.5)',
            }}
          >
            <span style={{ fontSize: '24px' }}>{character.portrait || '👤'}</span>
            <span className="text-[7px] font-bold" style={{ color: 'hsl(38 50% 60%)' }}>Lv.{character.level}/720</span>
          </div>
          
          <select
            value={character.class}
            onChange={(e) => {
              const newClass = e.target.value;
              onUpdate?.({ 
                class: newClass, 
                subclass: GAME_CLASSES[newClass]?.[0] || undefined 
              });
            }}
            className="bg-black/40 border border-[hsl(38,30%,30%)] rounded text-[8px] font-bold text-center w-full focus:outline-none cursor-pointer p-[1px]"
            style={{ color: 'hsl(38 60% 65%)' }}
            title="Class"
          >
            {Object.keys(GAME_CLASSES).map(c => (
              <option key={c} value={c} style={{ background: 'hsl(220,22%,16%)' }}>{c}</option>
            ))}
          </select>

          {GAME_CLASSES[character.class] && (
            <select
              value={character.subclass || ''}
              onChange={(e) => onUpdate?.({ subclass: e.target.value })}
              className="bg-black/40 border border-[hsl(38,30%,30%)] rounded text-[7px] text-center w-full focus:outline-none cursor-pointer p-[1px]"
              style={{ color: 'hsl(38 50% 55%)' }}
              title="Subclass"
            >
              {GAME_CLASSES[character.class].map(sc => (
                <option key={sc} value={sc} style={{ background: 'hsl(220,22%,16%)' }}>{sc}</option>
              ))}
            </select>
          )}

          <select
            value={character.race}
            onChange={(e) => onUpdate?.({ race: e.target.value })}
            className="bg-black/40 border border-[hsl(38,30%,30%)] rounded text-[8px] text-center w-full focus:outline-none cursor-pointer mt-1 p-[1px]"
            style={{ color: 'hsl(38 35% 48%)' }}
            title="Race"
          >
            {GAME_RACES.map(r => (
              <option key={r} value={r} style={{ background: 'hsl(220,22%,16%)' }}>{r}</option>
            ))}
          </select>
          
          <select
            value={character.type || 'Humanoid'}
            onChange={(e) => {
              const newType = e.target.value;
              onUpdate?.({ 
                type: newType,
                subtype: GAME_TYPES[newType]?.[0] || undefined
              });
            }}
            className="bg-black/40 border border-[hsl(38,30%,30%)] rounded text-[7px] text-center w-full focus:outline-none cursor-pointer p-[1px]"
            style={{ color: 'hsl(0 0% 60%)' }}
            title="Type"
          >
            {Object.keys(GAME_TYPES).map(t => (
              <option key={t} value={t} style={{ background: 'hsl(220,22%,16%)' }}>{t}</option>
            ))}
          </select>

          {character.type && GAME_TYPES[character.type] && (
            <select
              value={character.subtype || ''}
              onChange={(e) => onUpdate?.({ subtype: e.target.value })}
              className="bg-black/40 border border-[hsl(38,30%,30%)] rounded text-[7px] text-center w-full focus:outline-none cursor-pointer p-[1px]"
              style={{ color: 'hsl(0 0% 50%)' }}
              title="Subtype"
            >
              {GAME_TYPES[character.type].map(st => (
                <option key={st} value={st} style={{ background: 'hsl(220,22%,16%)' }}>{st}</option>
              ))}
            </select>
          )}
        </div>

        {/* RIGHT: Stats */}
        <div className="flex flex-col flex-1 gap-[2px] min-w-0">
          <div className="flex justify-between items-center bg-black/40 p-1 rounded border border-[hsl(38,30%,20%)] mb-1">
            <div className="flex flex-col items-center flex-1">
              <span className="text-[7px]" style={{ color: 'hsl(38 30% 50%)' }}>AC</span>
              <span className="font-bold" style={{ color: 'hsl(38 80% 70%)' }}>{character.armorClass}</span>
            </div>
            <div className="flex flex-col items-center flex-1 border-l border-r border-[hsl(38,30%,20%)]">
              <span className="text-[7px]" style={{ color: 'hsl(38 30% 50%)' }}>INIT</span>
              <button 
                onClick={() => onRollStat?.('Initiative', character.initiative)}
                className="font-bold hover:text-white cursor-pointer" 
                style={{ color: 'hsl(38 80% 70%)' }}
              >
                {formatModifier(character.initiative)}
              </button>
            </div>
            <div className="flex flex-col items-center flex-1">
              <span className="text-[7px]" style={{ color: 'hsl(38 30% 50%)' }}>SPD</span>
              <span className="font-bold" style={{ color: 'hsl(38 80% 70%)' }}>{character.speed}ft</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-2 gap-y-[2px]">
            {statsList.map(s => {
              const modifier = calculateModifier(s.value);
              return (
                <div key={s.label} className="flex justify-between items-center group">
                  <span className="text-[8px] font-medium" style={{ color: 'hsl(38 28% 52%)' }} title={s.full}>{s.label}</span>
                  <div className="flex items-center gap-1">
                     <span style={{ color: 'hsl(38 80% 72%)' }}>{s.value}</span>
                     <button 
                      onClick={() => onRollStat?.(s.full, modifier)}
                      className="text-[7px] bg-[hsl(38,30%,20%)] hover:bg-[hsl(38,50%,30%)] md:group-hover:block hidden px-[3px] py-[1px] rounded text-white"
                      title={`Roll ${s.full}`}
                     >
                       {formatModifier(modifier)}
                     </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-[2px] bg-black/40 p-1 rounded border border-[hsl(38,30%,20%)]">
             <div className="text-[7px] text-center mb-[2px]" style={{ color: 'hsl(38 30% 50%)' }}>SUB-STATS</div>
             <div className="grid grid-cols-2 gap-x-2 gap-y-[1px]">
               {subStatsList.map(s => (
                  <div key={s.label} className="flex justify-between items-center">
                     <span className="text-[7px]" style={{ color: 'hsl(38 28% 52%)' }}>{s.label}</span>
                     <span className="text-[7px]" style={{ color: 'hsl(38 60% 65%)' }}>{s.value}</span>
                  </div>
               ))}
             </div>
          </div>

        </div>
      </div>

      {/* Equipment Row */}
      <div className="px-1 flex flex-col gap-[2px] shrink-0 mb-1">
        <div 
          className="flex items-center justify-between text-[8px] bg-black/40 p-1 rounded border border-[hsl(38,30%,20%)] group relative cursor-help"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, 'mainHand')}
          draggable={!!character.equipment?.mainHand}
          onDragStart={(e) => handleDragStart(e, 'mainHand')}
        >
          <div className="flex items-center gap-1 truncate w-[80%]">
             <span>⚔️</span>
             <span className="truncate" style={{ color: character.equipment?.mainHand?.rarity === 'rare' ? 'hsl(200 80% 70%)' : 'hsl(38 50% 70%)' }}>
               {character.equipment?.mainHand?.name || "Unarmed"}
             </span>
          </div>
          <span style={{ color: 'hsl(0 75% 65%)' }}>{character.equipment?.mainHand?.damage || "1d4"}</span>
          
          {/* Tooltip */}
          {character.equipment?.mainHand && (
            <div className="hidden group-hover:flex absolute top-[110%] left-0 z-50 bg-black/90 p-1 flex-col rounded border border-[hsl(38,30%,30%)] shadow-lg min-w-[120px]">
              <span className="font-bold text-[9px]" style={{ color: 'hsl(38 80% 70%)' }}>{character.equipment.mainHand.name}</span>
              <span className="text-[7px] mb-1" style={{ color: 'hsl(38 40% 50%)' }}>{character.equipment.mainHand.type} • {character.equipment.mainHand.subtype}</span>
              <span className="text-[8px] text-[hsl(0,75%,65%)]">{character.equipment.mainHand.damage} Damage</span>
            </div>
          )}
        </div>

        <div 
          className="flex items-center justify-between text-[8px] bg-black/40 p-1 rounded border border-[hsl(38,30%,20%)] group relative cursor-help"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, 'chest')}
          draggable={!!character.equipment?.chest}
          onDragStart={(e) => handleDragStart(e, 'chest')}
        >
          <div className="flex items-center gap-1 truncate w-[80%]">
             <span>🛡️</span>
             <span className="truncate" style={{ color: character.equipment?.chest?.rarity === 'uncommon' ? 'hsl(120 70% 60%)' : 'hsl(38 50% 70%)' }}>
               {character.equipment?.chest?.name || "Clothes"}
             </span>
          </div>
          <span style={{ color: 'hsl(38 30% 50%)' }}>AC {character.equipment?.chest?.armorClassValue || 10}</span>
          
          {/* Tooltip */}
          {character.equipment?.chest && (
            <div className="hidden group-hover:flex absolute top-[110%] right-0 z-50 bg-black/90 p-1 flex-col rounded border border-[hsl(38,30%,30%)] shadow-lg min-w-[120px]">
              <span className="font-bold text-[9px]" style={{ color: 'hsl(38 80% 70%)' }}>{character.equipment.chest.name}</span>
              <span className="text-[7px] mb-1" style={{ color: 'hsl(38 40% 50%)' }}>{character.equipment.chest.slot}</span>
              <span className="text-[8px] text-[hsl(38,60%,60%)]">AC {character.equipment.chest.armorClassValue}</span>
            </div>
          )}
        </div>
      </div>

      <div className="separator-gold mx-1 my-[1px] shrink-0" />
      
      {/* Bars */}
      <div className="px-1 py-[2px] flex flex-col gap-1 shrink-0">
        <div>
          <div className="flex justify-between text-[8px] mb-[1px]" style={{ color: 'hsl(0 70% 60%)' }}>
            <span>HP</span> <span>{character.hp}/{character.maxHp}</span>
          </div>
          <div className="stat-bar bg-red-950">
            <div className="stat-bar-fill hp-bar transition-all" style={{ width: `${hpPercent}%` }} />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-[8px] mb-[1px]" style={{ color: 'hsl(220 70% 65%)' }}>
             <span>MP</span> <span>{character.mp}/{character.maxMp}</span>
          </div>
          <div className="stat-bar bg-blue-950">
            <div className="stat-bar-fill mp-bar transition-all" style={{ width: `${mpPercent}%` }} />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-[8px] mb-[1px]" style={{ color: 'hsl(120 70% 50%)' }}>
             <span>STAM</span> <span>{character.stamina ?? 100}/{character.maxStamina ?? 100}</span>
          </div>
          <div className="stat-bar bg-green-950">
            <div className="stat-bar-fill bg-green-500 transition-all" style={{ width: `${staminaPercent}%` }} />
          </div>
        </div>
      </div>

      <div className="separator-gold mx-1 my-[1px] shrink-0" />

      {/* Bottom row: Currency */}
      <div className="px-1 pb-1 pt-[2px] mt-auto shrink-0">
        <div className="flex items-center justify-between text-[9px] bg-black/40 p-1 rounded border border-[hsl(38,30%,20%)]">
          <div className="flex items-center gap-1">
            <span style={{ color: 'hsl(43 90% 52%)' }}>🪙</span>
            <span style={{ color: 'hsl(43 85% 60%)' }} className="font-bold">{character.gold}</span>
          </div>
          <div className="flex items-center gap-1">
            <span style={{ color: 'hsl(280 70% 65%)' }}>💎</span>
            <span style={{ color: 'hsl(280 70% 72%)' }} className="font-bold">{character.gems}</span>
          </div>
        </div>
      </div>
      
      {/* Hide scrollbar styles */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
