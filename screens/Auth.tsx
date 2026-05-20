
import React, { useState, useMemo } from 'react';

type AuthMode = 'login' | 'signup';

interface AuthProps {
  currentMode: 'welcome' | 'login' | 'signup';
  onAuthComplete: (isNewUser: boolean) => void;
  onSwitchMode: (mode: 'welcome' | 'login' | 'signup') => void;
}

const Auth: React.FC<AuthProps> = ({ currentMode, onAuthComplete }) => {
  // Use 'login' as the default view even if 'welcome' is passed
  const [mode, setMode] = useState<AuthMode>(currentMode === 'signup' ? 'signup' : 'login');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    dob: '',
    password: '',
    loginIdentifier: '', // Email or Username
    loginPassword: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const isSignupValid = useMemo(() => {
    return (
      formData.name.trim().length > 0 &&
      validateEmail(formData.email) &&
      formData.dob.length > 0 &&
      formData.password.length >= 6
    );
  }, [formData]);

  const isLoginValid = useMemo(() => {
    return (
      formData.loginIdentifier.trim().length > 0 &&
      validateEmail(formData.loginIdentifier) &&
      formData.loginPassword.length >= 1
    );
  }, [formData]);

  const handleAuth = () => {
    if (mode === 'signup') {
      if (!isSignupValid) return;
      onAuthComplete(true);
    } else {
      if (!isLoginValid) return;
      onAuthComplete(false);
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setFormData({ ...formData, email: val });
    if (val && !validateEmail(val)) {
      setErrors({ ...errors, email: 'Please enter a valid email address.' });
    } else {
      const newErrors = { ...errors };
      delete newErrors.email;
      setErrors(newErrors);
    }
  };

  const handleLoginIdentifierChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setFormData({ ...formData, loginIdentifier: val });
    if (val && !validateEmail(val)) {
      setErrors({ ...errors, loginEmail: 'Please enter a valid email address.' });
    } else {
      const newErrors = { ...errors };
      delete newErrors.loginEmail;
      setErrors(newErrors);
    }
  };

  return (
    <div className="bg-[#050505] min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden selection:bg-[#8B5CF6]/30">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.05),transparent)] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#8B5CF6] blur-[140px] opacity-10 rounded-full pointer-events-none"></div>

      {/* Brand Logo */}
      <div className="mb-12 text-center animate-in fade-in zoom-in duration-1000">
        <h1 className="text-5xl font-bold tracking-[0.2em] text-white">STARTXCEL</h1>
        <div className="w-1.5 h-1.5 bg-[#8B5CF6] mx-auto mt-4 rounded-full aura-glow"></div>
      </div>

      <div className="w-full max-w-sm glass p-8 rounded-[40px] border border-white/5 shadow-2xl relative animate-in slide-in-from-bottom-6 duration-700">
        {/* Toggle Controls */}
        <div className="flex p-1 bg-white/5 rounded-full mb-10 border border-white/5">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-500 ${
              mode === 'login' ? 'bg-[#8B5CF6] text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setMode('signup')}
            className={`flex-1 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-500 ${
              mode === 'signup' ? 'bg-[#8B5CF6] text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Dynamic Form Content */}
        <div className="space-y-6 transition-all duration-500">
          {mode === 'login' ? (
            <div className="animate-in fade-in slide-in-from-left-4 duration-500">
              <h2 className="text-2xl font-semibold mb-1 tracking-tight">Welcome Back</h2>
              <p className="text-gray-500 text-xs mb-8 font-light">Resume your digital journey.</p>
              
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-[9px] text-gray-500 uppercase tracking-widest ml-4 font-bold">Email or Username</label>
                  <input
                    type="text"
                    value={formData.loginIdentifier}
                    onChange={handleLoginIdentifierChange}
                    className={`w-full bg-white/5 border p-4 rounded-2xl focus:outline-none transition-all text-sm placeholder:text-gray-700 ${
                      errors.loginEmail ? 'border-red-500/50 bg-red-500/5' : 'border-white/5 focus:border-[#8B5CF6]/40 focus:bg-white/[0.08]'
                    }`}
                    placeholder="Email or handle"
                  />
                  {errors.loginEmail && (
                    <p className="text-[9px] text-red-500 ml-4 font-medium animate-in fade-in">{errors.loginEmail}</p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] text-gray-500 uppercase tracking-widest ml-4 font-bold">Password</label>
                  <input
                    type="password"
                    value={formData.loginPassword}
                    onChange={(e) => setFormData({ ...formData, loginPassword: e.target.value })}
                    className="w-full bg-white/5 border border-white/5 p-4 rounded-2xl focus:outline-none focus:border-[#8B5CF6]/40 focus:bg-white/[0.08] transition-all text-sm placeholder:text-gray-700"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-semibold mb-1 tracking-tight">The Origin</h2>
              <p className="text-gray-500 text-xs mb-8 font-light">Carve your unique identity.</p>
              
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] text-gray-500 uppercase tracking-widest ml-4 font-bold">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/5 p-4 rounded-2xl focus:outline-none focus:border-[#8B5CF6]/40 text-sm placeholder:text-gray-700"
                    placeholder="Identity name"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] text-gray-500 uppercase tracking-widest ml-4 font-bold">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={handleEmailChange}
                    className={`w-full bg-white/5 border p-4 rounded-2xl focus:outline-none transition-all text-sm placeholder:text-gray-700 ${
                      errors.email ? 'border-red-500/50 bg-red-500/5' : 'border-white/5 focus:border-[#8B5CF6]/40'
                    }`}
                    placeholder="vessel@consciousness.io"
                  />
                  {errors.email && (
                    <p className="text-[9px] text-red-500 ml-4 font-medium animate-in fade-in">{errors.email}</p>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[9px] text-gray-500 uppercase tracking-widest ml-4 font-bold">DOB</label>
                    <input
                      type="date"
                      value={formData.dob}
                      onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                      className="w-full bg-white/5 border border-white/5 p-4 rounded-2xl focus:outline-none focus:border-[#8B5CF6]/40 text-sm text-gray-400"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] text-gray-500 uppercase tracking-widest ml-4 font-bold">Password</label>
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full bg-white/5 border border-white/5 p-4 rounded-2xl focus:outline-none focus:border-[#8B5CF6]/40 text-sm placeholder:text-gray-700"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <button
          onClick={handleAuth}
          disabled={mode === 'login' ? !isLoginValid : !isSignupValid}
          className="mt-10 w-full py-4 bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] text-white text-[11px] font-bold uppercase tracking-[0.3em] rounded-full aura-glow disabled:opacity-20 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-purple-500/20"
        >
          {mode === 'login' ? 'Log in' : 'Create account'}
        </button>
      </div>
    </div>
  );
};

export default Auth;