import React, { useState, useMemo } from 'react';
import { Game, GameReview } from '../types';
import { SAMPLE_GAMES } from '../data';
import { Star, ShieldAlert, BadgeInfo, CheckCircle, Brain, ArrowLeft, Send, Users, Shield, PlusCircle } from 'lucide-react';

interface GameDetailsProps {
  gameId: string;
  onBack: () => void;
  onNavigateToGame: (gameId: string) => void;
}

export default function GameDetails({ gameId, onBack, onNavigateToGame }: GameDetailsProps) {
  
  // Find current game
  const initialGame = useMemo(() => SAMPLE_GAMES.find(g => g.id === gameId), [gameId]);
  
  if (!initialGame) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-slate-500">Game details not found.</p>
        <button onClick={onBack} className="mt-4 rounded-xl bg-blue-600 text-white font-bold py-2.5 px-5 shadow-md hover:bg-blue-700 transition-colors cursor-pointer">
          Go back to catalogue
        </button>
      </div>
    );
  }

  // Local reviews storage specific to this gameId to support reviews creation dynamically
  const [reviews, setReviews] = useState<GameReview[]>(() => {
    const saved = localStorage.getItem(`reviews_${gameId}`);
    if (saved) return JSON.parse(saved);
    return initialGame.reviews;
  });

  // State updates
  React.useEffect(() => {
    localStorage.setItem(`reviews_${gameId}`, JSON.stringify(reviews));
  }, [reviews, gameId]);

  // Review form states
  const [newAuthor, setNewAuthor] = useState('');
  const [newRole, setNewRole] = useState<'parent' | 'child' | 'expert'>('parent');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [submittedReview, setSubmittedReview] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newComment.trim()) return;

    const addedReview: GameReview = {
      id: `user-rev-${Date.now()}`,
      author: newAuthor.trim(),
      role: newRole,
      rating: Number(newRating),
      date: new Date().toISOString().split('T')[0],
      comment: newComment.trim()
    };

    setReviews([addedReview, ...reviews]);
    setNewAuthor('');
    setNewComment('');
    setSubmittedReview(true);
  };

  // Find similar games (e.g., share the same general genre or educational categories)
  const similarGames = useMemo(() => {
    return SAMPLE_GAMES.filter(g => g.id !== gameId && (g.genre === initialGame.genre || g.educationalCategory === initialGame.educationalCategory)).slice(0, 3);
  }, [gameId, initialGame]);

  // Compute live star rating aggregate
  const liveAverageRating = useMemo(() => {
    if (reviews.length === 0) return initialGame.rating;
    const total = reviews.reduce((sum, r) => sum + r.rating, 0);
    return Number((total / reviews.length).toFixed(1));
  }, [reviews, initialGame.rating]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 animate-fade-in" id="game-details-container">
      
      {/* Back button */}
      <button
        id="details-back-btn"
        onClick={onBack}
        className="group mb-6 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4 transform group-hover:-translate-x-0.5 transition-transform" />
        <span>Back to Directory</span>
      </button>

      {/* Main Grid: Info card display header */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 mb-8">
        
        {/* Left Column Span 7: Covers and slides */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-video overflow-hidden rounded-3xl bg-slate-100 shadow-md">
            <img
              src={initialGame.image}
              alt={initialGame.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Screenshot carousel thumbnails */}
          <div>
            <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Game Scene Previews</span>
            <div className="grid grid-cols-2 gap-3">
              {initialGame.screenshots.map((src, i) => (
                <div key={i} className="aspect-video overflow-hidden rounded-2xl bg-slate-150 border border-slate-150 shadow-xs">
                  <img
                    src={src}
                    alt={`${initialGame.title} screenshot ${i+1}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover hover:scale-103 transition-transform"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column Span 5: Primary specifications badges */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          
          <div>
            {/* Subject Genre and Star row */}
            <div className="flex items-center justify-between mb-3.5 flex-wrap gap-2">
              <span className="rounded-full bg-blue-50 px-3.5 py-1 text-xs font-black text-blue-700 border border-blue-150 dark:bg-blue-950/20 dark:text-blue-300 uppercase tracking-widest">
                {initialGame.genre}
              </span>
              <div className="flex items-center gap-1 text-amber-500 font-extrabold text-sm bg-amber-50 dark:bg-amber-950/20 px-2.5 py-1 rounded-lg">
                <Star className="h-4 w-4 fill-current" />
                <span>{liveAverageRating} ({reviews.length} reviews)</span>
              </div>
            </div>

            {/* Core titles and Taglines */}
            <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight sm:text-3xl leading-snug">
              {initialGame.title}
            </h1>
            <p className="text-xs text-blue-600 dark:text-blue-400 font-bold mt-1.5 mb-4 uppercase tracking-wide">
              {initialGame.tagline}
            </p>

            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6 font-medium">
              {initialGame.longDescription}
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-slate-50/50 p-3 rounded-2xl border border-slate-100 dark:bg-slate-950/20 dark:border-slate-800">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Age Group Vetted</span>
                <span className="block text-sm font-black text-blue-600 mt-0.5">Under {initialGame.ageRating} Years</span>
              </div>
              <div className="bg-slate-50/50 p-3 rounded-2xl border border-slate-100 dark:bg-slate-950/20 dark:border-slate-800">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Edu Category</span>
                <span className="block text-sm font-black text-teal-600 mt-0.5">{initialGame.educationalCategory || 'Multi-discipline'}</span>
              </div>
              <div className="bg-slate-50/50 p-3 rounded-2xl border border-slate-100 dark:bg-slate-950/20 dark:border-slate-800">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Syllabus Value</span>
                <span className="block text-sm font-black text-emerald-600 mt-0.5">{initialGame.educationalValue} Syllabus Gains</span>
              </div>
              <div className="bg-slate-50/50 p-3 rounded-2xl border border-slate-100 dark:bg-slate-950/20 dark:border-slate-800">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Game Difficulty</span>
                <span className="block text-sm font-black text-indigo-600 mt-0.5">{initialGame.difficulty}</span>
              </div>
            </div>
          </div>

          {/* Platfoms list footer row */}
          <div className="border-t border-slate-50 pt-4 dark:border-slate-800/85">
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Supported Devices:</span>
            <div className="flex flex-wrap gap-1.5">
              {initialGame.platform.map((p, idx) => (
                <span key={idx} className="rounded-md bg-slate-100 px-3 py-1 text-xs font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-300">
                  {p}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Grid view 2: Pedagogist insights & ProCons */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 mb-8 items-start">
        
        {/* Left column Span 8: Curriculums and Parent advisory files */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Section: Academic Milestone Lessons */}
          <div className="rounded-2xl border border-teal-100 bg-teal-50/20 p-6 dark:border-slate-800 dark:bg-slate-950/20">
            <h3 className="text-sm font-black uppercase text-teal-800 tracking-wider mb-3.5 flex items-center gap-1.5 dark:text-teal-400">
              <Brain className="h-5 w-5 text-teal-600" /> Syllabus Lessons & Cognitive Benefits
            </h3>
            <ul className="space-y-3 font-medium text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
              {initialGame.learningBenefits.map((benefit, i) => (
                <li key={i} className="flex gap-2 items-start bg-white/80 dark:bg-slate-900/80 p-3 rounded-xl border border-teal-100/30">
                  <CheckCircle className="h-5 w-5 text-teal-600 shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section: Pedagogist warnings and settings advisor */}
          <div className="rounded-2xl border border-blue-100 bg-blue-50/20 p-6 dark:border-slate-800 dark:bg-slate-950/20 text-slate-600 dark:text-slate-300">
            <h3 className="text-sm font-black uppercase text-blue-800 tracking-wider mb-3.5 flex items-center gap-1.5 dark:text-blue-400">
              <Shield className="h-5 w-5 text-blue-600" /> Pedagogist Advisory Warnings & Settings
            </h3>
            <div className="space-y-3 text-xs leading-relaxed md:text-sm font-medium">
              <div className="p-3 bg-white/80 dark:bg-slate-900/80 rounded-xl border border-blue-100/30 flex gap-2">
                <BadgeInfo className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-slate-800 dark:text-slate-200">Safety Guardrails</h4>
                  <p className="mt-0.5">{initialGame.safetyInfo}</p>
                </div>
              </div>

              <div className="p-3 bg-white/80 dark:bg-slate-900/80 rounded-xl border border-blue-100/30 flex gap-2">
                <Users className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-slate-800 dark:text-slate-200">Parent Setup Tip</h4>
                  <p className="mt-0.5">{initialGame.parentNotes}</p>
                </div>
              </div>
            </div>
          </div>

          {/* REVIEWS SEGMENT */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 mb-6 uppercase tracking-wider">
              Verified Playtester & Expert Reviews ({reviews.length})
            </h3>

            {/* Submit a raw user review form */}
            {submittedReview ? (
              <div className="rounded-xl bg-blue-50 p-4 border border-blue-100 text-center dark:bg-blue-950/20 shrink-0 mb-6 font-semibold">
                <CheckCircle className="h-8 w-8 text-blue-500 mx-auto mb-1" />
                <h4 className="font-extrabold text-blue-900 dark:text-blue-300 text-xs">Review Posted!</h4>
                <p className="text-[10px] text-blue-600 mt-0.5">Thank you, your review has been added to our local playtester registers.</p>
                <button onClick={() => setSubmittedReview(false)} className="mt-2 text-[10px] font-bold text-blue-500 underline cursor-pointer">Write another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="mb-8 rounded-2xl bg-slate-50/50 border border-slate-150 p-4 dark:bg-slate-950/20 dark:border-slate-800 animate-fade-in">
                <h4 className="text-xs font-black uppercase text-slate-700 dark:text-slate-300 tracking-wider mb-4 flex items-center gap-1">
                  <PlusCircle className="h-4 w-4 text-blue-500" /> Submit Vetted Review
                </h4>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Author Name / Nick</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dad_Jennings"
                      value={newAuthor}
                      onChange={(e) => setNewAuthor(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs focus:border-orange-400 focus:outline-hidden dark:border-slate-800 dark:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Role / Account Type</label>
                    <select
                      value={newRole}
                      onChange={(e) => setNewRole(e.target.value as any)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-2 py-1.5 text-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                    >
                      <option value="parent">Parent</option>
                      <option value="child">Child / Player</option>
                      <option value="expert">Expert Pedagogy Specialist</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Review Rating</label>
                    <select
                      value={newRating}
                      onChange={(e) => setNewRating(Number(e.target.value))}
                      className="w-full rounded-xl border border-slate-200 bg-white px-2 py-1.5 text-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                    >
                      <option value="5">⭐⭐⭐⭐⭐ Excellent (5 Stars)</option>
                      <option value="4">⭐⭐⭐⭐ Great (4 Stars)</option>
                      <option value="3">⭐⭐⭐ Balanced (3 Stars)</option>
                      <option value="2">⭐⭐ Underperforming (2 Stars)</option>
                      <option value="1">⭐ Unvetted (1 Star)</option>
                    </select>
                  </div>
                </div>

                <div className="mt-3">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Detail review feedback</label>
                  <textarea
                    required
                    placeholder="Provide specific notes on child engagement, settings adjustments, cognitive levels required..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    rows={3}
                    className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs focus:border-blue-400 focus:outline-hidden dark:border-slate-800 dark:bg-slate-900"
                  />
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    type="submit"
                    className="rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-2 text-xs font-bold text-white shadow-md flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Send className="h-3 w-3" />
                    <span>Send review</span>
                  </button>
                </div>
              </form>
            )}

            {/* List of reviews */}
            <div className="space-y-4">
              {reviews.map((rev, idx) => (
                <div key={rev.id || idx} className="rounded-xl bg-slate-50/50 border border-slate-100 p-4 dark:bg-slate-950/20 dark:border-slate-850">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="font-extrabold text-slate-800 dark:text-slate-100 text-xs sm:text-sm">{rev.author}</div>
                      <span className="rounded-full bg-slate-100 text-slate-500 px-2 py-0.5 text-[9px] font-bold uppercase dark:bg-slate-800 dark:text-slate-400">
                        {rev.role}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium">{rev.date}</span>
                  </div>

                  <div className="flex items-center text-amber-500 mb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-3 w-3 ${i < rev.rating ? 'fill-current' : 'opacity-20'}`} />
                    ))}
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>

        {/* Right column Span 4: Pros / Cons card lists */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-4">Pros & Cons</h3>
            
            <div className="space-y-4">
              <div>
                <span className="block text-[10px] font-extrabold text-emerald-600 uppercase tracking-widest mb-2">What we love</span>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                  {initialGame.pros.map((pro, index) => (
                    <li key={index} className="flex gap-1.5 items-start">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-50 pt-4 dark:border-slate-850">
                <span className="block text-[10px] font-extrabold text-rose-600 uppercase tracking-widest mb-2">Keep in mind</span>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                  {initialGame.cons.map((con, index) => (
                    <li key={index} className="flex gap-1.5 items-start">
                      <span className="text-rose-500 font-bold">⚠</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Section: Skills acquired briefs */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-4">Target Brain Synapses</h3>
            <div className="flex flex-col gap-2">
              {initialGame.skillsLearned.map((skill, index) => (
                <div key={index} className="flex items-center gap-2 rounded-xl bg-blue-50/50 p-2.5 text-xs font-bold text-blue-800 border-2 border-blue-50 w-full dark:bg-blue-950/10 dark:text-blue-300 dark:border-blue-900/30">
                  <CheckCircle className="h-4 w-4 text-blue-500 shrink-0" />
                  <span className="truncate">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Slide 3: Bottom Similar games recommendations */}
      {similarGames.length > 0 && (
        <div className="mt-12 border-t border-slate-100 pt-8 dark:border-slate-800">
          <h3 className="text-lg font-black text-slate-800 dark:text-slate-100 mb-6 uppercase tracking-wider">
            Similar Certified Educational Games
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {similarGames.map(game => (
              <div
                key={game.id}
                id={`similar-card-${game.id}`}
                className="group flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-slate-150/80 bg-white p-5 shadow-sm hover:border-blue-200 transition-all dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-900/40"
              >
                <div>
                  <div className="aspect-video overflow-hidden rounded-xl mb-3">
                    <img
                      src={game.image}
                      alt={game.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform group-hover:scale-103"
                    />
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-slate-100 line-clamp-1 group-hover:text-blue-600 transition-colors">{game.title}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{game.description}</p>
                </div>
                <button
                  id={`navigate-similar-${game.id}`}
                  onClick={() => onNavigateToGame(game.id)}
                  className="mt-4 text-xs font-black text-blue-500 hover:text-blue-650 group-hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Inspect details →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
