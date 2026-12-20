import React from 'react';
import { X, Trophy, Users, Flame, Shield, Play, HelpCircle, CheckCircle2 } from 'lucide-react';
import { sound } from '../../services/sound';

export const HowToPlayModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const steps = [
    {
      num: '01',
      title: 'Create or Join Room',
      icon: Users,
      badge: '2–6 Players',
      desc: 'Host creates a private room and shares the invite link. Friends join as players (up to 6) or spectators.'
    },
    {
      num: '02',
      title: 'Format & Purse Points',
      icon: Trophy,
      badge: '50 / 40 / 30 Pts',
      desc: 'Test: 50 points purse. ODI: 40 points purse. T20: 30 points purse. Simple points-based bidding.'
    },
    {
      num: '03',
      title: 'Choose Stadium',
      icon: Shield,
      badge: '15 Grounds',
      desc: "Pick from iconic venues like Lord's, MCG, Eden Gardens, and Wankhede. Pitch type shapes pace and spin."
    },
    {
      num: '04',
      title: 'Live Auction',
      icon: Flame,
      badge: '1 Pt Base • 2 Vetoes',
      desc: 'Every cricketer starts at 1 point. Each real-world player appears once. Use up to 2 T2 veto tokens.'
    },
    {
      num: '05',
      title: 'Build Playing XI',
      icon: CheckCircle2,
      badge: '11 Players',
      desc: 'Select your XI from your squad and assign Captain (C), Vice-Captain (VC), and Wicketkeeper (WK).'
    },
    {
      num: '06',
      title: 'Play Live Cricket',
      icon: Play,
      badge: '2D Engine',
      desc: 'Bowl line, length, swing or spin. Bat with timed shots to run singles, score boundaries, and win.'
    }
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-to-play-heading"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40"
    >
      <div className="relative w-full max-w-3xl bg-white border border-stadium-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-stadium-750 bg-stadium-850">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-pitch-500 text-white flex items-center justify-center">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 id="how-to-play-heading" className="font-display text-xl font-bold uppercase text-ink-900 tracking-wide">
                How to Play CricketVerse
              </h2>
              <p className="text-[11px] font-mono text-ink-500 uppercase">
                Simple Rules • Live Multiplayer • Spectators
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            aria-label="Close how to play modal"
            className="p-2 text-ink-500 hover:text-ink-900 hover:bg-stadium-800 rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-pitch-500 focus-visible:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {steps.map((st) => {
              const Icon = st.icon;
              return (
                <div
                  key={st.num}
                  className="p-4 rounded-xl bg-stadium-850 border border-stadium-750"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-display font-bold text-xl text-pitch-500">
                      {st.num}
                    </span>
                    <span className="text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded bg-white text-ink-700 border border-stadium-700">
                      {st.badge}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-4 h-4 text-pitch-500" />
                    <h3 className="font-display font-bold text-sm uppercase text-ink-900">
                      {st.title}
                    </h3>
                  </div>
                  <p className="text-xs text-ink-500 leading-relaxed font-sans">
                    {st.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-stadium-750 bg-stadium-850 flex justify-end">
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="px-5 py-2 rounded-lg bg-pitch-500 hover:bg-pitch-600 text-white font-display font-bold text-xs uppercase tracking-wider transition-colors focus-visible:ring-2 focus-visible:ring-pitch-500 focus-visible:outline-none"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
