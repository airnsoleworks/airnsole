
import React, { useState, useEffect, useMemo } from 'react';
import { User, Space } from '../types';

// Shared data pool for search results
const MOCK_DATA = {
  spaces: [
    { id: 's1', name: 'Neural Dreams', description: 'Exploring the intersection of AI and human creativity.', image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=600' },
    { id: 's2', name: 'Minimalist Arch', description: 'Form follows function and beauty.', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=400' },
    { id: 's3', name: 'Ambient Focus', description: 'Deep work and soundscapes for thinkers.', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=400' },
    { id: 's4', name: 'Digital Garden', description: 'Planting ideas, watching them grow over time.', image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=600' },
    { id: 's5', name: 'Crypto Ethos', description: 'Philosophy beyond the financial hype.', image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&q=80&w=400' },
    { id: 's6', name: 'Future Cities', description: 'Urban planning in the age of automation.', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=600' },
  ],
  users: [
    { id: 'u1', name: 'Aris', handle: '@aris', avatar: 'https://picsum.photos/seed/aris/150', vibe: 'Synthesizer', focus: 'AI & Design', bio: 'Exploring new frequencies.', interests: ['Design', 'AI'], bookmarks: [], interactionHistory: {}, followersCount: 1540, followingCount: 210, isFollowing: true },
    { id: 'u2', name: 'Luna', handle: '@luna', avatar: 'https://picsum.photos/seed/luna/150', vibe: 'Architect', focus: 'Generative Patterns', bio: 'Building the invisible.', interests: ['Art', 'Code'], bookmarks: [], interactionHistory: {}, followersCount: 890, followingCount: 145, isFollowing: false },
    { id: 'u4', name: 'Elena Vance', handle: '@evance', avatar: 'https://picsum.photos/seed/elena/150', vibe: 'Systems Architect', focus: 'Urban Resilience', bio: 'Fascinated by urban planning.', interests: ['Architecture', 'Sustainability'], bookmarks: [], interactionHistory: {}, followersCount: 3200, followingCount: 420, isFollowing: false },
    { id: 'u5', name: 'Leo Thorne', handle: '@leot', avatar: 'https://picsum.photos/seed/leo/150', vibe: 'Philosopher', focus: 'Digital Ethics', bio: 'Writing about humanity.', interests: ['Philosophy', 'Tech'], bookmarks: [], interactionHistory: {}, followersCount: 650, followingCount: 88, isFollowing: true },
  ]
};

const TRENDING_TOPICS = ['Artificial Intelligence', 'Cybernetics', 'Minimalism', 'Web3 Ethics', 'Bio-Design'];

interface DiscoveryProps {
  onSpaceClick: (space: Space) => void;
  onUserClick: (user: User) => void;
}

const Discovery: React.FC<DiscoveryProps> = ({ onSpaceClick, onUserClick }) => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    setIsSearching(true);
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
      setIsSearching(false);
    }, 300);
    return () => clearTimeout(handler);
  }, [query]);

  const results = useMemo(() => {
    if (!debouncedQuery.trim()) return null;
    const lowQuery = debouncedQuery.toLowerCase();
    
    return {
      spaces: MOCK_DATA.spaces.filter(s => 
        s.name.toLowerCase().includes(lowQuery) || 
        s.description.toLowerCase().includes(lowQuery)
      ),
      users: MOCK_DATA.users.filter(u => 
        u.name.toLowerCase().includes(lowQuery) || 
        u.handle.toLowerCase().includes(lowQuery) ||
        u.vibe.toLowerCase().includes(lowQuery)
      )
    };
  }, [debouncedQuery]);

  return (
    <div className="flex flex-col min-h-screen bg-[#050505] animate-in fade-in duration-700">
      {/* Search Header */}
      <div className="sticky top-0 z-40 bg-[#050505]/80 backdrop-blur-xl pt-12 pb-6 px-6 border-b border-white/5">
        <div className="relative group">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search frequencies or explorers..."
            autoFocus
            className="w-full bg-white/5 border border-white/5 p-4 pl-12 rounded-[4px] text-sm font-light placeholder:text-gray-700 focus:outline-none focus:border-[#8B5CF6]/30 focus:bg-white/[0.08] transition-all tap-highlight"
          />
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600">
            {isSearching ? (
              <div className="w-4 h-4 border-2 border-gray-700 border-t-[#8B5CF6] rounded-full animate-spin"></div>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            )}
          </div>
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 p-6">
        {!query.trim() ? (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-2 duration-1000">
            {/* Trending Topics */}
            <section>
              <span className="text-[10px] font-bold text-gray-600 tracking-[0.3em] uppercase mb-6 block">Emerging Topics</span>
              <div className="flex flex-wrap gap-3">
                {TRENDING_TOPICS.map(topic => (
                  <button 
                    key={topic}
                    onClick={() => setQuery(topic)}
                    className="glass px-5 py-2.5 rounded-full border border-white/5 text-[10px] font-bold tracking-widest text-gray-500 hover:text-white hover:border-[#8B5CF6]/30 transition-all active:scale-95"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </section>

            {/* Recommended Spaces */}
            <section>
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-bold text-gray-600 tracking-[0.3em] uppercase">Active Resonance</span>
                <span className="text-[9px] text-gray-700 uppercase tracking-widest">Global Orbit</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {MOCK_DATA.spaces.slice(0, 4).map(space => (
                  <div 
                    key={space.id} 
                    onClick={() => onSpaceClick(space)}
                    className="relative group aspect-square rounded-[4px] overflow-hidden cursor-pointer premium-shadow active:scale-95 transition-all"
                  >
                    <img src={space.image} className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-all duration-700" alt={space.name} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent p-4 flex flex-col justify-end">
                      <h4 className="text-xs font-semibold tracking-tight">{space.name}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-10 animate-in fade-in duration-500">
            {results && results.spaces.length > 0 && (
              <section>
                <span className="text-[10px] font-bold text-[#8B5CF6] tracking-[0.3em] uppercase mb-6 block">Matching Frequencies</span>
                <div className="space-y-3">
                  {results.spaces.map(space => (
                    <div 
                      key={space.id} 
                      onClick={() => onSpaceClick(space)}
                      className="glass p-4 rounded-[4px] border border-white/5 flex gap-4 hover:border-white/10 transition-all cursor-pointer active:scale-[0.98]"
                    >
                      <img src={space.image} className="w-16 h-16 rounded-[2px] object-cover border border-white/5" alt={space.name} />
                      <div className="flex-1 justify-center flex flex-col">
                        <h4 className="text-sm font-semibold tracking-tight text-white mb-1">{space.name}</h4>
                        <p className="text-[10px] text-gray-500 line-clamp-1">{space.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {results && results.users.length > 0 && (
              <section>
                <span className="text-[10px] font-bold text-[#8B5CF6] tracking-[0.3em] uppercase mb-6 block">Minds in Reach</span>
                <div className="grid grid-cols-2 gap-4">
                  {results.users.map(user => (
                    <div 
                      key={user.id} 
                      onClick={() => onUserClick(user)}
                      className="glass p-5 rounded-[4px] border border-white/5 flex flex-col items-center text-center hover:border-white/10 transition-all cursor-pointer active:scale-[0.98]"
                    >
                      <img src={user.avatar} className="w-16 h-16 rounded-full border border-white/5 grayscale group-hover:grayscale-0 mb-4 object-cover" alt={user.name} />
                      <h4 className="text-xs font-bold text-white mb-0.5">{user.name}</h4>
                      <p className="text-[9px] text-gray-600 uppercase tracking-widest mb-2">{user.handle}</p>
                      <span className="text-[8px] px-2 py-0.5 border border-white/5 rounded-full text-gray-500">{user.vibe}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {results && results.spaces.length === 0 && results.users.length === 0 && (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
                <h3 className="text-gray-500 text-sm font-light italic mb-2">No direct resonance found</h3>
                <p className="text-[10px] text-gray-700 uppercase tracking-widest">Adjust your signal and try again.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Discovery;
