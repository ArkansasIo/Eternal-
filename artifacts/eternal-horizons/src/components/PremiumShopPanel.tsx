import type { PremiumItem } from "../gameData";

interface Props {
  item: PremiumItem;
}

export default function PremiumShopPanel({ item }: Props) {
  return (
    <div className="premium-card shrink-0" style={{ width: '80px' }}>
      <div className="flex flex-col items-center gap-1">
        <div
          className="flex items-center justify-center rounded"
          style={{
            width: '40px',
            height: '40px',
            background: 'linear-gradient(135deg, hsl(38 30% 16%), hsl(38 20% 10%))',
            border: '1px solid hsl(38 50% 32%)',
            fontSize: '24px',
          }}
        >
          {item.icon}
        </div>
        <div className="text-[9px] text-center font-bold" style={{ color: 'hsl(38 75% 68%)' }}>
          {item.name}
        </div>
        {item.boost && (
          <div
            className="text-[8px] font-bold px-1 rounded"
            style={{ background: 'hsl(120 50% 20%)', color: 'hsl(120 60% 58%)' }}
          >
            +{item.boost}
          </div>
        )}
        {item.price > 0 ? (
          <div className="flex items-center gap-1 text-[9px]">
            <span style={{ color: item.currency === 'gems' ? 'hsl(280 70% 65%)' : 'hsl(200 70% 65%)' }}>
              {item.currency === 'gems' ? '💎' : '🔵'}
            </span>
            <span style={{ color: 'hsl(38 70% 65%)' }} className="font-bold">{item.price}</span>
          </div>
        ) : (
          <div className="text-[8px] font-bold" style={{ color: 'hsl(120 60% 55%)' }}>FREE</div>
        )}
      </div>
    </div>
  );
}
