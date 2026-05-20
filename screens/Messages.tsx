
import React from 'react';

const MOCK_CHATS = [
  { id: '1', name: 'Aris', avatar: 'https://picsum.photos/seed/aris/100', message: 'The frequency is stable and ready for synthesis.', time: '12m ago' },
  { id: '2', name: 'Luna', avatar: 'https://picsum.photos/seed/luna/100', message: 'Did you see the latest resonance in the Neural Dreams space?', time: '1h ago' },
  { id: '3', name: 'Kael', avatar: 'https://picsum.photos/seed/kael/100', message: 'Let’s sync tomorrow about the architectural patterns.', time: '4h ago' },
  { id: '4', name: 'Elena Vance', avatar: 'https://picsum.photos/seed/elena/150', message: 'The urban planning draft is looking sharp.', time: '1d ago' },
];

const Messages: React.FC = () => {
  return (
    <div className="p-8 animate-in fade-in duration-1000">
      <header className="mb-12 pt-6 flex justify-between items-end">
        <div>
          <span className="text-[10px] font-bold tracking-[0.4em] text-[#8B5CF6]/80 uppercase mb-2 block">Direct Channels</span>
          <h1 className="text-4xl font-semibold tracking-tight">Signals</h1>
        </div>
        <div className="text-right pb-1">
          <button className="text-gray-600 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
          </button>
        </div>
      </header>

      <div className="space-y-4">
        {MOCK_CHATS.map((chat) => (
          <div 
            key={chat.id} 
            className="glass p-5 rounded-[4px] border border-white/5 flex items-center gap-4 hover:border-white/10 transition-all cursor-pointer group active:scale-[0.98] tap-highlight premium-shadow"
          >
            <div className="relative shrink-0">
              <img 
                src={chat.avatar} 
                className="w-14 h-14 rounded-full grayscale group-hover:grayscale-0 transition-all duration-700 border border-white/10" 
                alt={chat.name} 
              />
              <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-[#8B5CF6] rounded-full border-2 border-[#050505] shadow-[0_0_8px_#8B5CF6]"></div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-1">
                <h3 className="text-sm font-semibold tracking-wide text-gray-200 group-hover:text-white transition-colors">{chat.name}</h3>
                <span className="text-[9px] text-gray-600 uppercase tracking-widest font-medium">{chat.time}</span>
              </div>
              <p className="text-xs text-gray-500 truncate group-hover:text-gray-400 transition-colors font-light leading-relaxed">
                {chat.message}
              </p>
            </div>
          </div>
        ))}
      </div>

      {MOCK_CHATS.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 animate-in fade-in">
          <p className="text-gray-600 text-[10px] uppercase tracking-widest">No active signals in your sector.</p>
        </div>
      )}
    </div>
  );
};

export default Messages;
