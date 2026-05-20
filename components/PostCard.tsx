
import React, { useState } from 'react';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const toggleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
    if (window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(5);
    }
  };

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="bg-[#0D0D0F] rounded-[4px] p-8 border border-white/5 premium-shadow hover:border-white/10 transition-all duration-700 ease-out hover:translate-y-[-2px] active:scale-[0.99] group relative overflow-hidden"
    >
      {/* Bookmark Action Indicator */}
      <div 
        onClick={toggleBookmark}
        className={`absolute top-6 right-6 p-2 rounded-full glass border border-white/5 transition-all duration-500 cursor-pointer ${isBookmarked ? 'text-[#8B5CF6] opacity-100' : 'text-gray-600 opacity-0 group-hover:opacity-100 hover:text-white'}`}
      >
        <svg className="w-4 h-4" fill={isBookmarked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
        </svg>
      </div>

      <div className="flex items-center gap-4 mb-6">
        <img 
          src={post.userAvatar} 
          loading="lazy"
          className="w-10 h-10 rounded-full border border-white/10 grayscale group-hover:grayscale-0 transition-all duration-700 object-cover" 
          alt={post.userName} 
        />
        <div className="flex-1">
          <h3 className="text-sm font-semibold tracking-wide text-gray-200 group-hover:text-white transition-colors">{post.userName}</h3>
          <span className="text-[9px] text-gray-500 uppercase tracking-[0.2em] font-medium">{post.timestamp}</span>
        </div>
        <div className="ml-auto pr-10">
          <span className={`px-2.5 py-1 rounded-full text-[9px] border font-bold tracking-widest uppercase transition-all duration-700 ${
            post.type === 'thought' ? 'border-purple-500/20 text-purple-400/80 group-hover:border-purple-500/40 group-hover:text-purple-400' :
            post.type === 'visual' ? 'border-blue-500/20 text-blue-400/80 group-hover:border-blue-500/40 group-hover:text-blue-400' :
            'border-green-500/20 text-green-400/80 group-hover:border-green-500/40 group-hover:text-green-400'
          }`}>
            {post.type}
          </span>
        </div>
      </div>
      
      <p className="text-gray-400 leading-relaxed mb-8 font-light text-[15px] group-hover:text-gray-200 transition-colors duration-500">
        {post.content}
      </p>
      
      <div className="flex items-center gap-8 border-t border-white/5 pt-6">
        <button className="flex items-center gap-2 text-gray-500 hover:text-[#8B5CF6] transition-all duration-500 active:scale-90 tap-highlight">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          <span className="text-[10px] font-bold tracking-widest">{post.likes}</span>
        </button>
        <button className="flex items-center gap-2 text-gray-500 hover:text-[#8B5CF6] transition-all duration-500 active:scale-90 tap-highlight">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
          <span className="text-[10px] font-bold tracking-widest">{post.comments}</span>
        </button>
        <button className="ml-auto p-1 text-gray-600 hover:text-white transition-colors duration-500 active:rotate-90">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" /></svg>
        </button>
      </div>
    </div>
  );
};

export default PostCard;
