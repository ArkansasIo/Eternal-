import { useState } from 'react';
import { soundManager } from '../SoundManager';

interface Props {
  onClose: () => void;
}

export default function SettingsPanel({ onClose }: Props) {
  const [activeTab, setActiveTab] = useState<'general' | 'controls' | 'audio' | 'graphics'>('general');

  const [masterVol, setMasterVol] = useState(80);
  const [musicVol, setMusicVol] = useState(60);
  const [sfxVol, setSfxVol] = useState(90);

  const updateVolumes = (master: number, music: number, sfx: number) => {
    setMasterVol(master);
    setMusicVol(music);
    setSfxVol(sfx);
    soundManager.setVolumes(master / 100, music / 100, sfx / 100);
  };


  const [keybinds, setKeybinds] = useState({
    moveForward: 'W',
    moveBackward: 'S',
    moveLeft: 'A',
    moveRight: 'D',
    jump: 'Space',
    interact: 'F',
    inventory: 'I',
    character: 'C',
    map: 'M',
  });

  return (
    <div className="panel flex flex-col h-full bg-[hsl(220,18%,11%)] rounded shadow-lg border border-[hsl(38,30%,22%)]">
      <div className="flex bg-black/40 border-b border-[hsl(38,30%,22%)] overflow-x-auto shrink-0 pl-1 custom-scrollbar">
        {['general', 'controls', 'audio', 'graphics'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-3 py-2 text-[10px] uppercase font-bold tracking-wider ${activeTab === tab ? 'text-[hsl(38,90%,65%)] border-b-2 border-[hsl(38,90%,65%)]' : 'text-[hsl(38,40%,50%)] hover:text-[hsl(38,60%,60%)]'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        {activeTab === 'general' && (
          <div className="flex flex-col gap-3">
            <div className="setting-group">
              <label className="flex items-center justify-between text-[11px]">
                <span style={{ color: 'hsl(38,40%,70%)' }}>Show Chat Box</span>
                <input type="checkbox" defaultChecked />
              </label>
            </div>
            <div className="setting-group">
              <label className="flex items-center justify-between text-[11px]">
                <span style={{ color: 'hsl(38,40%,70%)' }}>Auto-Loot Items</span>
                <input type="checkbox" defaultChecked />
              </label>
            </div>
            <div className="setting-group">
              <label className="flex items-center justify-between text-[11px]">
                <span style={{ color: 'hsl(38,40%,70%)' }}>Show Player Names</span>
                <input type="checkbox" defaultChecked />
              </label>
            </div>
            <div className="setting-group">
              <label className="flex items-center justify-between text-[11px]">
                <span style={{ color: 'hsl(38,40%,70%)' }}>Hide UI (Screenshot Mode)</span>
                <button className="nav-btn px-2 py-1 text-[9px]">Toggle F12</button>
              </label>
            </div>
          </div>
        )}

        {activeTab === 'controls' && (
          <div className="flex flex-col gap-2">
            <div className="text-[12px] font-bold mb-2" style={{ color: 'hsl(38,80%,60%)' }}>Keyboard & Mouse</div>
            {Object.entries(keybinds).map(([action, key]) => (
              <div key={action} className="flex justify-between items-center bg-black/40 p-1.5 rounded border border-[hsl(38,20%,20%)]">
                <span className="text-[10px] capitalize" style={{ color: 'hsl(38,40%,70%)' }}>
                  {action.replace(/([A-Z])/g, ' $1').trim()}
                </span>
                <button className="nav-btn px-2 py-0.5 text-[9px] min-w-[40px] text-center">
                  {key}
                </button>
              </div>
            ))}
            
            <div className="text-[12px] font-bold mt-4 mb-2" style={{ color: 'hsl(38,80%,60%)' }}>Controller Support</div>
            <div className="text-[9px] italic mb-2" style={{ color: 'hsl(0,0%,50%)' }}>Gamepad controls automatically detect when connected.</div>
            <label className="flex items-center justify-between text-[11px]">
              <span style={{ color: 'hsl(38,40%,70%)' }}>Enable Gamepad</span>
              <input type="checkbox" defaultChecked />
            </label>
            <label className="flex items-center justify-between text-[11px] mt-2">
              <span style={{ color: 'hsl(38,40%,70%)' }}>Invert Y-Axis</span>
              <input type="checkbox" />
            </label>
            <label className="flex items-center justify-between text-[11px] mt-2">
              <span style={{ color: 'hsl(38,40%,70%)' }}>Controller Vibration</span>
              <input type="checkbox" defaultChecked />
            </label>
          </div>
        )}

        {activeTab === 'audio' && (
          <div className="flex flex-col gap-4">
            <div>
              <div className="flex justify-between text-[10px] mb-1" style={{ color: 'hsl(38,40%,70%)' }}>
                <span>Master Volume</span>
                <span>{masterVol}%</span>
              </div>
              <input type="range" min="0" max="100" value={masterVol} onChange={(e) => updateVolumes(Number(e.target.value), musicVol, sfxVol)} className="w-full accent-[hsl(38,80%,60%)]" />
            </div>
            <div>
              <div className="flex justify-between text-[10px] mb-1" style={{ color: 'hsl(38,40%,70%)' }}>
                <span>Music</span>
                <span>{musicVol}%</span>
              </div>
              <input type="range" min="0" max="100" value={musicVol} onChange={(e) => updateVolumes(masterVol, Number(e.target.value), sfxVol)} className="w-full accent-[hsl(38,80%,60%)]" />
            </div>
            <div>
              <div className="flex justify-between text-[10px] mb-1" style={{ color: 'hsl(38,40%,70%)' }}>
                <span>SFX</span>
                <span>{sfxVol}%</span>
              </div>
              <input type="range" min="0" max="100" value={sfxVol} onChange={(e) => {
                updateVolumes(masterVol, musicVol, Number(e.target.value));
                soundManager.playUIHover();
              }} className="w-full accent-[hsl(38,80%,60%)]" />
            </div>
            <div>
              <div className="flex justify-between text-[10px] mb-1" style={{ color: 'hsl(38,40%,70%)' }}>
                <span>Voice (NPCs)</span>
                <span>100%</span>
              </div>
              <input type="range" min="0" max="100" defaultValue="100" className="w-full accent-[hsl(38,80%,60%)]" />
            </div>
          </div>
        )}

        {activeTab === 'graphics' && (
          <div className="flex flex-col gap-3">
            <div className="setting-group">
              <label className="flex items-center justify-between text-[11px]">
                <span style={{ color: 'hsl(38,40%,70%)' }}>Quality Preset</span>
                <select className="bg-black/80 border border-[hsl(38,30%,30%)] text-[10px] rounded p-1 text-[hsl(38,80%,70%)]">
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Epic</option>
                </select>
              </label>
            </div>
            <div className="setting-group">
              <label className="flex items-center justify-between text-[11px]">
                <span style={{ color: 'hsl(38,40%,70%)' }}>Shadows</span>
                <input type="checkbox" defaultChecked />
              </label>
            </div>
            <div className="setting-group">
              <label className="flex items-center justify-between text-[11px]">
                <span style={{ color: 'hsl(38,40%,70%)' }}>Anti-Aliasing</span>
                <input type="checkbox" defaultChecked />
              </label>
            </div>
            <div className="setting-group">
              <label className="flex items-center justify-between text-[11px]">
                <span style={{ color: 'hsl(38,40%,70%)' }}>Post-Processing</span>
                <input type="checkbox" defaultChecked />
              </label>
            </div>
            <div className="setting-group">
              <label className="flex items-center justify-between text-[11px]">
                <span style={{ color: 'hsl(38,40%,70%)' }}>Max FPS</span>
                <select className="bg-black/80 border border-[hsl(38,30%,30%)] text-[10px] rounded p-1 text-[hsl(38,80%,70%)]">
                  <option>30</option>
                  <option>60</option>
                  <option>120</option>
                  <option>Unlimited</option>
                </select>
              </label>
            </div>
          </div>
        )}
      </div>

      <div className="p-2 border-t border-[hsl(38,30%,22%)] bg-black/40 flex justify-end">
        <button className="nav-btn px-4 py-1 text-[11px] font-bold" onClick={onClose}>
          Apply & Close
        </button>
      </div>
    </div>
  );
}
