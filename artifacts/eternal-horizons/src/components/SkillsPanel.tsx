import type { Character } from "../gameData";
import { dndSkills } from "../gameData";
import { calculateModifier, formatModifier } from "../utils";

interface Props {
  character: Character;
  onRollSkill?: (name: string, modifier: number) => void;
}

export default function SkillsPanel({ character, onRollSkill }: Props) {
  return (
    <div className="flex flex-col h-full bg-black/50 overflow-hidden text-[10px]">
      <div className="flex-1 overflow-y-auto p-1">
        <div className="grid grid-cols-1 gap-[2px]">
          {dndSkills.map((skill) => {
            // Get the stat value dynamically
            const statValue = character[skill.stat as keyof Character] as number;
            const modifier = calculateModifier(statValue);
            
            return (
              <div key={skill.name} className="flex justify-between items-center group bg-black/40 p-1 border border-[hsl(38,30%,20%)] rounded hover:bg-[hsl(38,30%,20%)] transition-colors">
                <span className="text-[9px]" style={{ color: 'hsl(38 35% 65%)' }}>{skill.name} <span className="text-[7px]" style={{ color: 'hsl(38 30% 50%)' }}>({skill.stat.substring(0,3).toUpperCase()})</span></span>
                <div className="flex items-center gap-1">
                  <span style={{ color: 'hsl(38 80% 72%)' }}>{formatModifier(modifier)}</span>
                  <button 
                    onClick={() => onRollSkill?.(skill.name, modifier)}
                    className="text-[7px] bg-[hsl(38,40%,30%)] hover:bg-[hsl(38,60%,40%)] px-[4px] rounded text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ROLL
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
