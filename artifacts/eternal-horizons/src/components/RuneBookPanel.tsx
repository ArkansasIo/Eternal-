import React from 'react';
import { Character } from '../gameData';

interface Props {
  character: Character;
}

export default function RuneBookPanel({ character }: Props) {
  const runes = [
    { id: 'r1', name: 'Rune of Precision', icon: '🎯', description: '+5% to ranged attacks', equipped: true },
    { id: 'r2', name: 'Rune of the Bear', icon: '🐻', description: '+10 max HP', equipped: true },
    { id: 'r3', name: 'Arcane Glyph', icon: '🌀', description: 'Spells cost 1 less MP', equipped: false },
    { id: 'r4', name: 'Windstep Rune', icon: '🍃', description: '+5 Speed', equipped: false },
  ];

  return (
    <div className="flex flex-col h-full bg-black/80 text-[10px] text-[hsl(38,40%,80%)] p-2 gap-2">
      <div className="text-center italic text-[#888] mb-1">
        Inscribe runes to gain passive boons. Unlocked via exploration.
      </div>
      
      <div className="grid grid-cols-3 gap-2 mb-2">
        {/* Equipped Slots */}
        {[0, 1, 2].map(i => {
          const equipped = runes.filter(r => r.equipped)[i];
          return (
            <div key={`slot-${i}`} className="border-2 border-[hsl(38,30%,30%)] h-16 bg-black/60 flex items-center justify-center rounded-full relative group">
              {equipped ? (
                <>
                  <div className="text-2xl shadow-[0_0_10px_hsl(38,50%,50%)]">{equipped.icon}</div>
                  <div className="hidden group-hover:block absolute top-[110%] w-32 bg-black/95 border border-[hsl(38,30%,40%)] p-1 rounded z-20 shadow-lg text-center">
                    <div className="font-bold text-[hsl(38,60%,60%)]">{equipped.name}</div>
                    <div className="text-[8px]">{equipped.description}</div>
                  </div>
                </>
              ) : (
                <div className="opacity-20 text-xs">Empty</div>
              )}
            </div>
          )
        })}
      </div>

      <div className="font-bold border-b border-[hsl(38,30%,20%)] pb-1 mb-1">Available Runes</div>
      <div className="overflow-y-auto flex-1 space-y-1">
        {runes.map(rune => (
          <div key={rune.id} className="flex bg-black/40 border border-white/10 rounded p-1 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 flex items-center justify-center bg-black rounded text-sm border border-white/5">{rune.icon}</div>
              <div>
                <div className="font-bold text-white">{rune.name}</div>
                <div className="text-[8px] opacity-70">{rune.description}</div>
              </div>
            </div>
            <button className={`px-2 py-0.5 rounded text-[8px] border ${rune.equipped ? 'border-red-900 bg-red-900/30 hover:bg-red-900/50' : 'border-[hsl(38,30%,30%)] bg-black/50 hover:bg-white/10'}`}>
              {rune.equipped ? 'Remove' : 'Inscribe'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
