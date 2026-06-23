/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Compass, Phone, CalendarRange, Menu, X, ShieldAlert, HeartPulse, UserCircle2, LogOut, Loader2 } from 'lucide-react';
import { auth, signInWithGoogle, logout } from '../lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onBookClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, onBookClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSignIn = async () => {
    try {
      setAuthLoading(true);
      await signInWithGoogle();
    } catch (error: any) {
      console.error('Error signing in', error);
      if (error?.code === 'auth/unauthorized-domain') {
        alert(
          `Firebase Auth Error: Please add this domain (${window.location.hostname}) to your Firebase Authorized Domains in the Firebase Console (Authentication > Settings > Authorized domains).`
        );
      }
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Error signing out', error);
    }
  };

  const navItems = [
    { id: 'departments', label: 'Departments' },
    { id: 'doctors', label: 'Our Specialists' },
    { id: 'booking', label: 'My Appointments' },
    { id: 'faq', label: 'Help & FAQs' },
    { id: 'contact', label: 'Contact Us' }
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-800/80">
      {/* Top Banner Alert Message for Emergency Hotline */}
      <div className="w-full bg-gradient-to-r from-red-600 to-amber-600 text-white text-[11px] font-medium py-1 px-4 flex justify-between items-center tracking-wide font-sans shadow-inner">
        <span className="flex items-center gap-1.5 animate-pulse">
          <ShieldAlert className="w-3.5 h-3.5" />
          EMERGENCY TRIAGE HOTLINE (24/7): <strong>+1 (555) 911-0000</strong>
        </span>
        <span className="hidden md:inline-block opacity-90">
          Ambulance dispatch active with &lt; 8 min response times
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo Group */}
        <div 
          onClick={() => handleNavClick('hero')} 
          className="flex items-center gap-3 cursor-pointer select-none group"
        >
          <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/20 group-hover:border-teal-500/40 text-teal-400 shadow-md transition-all">
            <HeartPulse className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="text-base font-bold tracking-tight text-white flex items-center gap-1 font-sans">
              Hope <span className="text-teal-400 font-light">Medical</span>
            </span>
            <span className="text-[10px] text-slate-400 font-mono tracking-widest block uppercase">
              Clinical Excellence
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              id={`nav-item-${item.id}`}
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-xs font-medium tracking-wide uppercase transition-all relative py-2 ${
                activeTab === item.id 
                  ? 'text-teal-400 font-semibold' 
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {item.label}
              {activeTab === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-teal-400 rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Contact info / Book appointment Action Button */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href="tel:+15551002000"
            className="flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-teal-400 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-teal-500" />
            <span>+1 (555) 100-2000</span>
          </a>

          {authLoading ? (
            <div className="flex items-center justify-center p-2">
              <Loader2 className="w-5 h-5 text-teal-500 animate-spin" />
            </div>
          ) : user ? (
            <div className="relative group/user flex items-center pr-2">
              <button className="flex items-center gap-2.5 bg-slate-800/60 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600 pl-3 pr-2 py-1.5 rounded-full transition-all">
                <span className="text-xs font-semibold tracking-wide text-slate-200 max-w-[100px] truncate">
                  {user.displayName || user.email?.split('@')[0]}
                </span>
                {user.photoURL ? (
                  <img src={user.photoURL} alt="Profile" className="w-6 h-6 rounded-full border border-slate-600" referrerPolicy="no-referrer" />
                ) : (
                  <UserCircle2 className="w-6 h-6 text-teal-400" />
                )}
              </button>
              
              <div className="absolute top-full right-0 mt-2 opacity-0 invisible group-hover/user:opacity-100 group-hover/user:visible transition-all pointer-events-none group-hover/user:pointer-events-auto">
                <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-xl w-48 overflow-hidden backdrop-blur-lg">
                  <div className="p-3 border-b border-slate-800/80 bg-slate-950/50">
                    <p className="text-xs text-slate-400 font-mono">Patient Portal</p>
                    <p className="text-xs font-medium text-slate-200 truncate">{user.email}</p>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="w-full text-left px-4 py-3 text-xs font-medium text-rose-400 hover:bg-slate-800/60 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={handleSignIn}
              className="bg-slate-800 hover:bg-slate-700 text-teal-400 px-4 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-2 border border-slate-700 hover:border-teal-500/50"
            >
              <UserCircle2 className="w-4 h-4" />
              Sign In
            </button>
          )}
          
          <button
            id="header-btn-book"
            onClick={onBookClick}
            className="bg-teal-500 hover:bg-teal-400 text-slate-900 px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all font-sans flex items-center gap-2 cursor-pointer shadow-lg shadow-teal-500/10"
          >
            <CalendarRange className="w-4 h-4 fill-current opacity-80" />
            Schedule Visit
          </button>
        </div>

        {/* Mobile Hamburger Trigger */}
        <button
          id="btn-mobile-menu"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all h-10 w-10 flex items-center justify-center border border-slate-800"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 py-6 flex flex-col gap-4 animate-fadeIn">
          {navItems.map((item) => (
            <button
              id={`nav-item-mobile-${item.id}`}
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-sm py-2 px-3 rounded-lg text-left font-medium transition-all ${
                activeTab === item.id 
                  ? 'text-teal-400 bg-teal-500/5 font-semibold' 
                  : 'text-slate-300 hover:text-teal-400 hover:bg-slate-800/40'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 border-t border-slate-800/80 flex flex-col gap-4">
            <a
              href="tel:+15551002000"
              className="flex items-center gap-2 text-xs font-mono text-slate-300 px-3 py-1"
            >
              <Phone className="w-4 h-4 text-teal-500" />
              +1 (555) 100-2000
            </a>

            {authLoading ? (
              <div className="px-3 py-2 flex items-center relative">
                <Loader2 className="w-5 h-5 text-teal-500 animate-spin" />
              </div>
            ) : user ? (
              <div className="flex flex-col gap-2">
                <div className="px-3 py-2 bg-slate-800/40 rounded-xl flex items-center gap-3">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="Profile" className="w-8 h-8 rounded-full border border-slate-600" referrerPolicy="no-referrer" />
                  ) : (
                    <UserCircle2 className="w-8 h-8 text-teal-400" />
                  )}
                  <div>
                    <p className="text-xs font-semibold text-slate-200">{user.displayName || user.email?.split('@')[0]}</p>
                    <p className="text-[10px] text-slate-400">{user.email}</p>
                  </div>
                </div>
                <button
                  onClick={handleSignOut}
                  className="w-full text-left px-3 py-2 text-xs font-medium text-rose-400 hover:bg-slate-800/60 rounded-lg flex items-center gap-2 transition-colors border border-rose-500/10"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={handleSignIn}
                className="w-full text-left px-3 py-3 text-sm font-semibold text-teal-400 bg-slate-800/40 hover:bg-slate-800 rounded-lg flex items-center gap-2 transition-colors border border-slate-700/50"
              >
                <UserCircle2 className="w-5 h-5" />
                Sign In
              </button>
            )}
            
            <button
              id="header-mobile-btn-book"
              onClick={() => {
                onBookClick();
                setMobileMenuOpen(false);
              }}
              className="bg-teal-500 text-slate-900 py-3 rounded-xl text-xs font-semibold tracking-wider text-center uppercase transition-all font-sans cursor-pointer flex justify-center items-center gap-2"
            >
              <CalendarRange className="w-4 h-4" />
              Schedule Visit
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
