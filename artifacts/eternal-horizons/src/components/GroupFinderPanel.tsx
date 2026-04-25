import React, { useState } from 'react';

export default function GroupFinderPanel() {
  const [activeTab, setActiveTab] = useState<'dungeons' | 'raids' | 'trials' | 'party'>('dungeons');

  const dungeons = [
    { name: "Crypt of the Fallen", level: 15, players: "1/4", status: "Looking for Healer" },
    { name: "Searing Caldera", level: 25, players: "3/4", status: "Looking for DPS" },
    { name: "Sunken Temple of Zeth", level: 40, players: "0/4", status: "New Group" },
  ];

  const raids = [
    { name: "The Ashen Spire", level: 50, players: "8/12", status: "Need Tanks & Healers" },
    { name: "Lair of the Star-Eater", level: 60, players: "11/12", status: "Need 1 Ranged DPS" },
  ];

  return (
    <div className="flex flex-col h-full bg-black/80 text-[10px] text-[hsl(38,40%,80%)]">
      {/* Tabs */}
      <div className="flex border-b border-[hsl(38,30%,20%)]">
        {(['dungeons', 'raids', 'trials', 'party'] as const).map(tab => (
          <button
            key={tab}
            className={`flex-1 py-1.5 capitalize font-bold ${activeTab === tab ? 'bg-[hsl(38,30%,20%)] text-[hsl(38,60%,60%)] border-b-2 border-[hsl(38,60%,60%)]' : 'hover:bg-white/5 opacity-70'}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {activeTab === 'dungeons' && (
          <div className="space-y-2">
            {dungeons.map((d, i) => (
              <div key={i} className="border border-[hsl(38,30%,20%)] bg-black/40 rounded p-2 flex justify-between items-center">
                <div>
                  <div className="text-[12px] font-bold text-white">{d.name}</div>
                  <div className="flex gap-2 opacity-70">
                    <span>Lvl {d.level}</span>
                    <span>•</span>
                    <span>{d.status}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="bg-black border border-white/10 px-2 py-0.5 rounded">{d.players}</div>
                  <button className="game-btn py-0.5 px-2 text-[9px]">Join</button>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {activeTab === 'raids' && (
          <div className="space-y-2">
            {raids.map((d, i) => (
              <div key={i} className="border border-[hsl(38,30%,20%)] bg-black/40 rounded p-2 flex justify-between items-center">
                <div>
                  <div className="text-[12px] font-bold text-red-400">{d.name}</div>
                  <div className="flex gap-2 opacity-70">
                    <span>Lvl {d.level}</span>
                    <span>•</span>
                    <span>{d.status}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="bg-black border border-white/10 px-2 py-0.5 rounded">{d.players}</div>
                  <button className="game-btn py-0.5 px-2 text-[9px] bg-[#4a2e2e] border-red-900 hover:bg-[#5a3e3e]">Apply</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'party' && (
          <div className="flex items-center justify-center h-full flex-col gap-2 opacity-70 text-center">
            <div>You are not currently in a party.</div>
            <button className="game-btn px-4 py-1">Create Party</button>
            <button className="game-btn px-4 py-1">Auto-Matchmake</button>
          </div>
        )}
      </div>
    </div>
  );
}
