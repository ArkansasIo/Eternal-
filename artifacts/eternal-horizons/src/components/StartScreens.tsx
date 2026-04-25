import React, { useState, useEffect } from 'react';
import { initialCharacter, Character } from '../gameData';
import { soundManager } from '../SoundManager';
import { motion, AnimatePresence } from 'framer-motion';

// Fireflies/Motes effect background
const AnimatedBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 50% 50%, transparent 20%, #000 80%)' }} />
      {Array.from({ length: 40 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 4 + 1 + 'px',
            height: Math.random() * 4 + 1 + 'px',
            background: Math.random() > 0.5 ? '#d4af37' : '#a09070',
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
            filter: 'blur(1px)',
            boxShadow: '0 0 10px rgba(212, 175, 55, 0.8)'
          }}
          animate={{
            y: [0, -100 - Math.random() * 100],
            x: [0, (Math.random() - 0.5) * 50],
            opacity: [0, 0.8, 0],
            scale: [0, 1.5, 0]
          }}
          transition={{
            duration: 8 + Math.random() * 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 10
          }}
        />
      ))}
    </div>
  );
};

export function MainMenu({ onPlay }: { onPlay: () => void }) {
  const [showAnyButton, setShowAnyButton] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => setShowAnyButton(v => !v), 800);
    return () => clearInterval(interval);
  }, []);

  const handlePlay = () => {
    soundManager.init();
    soundManager.startBGM();
    soundManager.playUIClick();
    onPlay();
  };

  useEffect(() => {
    const handleKeyDown = () => handlePlay();
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePlay]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center cursor-pointer relative overflow-hidden" onClick={handlePlay} style={{ backgroundColor: '#050403', backgroundImage: 'radial-gradient(circle at 50% 10%, rgba(50, 35, 20, 0.5) 0%, #000 70%)' }}>
      <AnimatedBackground />
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ background: 'url(https://www.transparenttextures.com/patterns/black-scales.png)' }} />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="flex flex-col items-center z-10"
      >
        <motion.div
           animate={{ textShadow: ['0 0 20px rgba(212, 175, 55, 0)', '0 0 40px rgba(212, 175, 55, 0.6)', '0 0 20px rgba(212, 175, 55, 0)'] }}
           transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <h1 className="text-[#d4af37] text-5xl md:text-7xl tracking-[0.2em] font-serif uppercase mb-2 text-center drop-shadow-2xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-[#ffeaa7] to-[#d4af37]">
            Dungeons & Dragons
          </h1>
        </motion.div>
        <h2 className="text-[#a09070] text-sm md:text-2xl tracking-[0.6em] font-serif uppercase mb-32 opacity-90 border-t border-b border-[#d4af37]/40 py-3 px-12 text-center" style={{ boxShadow: 'inset 0 0 20px rgba(212, 175, 55, 0.1)' }}>
          Eternal Horizons
        </h2>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: showAnyButton ? 1 : 0.3 }}
        transition={{ duration: 0.8 }}
        className="text-[#d4af37] text-sm md:text-base tracking-[0.4em] uppercase z-10 font-serif drop-shadow-md border border-[#d4af37]/30 px-8 py-3 bg-black/40 hover:bg-[#d4af37]/20 hover:border-[#d4af37] transition-all"
      >
        Press Any Key to Begin
      </motion.div>
    </div>
  );
}

export function CharacterSelection({ onSelect, onCreate }: { onSelect: (c: Character) => void, onCreate: () => void }) {

  // Mock saved characters
  const savedCharacters = [
    { ...initialCharacter, name: 'Artemis', level: 5, class: 'Ranger' },
    { ...initialCharacter, name: 'Grom', level: 14, class: 'Barbarian' }
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden text-[#d4af37] font-serif" style={{ backgroundColor: '#0d0d0d' }}>
      <h2 className="text-3xl uppercase tracking-widest mb-10 border-b border-[#d4af37]/30 pb-4 w-1/2 text-center">Load Game</h2>
      
      <div className="flex flex-col gap-4 w-full max-w-md">
        {savedCharacters.map((char, idx) => (
          <button 
            key={idx}
            onMouseEnter={() => soundManager.playUIHover()}
            onClick={() => { soundManager.playUIClick(); onSelect(char); }}
            className="flex flex-col bg-[#1a1a1a] border border-[#333] p-4 text-left hover:border-[#d4af37] hover:bg-[#252525] transition-all"
          >
            <span className="text-xl text-white mb-1">{char.name}</span>
            <span className="text-sm text-[#888]">Level {char.level} {char.class}</span>
            <span className="text-xs text-[#555] mt-2">Location: Limgrave • Time: 124:42:15</span>
          </button>
        ))}
        
        <button 
          onMouseEnter={() => soundManager.playUIHover()}
          onClick={() => { soundManager.playUIClick(); onCreate(); }}
          className="mt-6 flex items-center justify-center bg-transparent border border-[#d4af37]/50 p-4 text-[#d4af37] hover:bg-[#d4af37]/10 transition-all uppercase tracking-widest"
        >
          New Game
        </button>
      </div>
    </div>
  );
}

const DND_CLASSES = [
  { name: 'Fighter', lvl: 1, str: 15, dex: 13, con: 14, int: 8, wis: 10, cha: 12 },
  { name: 'Wizard', lvl: 1, str: 8, dex: 13, con: 14, int: 15, wis: 12, cha: 10 },
  { name: 'Rogue', lvl: 1, str: 8, dex: 15, con: 14, int: 10, wis: 13, cha: 12 },
  { name: 'Cleric', lvl: 1, str: 14, dex: 8, con: 13, int: 10, wis: 15, cha: 12 },
  { name: 'Barbarian', lvl: 1, str: 15, dex: 13, con: 14, int: 8, wis: 12, cha: 10 },
  { name: 'Paladin', lvl: 1, str: 15, dex: 10, con: 13, int: 8, wis: 12, cha: 14 },
  { name: 'Ranger', lvl: 1, str: 10, dex: 15, con: 13, int: 10, wis: 14, cha: 8 },
  { name: 'Bard', lvl: 1, str: 8, dex: 13, con: 12, int: 10, wis: 14, cha: 15 },
  { name: 'Warlock', lvl: 1, str: 8, dex: 13, con: 14, int: 10, wis: 12, cha: 15 },
  { name: 'Monk', lvl: 1, str: 10, dex: 15, con: 13, int: 10, wis: 14, cha: 8 },
  { name: 'Druid', lvl: 1, str: 8, dex: 14, con: 13, int: 12, wis: 15, cha: 8 },
  { name: 'Sorcerer', lvl: 1, str: 8, dex: 13, con: 14, int: 12, wis: 10, cha: 15 },
];

const DND_BACKGROUNDS = [
  "Acolyte", "Criminal", "Entertainer", "Folk Hero", 
  "Guild Artisan", "Hermit", "Noble", "Outlander", 
  "Sage", "Sailor", "Soldier", "Urchin"
];

export function CharacterCreation({ onFinish, onBack }: { onFinish: (c: Character) => void, onBack: () => void }) {
  const [name, setName] = useState('');
  const [selectedClass, setSelectedClass] = useState(DND_CLASSES[0]);
  const [background, setBackground] = useState(DND_BACKGROUNDS[0]);

  const handleCreate = () => {
    if (!name.trim()) return alert("Enter a name, Adventurer.");
    const char: Character = {
      ...initialCharacter,
      name,
      class: selectedClass.name,
      level: selectedClass.lvl,
      hp: 10 + Math.floor((selectedClass.con - 10) / 2),
      maxHp: 10 + Math.floor((selectedClass.con - 10) / 2),
      mp: 10 + Math.floor((selectedClass.wis - 10) / 2),
      maxMp: 10 + Math.floor((selectedClass.wis - 10) / 2),
      stamina: 10 + Math.floor((selectedClass.str - 10) / 2),
      maxStamina: 10 + Math.floor((selectedClass.str - 10) / 2),
      strength: selectedClass.str,
      dexterity: selectedClass.dex,
      constitution: selectedClass.con,
      intelligence: selectedClass.int,
      wisdom: selectedClass.wis,
      charisma: selectedClass.cha,
    };
    onFinish(char);
  };

  return (
    <div className="w-full h-full flex text-white font-serif bg-[#111]">
      <div className="w-1/3 bg-[#1a1a1a] border-r border-[#333] p-8 overflow-y-auto">
        <h2 className="text-2xl uppercase text-[#d4af37] tracking-widest mb-8 border-b border-[#333] pb-2">Base Template</h2>
        
        <input 
          type="text" 
          value={name} 
          onChange={e => setName(e.target.value)}
          placeholder="Character Name"
          className="w-full bg-[#0a0a0a] border border-[#333] p-3 mb-6 text-white outline-none focus:border-[#d4af37]"
          maxLength={16}
        />

        <div className="mb-6">
          <div className="text-xs text-[#888] uppercase mb-2">Class</div>
          <select 
            value={selectedClass.name} 
            onChange={e => setSelectedClass(DND_CLASSES.find(c => c.name === e.target.value) || DND_CLASSES[0])}
            className="w-full bg-[#0a0a0a] border border-[#333] p-3 text-white outline-none focus:border-[#d4af37]"
          >
            {DND_CLASSES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
          </select>
        </div>

        <div className="mb-8">
          <div className="text-xs text-[#888] uppercase mb-2">Background</div>
          <select 
            value={background} 
            onChange={e => setBackground(e.target.value)}
            className="w-full bg-[#0a0a0a] border border-[#333] p-3 text-white outline-none focus:border-[#d4af37]"
          >
            {DND_BACKGROUNDS.map(k => <option key={k} value={k}>{k}</option>)}
          </select>
        </div>

        <button onClick={() => { soundManager.playUIClick(); handleCreate(); }} onMouseEnter={() => soundManager.playUIHover()} className="w-full bg-[#d4af37]/20 border border-[#d4af37] p-3 text-[#d4af37] uppercase tracking-widest hover:bg-[#d4af37]/40">
          Finish Creation
        </button>
        <button onClick={() => { soundManager.playUIClick(); onBack(); }} onMouseEnter={() => soundManager.playUIHover()} className="w-full mt-3 bg-transparent border border-[#555] p-3 text-[#888] uppercase tracking-widest hover:bg-[#333] hover:text-white">
          Back
        </button>
      </div>
      
      <div className="flex-1 flex flex-col items-center justify-center p-8 relative">
         <div className="absolute top-10 right-10 bg-black/60 border border-[#333] p-6 w-[300px]">
           <h3 className="text-[#d4af37] uppercase tracking-widest border-b border-[#333] pb-2 mb-4 text-center">Attributes</h3>
           <div className="grid grid-cols-2 gap-y-2 text-sm">
             <span className="text-[#888]">Level</span> <span className="text-right">{selectedClass.lvl}</span>
             <div className="col-span-2 h-2"></div>
             <span className="text-[#888]">Strength</span> <span className="text-right text-[#d4af37]">{selectedClass.str}</span>
             <span className="text-[#888]">Dexterity</span> <span className="text-right text-[#d4af37]">{selectedClass.dex}</span>
             <span className="text-[#888]">Constitution</span> <span className="text-right text-[#d4af37]">{selectedClass.con}</span>
             <span className="text-[#888]">Intelligence</span> <span className="text-right text-[#d4af37]">{selectedClass.int}</span>
             <span className="text-[#888]">Wisdom</span> <span className="text-right text-[#d4af37]">{selectedClass.wis}</span>
             <span className="text-[#888]">Charisma</span> <span className="text-right text-[#d4af37]">{selectedClass.cha}</span>
           </div>
         </div>
         <div className="opacity-20 text-9xl">👤</div>
      </div>
    </div>
  );
}
