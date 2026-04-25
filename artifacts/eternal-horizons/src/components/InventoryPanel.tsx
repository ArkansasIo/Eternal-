import { useState, useEffect } from "react";
import type { InventoryItem } from "../gameData";

interface Props {
  items: (InventoryItem | null)[][];
  hoveredItem: string | null;
  setHoveredItem: (id: string | null) => void;
  onMoveItem?: (fromRow: number, fromCol: number, toRow: number, toCol: number) => void;
  onUnequipItem?: (slot: string, toRow: number, toCol: number) => void;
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

export default function InventoryPanel({ items, hoveredItem, setHoveredItem, onMoveItem, onUnequipItem }: Props) {
  const [activeTab, setActiveTab] = useState<'zap' | 'norrs'>('zap');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    if (hoveredItem) {
      window.addEventListener('mousemove', handleMouseMove);
    }
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [hoveredItem]);

  const hoveredItemData = items.flat().find(i => i?.id === hoveredItem);

  const handleDragStart = (e: React.DragEvent, row: number, col: number) => {
    e.dataTransfer.setData('text/plain', JSON.stringify({ type: 'inventory', row, col }));
    setHoveredItem(null); // hide tooltip when dragging
  };

  const handleDrop = (e: React.DragEvent, row: number, col: number) => {
    e.preventDefault();
    try {
      const data = JSON.parse(e.dataTransfer.getData('text/plain'));
      if (data.type === 'inventory' && onMoveItem) {
        onMoveItem(data.row, data.col, row, col);
      } else if (data.type === 'equipment' && onUnequipItem) {
        onUnequipItem(data.slot, row, col);
      }
    } catch(err) {
      // ignore parsing errors
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // necessary to allow dropping
  };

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
                    cursor: item ? 'grab' : 'default'
                  }}
                  draggable={!!item}
                  onDragStart={(e) => handleDragStart(e, rowIdx, colIdx)}
                  onDrop={(e) => handleDrop(e, rowIdx, colIdx)}
                  onDragOver={handleDragOver}
                  onMouseEnter={(e) => {
                    if (item) {
                      setMousePos({ x: e.clientX, y: e.clientY });
                      setHoveredItem(item.id);
                    }
                  }}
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
                    </>
                  ) : null}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {hoveredItemData && (
        <div
          className="tooltip fixed"
          style={{ 
            top: mousePos.y + 15, 
            left: mousePos.x + 15, 
            minWidth: '140px', 
            zIndex: 9999,
          }}
        >
          <div className="font-bold text-[10px] mb-1" style={{ color: qualityColor[hoveredItemData.quality] }}>
            {hoveredItemData.name}
          </div>
          <div className="text-[8px] capitalize" style={{ color: 'hsl(38 30% 52%)' }}>{hoveredItemData.type}</div>
          {hoveredItemData.stats && (
            <div className="text-[8px] mt-1" style={{ color: 'hsl(120 60% 58%)' }}>{hoveredItemData.stats}</div>
          )}
          <div className="text-[8px] mt-1 capitalize font-bold" style={{ color: qualityColor[hoveredItemData.quality] }}>
            {hoveredItemData.quality}
          </div>
        </div>
      )}
    </div>
  );
}
