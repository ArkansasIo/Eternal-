import { useState } from "react";
import type { InventoryItem } from "../gameData";

interface Props {
  items: (InventoryItem | null)[][];
  hoveredItem: string | null;
  setHoveredItem: (id: string | null) => void;
}

const qualityColor: Record<string, string> = {
  common: 'hsl(0 0% 75%)',
  uncommon: 'hsl(120 60% 55%)',
  rare: 'hsl(220 80% 65%)',
  epic: 'hsl(280 70% 65%)',
  legendary: 'hsl(38 95% 60%)',
};

const qualityBorder: Record<string, string> = {
  common: 'hsl(0 0% 26%)',
  uncommon: 'hsl(120 50% 28%)',
  rare: 'hsl(220 60% 38%)',
  epic: 'hsl(280 55% 40%)',
  legendary: 'hsl(38 80% 40%)',
};

export default function InventoryPanel({ items, hoveredItem, setHoveredItem }: Props) {
  const [activeTab, setActiveTab] = useState<'zap' | 'norrs'>('zap');

  return (
    <div className="panel flex flex-col overflow-hidden h-full">
      <div className="panel-header justify-between">
        <span>Inventory</span>
        <div className="flex gap-1">
          {(['zap', 'norrs'] as const).map(t => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`tab-btn ${activeTab === t ? 'active' : ''}`}
            >
              {t === 'zap' ? 'Zap' : 'Norrs'}
            </button>
          ))}
        </div>
      </div>

      <div className="p-[4px] overflow-y-auto flex-1">
        {items.map((row, rowIdx) => (
          <div key={rowIdx} className="flex gap-[3px] mb-[3px]">
            {row.map((item, colIdx) => {
              const key = item?.id ?? `e-${rowIdx}-${colIdx}`;
              return (
                <div
                  key={key}
                  className="item-slot"
                  style={{
                    flex: '1',
                    borderColor: item ? qualityBorder[item.quality] : undefined,
                    position: 'relative',
                  }}
                  onMouseEnter={() => item && setHoveredItem(item.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  {item ? (
                    <>
                      <span style={{ fontSize: '16px' }}>{item.icon}</span>
                      {item.count && item.count > 1 && (
                        <span
                          className="absolute font-bold"
                          style={{
                            bottom: '1px', right: '2px',
                            fontSize: '7px',
                            color: 'hsl(38 80% 75%)',
                            textShadow: '0 0 3px hsl(0 0% 0%)',
                          }}
                        >
                          {item.count}
                        </span>
                      )}
                      {hoveredItem === item.id && (
                        <div
                          className="tooltip"
                          style={{ bottom: 'calc(100% + 4px)', left: 0, minWidth: '140px', zIndex: 100 }}
                        >
                          <div className="font-bold text-[10px] mb-1" style={{ color: qualityColor[item.quality] }}>
                            {item.name}
                          </div>
                          <div className="text-[8px] capitalize" style={{ color: 'hsl(38 30% 52%)' }}>{item.type}</div>
                          {item.stats && (
                            <div className="text-[8px] mt-1" style={{ color: 'hsl(120 60% 58%)' }}>{item.stats}</div>
                          )}
                          <div className="text-[8px] mt-1 capitalize font-bold" style={{ color: qualityColor[item.quality] }}>
                            {item.quality}
                          </div>
                        </div>
                      )}
                    </>
                  ) : null}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
