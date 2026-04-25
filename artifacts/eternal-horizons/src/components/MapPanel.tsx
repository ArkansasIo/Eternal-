import { useState } from "react";
import type { MapLocation } from "../gameData";

interface Props {
  locations: MapLocation[];
  selectedLocation: string | null;
  setSelectedLocation: (id: string | null) => void;
}

const locationColors: Record<string, string> = {
  continent: 'hsl(200 80% 55%)',
  kingdom: 'hsl(280 80% 55%)',
  city: 'hsl(38 80% 55%)',
  dungeon: 'hsl(0 70% 50%)',
  boss: 'hsl(0 100% 50%)',
  zone: 'hsl(120 50% 45%)',
};

export default function MapPanel({ locations, selectedLocation, setSelectedLocation }: Props) {
  const [activeTab, setActiveTab] = useState<'map' | 'world'>('map');
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);
  
  const displayedLocId = hoveredLocation || selectedLocation;
  const displayedLoc = locations.find(l => l.id === displayedLocId);

  return (
    <div className="panel flex flex-col flex-1 min-h-0 overflow-hidden">
      {/* Header tabs */}
      <div className="panel-header justify-between gap-2">
        <div className="flex gap-1">
          {(['map', 'world'] as const).map(t => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`tab-btn ${activeTab === t ? 'active' : ''}`}
            >
              {t === 'map' ? 'Map' : 'World'}
            </button>
          ))}
        </div>
        <div className="flex gap-1 overflow-hidden">
          {['Extepring', 'Remotetea', 'Ladge'].map(tab => (
            <button key={tab} className="tab-btn text-[8px] truncate">{tab}</button>
          ))}
        </div>
      </div>

      {/* Map terrain — fills the flex-1 area */}
      <div className="minimap relative flex-1 overflow-hidden">
        {/* Atmospheric background */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 20% 30%, hsl(200 50% 20% / 0.5) 0%, transparent 50%),
              radial-gradient(ellipse at 75% 20%, hsl(180 40% 18% / 0.4) 0%, transparent 40%),
              radial-gradient(ellipse at 80% 65%, hsl(30 35% 18% / 0.4) 0%, transparent 35%),
              radial-gradient(ellipse at 30% 70%, hsl(200 30% 14% / 0.5) 0%, transparent 45%),
              linear-gradient(160deg, hsl(200 40% 14%) 0%, hsl(220 35% 10%) 50%, hsl(30 25% 11%) 100%)
            `,
          }}
        />
        {/* Grid overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-10" style={{ pointerEvents: 'none' }}>
          <defs>
            <pattern id="mapgrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="hsl(38, 60%, 55%)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mapgrid)" />
        </svg>
        {/* Roads */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ pointerEvents: 'none' }}>
          <path d="M 22 28 L 40 35 L 55 22 L 65 15" stroke="hsl(38, 40%, 30%)" strokeWidth="0.7" fill="none" strokeDasharray="2,1.5" opacity="0.5" />
          <path d="M 40 35 L 65 45 L 75 55 L 68 72" stroke="hsl(38, 40%, 30%)" strokeWidth="0.7" fill="none" strokeDasharray="2,1.5" opacity="0.5" />
          <path d="M 65 45 L 85 38" stroke="hsl(38, 36%, 26%)" strokeWidth="0.5" fill="none" strokeDasharray="2,2" opacity="0.3" />
          <path d="M 55 22 L 65 45" stroke="hsl(38, 36%, 26%)" strokeWidth="0.5" fill="none" strokeDasharray="2,2" opacity="0.3" />
          <path d="M 22 28 L 25 58 L 40 68" stroke="hsl(38, 36%, 26%)" strokeWidth="0.5" fill="none" strokeDasharray="2,2" opacity="0.3" />
        </svg>

        {/* Location nodes */}
        {locations.map(loc => (
          <div
            key={loc.id}
            className="map-node group cursor-pointer absolute flex flex-col items-center gap-1"
            style={{
              left: `${loc.x}%`,
              top: `${loc.y}%`,
              transform: 'translate(-50%, -50%)',
              zIndex: 10,
            }}
            onMouseEnter={() => setHoveredLocation(loc.id)}
            onMouseLeave={() => setHoveredLocation(null)}
            onClick={() => setSelectedLocation(selectedLocation === loc.id ? null : loc.id)}
          >
            <div
              className={`map-node-dot rounded-full border-2 ${selectedLocation === loc.id ? 'scale-125' : 'group-hover:scale-110'}`}
              style={{
                background: locationColors[loc.type],
                boxShadow: loc.active ? `0 0 8px ${locationColors[loc.type]}` : undefined,
                width: selectedLocation === loc.id ? '10px' : '8px',
                height: selectedLocation === loc.id ? '10px' : '8px',
                borderColor: locationColors[loc.type],
                transition: 'all 0.15s',
              }}
            />
            <span
              className="text-[8px] font-bold whitespace-nowrap opacity-90 group-hover:opacity-100"
              style={{
                color: loc.active ? 'hsl(38 92% 74%)' : 'hsl(38 55% 60%)',
                textShadow: '0 1px 3px hsl(0 0% 0%), 0 0 6px hsl(0 0% 0%)',
              }}
            >
              {loc.name}
            </span>
          </div>
        ))}

        {/* Selected location tooltip */}
        {displayedLoc && (
          <div
            className="tooltip absolute rounded p-2"
            style={{
              left: `${Math.min(displayedLoc.x + 5, 60)}%`,
              top: `${Math.max(displayedLoc.y - 22, 5)}%`,
              zIndex: 50,
              minWidth: '120px',
              background: 'hsl(220 20% 12% / 0.95)',
              border: '1px solid hsl(38 40% 30%)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
              pointerEvents: 'none',
            }}
          >
            <div className="font-bold text-[11px] mb-1" style={{ color: 'hsl(38 80% 70%)' }}>
              {displayedLoc.name}
            </div>
            <div className="text-[9px] capitalize" style={{ color: 'hsl(38 40% 55%)' }}>
              {displayedLoc.type}
            </div>
            {displayedLoc.continent && (
              <div className="text-[9px]" style={{ color: 'hsl(38 30% 50%)' }}>
                Contin.: {displayedLoc.continent}
              </div>
            )}
            {displayedLoc.country && (
              <div className="text-[9px]" style={{ color: 'hsl(38 30% 50%)' }}>
                Country: {displayedLoc.country}
              </div>
            )}
            {displayedLoc.biome && (
              <div className="text-[9px]" style={{ color: 'hsl(38 30% 50%)' }}>
                Biome: {displayedLoc.biome} {displayedLoc.subBiome ? `(${displayedLoc.subBiome})` : ''}
              </div>
            )}
            <div className="text-[9px]" style={{ color: 'hsl(38 30% 50%)' }}>
              Level: {displayedLoc.level}
            </div>
            {displayedLoc.active && (
              <div className="text-[9px] mt-1" style={{ color: 'hsl(120 60% 55%)' }}>● Active Zone</div>
            )}
            {selectedLocation === displayedLoc.id && (
               <button className="nav-btn w-full mt-2 text-[9px] pointer-events-auto">Fast Travel</button>
            )}
            {selectedLocation !== displayedLoc.id && (
               <div className="text-[8px] mt-1 italic opacity-70" style={{ color: 'hsl(38 40% 55%)' }}>Click to select</div>
            )}
          </div>
        )}

        {/* Info box — Wilar Himness style detail panel (matching reference) */}
        <div
          className="absolute rounded text-[8px] p-[5px]"
          style={{
            bottom: '8px',
            right: '8px',
            background: 'hsl(220 20% 10% / 0.88)',
            border: '1px solid hsl(38 40% 28%)',
            color: 'hsl(38 50% 60%)',
            minWidth: '110px',
          }}
        >
          <div className="font-bold mb-[2px]" style={{ color: 'hsl(38 80% 68%)' }}>Emberfrost</div>
          <div style={{ color: 'hsl(38 35% 50%)' }}>Collusting Bellies</div>
          <div style={{ color: 'hsl(38 28% 44%)' }}>Renovated location</div>
          <div className="flex items-center gap-1 mt-[2px]">
            <span style={{ color: 'hsl(0 60% 50%)' }}>▶</span>
            <span style={{ color: 'hsl(38 40% 50%)' }}>Toy crarn chne hasgat?</span>
          </div>
          <div style={{ color: 'hsl(38 40% 50%)' }}>◆ Emonsone 000 285</div>
          <button className="nav-btn w-full mt-[3px] text-[8px]">Fast Travel</button>
        </div>
      </div>
    </div>
  );
}
