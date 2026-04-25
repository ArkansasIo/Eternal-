import { useEffect, useRef } from "react";
import type { ChatMessage } from "../gameData";

interface Props {
  messages: ChatMessage[];
  input: string;
  setInput: (v: string) => void;
  onSend: () => void;
  activeTab: 'all' | 'char' | 'global' | 'party' | 'guild';
  setActiveTab: (t: 'all' | 'char' | 'global' | 'party' | 'guild') => void;
}

const channelColor: Record<string, string> = {
  all: 'hsl(38 60% 68%)',
  party: 'hsl(200 70% 60%)',
  guild: 'hsl(120 60% 55%)',
  system: 'hsl(38 80% 58%)',
  combat: 'hsl(0 65% 55%)',
};

const channelLabel: Record<string, string> = {
  all: '[All]',
  party: '[Party]',
  guild: '[Guild]',
  system: '[Sys]',
  combat: '[Combat]',
};

export default function ChatPanel({ messages, input, setInput, onSend, activeTab, setActiveTab }: Props) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const filteredMessages = messages.filter(m => {
    if (activeTab === 'all') return true;
    if (activeTab === 'party') return m.channel === 'party' || m.channel === 'combat';
    if (activeTab === 'guild') return m.channel === 'guild';
    if (activeTab === 'char') return m.channel === 'system';
    return true;
  });

  return (
    <div className="panel flex flex-col overflow-hidden flex-1">
      {/* Chat tabs */}
      <div className="flex items-center gap-[2px] p-1 pb-0 border-b" style={{ borderColor: 'hsl(38 25% 18%)' }}>
        {(['all', 'char', 'global', 'party', 'guild'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
          >
            {tab === 'char' ? 'Char' : tab === 'global' ? 'Global' : tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
        <div className="ml-auto text-[8px] font-bold" style={{ color: 'hsl(43 80% 55%)' }}>18450</div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-1" style={{ minHeight: 0 }}>
        {filteredMessages.map(msg => (
          <div key={msg.id} className="chat-msg">
            <span style={{ color: 'hsl(38 30% 45%)' }}>[{msg.timestamp}] </span>
            <span style={{ color: channelColor[msg.channel] }}>
              {channelLabel[msg.channel]}
              {msg.sender ? ` ${msg.sender}: ` : ' '}
            </span>
            <span style={{ color: 'hsl(38 50% 70%)' }}>{msg.message}</span>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div className="flex gap-1 p-1 border-t" style={{ borderColor: 'hsl(38 25% 18%)' }}>
        <div className="flex items-center gap-1 text-[9px] shrink-0" style={{ color: 'hsl(38 50% 58%)' }}>
          <span>🔊</span>
          <span>Maarsca</span>
          <span>👤</span>
          <span>🔧</span>
        </div>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && onSend()}
          placeholder="Enter message..."
          className="flex-1 text-[10px] px-2 py-1 rounded outline-none"
          style={{
            background: 'hsl(220 18% 9%)',
            border: '1px solid hsl(38 25% 20%)',
            color: 'hsl(38 50% 70%)',
          }}
        />
        <button onClick={onSend} className="nav-btn text-[9px] px-3">Send</button>
      </div>
    </div>
  );
}
