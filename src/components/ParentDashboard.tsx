import React, { useState, useEffect } from 'react';
import { Game, ChildProfile } from '../types';
import { SAMPLE_GAMES } from '../data';
import { PlusCircle, Trash2, User, Trophy, BookOpen, Layers, Lightbulb, Check, Cross } from 'lucide-react';

interface ParentDashboardProps {
  favorites: string[];
  onRemoveFavorite: (gameId: string) => void;
  onViewDetails: (gameId: string) => void;
  setView: (view: string) => void;
}

export default function ParentDashboard({
  favorites,
  onRemoveFavorite,
  onViewDetails,
  setView
}: ParentDashboardProps) {
  
  // Custom states for children profiles
  const [profiles, setProfiles] = useState<ChildProfile[]>(() => {
    const saved = localStorage.getItem('kg_child_profiles');
    if (saved) return JSON.parse(saved);
    return [
      {
        name: 'Leo',
        age: 7,
        interests: ['Building', 'Animals', 'Puzzles'],
        platforms: ['Nintendo Switch', 'Mobile'],
        goals: ['Problem-solving', 'Creative Building']
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('kg_child_profiles', JSON.stringify(profiles));
  }, [profiles]);

  // Form states for creating a new child profile
  const [isAddingMode, setIsAddingMode] = useState(false);
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState(6);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  // List arrays for selection
  const interestOptions = ['Building', 'Animals', 'Sci-Fi', 'Racing', 'Space', 'Dinos'];
  const platformOptions = ['PC', 'Nintendo Switch', 'Xbox', 'PlayStation', 'Mobile'];
  const goalOptions = ['Coding', 'Math', 'Reading', 'Science', 'Problem-solving', 'Creative Building'];

  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev => 
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const togglePlatform = (plat: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(plat) ? prev.filter(p => p !== plat) : [...prev, plat]
    );
  };

  const toggleGoal = (goal: string) => {
    setSelectedGoals(prev => 
      prev.includes(goal) ? prev.filter(g => g !== goal) : [...prev, goal]
    );
  };

  const handleCreateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const newProfile: ChildProfile = {
      name: newName,
      age: Number(newAge),
      interests: selectedInterests,
      platforms: selectedPlatforms,
      goals: selectedGoals
    };

    setProfiles([...profiles, newProfile]);
    // Reset form
    setNewName('');
    setIsAddingMode(false);
    setSelectedInterests([]);
    setSelectedPlatforms([]);
    setSelectedGoals([]);
  };

  const handleDeleteProfile = (index: number) => {
    setProfiles(profiles.filter((_, idx) => idx !== index));
  };

  // Get games that are in favorites
  const favoriteGames = SAMPLE_GAMES.filter(g => favorites.includes(g.id));

  // Determine personalized suggestions based on child profiles
  const getPersonalizedSuggestions = (profile: ChildProfile) => {
    return SAMPLE_GAMES.filter(game => {
      // Age matching (e.g. game rating corresponds to child's age group)
      const age = profile.age;
      let isAgeMatch = false;
      if (age >= 13) isAgeMatch = game.ageRating === '13+';
      else if (age >= 9) isAgeMatch = game.ageRating === '9-12' || game.ageRating === '6-8';
      else if (age >= 6) isAgeMatch = game.ageRating === '6-8' || game.ageRating === '3-5';
      else isAgeMatch = game.ageRating === '3-5';

      // Goal matching
      const matchesGoal = profile.goals.some(g => 
        game.skillsLearned.some(s => s.toLowerCase().includes(g.toLowerCase())) ||
        (game.educationalCategory && game.educationalCategory.toLowerCase() === g.toLowerCase())
      );

      // Platform matching
      const matchesPlatform = profile.platforms.some(plat => game.platform.includes(plat as any));

      return isAgeMatch && (matchesGoal || matchesPlatform);
    }).slice(0, 3);
  };

  // Calculate learning focus achievements based on favorited games
  const allSkillsFavorited = Array.from(new Set(favoriteGames.flatMap(g => g.skillsLearned)));
  const allEducationalCategories = Array.from(new Set(favoriteGames.map(g => g.educationalCategory).filter(Boolean)));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6" id="parent-dashboard-container">
      
      {/* Introduction Banner */}
      <div className="mb-8 rounded-3xl bg-teal-500 p-6 text-white shadow-xl shadow-teal-100 dark:shadow-none sm:p-8 animate-fade-in">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-600 px-3 py-1 text-xs font-bold uppercase tracking-wider mb-3">
            <User className="h-3.5 w-3.5" /> Parent Zone Dashboard
          </div>
          <h1 className="text-2xl font-black tracking-tight sm:text-4xl text-white">
            Cultivate Safe, Healthy Gaming Habits
          </h1>
          <p className="mt-2 text-sm text-teal-50 leading-relaxed sm:text-base">
            Create custom learning profiles for each of your children, track the skills they acquire in real game campaigns, and explore AI recommendations perfectly in sync with their school syllabus!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        
        {/* Left Span 8: Profiles and personalized recommendations */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Section: Child Profiles */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">Child Profiles</h2>
                <p className="text-xs text-slate-400">Add profiles to match game filters dynamically to actual cognitive milestones.</p>
              </div>
              {!isAddingMode && (
                <button
                  id="add-profile-toggle"
                  onClick={() => setIsAddingMode(true)}
                  className="flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-bold text-white shadow-md hover:bg-teal-700 cursor-pointer"
                >
                  <PlusCircle className="h-4 w-4" />
                  <span>Add Profile</span>
                </button>
              )}
            </div>

            {/* Profile Adding Form */}
            {isAddingMode && (
              <form onSubmit={handleCreateProfile} className="mb-8 rounded-2xl border border-teal-100 bg-teal-50/20 p-5 dark:border-slate-800 dark:bg-slate-950/20 animate-fade-in">
                <h3 className="text-sm font-bold text-teal-800 dark:text-teal-400 uppercase tracking-wider mb-4">Create Child Profile</h3>
                
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Child's First Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Leo"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      className="w-full rounded-xl border border-teal-200 bg-white px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-hidden dark:border-slate-800 dark:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Age (Years)</label>
                    <input
                      type="number"
                      min="3"
                      max="18"
                      required
                      value={newAge}
                      onChange={(e) => setNewAge(Number(e.target.value))}
                      className="w-full rounded-xl border border-teal-200 bg-white px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-hidden dark:border-slate-800 dark:bg-slate-900"
                    />
                  </div>
                </div>

                {/* Select Interests */}
                <div className="mt-4">
                  <span className="block text-xs font-bold text-slate-500 uppercase mb-2">Interests</span>
                  <div className="flex flex-wrap gap-1.5">
                    {interestOptions.map((interest) => (
                      <button
                        type="button"
                        key={interest}
                        onClick={() => toggleInterest(interest)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold border transition-all ${
                          selectedInterests.includes(interest)
                            ? 'bg-teal-500 text-white border-teal-500'
                            : 'bg-white text-slate-600 border-slate-200 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {interest}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Select Platforms */}
                <div className="mt-4">
                  <span className="block text-xs font-bold text-slate-500 uppercase mb-2">Active Devices</span>
                  <div className="flex flex-wrap gap-1.5">
                    {platformOptions.map((plat) => (
                      <button
                        type="button"
                        key={plat}
                        onClick={() => togglePlatform(plat)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold border transition-all ${
                          selectedPlatforms.includes(plat)
                            ? 'bg-teal-500 text-white border-teal-500'
                            : 'bg-white text-slate-600 border-slate-200 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {plat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Select Goals */}
                <div className="mt-4">
                  <span className="block text-xs font-bold text-slate-500 uppercase mb-2">Key Learning Intentions</span>
                  <div className="flex flex-wrap gap-1.5">
                    {goalOptions.map((goal) => (
                      <button
                        type="button"
                        key={goal}
                        onClick={() => toggleGoal(goal)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold border transition-all ${
                          selectedGoals.includes(goal)
                            ? 'bg-teal-500 text-white border-teal-500'
                            : 'bg-white text-slate-600 border-slate-200 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {goal}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAddingMode(false)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-extrabold text-slate-500 dark:border-slate-800 dark:bg-slate-900"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-teal-600 px-5 py-2 text-xs font-black text-white hover:bg-teal-700"
                  >
                    Save child
                  </button>
                </div>
              </form>
            )}

            {/* Profiles Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {profiles.length === 0 ? (
                <div className="col-span-full border border-dashed border-slate-200 rounded-2xl p-6 text-center text-slate-400 dark:border-slate-800">
                  <User className="h-8 w-8 mx-auto text-slate-300 mb-2" />
                  <p className="text-sm font-semibold">No family accounts created yet.</p>
                  <p className="text-xs mt-1">Add a profile to see personalized game ideas!</p>
                </div>
              ) : (
                profiles.map((profile, idx) => (
                  <div key={idx} className="relative rounded-2xl border border-slate-100 bg-slate-50/50 p-5 dark:border-slate-800 dark:bg-slate-950/20">
                    <button
                      onClick={() => handleDeleteProfile(idx)}
                      className="absolute top-2 right-2 text-slate-400 hover:text-red-500 transition-colors"
                      title="Delete profile"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>

                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-100 text-teal-800 font-extrabold dark:bg-teal-900/30 dark:text-teal-400">
                        {profile.name[0]}
                      </div>
                      <div>
                        <h4 className="font-extrabold text-slate-900 dark:text-slate-100">{profile.name}</h4>
                        <span className="text-xs text-slate-400">{profile.age} Years Old</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase mr-1 mt-0.5">Devices:</span>
                        {profile.platforms.map((p, i) => (
                          <span key={i} className="rounded-sm bg-teal-100/50 px-1.5 py-0.5 text-[9px] font-bold text-teal-800 dark:bg-teal-950/30 dark:text-teal-300">
                            {p}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase mr-1 mt-0.5">Syllabus:</span>
                        {profile.goals.map((g, i) => (
                          <span key={i} className="rounded-sm bg-blue-100/50 px-1.5 py-0.5 text-[9px] font-bold text-blue-800 dark:bg-blue-950/30 dark:text-blue-300">
                            {g}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Personalized Suggestions based on Profiles */}
          {profiles.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-xl font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                <Trophy className="h-5 w-5 text-amber-500 animate-bounce" /> Recommended Suggestions for Your Children
              </h2>

              <div className="space-y-6">
                {profiles.map((profile, pIdx) => {
                  const suggested = getPersonalizedSuggestions(profile);
                  return (
                    <div key={pIdx} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                      <h3 className="text-sm font-extrabold text-teal-800 dark:text-teal-400 uppercase tracking-widest border-b border-dashed border-slate-100 dark:border-slate-800 pb-2 mb-4">
                        Curriculum Suggestions for {profile.name}
                      </h3>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        {suggested.map(game => (
                          <div
                            key={game.id}
                            className="group flex flex-col justify-between rounded-xl bg-slate-50/50 p-4 border border-slate-100/30 hover:border-teal-200 hover:shadow-sm dark:bg-slate-950/20 dark:hover:border-teal-900"
                          >
                            <div>
                              <div className="aspect-video overflow-hidden rounded-lg mb-2">
                                <img
                                  src={game.image}
                                  alt={game.title}
                                  referrerPolicy="no-referrer"
                                  className="h-full w-full object-cover group-hover:scale-103 transition-transform"
                                />
                              </div>
                              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100 line-clamp-1 mb-1">
                                {game.title}
                              </h4>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                                {game.description}
                              </p>
                            </div>
                            <button
                              id={`personal-details-${game.id}`}
                              onClick={() => onViewDetails(game.id)}
                              className="mt-3 text-[11px] font-black text-teal-600 hover:text-teal-800 dark:text-teal-400 flex items-center gap-1 cursor-pointer"
                            >
                              Explore Lesson Benefits →
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>

        {/* Right Span 4: Favorites lists & Cognitive skills tracking */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Section: Favorites list */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-extrabold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-1.5">
              Family Game Library ({favoriteGames.length})
            </h2>

            {favoriteGames.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <p className="text-xs">No favorites added yet.</p>
                <button
                  onClick={() => setView('browse')}
                  className="mt-3 text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline dark:text-blue-400 cursor-pointer"
                >
                  Browse games to start listing →
                </button>
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                {favoriteGames.map(game => (
                  <div key={game.id} className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-950/20">
                    <img
                      src={game.image}
                      alt={game.title}
                      referrerPolicy="no-referrer"
                      className="h-12 w-16 rounded-md object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="truncate font-extrabold text-xs text-slate-900 dark:text-slate-100">{game.title}</h4>
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest">{game.genre}</p>
                    </div>
                    <div className="flex flex-col gap-1 items-end">
                      <button
                        id={`dash-view-${game.id}`}
                        onClick={() => onViewDetails(game.id)}
                        className="text-[10px] font-bold text-teal-600 hover:underline cursor-pointer"
                      >
                        Info
                      </button>
                      <button
                        id={`dash-del-${game.id}`}
                        onClick={() => onRemoveFavorite(game.id)}
                        className="text-[10px] font-bold text-red-400 hover:text-red-500 cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section: Cognitive Achievements based on Favorites */}
          <div className="rounded-2xl border border-slate-100 bg-teal-950 p-6 text-white shadow-xs">
            <h2 className="text-sm font-black uppercase tracking-widest text-teal-400 mb-4 flex items-center gap-1.5">
              <Lightbulb className="h-4.5 w-4.5 text-amber-400 fill-current" /> Mind Gymnasium Tracker
            </h2>
            <p className="text-xs text-teal-200 leading-relaxed mb-4">
              Here are the real cognitive milestones and educational syllabus skills your children accumulate playing games in your active library:
            </p>

            {favoriteGames.length === 0 ? (
              <div className="text-xs text-teal-400 italic">
                Add educational titles to your library to track brain-synapse benchmarks.
              </div>
            ) : (
              <div className="space-y-4">
                {/* Educational Fields List */}
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-teal-300 mb-2">Unlocked Syllabus Fields</span>
                  <div className="flex flex-wrap gap-1.5">
                    {allEducationalCategories.map((category, i) => (
                      <span key={i} className="inline-flex items-center gap-1 rounded-sm bg-teal-800 px-2.5 py-1 text-xs font-bold text-emerald-200 uppercase">
                        ✓ {category}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Sub-skills list */}
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-teal-300 mb-2">Targeted Brain Synapses</span>
                  <div className="space-y-1.5">
                    {allSkillsFavorited.map((skill, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-xs text-teal-100">
                        <div className="h-1 w-1 rounded-full bg-teal-400"></div>
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
