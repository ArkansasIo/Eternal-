import React, { useState } from 'react';
import { InventoryItem } from '../gameData';

interface Props {
  inventory: (InventoryItem | null)[][];
  onUpgrade: (item: InventoryItem, type: 'level' | 'enchantment') => void;
}

export default function SmithingPanel({ inventory, onUpgrade }: Props) {
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);

  const flatInventory = inventory.flat().filter((i): i is InventoryItem => i !== null && ['weapon', 'armor', 'helmet', 'legs'].includes(i.type));

  const smithingStonesNeeded = selectedItem ? (selectedItem.upgradeLevel || 0) * 2 + 1 : 0;
  const upgradeCost = selectedItem ? (selectedItem.upgradeLevel || 0) * 100 + 50 : 0;

  return (
    <div className="flex bg-black/80 h-full p-2 text-[10px] text-[hsl(38,40%,80%)] gap-2">
      {/* Left List */}
      <div className="w-1/2 border border-[hsl(38,30%,20%)] bg-black/60 rounded flex flex-col">
        <div className="bg-[hsl(38,30%,15%)] p-1 text-center font-bold border-b border-[hsl(38,30%,20%)]">Upgradeable Gear</div>
        <div className="overflow-y-auto flex-1 p-1 space-y-1">
          {flatInventory.map((item, idx) => (
            <div 
              key={item.id + idx} 
              className={`p-1 flex items-center gap-2 cursor-pointer border ${selectedItem?.id === item.id ? 'border-[hsl(38,80%,40%)] bg-[hsl(38,30%,20%)]' : 'border-transparent hover:bg-white/5'}`}
              onClick={() => setSelectedItem(item)}
            >
              <div className="w-6 h-6 flex items-center justify-center bg-black rounded text-sm">{item.icon}</div>
              <div>
                <div>{item.name} {item.upgradeLevel ? `+${item.upgradeLevel}` : ''}</div>
                <div className="text-[8px] opacity-70">Lvl {item.upgradeLevel || 0} • {item.enchantment || 'Standard'}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Details */}
      <div className="w-1/2 flex flex-col gap-2">
        <div className="border border-[hsl(38,30%,20%)] bg-black/60 rounded p-2 flex flex-col items-center flex-1">
          {selectedItem ? (
            <>
              <div className="w-12 h-12 bg-black border border-[hsl(38,30%,30%)] rounded flex items-center justify-center text-3xl mb-2">
                {selectedItem.icon}
              </div>
              <div className="text-center font-bold text-[12px] mb-1">{selectedItem.name} {selectedItem.upgradeLevel ? `+${selectedItem.upgradeLevel}` : ''}</div>
              {selectedItem.stats && <div className="text-center text-[hsl(120,60%,60%)] mb-2">{selectedItem.stats}</div>}
              
              {selectedItem.enchantment && (
                <div className="px-2 py-1 bg-[hsl(200,60%,20%)] rounded mb-4">
                  Enchantment: <span className="font-bold">{selectedItem.enchantment}</span>
                </div>
              )}
              
              <div className="w-full text-left bg-black/40 p-2 rounded border border-white/10 mb-2">
                <div className="font-bold border-b border-white/10 mb-1 pb-1">Upgrade Cost</div>
                <div className="flex justify-between"><span>Smithing Stone:</span> <span>{smithingStonesNeeded}</span></div>
                <div className="flex justify-between"><span>Gold:</span> <span>{upgradeCost}g</span></div>
              </div>

              <div className="flex gap-2 w-full mt-auto">
                <button 
                  className="game-btn flex-1 py-1 px-1 text-[9px] bg-[hsl(120,40%,25%)] hover:bg-[hsl(120,50%,35%)]"
                  onClick={() => onUpgrade(selectedItem, 'level')}
                >
                  Reinforce lvl {(selectedItem.upgradeLevel || 0) + 1}
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center opacity-50">Select an item to upgrade</div>
          )}
        </div>

        {/* Affinity/Enchantment */}
        <div className="border border-[hsl(38,30%,20%)] bg-[hsl(200,30%,15%)] rounded p-2 flex flex-col">
          <div className="font-bold mb-1 border-b border-white/10 pb-1 text-[#a0c0d0]">Apply Enchantment</div>
          {selectedItem ? (
            <div className="flex flex-wrap gap-1">
              {['Flame', 'Frost', 'Lightning', 'Keen', 'Heavy', 'Occult'].map(ench => (
                <button 
                  key={ench}
                  className="px-2 py-1 bg-black/40 hover:bg-black/60 rounded border border-white/20 text-[#a0c0d0]"
                  onClick={() => onUpgrade(selectedItem, 'enchantment')}
                >
                  {ench}
                </button>
              ))}
            </div>
          ) : (
            <div className="opacity-50 text-center py-2">Select item first</div>
          )}
        </div>
      </div>
    </div>
  );
}
