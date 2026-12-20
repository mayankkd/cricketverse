import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, User, Trophy, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { sound } from '../services/sound';

export const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    favoriteTeam: 'Royal Challengers Bengaluru'
  });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const franchiseTeams = [
    'Royal Challengers Bengaluru',
    'Mumbai Indians',
    'Chennai Super Kings',
    'Sunrisers Hyderabad',
    'Kolkata Knight Riders',
    'Gujarat Titans',
    'Rajasthan Royals',
    'Delhi Capitals',
    'Lucknow Super Giants',
    'Punjab Kings'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    sound.playClick();
    setErrorMsg('');

    if (formData.password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);
    const result = await register(formData);
    setLoading(false);

    if (result.success) {
      sound.playSixHit();
      navigate('/dashboard');
    } else {
      setErrorMsg(result.message || 'Registration failed. Please check inputs.');
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-12 bg-stadium-950">
      <div className="w-full max-w-lg bg-white border border-stadium-700 p-8 rounded-2xl shadow-lg">
        <div className="text-center mb-7">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-pitch-500 text-white mb-3">
            <Trophy className="w-6 h-6" />
          </div>
          <h1 className="font-display text-3xl font-bold uppercase text-ink-900 tracking-wide">
            Create Account
          </h1>
          <p className="text-xs text-ink-500 mt-1 font-mono uppercase">
            Official Manager Profile
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-lg bg-red-950/80 border border-crimson-400/40 text-crimson-500 text-xs font-medium">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="reg-username" className="block text-xs font-mono font-bold uppercase text-ink-700 mb-1.5">
              Manager Username
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="reg-username"
                type="text"
                required
                minLength={3}
                maxLength={24}
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                placeholder="e.g. CaptainVirat"
                className="w-full bg-stadium-850 border border-stadium-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-ink-900 placeholder-ink-500 focus:outline-none focus:border-pitch-500 focus-visible:ring-2 focus-visible:ring-pitch-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="reg-email" className="block text-xs font-mono font-bold uppercase text-ink-700 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="reg-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="manager@cricketverse.com"
                className="w-full bg-stadium-850 border border-stadium-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-ink-900 placeholder-ink-500 focus:outline-none focus:border-pitch-500 focus-visible:ring-2 focus-visible:ring-pitch-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="reg-password" className="block text-xs font-mono font-bold uppercase text-ink-700 mb-1.5">
              Password (Min 6 Characters)
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="reg-password"
                type="password"
                required
                minLength={6}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-stadium-850 border border-stadium-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-ink-900 placeholder-ink-500 focus:outline-none focus:border-pitch-500 focus-visible:ring-2 focus-visible:ring-pitch-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="reg-favorite-team" className="block text-xs font-mono font-bold uppercase text-ink-700 mb-1.5">
              Favourite Team
            </label>
            <select
              id="reg-favorite-team"
              value={formData.favoriteTeam}
              onChange={(e) => setFormData({ ...formData, favoriteTeam: e.target.value })}
              className="w-full bg-stadium-850 border border-stadium-700 rounded-lg px-4 py-2.5 text-sm text-ink-900 focus:outline-none focus:border-pitch-500 focus-visible:ring-2 focus-visible:ring-pitch-500 transition-colors"
            >
              {franchiseTeams.map((team) => (
                <option key={team} value={team} className="bg-white text-ink-900">
                  {team}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-pitch-500 hover:bg-pitch-600 disabled:opacity-50 text-white font-display uppercase font-bold text-sm py-3 rounded-lg transition-colors flex items-center justify-center gap-2 mt-5"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Creating Account...
              </span>
            ) : (
              <>
                Register <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <p className="text-center text-xs text-ink-500 mt-5">
          Already have an account?{' '}
          <Link to="/login" className="text-pitch-500 hover:underline font-semibold">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};
