import { useState } from 'react';
import { soundManager } from '../SoundManager';

export interface SkillNode {
  id: string;
  name: string;
  description: string;
  icon: string;
  tier: number;
  col: number;
  requires: string[];
  maxLevel: number;
}

const SKILL_TREE: SkillNode[] = [
  // Tier 1
  { id: 's1', name: 'Mighty Blow', description: 'A strong attack dealing 120% physical damage.', icon: '⚔️', tier: 1, col: 2, requires: [], maxLevel: 3 },
  { id: 's2', name: 'Toughness', description: 'Increases maximum HP by 5%.', icon: '🛡️', tier: 1, col: 4, requires: [], maxLevel: 5 },
  
  // Tier 2
  { id: 's3', name: 'Cleave', description: 'Hits up to 3 enemies in front of you.', icon: '🪓', tier: 2, col: 1, requires: ['s1'], maxLevel: 3 },
  { id: 's4', name: 'Battle Cry', description: 'Boosts party attack by 10%.', icon: '🗣️', tier: 2, col: 3, requires: ['s1', 's2'], maxLevel: 1 },
  { id: 's5', name: 'Iron Hide', description: 'Reduces physical damage taken by 10%.', icon: '🧱', tier: 2, col: 5, requires: ['s2'], maxLevel: 3 },

  // Tier 3
  { id: 's6', name: 'Whirlwind', description: 'Spins rapidly, dealing damage to all nearby enemies.', icon: '🌪️', tier: 3, col: 1, requires: ['s3'], maxLevel: 1 },
  { id: 's7', name: 'Executioner', description: 'Deals double damage to enemies below 20% HP.', icon: '🩸', tier: 3, col: 3, requires: ['s4'], maxLevel: 3 },
  { id: 's8', name: 'Juggernaut', description: 'Become immune to crowd control for 5s.', icon: '🦾', tier: 3, col: 5, requires: ['s5'], maxLevel: 1 },
  
  // Tier 4
  { id: 's9', name: 'Avatar of War', description: 'Transform into a giant warrior, gaining immense power.', icon: '🌋', tier: 4, col: 3, requires: ['s6', 's7', 's8'], maxLevel: 1 },
];

const TIER_HEIGHT = 65;
const COL_WIDTH = 45;
const MARGIN_TOP = 30;
const MARGIN_LEFT = 40;

const getNodePos = (tier: number, col: number) => ({
  x: MARGIN_LEFT + (col - 1) * COL_WIDTH,
  y: MARGIN_TOP + (tier - 1) * TIER_HEIGHT
});

export default function SkillTreePanel() {
  const [unlocked, setUnlocked] = useState<Record<string, number>>({});
  const [points, setPoints] = useState(5);
  const [selectedNode, setSelectedNode] = useState<SkillNode | null>(null);

  const handleNodeClick = (node: SkillNode) => {
    soundManager.playUIHover();
    setSelectedNode(node);
  };

  const handleUnlock = () => {
    if (!selectedNode) return;
    const currentLevel = unlocked[selectedNode.id] || 0;
    
    // Check points
    if (points <= 0) {
      soundManager.playError();
      return;
    }
    
    // Check max level
    if (currentLevel >= selectedNode.maxLevel) {
      soundManager.playError();
      return;
    }
    
    // Check requirements
    const canUnlock = selectedNode.requires.every(reqId => (unlocked[reqId] || 0) > 0);
    if (!canUnlock) {
      soundManager.playError();
      return;
    }

    soundManager.playMagicSpell();
    setUnlocked(prev => ({
      ...prev,
      [selectedNode.id]: currentLevel + 1
    }));
    setPoints(p => p - 1);
  };
  
  const canUnlockSelected = () => {
    if (!selectedNode) return false;
    if (points <= 0) return false;
    const currentLevel = unlocked[selectedNode.id] || 0;
    if (currentLevel >= selectedNode.maxLevel) return false;
    return selectedNode.requires.every(reqId => (unlocked[reqId] || 0) > 0);
  };

  return (
    <div className="flex flex-col h-full bg-[hsl(220,18%,11%)] rounded overflow-hidden">
      {/* Header Stats */}
      <div className="flex items-center justify-between p-2 border-b border-[hsl(38,30%,22%)] bg-black/40 text-[9px]">
        <div className="flex flex-col">
          <span className="font-bold" style={{ color: 'hsl(38 70% 65%)' }}>Warrior Skill Tree</span>
          <span style={{ color: 'hsl(38 30% 50%)' }}>Unlock abilities and talents</span>
        </div>
        <div className="flex items-center gap-1 bg-black/50 px-2 py-1 rounded border border-[hsl(38,30%,20%)]">
          <span style={{ color: 'hsl(38 40% 60%)' }}>Points:</span>
          <span className="font-bold text-[11px]" style={{ color: 'hsl(43 90% 60%)' }}>{points}</span>
        </div>
      </div>

      {/* Main Area */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Left: Interactive Tree */}
        <div className="relative flex-1 overflow-auto bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] custom-scrollbar">
          <div className="relative min-w-[260px] min-h-[300px]">
             {/* Lines */}
            <svg className="absolute inset-0 pointer-events-none w-full h-full z-0">
              {SKILL_TREE.map(node => {
                const toPos = getNodePos(node.tier, node.col);
                return node.requires.map(reqId => {
                  const reqNode = SKILL_TREE.find(n => n.id === reqId);
                  if (!reqNode) return null;
                  const fromPos = getNodePos(reqNode.tier, reqNode.col);
                  
                  // Color line if from-node is unlocked
                  const isReqUnlocked = (unlocked[reqId] || 0) > 0;
                  const strokeColor = isReqUnlocked ? 'hsl(38 80% 50%)' : 'hsl(38 20% 25%)';
                  
                  return (
                    <line 
                      key={`${reqId}-${node.id}`}
                      x1={fromPos.x + 18} 
                      y1={fromPos.y + 18} 
                      x2={toPos.x + 18} 
                      y2={toPos.y + 18} 
                      stroke={strokeColor}
                      strokeWidth="2"
                    />
                  );
                });
              })}
            </svg>

            {/* Nodes */}
            {SKILL_TREE.map(node => {
              const pos = getNodePos(node.tier, node.col);
              const level = unlocked[node.id] || 0;
              const isUnlocked = level > 0;
              const isMaxed = level === node.maxLevel;
              const isSelected = selectedNode?.id === node.id;
              
              const isAvailable = node.requires.every(reqId => (unlocked[reqId] || 0) > 0);
              const stateClass = isUnlocked ? 'border-[hsl(43,90%,52%)] shadow-[0_0_8px_hsl(43,90%,50%,0.5)]' :
                                 isAvailable ? 'border-[hsl(38,40%,40%)] opacity-90' :
                                 'border-[hsl(38,20%,20%)] opacity-40 grayscale';

              return (
                <div 
                  key={node.id}
                  className={`absolute w-[36px] h-[36px] rounded bg-[hsl(220,25%,12%)] border-2 cursor-pointer transition-all hover:scale-110 flex items-center justify-center z-10 
                    ${stateClass} ${isSelected ? 'ring-2 ring-white ring-offset-1 ring-offset-[hsl(220,18%,11%)]' : ''}`}
                  style={{ left: pos.x, top: pos.y }}
                  onClick={() => handleNodeClick(node)}
                >
                  <span className="text-[18px]">{node.icon}</span>
                  
                  {/* Level Badge */}
                  <div className="absolute -bottom-1 -right-1 bg-black border border-[hsl(38,30%,30%)] rounded-sm px-[3px] text-[7px] font-bold"
                       style={{ color: isMaxed ? 'hsl(43 90% 60%)' : 'hsl(38 60% 70%)' }}>
                    {level}/{node.maxLevel}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Info Panel */}
        <div className="w-[120px] shrink-0 border-l border-[hsl(38,30%,22%)] bg-black/50 p-2 flex flex-col">
          {selectedNode ? (
            <>
               <div className="flex items-center gap-2 mb-2">
                 <div className="w-[28px] h-[28px] bg-[hsl(220,20%,16%)] border border-[hsl(38,40%,30%)] rounded flex items-center justify-center text-[14px]">
                   {selectedNode.icon}
                 </div>
                 <div className="flex-1 min-w-0">
                   <h4 className="font-bold text-[9px] truncate" style={{ color: 'hsl(38 90% 70%)' }}>{selectedNode.name}</h4>
                   <div className="text-[7px]" style={{ color: 'hsl(38 40% 50%)' }}>Tier {selectedNode.tier}</div>
                 </div>
               </div>
               
               <div className="text-[8px] leading-snug mb-3 flex-1" style={{ color: 'hsl(38 30% 75%)' }}>
                 {selectedNode.description}
               </div>

               <div className="mb-2">
                 <div className="text-[7px] mb-1" style={{ color: 'hsl(38 30% 50%)' }}>Requirements:</div>
                 {selectedNode.requires.length > 0 ? (
                   <ul className="text-[7px] space-y-[2px]">
                     {selectedNode.requires.map(reqId => {
                       const reqNode = SKILL_TREE.find(n => n.id === reqId);
                       const met = (unlocked[reqId] || 0) > 0;
                       return (
                         <li key={reqId} style={{ color: met ? 'hsl(120,50%,50%)' : 'hsl(0,50%,50%)' }}>
                           {met ? '✓' : '✗'} {reqNode?.name}
                         </li>
                       );
                     })}
                   </ul>
                 ) : (
                   <div className="text-[7px] italic" style={{ color: 'hsl(38 20% 40%)' }}>None</div>
                 )}
               </div>

               <button 
                 onMouseEnter={() => soundManager.playUIHover()}
                 onClick={handleUnlock}
                 disabled={!canUnlockSelected()}
                 className={`nav-btn w-full py-1 text-[8px] font-bold disabled:opacity-50 disabled:cursor-not-allowed
                   ${((unlocked[selectedNode.id]||0) >= selectedNode.maxLevel) ? 'bg-[hsl(120,40%,25%)] border-[hsl(120,50%,40%)] text-[hsl(120,80%,70%)]' : ''}`}
               >
                 {((unlocked[selectedNode.id]||0) >= selectedNode.maxLevel) 
                   ? 'MAXED' 
                   : 'LEARN (1 PT)'}
               </button>
            </>
          ) : (
             <div className="flex h-full items-center justify-center text-center text-[8px] italic opacity-50 p-2">
               Select a skill node to view details
             </div>
          )}
        </div>
      </div>
    </div>
  );
}
