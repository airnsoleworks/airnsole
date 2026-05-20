
import React, { useState, useEffect, useRef } from 'react';
import { Screen, User, Space } from './types';
import Auth from './screens/Auth';
import Onboarding from './screens/Onboarding';
import Home from './screens/Home';
import SpaceDetail from './screens/SpaceDetail';
import Discovery from './screens/Discovery';
import Profile from './screens/Profile';
import Create from './screens/Create';
import Messages from './screens/Messages';
import Navigation from './components/Navigation';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeSpace, setActiveSpace] = useState<Space | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [scrollPositions, setScrollPositions] = useState<Record<string, number>>({});
  const contentRef = useRef<HTMLDivElement>(null);

  // Keyboard shortcuts for power users
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['input', 'textarea'].includes((e.target as HTMLElement).tagName.toLowerCase())) return;
      
      if (e.key === 'n') transitionTo('create');
      if (e.key === 'h') transitionTo('home');
      if (e.key === 'p') transitionTo('profile');
      if (e.key === 'f') transitionTo('discovery');
      if (e.key === 'Escape') transitionTo('home');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentScreen]);

  // Scroll restoration and progress tracking
  useEffect(() => {
    if (contentRef.current && scrollPositions[currentScreen]) {
      contentRef.current.scrollTop = scrollPositions[currentScreen];
    }
  }, [currentScreen]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    setScrollPositions(prev => ({ ...prev, [currentScreen]: target.scrollTop }));
  };

  const handleAuthComplete = (isNewUser: boolean) => {
    // Immediately navigate to home regardless of user status
    transitionTo('home');
    
    // Set current user data immediately to bypass onboarding friction
    setCurrentUser({
      id: 'me',
      name: isNewUser ? 'New Explorer' : 'Returning Explorer',
      handle: isNewUser ? '@explorer_new' : '@explorer',
      avatar: `https://picsum.photos/seed/${isNewUser ? 'new' : 'returning'}/200`,
      vibe: 'Thinker',
      focus: isNewUser ? 'Beginning a new journey...' : 'Continuing the journey...',
      bio: 'Just another mind in the velo.',
      interests: ['Design', 'AI'],
      bookmarks: [],
      interactionHistory: {},
      followersCount: isNewUser ? 0 : 124,
      followingCount: isNewUser ? 0 : 89
    });
  };

  const handleOnboardingComplete = (user: User) => {
    setCurrentUser(user);
    transitionTo('home');
  };

  const transitionTo = (screen: Screen) => {
    if (window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(2);
    }
    
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentScreen(screen);
      setIsTransitioning(false);
    }, 400);
  };

  const openSpace = (space: Space) => {
    setActiveSpace(space);
    transitionTo('space_detail');
  };

  const viewUser = (user: User) => {
    setSelectedUser(user);
    transitionTo('view_profile');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
      case 'login':
      case 'signup':
        return <Auth currentMode={currentScreen as any} onAuthComplete={handleAuthComplete} onSwitchMode={(mode) => transitionTo(mode)} />;
      case 'onboarding':
        return <Onboarding onComplete={handleOnboardingComplete} />;
      case 'home':
        return <Home onSpaceClick={openSpace} />;
      case 'space_detail':
        return <SpaceDetail space={activeSpace!} onBack={() => transitionTo('home')} />;
      case 'discovery':
        return <Discovery onSpaceClick={openSpace} onUserClick={viewUser} />;
      case 'create':
        return <Create onCancel={() => transitionTo('home')} />;
      case 'messages':
        return <Messages />;
      case 'profile':
        return <Profile user={currentUser!} isOwnProfile={true} />;
      case 'view_profile':
        return selectedUser ? <Profile user={selectedUser} isOwnProfile={false} /> : <Home onSpaceClick={openSpace} />;
      default:
        return <Home onSpaceClick={openSpace} />;
    }
  };

  const isAuthScreen = ['welcome', 'login', 'signup'].includes(currentScreen);

  return (
    <div className="flex flex-col h-screen w-full max-w-md mx-auto relative overflow-hidden bg-[#050505]">
      <div 
        ref={contentRef}
        onScroll={handleScroll}
        className={`flex-1 overflow-y-auto pb-28 transition-all duration-700 ease-in-out scroll-smooth ${isTransitioning ? 'opacity-0 scale-[0.98]' : 'opacity-100 scale-100'}`}
      >
        {renderScreen()}
      </div>

      {!isAuthScreen && currentScreen !== 'onboarding' && currentScreen !== 'create' && (
        <Navigation 
          activeScreen={currentScreen === 'view_profile' ? 'discovery' : currentScreen} 
          onNavigate={(s) => transitionTo(s)} 
        />
      )}

      {!navigator.onLine && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 px-4 py-1 glass rounded-full border border-white/5 text-[9px] uppercase tracking-widest text-gray-500 animate-pulse z-[100]">
          Offline Mode
        </div>
      )}
    </div>
  );
};

export default App;
