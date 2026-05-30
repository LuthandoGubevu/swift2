import React, { useState } from 'react';
import { Game } from '../types';
import { SAMPLE_GAMES } from '../data';
import { Code, Calculator, BookOpen, Beaker, Brush, Brain, Award } from 'lucide-react';
import GameCard from './GameCard';

interface EducationalSectionProps {
  onViewDetails: (gameId: string) => void;
  favorites: string[];
  onToggleFavorite: (gameId: string, event: React.MouseEvent) => void;
  onAddToCompare: (game: Game, event: React.MouseEvent) => void;
  compareList: Game[];
}

export default function EducationalSection({
  onViewDetails,
  favorites,
  onToggleFavorite,
  onAddToCompare,
  compareList
}: EducationalSectionProps) {

  // Selected educational subject focus state
  const [selectedSubject, setSelectedSubject] = useState<'Coding' | 'Math' | 'Reading' | 'Science' | 'Creative Building' | 'Problem-solving'>('Coding');

  const subjects = [
    { id: 'Coding', label: 'Coding & logic', icon: Code, color: 'text-indigo-600 bg-indigo-50 border-indigo-100', darkColor: 'dark:text-indigo-400 dark:bg-indigo-950/20 dark:border-indigo-900', desc: 'Logic flows, loops, coordinates, and sequence planning.', syllabusGains: ['Algorithmic Logic', 'Debugging persistence', 'Coordinate geometry', 'Variable logic states'] },
    { id: 'Math', label: 'Math & Numbers', icon: Calculator, color: 'text-rose-600 bg-rose-50 border-rose-100', darkColor: 'dark:text-rose-400 dark:bg-rose-950/20 dark:border-rose-900', desc: 'Arithmetic, geometries, fractions, interest, and scales.', syllabusGains: ['Fluid equations', 'Fraction models', 'Interest loans & economy', 'Geometry & measurements'] },
    { id: 'Reading', label: 'Reading & Literacy', icon: BookOpen, color: 'text-teal-600 bg-teal-50 border-teal-100', darkColor: 'dark:text-teal-400 dark:bg-teal-950/20 dark:border-teal-900', desc: 'Alphabet building, conversational speed, and comprehension.', syllabusGains: ['Vocabulary expansion', 'Social-emotional empathy', 'Conversational narratives', 'Phonics & patterns'] },
    { id: 'Science', label: 'Science & Cosmos', icon: Beaker, color: 'text-emerald-600 bg-emerald-50 border-emerald-100', darkColor: 'dark:text-emerald-400 dark:bg-emerald-950/20 dark:border-emerald-900', desc: 'Ecosystems, space travel physics, gravity, and biodiversity.', syllabusGains: ['Biological cataloging', 'Astrophysics basics', 'Environmental activism', 'Newtonian dynamics'] },
    { id: 'Creative Building', label: 'Creative Building', icon: Brush, color: 'text-amber-600 bg-amber-50 border-amber-100', darkColor: 'dark:text-amber-400 dark:bg-amber-950/20 dark:border-amber-900', desc: '3D modeling, spatial blueprints, resource cycles, and planning.', syllabusGains: ['Spatial rotation', 'Blueprint prototyping', 'Resource cycles', 'Aesthetic design patterns'] },
    { id: 'Problem-solving', label: 'Problem Solving', icon: Brain, color: 'text-purple-600 bg-purple-50 border-purple-100', darkColor: 'dark:text-purple-400 dark:bg-purple-950/20 dark:border-purple-900', desc: 'Analytical strategies, split-options, co-op trials, and spatial puzzles.', syllabusGains: ['Split-second logic decisions', 'Diagnostic testing', 'Cooperative strategy sharing', 'Spatial key matching'] }
  ];

  const activeSubjectData = subjects.find(s => s.id === selectedSubject)!;

  // Filter games based on subject
  const filteredGames = SAMPLE_GAMES.filter(game => {
    if (selectedSubject === 'Coding') {
      return game.educationalCategory === 'Coding' || game.id === 'minecraft-edu';
    }
    if (selectedSubject === 'Math') {
      return game.educationalCategory === 'Math' || game.id === 'animal-crossing';
    }
    if (selectedSubject === 'Reading') {
      return game.educationalCategory === 'Reading' || game.id === 'animal-crossing';
    }
    if (selectedSubject === 'Science') {
      return game.educationalCategory === 'Science' || game.id === 'alba-wildlife';
    }
    if (selectedSubject === 'Creative Building') {
      return game.educationalCategory === 'Creative Building' || game.id === 'minecraft-edu' || game.id === 'lego-star-wars';
    }
    if (selectedSubject === 'Problem-solving') {
      // Logic, debugging, physics apps
      return game.id === 'scratch' || game.id === 'kerbal-space' || game.id === 'minecraft-edu' || game.id === 'lego-star-wars';
    }
    return false;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6" id="educational-zone-container">
      
      {/* Subject Tabs Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="text-xs font-black uppercase tracking-widest text-blue-600 bg-blue-50 dark:bg-blue-950/30 dark:text-blue-400 px-3 py-1 rounded-full">
          Syllabus Study Pathfinders
        </span>
        <h1 className="text-2xl font-black sm:text-4xl text-slate-800 dark:text-slate-100 mt-3">
          Interactive Curriculum Fields
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
          Select an academic subject below to inspect approved video games that convert study assignments into epic creative quests!
        </p>
      </div>

      {/* Grid of Subject Buttons */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 mb-8">
        {subjects.map(sub => {
          const Icon = sub.icon;
          const isSelected = selectedSubject === sub.id;
          return (
            <button
              key={sub.id}
              id={`edu-tab-${sub.id}`}
              onClick={() => setSelectedSubject(sub.id as any)}
              className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all text-center cursor-pointer ${
                isSelected
                  ? 'bg-blue-600 border-blue-600 text-white shadow-md dark:shadow-none'
                  : 'bg-white border-slate-100 text-slate-700 hover:border-blue-200 hover:bg-blue-50/20 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300'
              }`}
            >
              <div className={`p-2 rounded-xl mb-2 ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}>
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-xs font-extrabold whitespace-nowrap">{sub.label.split(' & ')[0]}</span>
            </button>
          );
        })}
      </div>

      {/* active subject diagnostic benchmark bar */}
      <div className={`rounded-2xl border p-5 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 transition-colors ${activeSubjectData.color} ${activeSubjectData.darkColor}`}>
        <div className="max-w-2xl text-center md:text-left">
          <h3 className="text-sm font-black uppercase tracking-wider mb-1">
            Focus: {activeSubjectData.label}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {activeSubjectData.desc} Recommended for children seeking to improve spatial layout and logical planning properties in classrooms.
          </p>
        </div>
        
        {/* Unlocked competencies list */}
        <div className="shrink-0">
          <div className="flex flex-wrap justify-center gap-1.5 md:justify-end max-w-sm">
            {activeSubjectData.syllabusGains.map((gain, idx) => (
              <span key={idx} className="rounded-sm bg-white/80 dark:bg-slate-800/80 text-[10px] px-2 py-0.5 font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                ★ {gain}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Game results listed */}
      {filteredGames.length === 0 ? (
        <div className="text-center py-12 text-slate-400">
          <p className="text-xs">No certified games in this segment right now. Check back soon!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGames.map(game => (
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
  );
}
