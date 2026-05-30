import React from 'react';
import { Gamepad2, Heart, Sparkles, User, HelpCircle, BookOpen, Layers, LogIn, Moon, Sun, Filter } from 'lucide-react';

interface HeaderProps {
  currentView: string;
  setView: (view: string) => void;
  favoritesCount: number;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Header({ currentView, setView, favoritesCount, darkMode, toggleDarkMode }: HeaderProps) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Gamepad2 },
    { id: 'browse', label: 'Browse Games', icon: Filter },
    { id: 'educational', label: 'Educational Games', icon: Layers },
    { id: 'guide', label: 'Parent Guide', icon: BookOpen },
    { id: 'about', label: 'About & Contact', icon: HelpCircle },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b-4 border-blue-100 bg-white/95 py-3 shadow-xs backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-slate-900/95" id="app-header">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
        
        {/* Logo */}
        <button 
          id="logo-btn"
          onClick={() => setView('home')} 
          className="flex items-center gap-2 group transition-transform hover:scale-102"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 text-white shadow-lg group-hover:rotate-12 transition-transform">
            <Gamepad2 className="h-6 w-6" />
          </div>
          <div className="text-left">
            <span className="block text-xl font-black tracking-tight text-blue-600 dark:text-blue-400">
              KidGame<span className="text-yellow-500 dark:text-yellow-450">Finder</span>
            </span>
            <span className="block text-[10px] font-medium tracking-wider text-slate-500 dark:text-slate-400 uppercase">
              Safe & Smart Play
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id || (item.id === 'browse' && currentView === 'details');
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setView(item.id)}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-600 hover:bg-blue-50 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Utilities: AI Advisor, Favorites, Profile, Theme Toggle */}
        <div className="flex items-center gap-2">
          {/* AI Advisor Pulsing Action */}
          <button
            id="nav-ai-btn"
            onClick={() => setView('ai-advisor')}
            className={`relative flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition-all animate-pulse ${
              currentView === 'ai-advisor'
                ? 'bg-purple-600 text-white'
                : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/50 dark:text-indigo-300 dark:hover:bg-indigo-950'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI Finder</span>
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
            </span>
          </button>

          {/* Favorites Button */}
          <button
            id="nav-fav-btn"
            onClick={() => setView('favorites')}
            className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
              currentView === 'favorites'
                ? 'bg-red-500 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-500 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-red-950/30'
            }`}
            title="Favorites"
          >
            <Heart className={`h-5 w-5 ${currentView === 'favorites' ? 'fill-current' : ''}`} />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white ring-2 ring-white dark:ring-slate-900">
                {favoritesCount}
              </span>
            )}
          </button>

          {/* Parent Dashboard Button */}
          <button
            id="nav-dash-btn"
            onClick={() => setView('dashboard')}
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
              currentView === 'dashboard'
                ? 'bg-teal-500 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-teal-50 hover:text-teal-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-teal-950/30'
            }`}
            title="Parent Dashboard"
          >
            <User className="h-5 w-5" />
          </button>

          {/* Theme Toggle */}
          <button
            id="theme-toggle-btn"
            onClick={toggleDarkMode}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun className="h-5 w-5 text-amber-500" /> : <Moon className="h-5 w-5 text-indigo-600" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation bar */}
      <div className="lg:hidden mt-2 border-t border-slate-100 dark:border-slate-800 pt-2 px-4 flex justify-around items-center gap-1 overflow-x-auto scrollbar-none">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              id={`nav-mob-${item.id}`}
              onClick={() => setView(item.id)}
              className={`flex flex-col items-center gap-0.5 rounded-lg py-1 px-2.5 text-[10px] font-bold transition-all ${
                isActive
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-slate-500 hover:bg-blue-50/50 hover:text-blue-600 dark:text-slate-400'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="whitespace-nowrap">{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
