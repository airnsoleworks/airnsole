
import React from 'react';
import { User, Post } from '../types';
import PostCard from '../components/PostCard';

const MOCK_POSTS: Post[] = [
  {
    id: '1',
    userId: 'user1',
    userName: 'Alex Rivers',
    userAvatar: 'https://picsum.photos/seed/alex/100',
    type: 'thought',
    content: "The best interfaces are the ones you don't even notice. We're moving towards a world of 'invisible design'.",
    timestamp: '2h ago',
    likes: 42,
    comments: 12
  },
  {
    id: '2',
    userId: 'user2',
    userName: 'Maya Chen',
    userAvatar: 'https://picsum.photos/seed/maya/100',
    type: 'visual',
    content: "Just finished the prototype for the new neural-canvas. It feels surreal.",
    timestamp: '5h ago',
    likes: 128,
    comments: 24
  },
  {
    id: '3',
    userId: 'user3',
    userName: 'Jordan Smith',
    userAvatar: 'https://picsum.photos/seed/jordan/100',
    type: 'question',
    content: "If we could offload 50% of our cognitive load to AI, what would you spend that extra energy on?",
    timestamp: '1d ago',
    likes: 89,
    comments: 56
  }
];

interface FeedProps {
  currentUser: User | null;
}

const Feed: React.FC<FeedProps> = ({ currentUser }) => {
  return (
    <div className="p-6">
      <header className="flex justify-between items-center mb-8 pt-4">
        <div>
          <h1 className="text-2xl font-bold">For You</h1>
          <p className="text-gray-500 text-sm">Curated ideas</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-[#161618] border border-white/5 flex items-center justify-center">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
        </div>
      </header>

      <div className="space-y-6">
        {MOCK_POSTS.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default Feed;
