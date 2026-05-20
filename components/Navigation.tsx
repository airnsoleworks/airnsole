
import React from 'react';
import { Screen } from '../types';

interface NavigationProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeScreen, onNavigate }) => {
  const navItems: { id: Screen; icon: React.ReactNode }[] = [
    { 
      id: 'home', 
      icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h8M4 18h16" /></svg> 
    },
    { 
      id: 'discovery', 
      icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg> 
    },
    { 
      id: 'create', 
      icon: <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] text-white flex items-center justify-center aura-glow hover:scale-110 active:scale-95 transition-all duration-500 shadow-lg shadow-purple-500/20"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg></div> 
    },
    { 
      id: 'messages', 
      icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg> 
    },
    { 
      id: 'profile', 
      icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg> 
    },
  ];

  return (
    <nav className="fixed bottom-10 left-1/2 -translate-x-1/2 w-[88%] h-20 glass rounded-full flex items-center justify-around border border-white/5 z-50 premium-shadow">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`relative flex items-center justify-center w-14 h-14 transition-all duration-700 active:scale-90 ${
            activeScreen === item.id || (activeScreen === 'space_detail' && item.id === 'home') ? 'text-[#8B5CF6]' : 'text-gray-600 hover:text-gray-300'
          }`}
        >
          {item.icon}
          {(activeScreen === item.id || (activeScreen === 'space_detail' && item.id === 'home')) && item.id !== 'create' && (
            <div className="absolute -bottom-2 w-1 h-1 bg-[#8B5CF6] rounded-full shadow-[0_0_10px_#8B5CF6]"></div>
          )}
        </button>
      ))}
    </nav>
  );
};

export default Navigation;
