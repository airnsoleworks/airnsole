
import React, { useState } from 'react';
import { User } from '../types';

interface OnboardingProps {
  onComplete: (user: User) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [vibes, setVibes] = useState<string[]>([]);
  const [name, setName] = useState('');

  const vibeOptions = ['Design', 'Engineering', 'Founding', 'Writing', 'AI', 'Philosophy', 'Art', 'Music', 'Biohacking', 'Crypto'];

  const toggleVibe = (vibe: string) => {
    if (vibes.includes(vibe)) {
      setVibes(vibes.filter(v => v !== vibe));
    } else {
      setVibes([...vibes, vibe]);
    }
  };

  const handleFinish = () => {
    // Add missing bookmarks and interactionHistory properties to satisfy User interface
    onComplete({
      id: 'me',
      name: name || 'Explorer',
      handle: `@${name.toLowerCase().replace(/\s+/g, '')}`,
      avatar: `https://picsum.photos/seed/${name}/200`,
      vibe: vibes[0] || 'Curious',
      focus: 'Exploring the future of social technology.',
      bio: 'Lifelong learner focused on bridging human connection and advanced AI.',
      interests: vibes,
      bookmarks: [],
      interactionHistory: {},
      followersCount: 0,
      followingCount: 0
    });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-8 text-center bg-[#0A0A0B]">
      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="w-20 h-20 bg-[#161618] rounded-3xl flex items-center justify-center mb-10 mx-auto accent-glow border border-[#00F5FF]/20">
            <div className="w-8 h-8 bg-[#00F5FF] rounded-full" />
          </div>
          <h1 className="text-4xl font-bold mb-4">StartXcel</h1>
          <p className="text-gray-400 text-lg mb-10">Connect your mind, not just your profile.</p>
          <button 
            onClick={() => setStep(2)}
            className="w-full bg-[#161618] border border-white/10 text-white font-semibold py-4 rounded-2xl hover:bg-white hover:text-black transition-all"
          >
            Get Started
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="w-full animate-in fade-in slide-in-from-right-4 duration-500">
          <h2 className="text-3xl font-bold mb-2">Who are you?</h2>
          <p className="text-gray-400 mb-8">Let's start with your name.</p>
          <input 
            type="text" 
            placeholder="Your name"
            className="w-full bg-[#161618] border border-white/5 rounded-2xl py-5 px-6 text-xl mb-10 focus:outline-none focus:border-[#00F5FF]/50 transition-colors"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button 
            onClick={() => setStep(3)}
            disabled={!name}
            className="w-full bg-[#00F5FF] text-black font-bold py-4 rounded-2xl disabled:opacity-50"
          >
            Continue
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="w-full animate-in fade-in slide-in-from-right-4 duration-500">
          <h2 className="text-3xl font-bold mb-2">What's your vibe?</h2>
          <p className="text-gray-400 mb-8">Choose topics you're passionate about.</p>
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {vibeOptions.map(v => (
              <button
                key={v}
                onClick={() => toggleVibe(v)}
                className={`px-5 py-2.5 rounded-full border transition-all ${
                  vibes.includes(v) 
                  ? 'bg-[#00F5FF] border-[#00F5FF] text-black' 
                  : 'bg-transparent border-white/10 text-gray-400 hover:border-white/30'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <button 
            onClick={handleFinish}
            disabled={vibes.length === 0}
            className="w-full bg-[#00F5FF] text-black font-bold py-4 rounded-2xl disabled:opacity-50"
          >
            Enter StartXcel
          </button>
        </div>
      )}
    </div>
  );
};

export default Onboarding;