import type { Character } from "../gameData";

interface Skill {
  key: string;
  icon: string;
  name: string;
  cooldown: number;
}

interface Props {
  skills: Skill[];
  cooldowns: Record<string, number>;
  onSkillUse: (key: string, cd: number) => void;
  character: Character;
}

export default function HotBar({ skills, cooldowns, onSkillUse, character }: Props) {
  const xpPercent = (character.xp / character.xpRequired) * 100;

  return (
    <div
      className="flex items-center gap-[5px] px-[5px] py-[3px] shrink-0"
      style={{
        background: 'linear-gradient(180deg, hsl(222 22% 10%), hsl(220 18% 7%))',
        borderTop: '2px solid hsl(38 40% 22%)',
        height: '58px',
      }}
    >
      {/* Red HP orb */}
      <div className="xp-orb orb-red shrink-0">
        <div className="text-[7px] font-bold leading-tight text-center">
          <div>{character.hp}</div>
          <div style={{ color: 'hsl(0 60% 85%)' }}>{character.maxHp}</div>
        </div>
      </div>

      {/* XP + level block */}
      <div className="flex flex-col gap-[2px] shrink-0" style={{ width: '100px' }}>
        <div className="flex items-center gap-1 text-[8px]">
          <span style={{ color: 'hsl(38 50% 55%)' }}>2% XP</span>
          <span className="font-bold" style={{ color: 'hsl(43 85% 62%)' }}>21,375</span>
          <span style={{ color: 'hsl(38 35% 48%)' }}>44:00 S</span>
        </div>
        <div className="stat-bar" style={{ height: '5px' }}>
          <div className="stat-bar-fill xp-bar" style={{ width: `${xpPercent}%` }} />
        </div>
        <div className="flex items-center gap-1 text-[8px]">
          <span style={{ color: 'hsl(38 50% 55%)' }}>Warror Suster</span>
          <span style={{ color: 'hsl(43 75% 55%)' }}>287/315</span>
        </div>
      </div>

      {/* Level badge */}
      <div
        className="flex items-center justify-center rounded font-bold shrink-0"
        style={{
          width: '30px', height: '30px',
          background: 'radial-gradient(circle, hsl(38 70% 30%), hsl(38 50% 18%))',
          border: '2px solid hsl(38 70% 45%)',
          color: 'hsl(43 90% 65%)',
          fontSize: '12px',
          boxShadow: '0 0 8px hsl(38 80% 45% / 0.4)',
        }}
      >
        {character.level}
      </div>

      {/* Skill hotbar slots */}
      <div className="flex gap-[2px]">
        {skills.slice(0, 12).map(skill => {
          const cd = cooldowns[skill.key] ?? 0;
          const onCooldown = cd > 0;
          return (
            <div
              key={skill.key}
              className="skill-hotbar-slot"
              onClick={() => onSkillUse(skill.key, skill.cooldown)}
              style={{ opacity: onCooldown ? 0.6 : 1, cursor: onCooldown ? 'not-allowed' : 'pointer' }}
              title={skill.name}
            >
              <span style={{ fontSize: '17px' }}>{skill.icon}</span>
              {onCooldown && <div className="cooldown">{cd}s</div>}
              <span className="slot-key">{skill.key}</span>
            </div>
          );
        })}
      </div>

      {/* Extra utility slots */}
      <div className="flex gap-[2px]">
        {['⚙️', '🗺️', '📋', '🏆'].map((icon, i) => (
          <div key={i} className="skill-hotbar-slot" style={{ width: '28px', height: '28px', fontSize: '12px' }}>{icon}</div>
        ))}
      </div>

      {/* Stats */}
      <div className="flex flex-col gap-[2px] shrink-0 text-[8px]">
        <div className="flex items-center gap-1">
          <span style={{ color: 'hsl(43 80% 55%)' }}>🏆 355</span>
          <span style={{ color: 'hsl(38 35% 48%)' }}>|</span>
          <span style={{ color: 'hsl(200 70% 65%)' }}>💠 512</span>
        </div>
        <div className="flex items-center gap-1">
          <span style={{ color: 'hsl(38 40% 50%)' }}>M</span>
        </div>
      </div>

      {/* Page tabs */}
      <div className="flex gap-[2px] shrink-0">
        {['1', '2'].map(t => (
          <button key={t} className={`nav-btn text-[9px] px-[6px] py-[2px] ${t === '1' ? 'active' : ''}`}>{t}</button>
        ))}
      </div>

      {/* XP value */}
      <div className="flex flex-col gap-[2px] text-[8px] shrink-0">
        <span style={{ color: 'hsl(43 80% 55%)' }}>257</span>
        <span style={{ color: 'hsl(38 60% 58%)' }}>38.4%</span>
      </div>

      {/* Nav buttons — compact, no wrapping */}
      <div className="flex gap-[2px] flex-1 justify-center overflow-hidden">
        {['Quests', 'Map', 'Jurnad', 'Frends', 'Compendium', 'Achivment'].map(label => (
          <button key={label} className="nav-btn text-[8px] py-[2px] px-[5px] whitespace-nowrap">{label}</button>
        ))}
      </div>

      {/* Blue MP orb */}
      <div className="xp-orb orb-blue shrink-0">
        <div className="text-[7px] font-bold leading-tight text-center">
          <div>{character.mp}</div>
          <div style={{ color: 'hsl(220 70% 85%)' }}>{character.maxMp}</div>
        </div>
      </div>

      {/* Right info */}
      <div className="flex flex-col gap-[2px] text-[8px] shrink-0">
        <div className="flex items-center gap-1">
          <span style={{ color: 'hsl(43 80% 55%)' }}>🔱 3.48</span>
          <span style={{ color: 'hsl(38 40% 48%)' }}>1,750</span>
          <span style={{ color: 'hsl(38 35% 45%)' }}>XWUR TRAPS</span>
        </div>
        <div className="flex gap-[2px]">
          {['THIS', 'EXCREMENT', 'TITLE'].map(t => (
            <button key={t} className="nav-btn text-[7px] px-1 py-[1px]">{t}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
