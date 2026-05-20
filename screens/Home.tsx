
import React, { useState, useEffect, useMemo } from 'react';
import { Space } from '../types';

const MOCK_SPACES: Space[] = [
  { id: 's1', name: 'Neural Dreams', description: 'Exploring the intersection of AI and human creativity.', image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=600', isLarge: true },
  { id: 's2', name: 'Minimalist Arch', description: 'Form follows function.', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=400' },
  { id: 's3', name: 'Ambient Focus', description: 'Deep work and soundscapes.', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=400' },
  { id: 's4', name: 'Digital Garden', description: 'Planting ideas, watching them grow.', image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=600', isLarge: true },
  { id: 's5', name: 'Crypto Ethos', description: 'Beyond the hype.', image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&q=80&w=400' },
];

interface HomeProps {
  onSpaceClick: (space: Space) => void;
}

const Home: React.FC<HomeProps> = ({ onSpaceClick }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const { featured, activeFrequencies, exploreGrid } = useMemo(() => {
    const sorted = [...MOCK_SPACES].sort((a, b) => (b.isLarge ? 1 : -1));
    return {
      featured: sorted[0],
      activeFrequencies: sorted.slice(1, 4),
      exploreGrid: sorted.slice(4),
    };
  }, []);

  if (loading) {
    return (
      <div className="p-8 space-y-12">
        <div className="h-16 skeleton rounded-lg opacity-10"></div>
        <div className="h-64 skeleton rounded-[4px] opacity-20"></div>
        <div className="flex gap-4 overflow-hidden">
          <div className="w-32 h-40 skeleton rounded-[4px] opacity-10 shrink-0"></div>
          <div className="w-32 h-40 skeleton rounded-[4px] opacity-10 shrink-0"></div>
          <div className="w-32 h-40 skeleton rounded-[4px] opacity-10 shrink-0"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-12 animate-in fade-in duration-1000">
      {/* Branding Header */}
      <header className="px-8 pt-10 pb-8 flex justify-between items-end">
        <div>
          <span className="text-[9px] font-bold tracking-[0.5em] text-[#8B5CF6] uppercase mb-1 block opacity-70">Synthesizing</span>
          <h1 className="text-4xl font-semibold tracking-tight">StartXcel</h1>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-gray-600 uppercase tracking-widest font-medium">Cycle 04.25</p>
        </div>
      </header>

      {/* Featured Section */}
      <section className="px-8 mb-12">
        <div className="flex justify-between items-center mb-4">
          <span className="text-[10px] font-bold text-gray-500 tracking-[0.3em] uppercase">Primary Resonance</span>
          <span className="text-[9px] px-2 py-0.5 glass rounded-full border border-[#8B5CF6]/20 text-[#8B5CF6] tracking-widest uppercase">98% Match</span>
        </div>
        <div 
          onClick={() => onSpaceClick(featured)}
          className="relative group h-72 w-full overflow-hidden rounded-[4px] cursor-pointer bg-[#0A0A0B] premium-shadow transition-all duration-700 hover:scale-[1.01] active:scale-[0.99] tap-highlight"
        >
          <img 
            src={featured.image} 
            loading="lazy"
            className="w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-all duration-[1.5s] ease-out scale-110 group-hover:scale-100" 
            alt={featured.name}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent p-8 flex flex-col justify-end">
            <h2 className="text-3xl font-bold mb-2 tracking-tight group-hover:text-white transition-colors">{featured.name}</h2>
            <p className="text-sm text-gray-400 font-light max-w-xs leading-relaxed group-hover:text-gray-200 transition-colors">
              {featured.description}
            </p>
            <div className="mt-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-700">
               <span className="text-[10px] font-bold text-[#8B5CF6] tracking-widest uppercase">Enter Frequency</span>
               <svg className="w-3 h-3 text-[#8B5CF6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Exploration */}
      <section className="mb-12">
        <div className="px-8 flex justify-between items-center mb-4">
          <span className="text-[10px] font-bold text-gray-500 tracking-[0.3em] uppercase">Active Frequencies</span>
          <button className="text-[9px] text-gray-600 hover:text-white uppercase tracking-widest font-bold transition-colors">See Orbit</button>
        </div>
        <div className="flex gap-4 overflow-x-auto px-8 pb-4 scrollbar-hide no-scrollbar snap-x">
          {activeFrequencies.map((space) => (
            <div 
              key={space.id}
              onClick={() => onSpaceClick(space)}
              className="relative shrink-0 w-44 h-56 group overflow-hidden rounded-[4px] cursor-pointer bg-[#0D0D0F] premium-shadow transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] tap-highlight snap-start"
            >
              <img 
                src={space.image} 
                className="w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-700"
                alt={space.name}
              />
              <div className="absolute inset-0 p-5 flex flex-col justify-end bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-sm font-semibold tracking-tight mb-1">{space.name}</h3>
                <p className="text-[9px] text-gray-500 font-light leading-tight line-clamp-2">Active now in your orbit</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Explore Grid */}
      <section className="px-8">
        <div className="flex flex-col mb-4">
          <span className="text-[10px] font-bold text-gray-500 tracking-[0.3em] uppercase mb-1">Broaden Horizons</span>
          <p className="text-[10px] text-gray-600 font-light italic">Based on your focus: Design & AI</p>
        </div>
        <div className="space-grid">
          {exploreGrid.map((space) => (
            <div 
              key={space.id}
              onClick={() => onSpaceClick(space)}
              className="relative group overflow-hidden rounded-[4px] cursor-pointer bg-[#0A0A0B] premium-shadow transition-all duration-700 ease-out hover:scale-[1.015] active:scale-[0.98] tap-highlight"
            >
              <img 
                src={space.image} 
                loading="lazy"
                className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-all duration-700 group-hover:scale-110" 
                alt={space.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent p-5 flex flex-col justify-end">
                <h3 className="text-base font-medium leading-tight mb-1">{space.name}</h3>
                <div className="w-0 group-hover:w-full h-[1px] bg-[#8B5CF6]/40 transition-all duration-700"></div>
              </div>
            </div>
          ))}
          {/* Visual Filler for balance */}
          <div className="glass rounded-[4px] border border-white/5 flex flex-col items-center justify-center p-6 text-center group cursor-pointer hover:border-[#8B5CF6]/20 transition-all duration-500">
             <div className="w-8 h-8 rounded-full border border-gray-800 flex items-center justify-center mb-4 group-hover:border-[#8B5CF6]/40 transition-colors">
                <svg className="w-4 h-4 text-gray-600 group-hover:text-[#8B5CF6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
             </div>
             <p className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">Discover more</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;