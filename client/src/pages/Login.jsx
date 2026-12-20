import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Shield, Lock, Mail, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { sound } from '../services/sound';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const { login, demoLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const redirectPath = queryParams.get('redirect') || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    sound.playClick();
    setErrorMsg('');
    setLoading(true);

    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      navigate(redirectPath);
    } else {
      setErrorMsg(result.message || 'Authentication failed. Please verify credentials.');
    }
  };

  const handleDemo = async () => {
    sound.playBidChime();
    setLoading(true);
    const result = await demoLogin();
    setLoading(false);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-12 bg-stadium-950">
      <div className="w-full max-w-md bg-white border border-stadium-700 p-8 rounded-2xl shadow-lg">
        <div className="text-center mb-7">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-pitch-500 text-white mb-3">
            <Shield className="w-6 h-6" />
          </div>
          <h1 className="font-display text-3xl font-bold uppercase text-ink-900 tracking-wide">
            Manager Sign In
          </h1>
          <p className="text-xs text-ink-500 mt-1 font-mono uppercase">
            Access Your CricketVerse Dugout
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-lg bg-red-950/80 border border-crimson-400/40 text-crimson-500 text-xs font-medium">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-xs font-mono font-bold uppercase text-ink-700 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="captain@cricketverse.com"
                className="w-full bg-stadium-850 border border-stadium-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-ink-900 placeholder-ink-500 focus:outline-none focus:border-pitch-500 focus-visible:ring-2 focus-visible:ring-pitch-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="login-password" className="block text-xs font-mono font-bold uppercase text-ink-700 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-stadium-850 border border-stadium-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-ink-900 placeholder-ink-500 focus:outline-none focus:border-pitch-500 focus-visible:ring-2 focus-visible:ring-pitch-500 transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-pitch-500 hover:bg-pitch-600 disabled:opacity-50 text-white font-display uppercase font-bold text-sm py-3 rounded-lg transition-colors flex items-center justify-center gap-2 mt-5"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Verifying...
              </span>
            ) : (
              <>
                Sign In <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="my-5 flex items-center justify-between gap-4">
          <div className="flex-1 h-px bg-stadium-750" />
          <span className="text-[11px] font-mono text-ink-500 uppercase">Or</span>
          <div className="flex-1 h-px bg-stadium-750" />
        </div>

        <button
          onClick={handleDemo}
          disabled={loading}
          className="w-full bg-stadium-850 hover:bg-stadium-800 border border-stadium-700 text-ink-900 font-display uppercase font-bold text-xs py-2.5 rounded-lg transition-colors"
        >
          1-Click Demo Login (Captain)
        </button>

        <p className="text-center text-xs text-ink-500 mt-5">
          New here?{' '}
          <Link to="/register" className="text-pitch-500 hover:underline font-semibold">
            Create Manager Account
          </Link>
        </p>
      </div>
    </div>
  );
};
