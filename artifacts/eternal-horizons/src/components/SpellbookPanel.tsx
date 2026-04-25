import type { Character } from "../gameData";
import { dndSpells } from "../gameData";

interface Props {
  character: Character;
  onCastSpell?: (spellName: string, damageStr: string) => void;
}

export default function SpellbookPanel({ character, onCastSpell }: Props) {
  const isCaster = ['Mage', 'Paladin', 'Cleric', 'Warlock', 'Druid'].includes(character.class);

  if (!isCaster) {
    return (
      <div className="flex items-center justify-center h-full bg-black/50 overflow-hidden text-[10px]" style={{ color: 'hsl(38 30% 50%)' }}>
        Your class cannot cast spells.
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-black/50 overflow-hidden text-[9px]">
      <div className="flex-1 overflow-y-auto p-1">
        <div className="grid grid-cols-1 gap-[2px]">
          {dndSpells.map((spell) => (
            <div key={spell.name} className="flex justify-between items-center group bg-black/40 p-1 border border-[hsl(220,30%,20%)] rounded hover:bg-[hsl(220,30%,20%)] transition-colors">
              <div className="flex items-center gap-2">
                <span className="font-bold flex items-center justify-center bg-[hsl(220,30%,20%)] w-4 h-4 rounded text-white" title={`Level ${spell.level}`}>
                  {spell.level === 0 ? 'C' : spell.level}
                </span>
                <div className="flex flex-col">
                  <span style={{ color: 'hsl(220 75% 75%)' }}>{spell.name}</span>
                  <span className="text-[7px]" style={{ color: 'hsl(220 30% 60%)' }}>
                    {spell.school} • {spell.subElement} ({spell.element})
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span style={{ color: 'hsl(0 75% 65%)' }}>{spell.damage}</span>
                <button 
                  onClick={() => onCastSpell?.(spell.name, spell.damage)}
                  className="text-[7px] bg-[hsl(220,40%,30%)] hover:bg-[hsl(220,60%,40%)] px-[4px] rounded text-white opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  CAST
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
