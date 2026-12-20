import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  User,
  LogOut,
  ChevronDown,
  Menu,
  X,
  PlusCircle,
  Users,
  HelpCircle
} from 'lucide-react';
import { sound } from '../../services/sound';
import { HowToPlayModal } from './HowToPlayModal';

export const Navbar = () => {
  const { user, isAuthenticated, logout, demoLogin } = useAuth();
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [howToPlayOpen, setHowToPlayOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white border-b border-stadium-750">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand Logo */}
            <Link
              to="/"
              onClick={() => sound.playClick()}
              className="flex items-center gap-2.5 group"
            >
              <div className="w-9 h-9 rounded-lg bg-pitch-500 flex items-center justify-center text-white text-base">
                <span aria-hidden="true">🏏</span>
              </div>
              <div>
                <span className="font-display text-2xl font-bold tracking-wider text-ink-900 flex items-center">
                  CRICKET<span className="text-pitch-500">VERSE</span>
                </span>
                <span className="text-[10px] font-sans tracking-widest text-ink-500 block -mt-1 uppercase">
                  Test Cricket Edition
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1">
              <Link
                to="/rooms/create"
                onClick={() => sound.playClick()}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-display uppercase tracking-wider font-bold transition-colors ${
                  location.pathname === '/rooms/create'
                    ? 'bg-pitch-500 text-white'
                    : 'text-ink-700 hover:text-ink-900 hover:bg-stadium-800'
                }`}
              >
                <PlusCircle className="w-3.5 h-3.5" />
                Create Room
              </Link>

              <Link
                to="/rooms/join"
                onClick={() => sound.playClick()}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-display uppercase tracking-wider font-bold transition-colors ${
                  location.pathname === '/rooms/join'
                    ? 'bg-pitch-500 text-white'
                    : 'text-ink-700 hover:text-ink-900 hover:bg-stadium-800'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                Join Room
              </Link>

              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setHowToPlayOpen(true);
                }}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-display uppercase tracking-wider font-bold text-ink-700 hover:text-ink-900 hover:bg-stadium-800 transition-colors"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                How to Play
              </button>
            </nav>

            {/* Auth / Profile Actions */}
            <div className="flex items-center gap-2">
              {isAuthenticated ? (
                <div className="relative">
                  <button
                    onClick={() => {
                      sound.playClick();
                      setProfileDropdownOpen(!profileDropdownOpen);
                    }}
                    aria-label="User Account Menu"
                    aria-expanded={profileDropdownOpen}
                    className="flex items-center gap-2 p-1.5 pr-2.5 rounded-lg bg-stadium-850 border border-stadium-700 hover:border-pitch-500 transition-colors focus-visible:ring-2 focus-visible:ring-pitch-500 focus-visible:outline-none"
                  >
                    <img
                      src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'}
                      alt={user?.username || 'User avatar'}
                      width="28"
                      height="28"
                      className="w-7 h-7 rounded-md object-cover border border-stadium-700"
                    />
                    <span className="font-display font-bold text-xs text-ink-900 hidden sm:inline max-w-[120px] truncate">
                      {user?.username}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 text-ink-500" />
                  </button>

                  {/* Dropdown Menu */}
                  {profileDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-52 rounded-xl bg-white border border-stadium-700 shadow-xl p-1.5 z-50">
                      <div className="px-3 py-2 border-b border-stadium-750">
                        <p className="font-display font-bold text-sm text-ink-900 truncate">{user?.username}</p>
                        <p className="text-[11px] text-ink-500 truncate">{user?.email}</p>
                      </div>

                      <div className="py-1">
                        <Link
                          to="/profile"
                          onClick={() => {
                            sound.playClick();
                            setProfileDropdownOpen(false);
                          }}
                          className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-ink-700 hover:bg-stadium-800 hover:text-ink-900 rounded-lg transition-colors"
                        >
                          <User className="w-3.5 h-3.5 text-pitch-500" /> My Profile
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            sound.playClick();
                            setProfileDropdownOpen(false);
                            setHowToPlayOpen(true);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-ink-700 hover:bg-stadium-800 hover:text-ink-900 rounded-lg transition-colors text-left"
                        >
                          <HelpCircle className="w-3.5 h-3.5 text-ink-500" /> How to Play
                        </button>
                      </div>

                      <div className="pt-1 border-t border-stadium-750">
                        <button
                          onClick={() => {
                            logout();
                            setProfileDropdownOpen(false);
                            navigate('/');
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-crimson-500 hover:bg-stadium-800 rounded-lg transition-colors text-left"
                        >
                          <LogOut className="w-3.5 h-3.5" /> Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={async () => {
                      sound.playClick();
                      await demoLogin();
                    }}
                    className="hidden sm:inline-flex items-center border border-stadium-700 hover:border-pitch-500 text-ink-700 hover:text-pitch-500 font-display uppercase font-bold text-xs px-3 py-2 rounded-lg transition-colors"
                  >
                    Demo
                  </button>
                  <Link
                    to="/login"
                    onClick={() => sound.playClick()}
                    className="text-ink-700 hover:text-ink-900 font-display uppercase font-bold text-xs px-3 py-2 rounded-lg hover:bg-stadium-800 transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => sound.playClick()}
                    className="bg-pitch-500 hover:bg-pitch-600 text-white font-display uppercase font-bold text-xs px-3.5 py-2 rounded-lg transition-colors"
                  >
                    Register
                  </Link>
                </div>
              )}

              {/* Mobile Hamburger Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                className="md:hidden p-2 rounded-lg bg-stadium-850 border border-stadium-700 text-ink-700 hover:text-ink-900 focus-visible:ring-2 focus-visible:ring-pitch-500 focus-visible:outline-none"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-stadium-750 p-4 space-y-1.5">
            <Link
              to="/rooms/create"
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-display uppercase font-bold text-white bg-pitch-500"
            >
              <PlusCircle className="w-4 h-4" /> Create Room
            </Link>

            <Link
              to="/rooms/join"
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-display uppercase font-bold text-ink-700 hover:bg-stadium-800"
            >
              <Users className="w-4 h-4" /> Join Room
            </Link>

            <button
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen(false);
                setHowToPlayOpen(true);
              }}
              className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-display uppercase font-bold text-ink-700 hover:bg-stadium-800 text-left"
            >
              <HelpCircle className="w-4 h-4" /> How to Play
            </button>

            {isAuthenticated && (
              <Link
                to="/profile"
                onClick={() => {
                  sound.playClick();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-display uppercase font-bold text-ink-700 hover:bg-stadium-800"
              >
                <User className="w-4 h-4" /> My Profile
              </Link>
            )}
          </div>
        )}
      </header>

      {/* How to Play Modal */}
      <HowToPlayModal isOpen={howToPlayOpen} onClose={() => setHowToPlayOpen(false)} />
    </>
  );
};
