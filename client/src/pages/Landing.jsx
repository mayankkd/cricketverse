import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  PlusCircle,
  Users,
  HelpCircle,
  User,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { sound } from '../services/sound';
import { HowToPlayModal } from '../components/common/HowToPlayModal';

export const Landing = () => {
  const { user, isAuthenticated, demoLogin } = useAuth();
  const navigate = useNavigate();
  const [quickCode, setQuickCode] = useState('');
  const [howToPlayOpen, setHowToPlayOpen] = useState(false);

  const handleQuickJoin = (e) => {
    e.preventDefault();
    if (!quickCode.trim()) return;
    sound.playClick();
    const cleanCode = quickCode.trim().toUpperCase();
    navigate(`/rooms/${cleanCode}`);
  };

  const handleProfileClick = async () => {
    sound.playClick();
    if (isAuthenticated) {
      navigate('/profile');
    } else {
      await demoLogin();
      navigate('/profile');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 py-12 bg-stadium-950">
      <div className="max-w-3xl w-full mx-auto text-center space-y-10">
        {/* Clean Test Cricket Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-stadium-700 text-pitch-500 text-[11px] font-mono font-semibold uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-crimson-500" aria-hidden="true" />
            Multiplayer Cricket
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight text-ink-900 leading-none">
            CRICKET<span className="text-pitch-500">VERSE</span>
          </h1>

          <p className="max-w-lg mx-auto text-sm sm:text-base text-ink-700 leading-relaxed">
            Create a private room, compete in a live player auction, pick your Playing XI, and play real-time cricket with friends.
          </p>

          <div className="w-12 h-0.5 bg-pitch-500 mx-auto" aria-hidden="true" />
        </div>

        {/* 4 Simple Menu Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-2xl mx-auto text-left">
          {/* 1. CREATE ROOM */}
          <Link
            to="/rooms/create"
            onClick={() => sound.playClick()}
            className="group p-5 rounded-xl bg-white border border-stadium-700 hover:border-pitch-500 transition-colors flex items-start gap-4 focus-visible:ring-2 focus-visible:ring-pitch-500 focus-visible:outline-none"
          >
            <div className="w-10 h-10 rounded-lg bg-pitch-500 text-white flex items-center justify-center flex-shrink-0">
              <PlusCircle className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-lg uppercase text-ink-900 group-hover:text-pitch-500 transition-colors">
                  Create Room
                </h2>
                <ArrowRight className="w-4 h-4 text-ink-500 group-hover:text-pitch-500 group-hover:translate-x-0.5 transition-all" />
              </div>
              <p className="text-xs text-ink-500 mt-1 font-sans">
                Host a private match. Choose Test, ODI or T20, pick a stadium, and invite friends.
              </p>
            </div>
          </Link>

          {/* 2. JOIN ROOM */}
          <Link
            to="/rooms/join"
            onClick={() => sound.playClick()}
            className="group p-5 rounded-xl bg-white border border-stadium-700 hover:border-pitch-500 transition-colors flex items-start gap-4 focus-visible:ring-2 focus-visible:ring-pitch-500 focus-visible:outline-none"
          >
            <div className="w-10 h-10 rounded-lg bg-stadium-800 text-pitch-500 border border-stadium-700 flex items-center justify-center flex-shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-lg uppercase text-ink-900 group-hover:text-pitch-500 transition-colors">
                  Join Room
                </h2>
                <ArrowRight className="w-4 h-4 text-ink-500 group-hover:text-pitch-500 group-hover:translate-x-0.5 transition-all" />
              </div>
              <p className="text-xs text-ink-500 mt-1 font-sans">
                Enter as an active player (up to 6) or watch live as a spectator.
              </p>
            </div>
          </Link>

          {/* 3. HOW TO PLAY */}
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setHowToPlayOpen(true);
            }}
            className="group p-5 rounded-xl bg-white border border-stadium-700 hover:border-pitch-500 transition-colors flex items-start gap-4 text-left focus-visible:ring-2 focus-visible:ring-pitch-500 focus-visible:outline-none"
          >
            <div className="w-10 h-10 rounded-lg bg-stadium-800 text-ink-700 border border-stadium-700 flex items-center justify-center flex-shrink-0">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-lg uppercase text-ink-900 group-hover:text-pitch-500 transition-colors">
                  How to Play
                </h2>
                <ArrowRight className="w-4 h-4 text-ink-500 group-hover:text-pitch-500 group-hover:translate-x-0.5 transition-all" />
              </div>
              <p className="text-xs text-ink-500 mt-1 font-sans">
                Simple rules: 50/40/30 point purse, live auction, Playing XI, and 2D matchplay.
              </p>
            </div>
          </button>

          {/* 4. MY PROFILE */}
          <button
            type="button"
            onClick={handleProfileClick}
            className="group p-5 rounded-xl bg-white border border-stadium-700 hover:border-pitch-500 transition-colors flex items-start gap-4 text-left focus-visible:ring-2 focus-visible:ring-pitch-500 focus-visible:outline-none"
          >
            <div className="w-10 h-10 rounded-lg bg-stadium-800 text-ink-700 border border-stadium-700 flex items-center justify-center flex-shrink-0">
              <User className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-lg uppercase text-ink-900 group-hover:text-pitch-500 transition-colors">
                  My Profile
                </h2>
                <ArrowRight className="w-4 h-4 text-ink-500 group-hover:text-pitch-500 group-hover:translate-x-0.5 transition-all" />
              </div>
              <p className="text-xs text-ink-500 mt-1 font-sans">
                {isAuthenticated
                  ? `Signed in as ${user?.username}. View your squad and records.`
                  : 'Sign in or start a quick demo profile to save matches.'}
              </p>
            </div>
          </button>
        </div>

        {/* Simple Room Code Entry */}
        <div className="max-w-md mx-auto p-3 rounded-xl bg-white border border-stadium-700">
          <form onSubmit={handleQuickJoin} className="flex gap-2">
            <label htmlFor="quick-room-code-input" className="sr-only">
              Enter Room Code
            </label>
            <input
              id="quick-room-code-input"
              type="text"
              value={quickCode}
              onChange={(e) => setQuickCode(e.target.value)}
              placeholder="Room Code (e.g. CRIC-7821)"
              className="flex-1 bg-stadium-850 border border-stadium-700 rounded-lg px-3.5 py-2 text-xs sm:text-sm text-ink-900 placeholder-ink-500 focus:outline-none focus:border-pitch-500 font-mono uppercase focus-visible:ring-2 focus-visible:ring-pitch-500"
            />
            <button
              type="submit"
              aria-label="Join room using entered code"
              className="bg-pitch-500 hover:bg-pitch-600 text-white font-display font-bold text-xs uppercase tracking-wider px-5 py-2 rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-pitch-500 focus-visible:outline-none"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      {/* How to Play Modal */}
      <HowToPlayModal isOpen={howToPlayOpen} onClose={() => setHowToPlayOpen(false)} />
    </div>
  );
};
