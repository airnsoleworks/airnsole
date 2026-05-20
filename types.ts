
export type Screen = 'welcome' | 'login' | 'signup' | 'onboarding' | 'home' | 'space_detail' | 'discovery' | 'create' | 'messages' | 'profile' | 'view_profile';

export interface Space {
  id: string;
  name: string;
  description: string;
  image: string;
  isLarge?: boolean;
  relevanceScore?: number; // AI-driven prioritization
}

export interface Moment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  timestamp: string;
  type: 'thought' | 'visual' | 'question';
}

export interface Post extends Moment {
  likes: number;
  comments: number;
  isBookmarked?: boolean; // Content persistence
  readProgress?: number; // 0-1 tracking
}

export interface User {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  vibe: string;
  focus: string;
  bio: string;
  interests: string[];
  bookmarks: string[]; // Persistence state
  interactionHistory: Record<string, number>; // Relevance tracking
  followersCount: number;
  followingCount: number;
  isFollowing?: boolean;
}
