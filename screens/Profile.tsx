
import React, { useState } from 'react';
import { User, Post, Space } from '../types';
import PostCard from '../components/PostCard';

interface ProfileProps {
  user: User;
  isOwnProfile?: boolean;
}

type ProfileTab = 'activity' | 'spaces' | 'saved';

const MOCK_USER_POSTS: Post[] = [
  {
    id: 'p1',
    userId: 'me',
    userName: 'Explorer',
    userAvatar: 'https://picsum.photos/seed/returning/200',
    type: 'thought',
    content: "The most profound discoveries happen in the silence between thoughts.",
    timestamp: '2d ago',
    likes: 24,
    comments: 8
  },
  {
    id: 'p2',
    userId: 'me',
    userName: 'Explorer',
    userAvatar: 'https://picsum.photos/seed/returning/200',
    type: 'visual',
    content: "Visualizing the flow of decentralized networks as neural pathways.",
    timestamp: '5d ago',
    likes: 56,
    comments: 14
  }
];

const MOCK_USER_SPACES: Space[] = [
  { id: 's1', name: 'Neural Dreams', description: 'Exploring the intersection of AI and human creativity.', image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=600', isLarge: true },
  { id: 's3', name: 'Ambient Focus', description: 'Deep work and soundscapes.', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=400' },
];

const Profile: React.FC<ProfileProps> = ({ user, isOwnProfile }) => {
  const [activeTab, setActiveTab] = useState<ProfileTab>('activity');
  const [following, setFollowing] = useState(user.isFollowing || false);
  const [showSocialList, setShowSocialList] = useState<'followers' | 'following' | null>(null);

  const handleFollow = () => {
    setFollowing(!following);
    if (window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(5);
    }
  };

  const renderSocialList = () => (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 animate-in fade-in zoom-in-95 duration-300">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setShowSocialList(null)}></div>
      <div className="relative w-full max-w-xs glass rounded-[32px] border border-white/5 overflow-hidden flex flex-col max-h-[70vh]">
        <div className="p-6 border-b border-white/5 flex justify-between items-center">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em]">{showSocialList}</h3>
          <button onClick={() => setShowSocialList(null)} className="text-gray-500 hover:text-white">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <div className="overflow-y-auto p-4 space-y-4">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 shrink-0 overflow-hidden">
                <img src={`https://picsum.photos/seed/user${i}/100`} alt="User" className="w-full h-full object-cover grayscale" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-gray-200">Explorer_{i}</p>
                <p className="text-[9px] text-gray-600 uppercase tracking-widest">Synthesizer</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] animate-in fade-in duration-1000">
      {showSocialList && renderSocialList()}
      
      <div className="p-8">
        <header className="flex justify-between items-start mb-10 pt-4">
          <div className="relative group">
            <div className="w-24 h-24 rounded-[4px] border border-white/10 grayscale group-hover:grayscale-0 transition-all duration-700 overflow-hidden premium-shadow">
              <img src={user.avatar} className="w-full h-full object-cover" alt={user.name} />
            </div>
            <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-[#8B5CF6] rounded-full flex items-center justify-center border-4 border-[#050505] shadow-[0_0_15px_rgba(139,92,246,0.3)]">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            </div>
          </div>
          
          <div className="flex flex-col items-end gap-4">
            {!isOwnProfile && (
              <button 
                onClick={handleFollow}
                className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-500 ${
                  following 
                  ? 'glass border border-white/10 text-gray-400' 
                  : 'bg-[#8B5CF6] text-white aura-glow'
                }`}
              >
                {following ? 'Connected' : 'Initiate Sync'}
              </button>
            )}
            <div className="text-right">
              <h1 className="text-3xl font-bold tracking-tight text-white mb-0.5">{user.name}</h1>
              <p className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-medium">{user.handle}</p>
            </div>
          </div>
        </header>

        {/* Minimal Social Counts */}
        <div className="flex gap-8 mb-12">
          <button onClick={() => setShowSocialList('followers')} className="text-left group active:scale-95 transition-transform">
            <p className="text-lg font-semibold text-white group-hover:text-[#8B5CF6] transition-colors">{user.followersCount}</p>
            <p className="text-[9px] text-gray-600 uppercase tracking-widest font-bold">Followers</p>
          </button>
          <button onClick={() => setShowSocialList('following')} className="text-left group active:scale-95 transition-transform">
            <p className="text-lg font-semibold text-white group-hover:text-[#8B5CF6] transition-colors">{user.followingCount}</p>
            <p className="text-[9px] text-gray-600 uppercase tracking-widest font-bold">Following</p>
          </button>
        </div>

        <section className="mb-12">
          <span className="text-[10px] font-bold text-[#8B5CF6] tracking-[0.4em] uppercase mb-4 block">Current Focus</span>
          <h2 className="text-xl font-light leading-relaxed text-gray-200 italic">
            "{user.focus}"
          </h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {user.interests.map(i => (
              <span key={i} className="px-3 py-1 glass border border-white/5 rounded-full text-[9px] text-gray-400 font-bold uppercase tracking-widest">
                {i}
              </span>
            ))}
          </div>
        </section>

        {/* Minimalist Tabs */}
        <div className="flex gap-8 border-b border-white/5 mb-8">
          {(['activity', 'spaces', 'saved'] as ProfileTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-[10px] font-bold uppercase tracking-[0.3em] transition-all relative ${
                activeTab === tab ? 'text-white' : 'text-gray-600 hover:text-gray-400'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#8B5CF6] shadow-[0_0_10px_#8B5CF6]"></div>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content Area */}
        <div className="animate-in fade-in duration-700">
          {activeTab === 'activity' && (
            <div className="space-y-6">
              {MOCK_USER_POSTS.map(post => (
                <PostCard key={post.id} post={post} />
              ))}
              {MOCK_USER_POSTS.length === 0 && (
                <p className="text-center py-20 text-[10px] text-gray-700 uppercase tracking-widest italic">No signals emitted yet.</p>
              )}
            </div>
          )}

          {activeTab === 'spaces' && (
            <div className="grid grid-cols-2 gap-4">
              {MOCK_USER_SPACES.map(space => (
                <div key={space.id} className="relative aspect-square rounded-[4px] overflow-hidden group premium-shadow border border-white/5">
                  <img src={space.image} className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-all duration-700" alt={space.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent p-4 flex flex-col justify-end">
                    <p className="text-[10px] font-bold tracking-tight text-white">{space.name}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'saved' && (
            <div className="flex flex-col items-center justify-center py-24 text-center glass rounded-[4px] border border-white/5 border-dashed">
              <svg className="w-8 h-8 text-gray-800 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
              <h3 className="text-[10px] text-gray-600 uppercase tracking-widest font-bold">Archives Empty</h3>
              <p className="text-[9px] text-gray-800 mt-2">Curate thoughts to build your repository.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
