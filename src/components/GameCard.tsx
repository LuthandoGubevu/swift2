import React from 'react';
import { Game } from '../types';
import { Star, Eye, Heart, CheckCircle2, ShieldAlert } from 'lucide-react';

interface GameCardProps {
  key?: string;
  game: Game;
  onViewDetails: (gameId: string) => void;
  isFavorite: boolean;
  onToggleFavorite: (gameId: string, event: React.MouseEvent) => void;
  onAddToCompare?: (game: Game, event: React.MouseEvent) => void;
  isComparing?: boolean;
}

export default function GameCard({
  game,
  onViewDetails,
  isFavorite,
  onToggleFavorite,
  onAddToCompare,
  isComparing = false
}: GameCardProps) {
  
  // Custom age colors
  const getAgeColor = (age: string) => {
    switch (age) {
      case '3-5': return 'bg-green-50 text-green-700 border border-green-200 dark:bg-green-950/40 dark:text-green-300 dark:border-green-800';
      case '6-8': return 'bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800';
      case '9-12': return 'bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800';
      case '13+': return 'bg-purple-50 text-purple-700 border border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800';
      default: return 'bg-slate-50 text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-slate-300';
    }
  };

  return (
    <div 
      id={`game-card-${game.id}`}
      className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-xs transition-all hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-900 dark:hover:shadow-2xl/20"
    >
      {/* Favorite Button Overlay */}
      <button
        id={`fav-btn-${game.id}`}
        onClick={(e) => onToggleFavorite(game.id, e)}
        className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur-xs transition-transform hover:scale-110 active:scale-95 dark:bg-slate-800/90 text-slate-500 hover:text-red-500"
      >
        <Heart className={`h-5 w-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-slate-400'}`} />
      </button>

      {/* Hero Image Container */}
      <div className="relative aspect-video overflow-hidden bg-slate-100">
        <img
          src={game.image}
          alt={game.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Rating and Genre badging */}
        <div className="absolute bottom-2 left-2 flex flex-wrap gap-1.5">
          <span className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${getAgeColor(game.ageRating)}`}>
            Ages {game.ageRating}
          </span>
          <span className="rounded-full bg-white/95 text-slate-800 px-2.5 py-1 text-[10px] font-extrabold shadow-sm dark:bg-slate-800/95 dark:text-slate-200 border border-slate-100 dark:border-slate-700">
            {game.genre}
          </span>
        </div>
      </div>

      {/* Contents */}
      <div className="flex flex-1 flex-col p-5">
        
        {/* Title and Rating Line */}
        <div className="flex items-start justify-between gap-1 mb-1">
          <h3 className="line-clamp-1 text-base font-bold text-slate-900 group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-blue-400">
            {game.title}
          </h3>
          <div className="flex items-center gap-0.5 shrink-0 rounded-md bg-amber-50 px-1.5 py-0.5 text-xs font-bold text-amber-700 dark:bg-amber-950/20 dark:text-amber-300">
            <Star className="h-3 w-3 fill-current text-amber-500" />
            <span>{game.rating}</span>
          </div>
        </div>

        {/* Short Description */}
        <p className="line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400 mb-3.5">
          {game.description}
        </p>

        {/* Skills learned section */}
        <div className="mb-4">
          <span className="block text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-1.5">
            Key Gains & Skills
          </span>
          <div className="flex flex-wrap gap-1">
            {game.skillsLearned.slice(0, 2).map((skill, index) => (
              <span key={index} className="inline-flex items-center gap-1 rounded-full bg-blue-50/70 px-2.5 py-0.5 text-[10px] font-semibold text-blue-700 dark:bg-blue-950/20 dark:text-blue-300 border border-blue-100/50 dark:border-blue-950">
                <CheckCircle2 className="h-2.5 w-2.5 shrink-0 text-blue-500" />
                <span className="truncate max-w-[120px]">{skill}</span>
              </span>
            ))}
            {game.skillsLearned.length > 2 && (
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                +{game.skillsLearned.length - 2} more
              </span>
            )}
          </div>
        </div>

        {/* Platform Icons and Safety Warning brief */}
        <div className="mt-auto space-y-2 border-t border-slate-50 pt-3 dark:border-slate-800/50">
          
          {/* Platforms supported snippet */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-semibold text-slate-400 uppercase">Platforms:</span>
            <div className="flex gap-1 overflow-x-auto select-none">
              {game.platform.map((p, i) => (
                <span key={i} className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300 uppercase">
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Safety alert message */}
          <div className="flex items-start gap-1 text-[10px] leading-snug bg-slate-50/50 p-1.5 rounded-lg border border-slate-100/50 dark:bg-slate-800/20 dark:border-slate-800/20">
            <ShieldAlert className="h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
            <span className="line-clamp-1 text-slate-500 dark:text-slate-400">
              {game.safetyInfo}
            </span>
          </div>

          {/* Actions Column */}
          <div className="flex items-center gap-2 pt-1.5">
            <button
              id={`details-btn-${game.id}`}
              onClick={() => onViewDetails(game.id)}
              className="flex-1 flex items-center justify-center gap-1 rounded-xl bg-blue-600 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-blue-700 hover:shadow-md transition-colors cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Details</span>
            </button>
            
            {onAddToCompare && (
              <button
                id={`compare-btn-${game.id}`}
                onClick={(e) => onAddToCompare(game, e)}
                className={`flex h-9 items-center justify-center rounded-xl px-2.5 text-[10px] font-bold border transition-colors cursor-pointer ${
                  isComparing
                    ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-300'
                    : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
                title="Add to Game Comparison"
              >
                {isComparing ? 'Comparing' : 'Compare'}
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
