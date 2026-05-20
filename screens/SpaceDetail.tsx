
import React, { useState, useEffect } from 'react';
import { Space, Moment } from '../types';

const MOCK_MOMENTS: Moment[] = [
  { id: 'm1', userId: 'u1', userName: 'Aris', userAvatar: 'https://picsum.photos/seed/aris/100', type: 'thought', content: "The future is not a destination, but a frequency we choose to tune into.", timestamp: '12m ago' },
  { id: 'm2', userId: 'u2', userName: 'Luna', userAvatar: 'https://picsum.photos/seed/luna/100', type: 'visual', content: "Working on a library of generative patterns inspired by coral growth.", timestamp: '1h ago' },
  { id: 'm3', userId: 'u3', userName: 'Kael', userAvatar: 'https://picsum.photos/seed/kael/100', type: 'question', content: "What if code was a living organism that decayed without attention?", timestamp: '4h ago' },
];

interface SpaceDetailProps {
  space: Space;
  onBack: () => void;
}

const SpaceDetail: React.FC<SpaceDetailProps> = ({ space, onBack }) => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = (e: Event) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      const winScroll = target.scrollTop;
      const height = target.scrollHeight - target.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollProgress(scrolled);
    };

    const scrollContainer = document.querySelector('.overflow-y-auto');
    scrollContainer?.addEventListener('scroll', handleScroll);
    return () => scrollContainer?.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Visual Progress Bar (Smart Feedback) */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }}></div>

      <div className="h-[45vh] relative overflow-hidden animate-in fade-in duration-1000">
        <img 
          src={space.image} 
          className="w-full h-full object-cover opacity-20 scale-110 animate-pulse duration-[8s]" 
          alt={space.name} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent"></div>
        <button 
          onClick={onBack}
          className="absolute top-12 left-8 w-10 h-10 flex items-center justify-center rounded-full glass border border-white/5 text-white/50 hover:text-white hover:border-white/20 transition-all duration-500 active:scale-90 tap-highlight"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <div className="absolute bottom-10 left-8 pr-12 animate-in slide-in-from-bottom-6 duration-1000">
           <span className="text-[10px] font-bold text-[#8B5CF6]/80 tracking-[0.4em] uppercase mb-3 block">Space Insight</span>
           <h1 className="text-4xl font-bold mb-3 tracking-tight">{space.name}</h1>
           <p className="text-gray-400 text-sm leading-relaxed max-w-xs font-light">{space.description}</p>
        </div>
      </div>

      <div className="px-8 pb-12 space-y-6 -mt-4 relative z-10">
        <div className="flex justify-between items-center mb-8">
          <span className="text-[10px] font-bold text-gray-600 tracking-[0.3em] uppercase">Emerging Concepts</span>
          <button className="text-[10px] font-bold text-[#8B5CF6] tracking-[0.3em] uppercase hover:opacity-70 transition-opacity">Contribute</button>
        </div>

        {MOCK_MOMENTS.map((moment, idx) => (
          <div 
            key={moment.id} 
            className="glass p-8 rounded-[4px] border border-white/5 premium-shadow hover:border-[#8B5CF6]/20 transition-all duration-700 ease-out group hover:translate-y-[-4px] active:scale-[0.98] tap-highlight"
            style={{ 
              animationDelay: `${idx * 150}ms`, 
              animationFillMode: 'both',
              animation: 'fadeInUp 1s ease-out forwards'
            }}
          >
            <div className="flex items-center gap-4 mb-6">
              <img src={moment.userAvatar} loading="lazy" className="w-9 h-9 rounded-full border border-white/10 grayscale group-hover:grayscale-0 transition-all duration-700" alt={moment.userName} />
              <div className="flex-1">
                <h4 className="text-xs font-semibold tracking-wide text-gray-200 group-hover:text-white">{moment.userName}</h4>
                <p className="text-[9px] text-gray-500 uppercase tracking-widest">{moment.timestamp}</p>
              </div>
              <span className="text-[8px] px-2.5 py-1 glass border border-white/5 text-gray-400 uppercase tracking-widest rounded-full group-hover:border-[#8B5CF6]/30">
                {moment.type}
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed font-light text-[15px] italic group-hover:text-gray-200 transition-colors duration-500">
              "{moment.content}"
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpaceDetail;
