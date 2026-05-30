import React, { useState } from 'react';
import { BookOpen, Clock, ShieldCheck, Heart, ArrowLeft, ArrowRight, Lightbulb } from 'lucide-react';
import { PARENT_GUIDE_ARTICLES } from '../data';
import { ParentGuideArticle } from '../types';

export default function ParentGuide() {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  const activeArticle = PARENT_GUIDE_ARTICLES.find(art => art.id === selectedArticleId);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Clock': return <Clock className="h-5 w-5 text-indigo-500" />;
      case 'Shield': return <ShieldCheck className="h-5 w-5 text-emerald-500" />;
      case 'Lightbulb': return <Lightbulb className="h-5 w-5 text-amber-500" />;
      default: return <BookOpen className="h-5 w-5 text-blue-500" />;
    }
  };

  const getBadgeColor = (category: string) => {
    switch (category) {
      case 'Screen Time': return 'bg-indigo-50 text-indigo-700 border-indigo-100 dark:bg-indigo-950/20 dark:text-indigo-300';
      case 'Safety': return 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-300';
      case 'Benefits': return 'bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-950/20 dark:text-blue-300';
      default: return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6" id="parent-guide-container">
      
      {/* If an article is selected, render details view */}
      {activeArticle ? (
        <div className="max-w-3xl mx-auto animate-fade-in" id={`article-view-${activeArticle.id}`}>
          
          <button
            id="back-article-btn"
            onClick={() => setSelectedArticleId(null)}
            className="group inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-75 * mb-6 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 transform group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to resource center</span>
          </button>

          <article className="rounded-3xl border border-slate-100 bg-white p-6 shadow-md dark:border-slate-800 dark:bg-slate-900 sm:p-10">
            
            <header className="mb-6 border-b border-slate-100 pb-6 dark:border-slate-800/60">
              <div className="flex items-center gap-2.5 mb-3.5">
                <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider ${getBadgeColor(activeArticle.category)}`}>
                  {activeArticle.category}
                </span>
                <span className="text-xs text-slate-400 font-medium">{activeArticle.readTime}</span>
              </div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight sm:text-4xl leading-tight">
                {activeArticle.title}
              </h1>
            </header>

            {/* Content paragraph segments */}
            <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 font-medium">
              {activeArticle.content.map((para, index) => {
                const isBullet = para.startsWith('•') || para.startsWith('*');
                return (
                  <p 
                    key={index} 
                    className={`${isBullet ? 'bg-slate-50 dark:bg-slate-950/20 rounded-xl p-3 border-l-4 border-blue-500 font-bold text-xs' : ''}`}
                  >
                    {para}
                  </p>
                );
              })}
            </div>

            <footer className="mt-10 border-t border-slate-100 pt-6 text-center text-xs text-slate-400 dark:border-slate-800/60">
              <p>Approved and published by KidGameFinder’s Pediatric Advisory Board Panel.</p>
            </footer>

          </article>

        </div>
      ) : (
        /* Blog List View */
        <div className="space-y-12">
          
          {/* resource header intro */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-black uppercase tracking-widest text-blue-600 bg-blue-50 dark:bg-blue-950/30 dark:text-blue-400 px-3 py-1 rounded-full">
              Education Resource Center
            </span>
            <h1 className="text-2xl font-black tracking-tight sm:text-4xl text-slate-800 dark:text-slate-100 mt-3">
              Screen Time, Safety & Strategy Guides
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              Browse detailed, expert articles written by pediatric psychologists, classroom developers, and online gaming moderators to construct healthy tech play habits at home.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PARENT_GUIDE_ARTICLES.map((art) => (
              <div
                key={art.id}
                id={`article-card-${art.id}`}
                className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-slate-150/80 bg-white p-6 shadow-sm hover:border-blue-200 hover:-translate-y-1 hover:shadow-md transition-all dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-950/40"
              >
                
                {/* upper category icons */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800">
                    {getIcon(art.icon)}
                  </div>
                  <span className={`rounded-full border px-2 py-0.5 text-[9px] font-black uppercase tracking-wider ${getBadgeColor(art.category)}`}>
                    {art.category}
                  </span>
                </div>

                {/* Info Text */}
                <div className="flex-1">
                  <h3 className="font-extrabold text-sm text-slate-900 mb-2 group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-blue-400 leading-snug">
                    {art.title}
                  </h3>
                  <p className="line-clamp-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {art.summary}
                  </p>
                </div>

                {/* Footer read actions */}
                <div className="mt-6 flex items-center justify-between border-t border-slate-50 pt-3 dark:border-slate-800/50">
                  <span className="text-[10px] text-slate-400 font-semibold">{art.readTime}</span>
                  <button
                    id={`art-btn-${art.id}`}
                    onClick={() => setSelectedArticleId(art.id)}
                    className="flex items-center gap-1 text-xs font-black text-blue-500 hover:text-blue-600 hover:underline cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3 w-3 transform group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}
