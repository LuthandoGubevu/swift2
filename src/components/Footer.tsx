import React, { useState } from 'react';
import { Gamepad2, Heart, Mail, CheckCircle, ShieldCheck, HelpCircle } from 'lucide-react';

export default function Footer({ setView }: { setView: (view: string) => void }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="border-t-4 border-blue-100 bg-white pt-12 pb-6 text-slate-600 transition-colors dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400" id="app-footer">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-5 flex flex-col items-start gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 text-white shadow-md">
                <Gamepad2 className="h-5 w-5" />
              </div>
              <span className="text-lg font-black tracking-tight text-blue-600 dark:text-blue-400">
                KidGame<span className="text-yellow-500">Finder</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 max-w-md">
              Our mission is to empower parents and children with vetted, educational-value, and secure game reviews. We advocate for balanced screen time, safety guardrails, and fun discovery!
            </p>
            <div className="mt-2 flex items-center gap-2 rounded-lg bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-800 dark:bg-green-950/30 dark:text-green-300 border border-green-200">
              <ShieldCheck className="h-4 w-4 text-green-600" />
              COPPA Compliant & Parent Gated Controls
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3">Explore</h4>
              <ul className="flex flex-col gap-2 text-sm font-medium">
                <li><button onClick={() => setView('browse')} className="hover:text-blue-500 select-none cursor-pointer">Discover</button></li>
                <li><button onClick={() => setView('educational')} className="hover:text-blue-500 select-none cursor-pointer">Edu Games</button></li>
                <li><button onClick={() => setView('ai-advisor')} className="hover:text-blue-500 select-none cursor-pointer">AI Advisor</button></li>
                <li><button onClick={() => setView('guide')} className="hover:text-blue-500 select-none cursor-pointer">Parent Guide</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3">Quick Tabs</h4>
              <ul className="flex flex-col gap-2 text-sm font-medium">
                <li><button onClick={() => setView('dashboard')} className="hover:text-blue-500 select-none cursor-pointer">Dashboard</button></li>
                <li><button onClick={() => setView('about')} className="hover:text-blue-500 select-none cursor-pointer">About Us</button></li>
                <li><button onClick={() => setView('about')} className="hover:text-blue-500 select-none cursor-pointer">Help / Support</button></li>
              </ul>
            </div>
          </div>

          {/* Col 3: Newsletter Signup */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">The KidGameFinder Bulletin</h4>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Get weekly safety updates, educational releases, and healthy screen habits articles delivered right to your inbox.
            </p>
            
            {subscribed ? (
              <div className="flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-800 dark:bg-green-950/20 dark:text-green-300 border border-green-150">
                <CheckCircle className="h-5 w-5 shrink-0" />
                <span>Awesome! Check your inbox for our special starter screen time checklist!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-2.5 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="email"
                    required
                    placeholder="parent@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-blue-100 bg-white py-2 pl-10 pr-4 text-sm focus:border-blue-400 focus:outline-hidden dark:border-slate-800 dark:bg-slate-900"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-md hover:bg-blue-700 transition-colors"
                >
                  Join
                </button>
              </form>
            )}
          </div>

        </div>

        <div className="mt-8 border-t border-blue-100 pt-6 text-center text-xs text-slate-405 dark:border-slate-800">
          <p>© {new Date().getFullYear()} KidGameFinder. Built with love for secure, healthy children's exploration.</p>
        </div>
      </div>
    </footer>
  );
}
