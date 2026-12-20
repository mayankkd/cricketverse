import React from 'react';
import { Link } from 'react-router-dom';
import { sound } from '../../services/sound';

export const Footer = () => {
  return (
    <footer className="w-full bg-white border-t border-stadium-750 text-ink-500 text-xs py-6 px-4 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md bg-pitch-500 flex items-center justify-center text-white text-sm">
            <span aria-hidden="true">🏏</span>
          </div>
          <div>
            <p className="font-display font-bold text-sm text-ink-900 tracking-wider">
              CRICKET<span className="text-pitch-500">VERSE</span>
            </p>
            <p className="text-[11px] text-ink-500 font-sans">
              Classic Multiplayer Test & Live Cricket
            </p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-5 font-display uppercase tracking-wider text-[11px] font-semibold text-ink-700">
          <Link to="/dashboard" onClick={() => sound.playClick()} className="hover:text-pitch-500 transition-colors rounded px-1 focus-visible:ring-1 focus-visible:ring-pitch-500 focus-visible:outline-none">Dashboard</Link>
          <Link to="/players" onClick={() => sound.playClick()} className="hover:text-pitch-500 transition-colors rounded px-1 focus-visible:ring-1 focus-visible:ring-pitch-500 focus-visible:outline-none">Players</Link>
          <Link to="/auction" onClick={() => sound.playClick()} className="hover:text-pitch-500 transition-colors rounded px-1 focus-visible:ring-1 focus-visible:ring-pitch-500 focus-visible:outline-none">Auction</Link>
          <Link to="/matches" onClick={() => sound.playClick()} className="hover:text-pitch-500 transition-colors rounded px-1 focus-visible:ring-1 focus-visible:ring-pitch-500 focus-visible:outline-none">Matches</Link>
          <Link to="/tournaments" onClick={() => sound.playClick()} className="hover:text-pitch-500 transition-colors rounded px-1 focus-visible:ring-1 focus-visible:ring-pitch-500 focus-visible:outline-none">Tournaments</Link>
          <Link to="/settings" onClick={() => sound.playClick()} className="hover:text-pitch-500 transition-colors rounded px-1 focus-visible:ring-1 focus-visible:ring-pitch-500 focus-visible:outline-none">Settings</Link>
        </nav>

        <div className="flex items-center gap-2 text-[11px] font-mono text-ink-500">
          <span className="w-2 h-2 rounded-full bg-pitch-500" aria-hidden="true" />
          <span>Pavilion Online</span>
        </div>
      </div>
    </footer>
  );
};
