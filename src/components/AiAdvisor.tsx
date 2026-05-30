import React, { useState } from 'react';
import { Sparkles, Gamepad2, Brain, HelpCircle, Shield, RotateCcw, AlertCircle } from 'lucide-react';

interface RecommendedGame {
  title: string;
  matchReason: string;
  platformSuitability: string;
  learningAction: string;
  safetyTip: string;
}

export default function AiAdvisor() {
  const [name, setName] = useState('');
  const [age, setAge] = useState(8);
  const [customRemarks, setCustomRemarks] = useState('');
  
  // Choice states
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  // Selection Arrays
  const interestsList = ['Animals & Nature', 'Space Exploration', 'Building & Designing', 'Racing & Vehicles', 'Fantasy & Knights', 'Retro Puzzles'];
  const platformsList = ['PC', 'Nintendo Switch', 'Xbox', 'PlayStation', 'Mobile & Tablet'];
  const goalsList = ['Logic & Coding', 'Maths & Fractions', 'Social-Emotional Skills', 'Creative Drawing', 'Physical Motor Skills', 'Reading & Dialogue'];

  // Query state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<RecommendedGame[] | null>(null);
  const [infoNote, setInfoNote] = useState<string | null>(null);

  // Loading text cycler
  const loadingStrings = [
    "Contacting Child Pedagogy experts...",
    "Reviewing modern cooperative game indexes...",
    "Compiling math, science, and spatial benchmarks...",
    "Assembling structural game safety charts...",
    "Generating beautiful customized advice..."
  ];
  const [loadingIndex, setLoadingIndex] = useState(0);

  const toggleInterest = (val: string) => {
    setSelectedInterests(prev => 
      prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val]
    );
  };

  const togglePlatform = (val: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val]
    );
  };

  const toggleGoal = (val: string) => {
    setSelectedGoals(prev => 
      prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val]
    );
  };

  const handleFetchRecommendations = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setRecommendations(null);
    setInfoNote(null);

    // Dynamic loading screen update
    const timer = setInterval(() => {
      setLoadingIndex(prev => (prev + 1) % loadingStrings.length);
    }, 1200);

    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          age,
          interests: selectedInterests,
          platforms: selectedPlatforms,
          goals: selectedGoals,
          customRemarks: customRemarks.trim()
        })
      });

      if (!response.ok) {
        throw new Error('Our AI server is taking a quick nap. Please try again!');
      }

      const data = await response.json();
      if (data.recommendations) {
        setRecommendations(data.recommendations);
        if (data.note) {
          setInfoNote(data.note);
        }
      } else {
        throw new Error('Oops! Result payload does not contain properly formatted recommendations.');
      }
    } catch (err: any) {
      setError(err?.message || 'Server error generating suggestions.');
    } finally {
      clearInterval(timer);
      setLoading(false);
    }
  };

  const handleReset = () => {
    setName('');
    setAge(8);
    setCustomRemarks('');
    setSelectedInterests([]);
    setSelectedPlatforms([]);
    setSelectedGoals([]);
    setRecommendations(null);
    setError(null);
    setInfoNote(null);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6" id="ai-advisor-container">
      
      {/* Introduction */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 dark:bg-purple-950/40 px-3.5 py-1.5 text-xs font-black uppercase text-purple-700 dark:text-purple-300 tracking-wider mb-4 animate-pulse">
          <Sparkles className="h-4 w-4 fill-current" /> AI-Powered Game Advisor
        </div>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl text-slate-800 dark:text-slate-100">
          Find Vetted, Safe Games in Seconds
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Let our certified AI advisor search thousands of family rating guides to locate perfect fits. Specify your child's hardware, interests, and diagnostic target study goals!
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        
        {/* Left Span 5: Diagnostic Form */}
        <div className="lg:col-span-5 rounded-2xl border border-purple-100 bg-white p-6 shadow-md dark:border-slate-800 dark:bg-slate-900">
          
          <div className="flex items-center gap-1.5 border-b border-purple-50 pb-2 mb-4 dark:border-slate-800">
            <Gamepad2 className="h-5 w-5 text-purple-600" />
            <h2 className="text-md font-extrabold text-slate-800 dark:text-slate-100 uppercase tracking-widest">Child Details</h2>
          </div>

          <form onSubmit={handleFetchRecommendations} className="space-y-4">
            
            {/* Row 1: Name and Age */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Kid's First Name</label>
                <input
                  type="text"
                  placeholder="Optional (e.g. Leo)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-purple-400 focus:outline-hidden dark:border-slate-800 dark:bg-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Age (years)</label>
                <input
                  type="number"
                  min="3"
                  max="18"
                  required
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-purple-400 focus:outline-hidden dark:border-slate-800 dark:bg-slate-900"
                />
              </div>
            </div>

            {/* Interest categories */}
            <div>
              <span className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Favorite Interests</span>
              <div className="flex flex-wrap gap-1">
                {interestsList.map(item => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => toggleInterest(item)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold border transition-all ${
                      selectedInterests.includes(item)
                        ? 'bg-purple-600 text-white border-purple-600'
                        : 'bg-white text-slate-600 border-slate-200 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Platform items */}
            <div>
              <span className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Active Hardware Devices</span>
              <div className="flex flex-wrap gap-1">
                {platformsList.map(item => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => togglePlatform(item)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold border transition-all ${
                      selectedPlatforms.includes(item)
                        ? 'bg-purple-600 text-white border-purple-600'
                        : 'bg-white text-slate-600 border-slate-200 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Learning Goals */}
            <div>
              <span className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Target Study Goals</span>
              <div className="flex flex-wrap gap-1">
                {goalsList.map(item => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => toggleGoal(item)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold border transition-all ${
                      selectedGoals.includes(item)
                        ? 'bg-purple-600 text-white border-purple-600'
                        : 'bg-white text-slate-600 border-slate-200 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Remarks */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Custom Request & Notes</label>
              <textarea
                placeholder="e.g. My child gets frustrated easily; please recommend cooperative titles with friendly assistance modes."
                value={customRemarks}
                onChange={(e) => setCustomRemarks(e.target.value)}
                rows={3}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-purple-400 focus:outline-hidden dark:border-slate-800 dark:bg-slate-900"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-purple-600 py-3 text-xs font-black text-white hover:bg-purple-700 shadow-md transition-shadow disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Consulting Advisor...' : 'Fetch AI Recommendations'}
            </button>
          </form>
        </div>

        {/* Right Span 7: Results Board / Advice Canvas */}
        <div className="lg:col-span-7 h-full">
          
          {loading && (
            <div className="flex flex-col items-center justify-center p-12 border border-purple-100 rounded-2xl bg-white h-96 dark:bg-slate-900 dark:border-slate-800 animate-fade-in">
              <div className="relative mb-6">
                <div className="h-16 w-16 animate-spin rounded-full border-4 border-purple-200 border-t-purple-600"></div>
                <Sparkles className="absolute top-5 left-5 h-6 w-6 text-purple-600 animate-pulse" />
              </div>
              <p className="text-base font-extrabold text-slate-700 dark:text-slate-200 animate-pulse text-center">
                {loadingStrings[loadingIndex]}
              </p>
              <p className="text-xs text-slate-400 mt-2 text-center max-w-sm">
                Our pedagogical specialist reads safety guidelines and compiles cognitive math matrices in real-time...
              </p>
            </div>
          )}

          {error && (
            <div className="rounded-2xl border border-red-100 bg-red-50 p-6 dark:bg-red-950/20 dark:border-red-900 animate-fade-in">
              <div className="flex gap-2.5 text-red-800 dark:text-red-300">
                <AlertCircle className="h-5 w-5 shrink-0" />
                <div>
                  <h3 className="font-extrabold">Service Unavailable</h3>
                  <p className="text-xs mt-1 leading-relaxed">{error}</p>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-red-700 hover:underline dark:text-red-400"
              >
                <RotateCcw className="h-3 w-3" /> Reset form and try again
              </button>
            </div>
          )}

          {!loading && !error && !recommendations && (
            <div className="flex flex-col items-center justify-center p-10 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50 h-96 dark:bg-slate-950/20 dark:border-slate-800 text-center animate-fade-in">
              <Brain className="h-12 w-12 text-purple-400 opacity-60 mb-3" />
              <h3 className="font-extrabold text-slate-700 dark:text-slate-300 text-sm">Consultation History Empty</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-xs leading-relaxed">
                Fill in your child's biological and cognitive criteria on the left and submit to let Sparky analyze our database!
              </p>
            </div>
          )}

          {!loading && !error && recommendations && (
            <div className="space-y-6 animate-fade-in">
              
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-1 text-sm bg-purple-50 dark:bg-slate-800 px-3.5 py-1.5 rounded-full">
                  <Sparkles className="h-4 w-4 text-purple-600 fill-current" /> AI Recommendations Ready!
                </h3>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1 rounded-full bg-slate-100 text-slate-600 px-3 py-1 text-xs font-bold hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" /> Reset
                </button>
              </div>

              {/* Note about API key if fallback was returned */}
              {infoNote && (
                <div className="rounded-xl bg-orange-50 p-4 border border-orange-200 text-orange-900 dark:bg-orange-950/10 dark:border-orange-900/50 dark:text-orange-300 text-xs leading-relaxed">
                  <p className="font-bold mb-1">💡 Demo Environment Info</p>
                  <p>{infoNote}</p>
                </div>
              )}

              {/* RECOMMENDATION CARDS */}
              <div className="space-y-5">
                {recommendations.map((rec, i) => (
                  <div
                    key={i}
                    className="group rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-950"
                  >
                    <div className="flex items-center justify-between border-b border-indigo-50/50 pb-2.5 mb-3.5 dark:border-slate-800">
                      <h4 className="font-black text-base text-indigo-900 dark:text-indigo-400 group-hover:text-purple-600">
                        {rec.title}
                      </h4>
                      <span className="rounded-full bg-purple-100 text-purple-800 px-2 py-0.5 text-[9px] font-extrabold uppercase dark:bg-purple-950/50 dark:text-purple-300">
                        Rec #{i+1}
                      </span>
                    </div>

                    <div className="space-y-3 font-medium">
                      
                      {/* Match Analysis */}
                      <div className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        <strong className="text-slate-900 dark:text-slate-100 block text-[10px] font-extrabold uppercase tracking-wide text-indigo-500 mb-0.5">Match Analysis</strong>
                        {rec.matchReason}
                      </div>

                      {/* Suitability */}
                      <div className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        <strong className="text-slate-900 dark:text-slate-100 block text-[10px] font-extrabold uppercase tracking-wide text-indigo-500 mb-0.5">Platform suitability & settings</strong>
                        {rec.platformSuitability}
                      </div>

                      {/* Diagnostic Action */}
                      <div className="rounded-xl bg-emerald-50/50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-emerald-950/10 dark:text-emerald-300 border border-emerald-100/30">
                        <strong className="text-emerald-800 dark:text-emerald-400 block text-[10px] font-black uppercase tracking-wider mb-1 flex items-center gap-1">
                          <Brain className="h-3.5 w-3.5 shrink-0" /> Suggested Study Action Mode
                        </strong>
                        {rec.learningAction}
                      </div>

                      {/* Parental Security Safety Tip */}
                      <div className="rounded-xl bg-rose-50/50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-rose-950/10 dark:text-rose-300 border border-rose-100/30">
                        <strong className="text-rose-800 dark:text-rose-400 block text-[10px] font-black uppercase tracking-wider mb-1 flex items-center gap-1">
                          <Shield className="h-3.5 w-3.5 shrink-0" /> Recommended Safety Configuration
                        </strong>
                        {rec.safetyTip}
                      </div>

                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
