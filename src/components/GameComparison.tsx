import React from 'react';
import { Game } from '../types';
import { Layers, Trash2, X, Star, Shield, Award } from 'lucide-react';

interface GameComparisonProps {
  compareList: Game[];
  onRemoveFromCompare: (gameId: string) => void;
  onViewDetails: (gameId: string) => void;
  onClearCompare: () => void;
}

export default function GameComparison({
  compareList,
  onRemoveFromCompare,
  onViewDetails,
  onClearCompare
}: GameComparisonProps) {

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 animate-fade-in" id="comparison-container">
      
      {/* Header Info */}
      <div className="flex items-center justify-between border-b border-orange-100 pb-4 mb-8 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
            <Layers className="h-6 w-6 text-orange-500" /> Dynamic Game Comparison
          </h1>
          <p className="text-xs text-slate-400">Compare educational metrics, age ratings, and parental safety logs side-by-side.</p>
        </div>
        {compareList.length > 0 && (
          <button
            id="clear-compare-btn"
            onClick={onClearCompare}
            className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:bg-rose-950/20 dark:border-rose-900 dark:text-rose-300 cursor-pointer"
          >
            Clear All
          </button>
        )}
      </div>

      {compareList.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-slate-200 bg-slate-50/50 rounded-2xl text-center dark:border-slate-800 dark:bg-slate-950/20 py-24">
          <Layers className="h-12 w-12 text-slate-300 mb-3" />
          <h3 className="font-extrabold text-sm text-slate-700 dark:text-slate-300">Comparison Queue is Empty</h3>
          <p className="text-xs text-slate-400 max-w-sm mt-1 mb-4 leading-relaxed">
            Click the "Compare" button on any game cards while exploring our directory to add them here for head-to-head analysis!
          </p>
        </div>
      ) : compareList.length === 1 ? (
        <div className="flex flex-col items-center justify-center p-12 border border-slate-100 bg-white rounded-2xl text-center dark:border-slate-800 dark:bg-slate-900 py-20">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600 mb-3">
            <Layers className="h-6 w-6" />
          </div>
          <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">Add Another Game to Compare</h3>
          <p className="text-xs text-slate-400 max-w-sm mt-1 leading-relaxed">
            You currently have <strong>"{compareList[0].title}"</strong> in the compare dock. Browse the game library to add a second title for side-by-side comparison!
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
          
          <table className="w-full min-w-[700px] border-collapse text-left text-sm text-slate-600 dark:text-slate-400">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-950/40">
                <th className="p-4 font-bold text-slate-900 dark:text-slate-100 w-1/4">Key Parameters</th>
                {compareList.map(game => (
                  <th key={game.id} className="p-4 w-[250px] relative">
                    <button
                      id={`remove-comp-${game.id}`}
                      onClick={() => onRemoveFromCompare(game.id)}
                      className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-400 hover:bg-red-50 hover:text-red-500 dark:bg-slate-800"
                      title="Remove game"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                    <div className="flex flex-col gap-2 mt-4">
                      <img
                        src={game.image}
                        alt={game.title}
                        referrerPolicy="no-referrer"
                        className="h-28 w-full rounded-xl object-cover"
                      />
                      <div>
                        <h4 className="font-extrabold text-sm text-slate-900 dark:text-slate-100 line-clamp-1">{game.title}</h4>
                        <span className="text-[10px] text-orange-500 font-bold uppercase tracking-widest">{game.genre}</span>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
              
              {/* Row 1: Age Rating */}
              <tr>
                <td className="p-4 font-bold text-slate-800 dark:text-slate-200">Age Suitability</td>
                {compareList.map(game => (
                  <td key={game.id} className="p-4">
                    <span className="rounded-md bg-orange-100 px-2.5 py-1 text-xs font-black text-orange-800 dark:bg-orange-950/20 dark:text-orange-300">
                      Ages {game.ageRating}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Row 2: Star Rating */}
              <tr>
                <td className="p-4 font-bold text-slate-800 dark:text-slate-200">Star Rating</td>
                {compareList.map(game => (
                  <td key={game.id} className="p-4">
                    <div className="flex items-center gap-1 text-amber-500 font-extrabold">
                      <Star className="h-4 w-4 fill-current" />
                      <span>{game.rating} / 5</span>
                    </div>
                  </td>
                ))}
              </tr>

              {/* Row 3: Educational Value */}
              <tr>
                <td className="p-4 font-bold text-slate-800 dark:text-slate-200">Educational Value</td>
                {compareList.map(game => (
                  <td key={game.id} className="p-4">
                    <span className={`rounded-sm px-2 py-0.5 text-xs font-bold ${
                      game.educationalValue === 'High'
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-300'
                        : game.educationalValue === 'Medium'
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-300'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}>
                      {game.educationalValue}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Row 4: Math/Space category */}
              <tr>
                <td className="p-4 font-bold text-slate-800 dark:text-slate-200">Education Field</td>
                {compareList.map(game => (
                  <td key={game.id} className="p-4 text-xs font-semibold uppercase tracking-wider">
                    {game.educationalCategory || 'None / Leisure'}
                  </td>
                ))}
              </tr>

              {/* Row 5: Difficulty */}
              <tr>
                <td className="p-4 font-bold text-slate-800 dark:text-slate-200">Campaign Difficulty</td>
                {compareList.map(game => (
                  <td key={game.id} className="p-4 text-xs font-medium uppercase text-slate-700 dark:text-slate-300">
                    {game.difficulty}
                  </td>
                ))}
              </tr>

              {/* Row 6: Platforms */}
              <tr>
                <td className="p-4 font-bold text-slate-800 dark:text-slate-200">Supported Devices</td>
                {compareList.map(game => (
                  <td key={game.id} className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {game.platform.map((p, idx) => (
                        <span key={idx} className="rounded-sm bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-850 dark:text-slate-400">
                          {p}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Row 7: Skills Acquired */}
              <tr>
                <td className="p-4 font-bold text-slate-800 dark:text-slate-200">Target Cognitive Gains</td>
                {compareList.map(game => (
                  <td key={game.id} className="p-4">
                    <ul className="space-y-1 text-xs">
                      {game.skillsLearned.map((skill, idx) => (
                        <li key={idx} className="flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>

              {/* Row 8: Safety Guidelines */}
              <tr>
                <td className="p-4 font-bold text-slate-800 dark:text-slate-200">Online Safety & Chat</td>
                {compareList.map(game => (
                  <td key={game.id} className="p-4 text-xs text-slate-500 leading-relaxed dark:text-slate-400">
                    <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100 dark:bg-slate-950/20 dark:border-slate-800">
                      {game.safetyInfo}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Row 9: Parent Summary Notes */}
              <tr>
                <td className="p-4 font-bold text-slate-800 dark:text-slate-200">Pedagogist Advisory Notes</td>
                {compareList.map(game => (
                  <td key={game.id} className="p-4 text-xs text-slate-500 leading-relaxed dark:text-slate-400 italic">
                    {game.parentNotes}
                  </td>
                ))}
              </tr>

              {/* Row 10: Action row */}
              <tr className="bg-slate-50/20 dark:bg-slate-950/10">
                <td className="p-4 font-bold text-slate-800 dark:text-slate-200">Actions</td>
                {compareList.map(game => (
                  <td key={game.id} className="p-4">
                    <button
                      id={`compare-view-${game.id}`}
                      onClick={() => onViewDetails(game.id)}
                      className="w-full rounded-xl bg-orange-500 py-2.5 text-center text-xs font-bold text-white shadow-xs hover:bg-orange-600 transition-colors cursor-pointer"
                    >
                      Inspect Full Reviews
                    </button>
                  </td>
                ))}
              </tr>

            </tbody>
          </table>

        </div>
      )}

    </div>
  );
}
