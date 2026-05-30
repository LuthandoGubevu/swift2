import React, { useState, useMemo } from 'react';
import { Game } from '../types';
import { SAMPLE_GAMES } from '../data';
import { Search, Filter, RotateCcw, HelpCircle, ArrowUpDown } from 'lucide-react';
import GameCard from './GameCard';

interface BrowseGamesProps {
  onViewDetails: (gameId: string) => void;
  favorites: string[];
  onToggleFavorite: (gameId: string, event: React.MouseEvent) => void;
  onAddToCompare: (game: Game, event: React.MouseEvent) => void;
  compareList: Game[];
  initialSearchQuery?: string;
  initialAgeFilter?: string;
}

export default function BrowseGames({
  onViewDetails,
  favorites,
  onToggleFavorite,
  onAddToCompare,
  compareList,
  initialSearchQuery = '',
  initialAgeFilter = 'All'
}: BrowseGamesProps) {

  // Search and Multi-filter states
  const [search, setSearch] = useState(initialSearchQuery);
  const [ageFilter, setAgeFilter] = useState<string>(initialAgeFilter);
  const [platformFilter, setPlatformFilter] = useState<string>('All');
  const [genreFilter, setGenreFilter] = useState<string>('All');
  const [playerFilter, setPlayerFilter] = useState<string>('All');
  const [eduFilter, setEduFilter] = useState<string>('All');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'rating-desc' | 'title-asc'>('rating-desc');

  // Filter lists options
  const ageOptions = ['All', '3-5', '6-8', '9-12', '13+'];
  const platformOptions = ['All', 'PC', 'Nintendo Switch', 'Xbox', 'PlayStation', 'Mobile'];
  const genreOptions = ['All', 'Adventure', 'Racing', 'Puzzle', 'Educational', 'Creative', 'Sports'];
  const playerOptions = ['All', 'Singleplayer', 'Multiplayer', 'Both'];
  const eduOptions = ['All', 'Low', 'Medium', 'High'];
  const difficultyOptions = ['All', 'Easy', 'Medium', 'Challenging'];

  // Safe reset filters action
  const handleResetFilters = () => {
    setSearch('');
    setAgeFilter('All');
    setPlatformFilter('All');
    setGenreFilter('All');
    setPlayerFilter('All');
    setEduFilter('All');
    setDifficultyFilter('All');
    setSortBy('rating-desc');
  };

  // Filter-memo chain
  const processedGames = useMemo(() => {
    let list = [...SAMPLE_GAMES];

    // Search query matching
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(g => 
        g.title.toLowerCase().includes(q) || 
        g.description.toLowerCase().includes(q) ||
        g.skillsLearned.some(s => s.toLowerCase().includes(q))
      );
    }

    // Age Rating matching
    if (ageFilter !== 'All') {
      list = list.filter(g => g.ageRating === ageFilter);
    }

    // Platform matching
    if (platformFilter !== 'All') {
      list = list.filter(g => g.platform.includes(platformFilter as any));
    }

    // Genre matching
    if (genreFilter !== 'All') {
      list = list.filter(g => g.genre === genreFilter);
    }

    // Player mode matching
    if (playerFilter !== 'All') {
      if (playerFilter === 'Both') {
        list = list.filter(g => g.multiplayer === 'Both');
      } else if (playerFilter === 'Singleplayer') {
        list = list.filter(g => g.multiplayer === 'Singleplayer' || g.multiplayer === 'Both');
      } else {
        list = list.filter(g => g.multiplayer === 'Multiplayer' || g.multiplayer === 'Both');
      }
    }

    // Educational value matching
    if (eduFilter !== 'All') {
      list = list.filter(g => g.educationalValue === eduFilter);
    }

    // Difficulty matching
    if (difficultyFilter !== 'All') {
      list = list.filter(g => g.difficulty === difficultyFilter);
    }

    // Sort order
    if (sortBy === 'rating-desc') {
      list.sort((a, b) => b.rating - a.rating);
    } else {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }

    return list;
  }, [search, ageFilter, platformFilter, genreFilter, playerFilter, eduFilter, difficultyFilter, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6" id="browse-games-container">
      
      {/* Subject Intro */}
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-800 dark:text-slate-100 flex items-center gap-1.5 sm:text-3xl">
          <Filter className="h-6 w-6 text-blue-600 dark:text-blue-400" /> Game Discovery Vault
        </h1>
        <p className="text-xs text-slate-400 mt-1">Discover, refine, and compare completely clean parameters of safety-certified digital toys.</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        
        {/* Left Span 1: Filters Sidebar column */}
        <div className="lg:col-span-1 space-y-5 rounded-[1.75rem] border border-slate-150/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          
          <div className="flex items-center justify-between border-b border-slate-50 pb-2 mb-2 dark:border-slate-800">
            <span className="text-xs font-black uppercase tracking-widest text-slate-700 dark:text-slate-200">Refined Filters</span>
            <button
              id="reset-filter-side"
              onClick={handleResetFilters}
              className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-0.5 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>

          {/* Search bar inputs */}
          <div className="relative">
            <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search e.g. code, blocks"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white py-1.5 pl-10 pr-4 text-xs focus:border-blue-400 focus:outline-hidden dark:border-slate-800 dark:bg-slate-900"
            />
          </div>

          <div className="space-y-4 pt-2">
            
            {/* Age filters selection */}
            <div>
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Age Group</span>
              <div className="flex flex-wrap gap-1">
                {ageOptions.map(age => (
                  <button
                    key={age}
                    id={`filter-age-${age}`}
                    onClick={() => setAgeFilter(age)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold border transition-all cursor-pointer ${
                      ageFilter === age
                        ? 'bg-blue-600 text-white border-blue-600 dark:bg-blue-600 dark:border-blue-600'
                        : 'bg-slate-50 text-slate-600 border-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {age === 'All' ? 'All ages' : `Under ${age}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Platforms dropdown */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Active Hardware</label>
              <select
                id="filter-platform"
                value={platformFilter}
                onChange={(e) => setPlatformFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                {platformOptions.map(p => <option key={p} value={p}>{p === 'All' ? 'All Hardware' : p}</option>)}
              </select>
            </div>

            {/* Genere dropdown */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Genre Category</label>
              <select
                id="filter-genre"
                value={genreFilter}
                onChange={(e) => setGenreFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                {genreOptions.map(g => <option key={g} value={g}>{g === 'All' ? 'All Genres' : g}</option>)}
              </select>
            </div>

            {/* Players count dropdown */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Multi/Single player</label>
              <select
                id="filter-players"
                value={playerFilter}
                onChange={(e) => setPlayerFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                {playerOptions.map(p => <option key={p} value={p}>{p === 'All' ? 'All Players' : p}</option>)}
              </select>
            </div>

            {/* Educational utility dropdown */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Educational Value</label>
              <select
                id="filter-edu"
                value={eduFilter}
                onChange={(e) => setEduFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                {eduOptions.map(e => <option key={e} value={e}>{e === 'All' ? 'All Values' : `${e} Educational Value`}</option>)}
              </select>
            </div>

            {/* Difficulty dropdown */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Game Difficulty</label>
              <select
                id="filter-difficulty"
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                {difficultyOptions.map(d => <option key={d} value={d}>{d === 'All' ? 'All Difficulties' : d}</option>)}
              </select>
            </div>

            {/* Sort order */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-0.5">
                <ArrowUpDown className="h-3 w-3" /> Arrange By
              </label>
              <select
                id="filter-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                <option value="rating-desc">Star Rating (High to Low)</option>
                <option value="title-asc">Alphabetical (A to Z)</option>
              </select>
            </div>

          </div>

        </div>

        {/* Right Span 3: Results Grid */}
        <div className="lg:col-span-3">
          
          <div className="flex items-center justify-between mb-4 text-xs font-bold text-slate-500">
            <span>Showing {processedGames.length} of {SAMPLE_GAMES.length} Match-Approved Games</span>
            {compareList.length > 0 && (
              <span className="text-blue-700 bg-blue-50 px-2.5 py-1 rounded-sm dark:bg-blue-950/20 dark:text-blue-300">
                ★ {compareList.length} in Compare Tray
              </span>
            )}
          </div>

          {processedGames.length === 0 ? (
            <div className="text-center rounded-2xl border-2 border-dashed border-slate-200 p-12 py-24 dark:border-slate-800 text-slate-400">
              <HelpCircle className="h-10 w-10 mx-auto text-slate-300 mb-2" />
              <p className="font-semibold text-sm">No games matching criteria</p>
              <p className="text-xs mt-1 mb-4">Try relaxing some of your filter constraints or changing search keywords.</p>
              <button
                onClick={handleResetFilters}
                className="rounded-xl bg-blue-600 text-white font-bold py-2.5 px-5 shadow-md hover:bg-blue-700 text-xs cursor-pointer transition-colors"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {processedGames.map(game => (
                <GameCard
                  key={game.id}
                  game={game}
                  onViewDetails={onViewDetails}
                  isFavorite={favorites.includes(game.id)}
                  onToggleFavorite={onToggleFavorite}
                  onAddToCompare={onAddToCompare}
                  isComparing={compareList.some(g => g.id === game.id)}
                />
              ))}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
