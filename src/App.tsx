import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import GameCard from './components/GameCard';
import BrowseGames from './components/BrowseGames';
import EducationalSection from './components/EducationalSection';
import ParentGuide from './components/ParentGuide';
import AboutAndContact from './components/AboutAndContact';
import ParentDashboard from './components/ParentDashboard';
import AiAdvisor from './components/AiAdvisor';
import GameComparison from './components/GameComparison';
import GameDetails from './components/GameDetails';
import { SAMPLE_GAMES } from './data';
import { Game } from './types';
import { Search, Sparkles, ShieldCheck, Heart, ArrowRight, Clock, Trophy, Layers, Filter } from 'lucide-react';

export default function App() {
  
  // Navigation / Router States
  const [currentView, setView] = useState<string>('home');
  const [selectedGameId, setSelectedGameId] = useState<string>('');
  
  // Search parameters to pass to browse if clicked from Home
  const [homeSearchQuery, setHomeSearchQuery] = useState('');
  const [initialAgeFilter, setInitialAgeFilter] = useState('All');

  // Favorites state persistent in localStorage
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('kg_favorites');
    if (saved) return JSON.parse(saved);
    return ['minecraft-edu', 'animal-crossing'];
  });

  useEffect(() => {
    localStorage.setItem('kg_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Recently Viewed games
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() => {
    const saved = localStorage.getItem('kg_recently_viewed');
    if (saved) return JSON.parse(saved);
    return [];
  });

  useEffect(() => {
    localStorage.setItem('kg_recently_viewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  // Game Comparison Tray
  const [compareList, setCompareList] = useState<Game[]>([]);

  // Dark mode toggle persistent
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('kg_dark_mode');
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('kg_dark_mode', String(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Toggle single fav action
  const handleToggleFavorite = (gameId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    setFavorites(prev => 
      prev.includes(gameId) ? prev.filter(id => id !== gameId) : [...prev, gameId]
    );
  };

  const handleRemoveFavorite = (gameId: string) => {
    setFavorites(prev => prev.filter(id => id !== gameId));
  };

  // Add to Compare action
  const handleAddToCompare = (game: Game, event: React.MouseEvent) => {
    event.stopPropagation();
    setCompareList(prev => {
      // If already exists, remove it
      if (prev.some(g => g.id === game.id)) {
        return prev.filter(g => g.id !== game.id);
      }
      // Max 3 games for clean table widths
      if (prev.length >= 3) {
        alert("You can compare up to 3 games simultaneously! Please remove one to add another.");
        return prev;
      }
      return [...prev, game];
    });
  };

  const handleRemoveFromCompare = (gameId: string) => {
    setCompareList(prev => prev.filter(g => g.id !== gameId));
  };

  const handleClearCompare = () => {
    setCompareList([]);
  };

  // View Details action
  const handleViewDetails = (gameId: string) => {
    // Add to recently viewed
    setRecentlyViewed(prev => {
      const filtered = prev.filter(id => id !== gameId);
      return [gameId, ...filtered].slice(0, 5); // Max 5 items
    });
    setSelectedGameId(gameId);
    setView('details');
    // Scroll header to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Direct search action on Home page
  const handleHomeSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInitialAgeFilter('All');
    setView('browse');
  };

  // Filter click on Home page
  const handleAgeCardClick = (age: string) => {
    setInitialAgeFilter(age);
    setHomeSearchQuery('');
    setView('browse');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGenreCardClick = (genre: string) => {
    // Navigate directly to search library with predefined settings
    setHomeSearchQuery('');
    setInitialAgeFilter('All');
    setView('browse');
  };

  // Trending games filtered
  const trendingGames = SAMPLE_GAMES.filter(g => g.trending);

  // Map of recently viewed games
  const recentViewedGames = SAMPLE_GAMES.filter(g => recentlyViewed.includes(g.id));

  return (
    <div className="min-h-screen flex flex-col bg-[#F0F9FF] text-slate-800 transition-colors dark:bg-slate-950 dark:text-slate-100 font-sans">
      
      {/* HEADER SECTION */}
      <Header
        currentView={currentView}
        setView={(v) => {
          setView(v);
          if (v !== 'browse' && v !== 'details') {
            setHomeSearchQuery('');
            setInitialAgeFilter('All');
          }
        }}
        favoritesCount={favorites.length}
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(!darkMode)}
      />

      {/* DYNAMIC VIEW ROUTER */}
      <main className="flex-1 w-full relative">
        
        {/* VIEW 1: HOME LANDING */}
        {currentView === 'home' && (
          <div className="animate-fade-in" id="home-view">
            
            {/* HERO HERO HERO */}
            <section className="relative overflow-hidden bg-linear-to-b from-[#E0F2FE] to-white/60 px-4 py-16 text-center text-slate-900 shadow-sm dark:from-slate-900 dark:to-slate-950 dark:text-white sm:px-6 sm:py-24">
              <div className="mx-auto max-w-4xl relative z-10 space-y-6">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-105 bg-blue-50 text-blue-600 border border-blue-200 px-4 py-1.5 text-xs font-black uppercase tracking-widest backdrop-blur-xs select-none dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-900">
                  ⚡ Safe Playful Discoveries
                </div>
                
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-slate-900 dark:text-white">
                  Find the Perfect <span className="text-blue-600 dark:text-blue-400">Safe & Educational</span> Game for Every Kid
                </h1>
                
                <p className="mx-auto max-w-2xl text-base text-slate-600 sm:text-lg leading-relaxed font-semibold dark:text-slate-300">
                  Safe, fun, and educational game recommendations vetted by teachers, psychologists, and parents to boost cognitive motor skills. No ads, no casino traps.
                </p>

                {/* SEARCH FORM */}
                <form onSubmit={handleHomeSearchSubmit} className="mx-auto max-w-lg flex gap-2 rounded-[1.25rem] bg-white p-2 shadow-lg dark:bg-slate-900 border-2 border-blue-100 focus-within:border-blue-400 dark:border-slate-800 dark:focus-within:border-blue-800">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3.5 h-4.5 w-4.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search coding, math, Minecraft, Scratch..."
                      value={homeSearchQuery}
                      onChange={(e) => setHomeSearchQuery(e.target.value)}
                      className="w-full bg-transparent py-2.5 pl-10 pr-4 text-sm text-slate-800 focus:outline-hidden dark:text-slate-100"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-blue-600 hover:bg-blue-700 px-6 py-2.5 text-sm font-black text-white shadow-md transition-all cursor-pointer"
                  >
                    Find
                  </button>
                </form>

                {/* Action buttons */}
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    id="explore-games-cta"
                    onClick={() => {
                      setHomeSearchQuery('');
                      setInitialAgeFilter('All');
                      setView('browse');
                    }}
                    className="rounded-full bg-blue-600 text-white hover:bg-blue-700 px-6 py-3 text-xs font-black uppercase tracking-wider shadow-md cursor-pointer transition-colors"
                  >
                    Explore Catalogue
                  </button>
                  <button
                    id="ai-finder-cta"
                    onClick={() => setView('ai-advisor')}
                    className="rounded-full bg-purple-600 text-white hover:bg-purple-700 px-6 py-3 text-xs font-black uppercase tracking-wider shadow-md flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Sparkles className="h-4 w-4 fill-white animate-pulse" /> Try AI Advisor
                  </button>
                </div>

              </div>
              
              {/* Background decors */}
              <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-white/20 dark:bg-slate-800/10"></div>
              <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-white/20 dark:bg-slate-800/10"></div>
            </section>

            {/* AGE GROUP CATEGORIES QUICK NAVIGATION */}
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
              <div className="text-center mb-8">
                <h2 className="text-xl font-black text-slate-800 dark:text-slate-100 sm:text-2xl uppercase tracking-widest">
                  Discover by Age Suitability
                </h2>
                <p className="text-xs text-slate-400 mt-1">Every age represents critical developmental steps. Filter the catalog instantly.</p>
              </div>

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                
                <button
                  id="age-group-3-5"
                  onClick={() => handleAgeCardClick('3-5')}
                  className="group rounded-3xl bg-green-50 text-green-700 border-2 border-green-200 p-6 text-center shadow-xs hover:border-green-400 hover:bg-green-100/60 dark:bg-green-950/20 dark:text-green-300 dark:border-green-905 transition-all hover:-translate-y-1 cursor-pointer"
                >
                  <span className="block text-2xl font-black">Ages 3-5</span>
                  <span className="block text-[11px] font-bold mt-1 opacity-90 uppercase tracking-widest">Preschool & Motor Gains</span>
                </button>

                <button
                  id="age-group-6-8"
                  onClick={() => handleAgeCardClick('6-8')}
                  className="group rounded-3xl bg-blue-50 text-blue-700 border-2 border-blue-200 p-6 text-center shadow-xs hover:border-blue-400 hover:bg-blue-105/60 dark:bg-blue-950/20 dark:text-blue-300 dark:border-blue-905 transition-all hover:-translate-y-1 cursor-pointer"
                >
                  <span className="block text-2xl font-black">Ages 6-8</span>
                  <span className="block text-[11px] font-bold mt-1 opacity-90 uppercase tracking-widest">Early Maths & Literacy</span>
                </button>

                <button
                  id="age-group-9-12"
                  onClick={() => handleAgeCardClick('9-12')}
                  className="group rounded-3xl bg-amber-50 text-amber-800 border-2 border-amber-200 p-6 text-center shadow-xs hover:border-amber-400 hover:bg-amber-100/60 dark:bg-amber-950/20 dark:text-amber-300 dark:border-amber-905 transition-all hover:-translate-y-1 cursor-pointer"
                >
                  <span className="block text-2xl font-black">Ages 9-12</span>
                  <span className="block text-[11px] font-bold mt-1 opacity-90 uppercase tracking-widest">Problem Solving & Coding</span>
                </button>

                <button
                  id="age-group-13"
                  onClick={() => handleAgeCardClick('13+')}
                  className="group rounded-3xl bg-purple-50 text-purple-700 border-2 border-purple-200 p-6 text-center shadow-xs hover:border-purple-400 hover:bg-purple-100/60 dark:bg-purple-950/20 dark:text-purple-300 dark:border-purple-905 transition-all hover:-translate-y-1 cursor-pointer"
                >
                  <span className="block text-2xl font-black">Ages 13+</span>
                  <span className="block text-[11px] font-bold mt-1 opacity-90 uppercase tracking-widest">Advanced Physics & Strategy</span>
                </button>

              </div>
            </section>

            {/* AI ADVISORY DECK TEASER BANNERT */}
            <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
              <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden dark:bg-slate-950 dark:border-2 dark:border-slate-800">
                <div className="space-y-2 max-w-2xl text-center md:text-left relative z-10">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-800 px-2.5 py-1 text-[10px] font-black uppercase text-blue-300 border border-slate-700">
                    <Sparkles className="h-3.5 w-3.5 fill-current" /> Intelligent Vetting Software
                  </span>
                  <h2 className="text-xl font-black sm:text-2xl text-white font-sans">Let AI find your child's tailored coding syllabus!</h2>
                  <p className="text-xs text-slate-300 leading-relaxed font-semibold">
                    Input customized parent demands, notes, and goals (such as hand-eye limits, biological animal catalogs, or cooperative family split screens). Let Sparky inspect our security database to return advice summaries.
                  </p>
                </div>
                <button
                  id="ai-banner-btn"
                  onClick={() => setView('ai-advisor')}
                  className="shrink-0 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black py-3 px-6 shadow-lg text-xs uppercase tracking-wider relative z-10 cursor-pointer transition-colors"
                >
                  Engage AI consultation
                </button>
                {/* Decoration */}
                <div className="absolute top-0 right-0 h-44 w-44 rounded-full bg-blue-900/40 translate-x-10 -translate-y-10 blur-xl"></div>
              </div>
            </section>

            {/* TRENDING GAMES DIRECTORY */}
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-xl font-black text-slate-800 dark:text-slate-100 sm:text-2xl uppercase tracking-widest">
                    Vetted Trending Releases
                  </h2>
                  <p className="text-xs text-slate-405 mt-1">High-quality, safe, and highly praised educational and creative titles.</p>
                </div>
                {compareList.length > 0 && (
                  <button
                    id="home-view-compare"
                    onClick={() => setView('compare')}
                    className="rounded-full bg-blue-50 text-blue-800 border border-blue-200 px-4 py-1.5 text-xs font-black hover:bg-blue-100 dark:bg-blue-950/20 dark:text-blue-300 cursor-pointer"
                  >
                    Compare Tray ({compareList.length})
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {trendingGames.map(game => (
                  <GameCard
                    key={game.id}
                    game={game}
                    onViewDetails={handleViewDetails}
                    isFavorite={favorites.includes(game.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onAddToCompare={handleAddToCompare}
                    isComparing={compareList.some(g => g.id === game.id)}
                  />
                ))}
              </div>
            </section>

            {/* COMPOSITE FEATURE COGNITIVE LABELS */}
            <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
              <div className="rounded-2xl border border-blue-100/50 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 text-center">Safety & Discovery Features</h3>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  <div className="text-center space-y-2">
                    <div className="h-10 w-10 mx-auto rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center dark:bg-slate-800 dark:text-blue-400">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <h4 className="font-extrabold text-sm text-slate-900 dark:text-slate-100">100% Vetted Standards</h4>
                    <p className="text-xs text-slate-400 max-w-xs mx-auto font-medium">No aggressive global chats or voice servers. Only localization safety play, family coop split screens and education sandboxes.</p>
                  </div>

                  <div className="text-center space-y-2">
                    <div className="h-10 w-10 mx-auto rounded-xl bg-indigo-100 text-indigo-650 flex items-center justify-center dark:bg-slate-800 dark:text-indigo-400">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <h4 className="font-extrabold text-sm text-slate-900 dark:text-slate-100">Custom AI Advice</h4>
                    <p className="text-xs text-slate-400 max-w-xs mx-auto font-medium">Input your kid's bio, platforms and targets. Let Sparky generate structural match analyses and math targets immediately.</p>
                  </div>

                  <div className="text-center space-y-2">
                    <div className="h-10 w-10 mx-auto rounded-xl bg-teal-100 text-teal-650 flex items-center justify-center dark:bg-slate-800 dark:text-teal-400">
                      <Trophy className="h-5 w-5" />
                    </div>
                    <h4 className="font-extrabold text-sm text-slate-900 dark:text-slate-100">Mind Gymnasium Tracker</h4>
                    <p className="text-xs text-slate-400 max-w-xs mx-auto font-medium">Create profiles and favorite games to dynamically track skills acquired in real gameplay (logic, geometry scales, ecosystems, space flight physics).</p>
                  </div>
                </div>
              </div>
            </section>

            {/* RECENTLY VIEWED (Optional dynamic helper) */}
            {recentlyViewed.length > 0 && (
              <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 border-t border-slate-100 dark:border-slate-850">
                <span className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-1.5">
                  <Clock className="h-4 w-4" /> Recently Inspected Guidelines
                </span>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
                  {recentViewedGames.map(game => (
                    <button
                      key={game.id}
                      id={`recent-view-btn-${game.id}`}
                      onClick={() => handleViewDetails(game.id)}
                      className="group flex flex-col items-start gap-2 text-left hover:scale-102 transition-transform cursor-pointer"
                    >
                      <img
                        src={game.image}
                        alt={game.title}
                        referrerPolicy="no-referrer"
                        className="h-20 w-full rounded-xl object-cover border border-slate-100 dark:border-slate-850 shadow-xs"
                      />
                      <div>
                        <h4 className="font-bold text-xs text-slate-900 dark:text-slate-100 truncate w-full max-w-[130px] line-clamp-1">{game.title}</h4>
                        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{game.genre}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}

          </div>
        )}

        {/* VIEW 2: BROWSE CATALOGUE */}
        {currentView === 'browse' && (
          <BrowseGames
            onViewDetails={handleViewDetails}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onAddToCompare={handleAddToCompare}
            compareList={compareList}
            initialSearchQuery={homeSearchQuery}
            initialAgeFilter={initialAgeFilter}
          />
        )}

        {/* VIEW 3: EDUCATIONAL FIELDS PATHFINDERS */}
        {currentView === 'educational' && (
          <EducationalSection
            onViewDetails={handleViewDetails}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onAddToCompare={handleAddToCompare}
            compareList={compareList}
          />
        )}

        {/* VIEW 4: PARENT GUIDE BLOGS */}
        {currentView === 'guide' && (
          <ParentGuide />
        )}

        {/* VIEW 5: ABOUT AND CONTACT FORM */}
        {currentView === 'about' && (
          <AboutAndContact />
        )}

        {/* VIEW 6: FAVORITES / DASHBOARD TABS */}
        {currentView === 'favorites' && (
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
            <h1 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-1.5">
              <Heart className="h-6 w-6 text-red-500 fill-current animate-pulse" /> My Family Favorites
            </h1>
            {favorites.length === 0 ? (
              <div className="text-center py-24 border border-dashed rounded-2xl border-slate-200 dark:border-slate-850">
                <Heart className="h-10 w-10 mx-auto text-slate-300 mb-2" />
                <p className="font-extrabold text-sm text-slate-500">No favorited games in your list yet</p>
                <p className="text-xs text-slate-405 mt-1">Browse our game discoveries and tap the heart icon on cards to build your library.</p>
                <button onClick={() => setView('browse')} className="mt-4 rounded-xl bg-blue-600 hover:bg-blue-700 py-2.5 px-6 text-xs font-bold text-white shadow-md cursor-pointer transition-colors">Browse catalogue</button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {SAMPLE_GAMES.filter(g => favorites.includes(g.id)).map(game => (
                  <GameCard
                    key={game.id}
                    game={game}
                    onViewDetails={handleViewDetails}
                    isFavorite={true}
                    onToggleFavorite={handleToggleFavorite}
                    onAddToCompare={handleAddToCompare}
                    isComparing={compareList.some(g => g.id === game.id)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* VIEW 7: AI ADVISOR */}
        {currentView === 'ai-advisor' && (
          <AiAdvisor />
        )}

        {/* VIEW 8: PARENT ACCOUNT DASHBOARD */}
        {currentView === 'dashboard' && (
          <ParentDashboard
            favorites={favorites}
            onRemoveFavorite={handleRemoveFavorite}
            onViewDetails={handleViewDetails}
            setView={setView}
          />
        )}

        {/* VIEW 9: SIDE-BY-SIDE COMPARE BOARD */}
        {currentView === 'compare' && (
          <GameComparison
            compareList={compareList}
            onRemoveFromCompare={handleRemoveFromCompare}
            onViewDetails={handleViewDetails}
            onClearCompare={handleClearCompare}
          />
        )}

        {/* VIEW 10: DETAILS PAGE SCREEN FOR SINGLE GAME */}
        {currentView === 'details' && (
          <GameDetails
            gameId={selectedGameId}
            onBack={() => setView('browse')}
            onNavigateToGame={handleViewDetails}
          />
        )}

      </main>

      {/* FOOTER SECTION */}
      <Footer setView={(v) => {
        setView(v);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }} />

    </div>
  );
}
