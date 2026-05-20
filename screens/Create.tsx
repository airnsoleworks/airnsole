
import React, { useState } from 'react';

interface CreateProps {
  onCancel: () => void;
}

const Create: React.FC<CreateProps> = ({ onCancel }) => {
  const [content, setContent] = useState('');

  return (
    <div className="h-screen bg-[#050505] p-8 flex flex-col animate-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-center mb-20">
        <button onClick={onCancel} className="text-sm text-gray-500 hover:text-white transition-colors">Dismiss</button>
        <button 
          disabled={!content}
          className="px-6 py-2 rounded-full bg-[#8B5CF6] text-white text-xs font-bold uppercase tracking-widest disabled:opacity-20"
        >
          Express
        </button>
      </header>

      <div className="flex-1 flex flex-col justify-center">
        <span className="text-[10px] text-[#8B5CF6] font-bold uppercase tracking-[0.4em] mb-4 text-center">A New Moment</span>
        <textarea
          autoFocus
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's emerging in your mind?"
          className="w-full bg-transparent border-none text-2xl font-light text-center leading-relaxed focus:outline-none placeholder:text-gray-800"
          style={{ resize: 'none' }}
        />
      </div>

      <footer className="py-10 flex justify-center gap-8">
        <button className="text-gray-500 hover:text-[#8B5CF6] transition-all">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
        </button>
        <button className="text-gray-500 hover:text-[#8B5CF6] transition-all">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
        </button>
        <button className="text-gray-500 hover:text-[#8B5CF6] transition-all">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" /></svg>
        </button>
      </footer>
    </div>
  );
};

export default Create;
