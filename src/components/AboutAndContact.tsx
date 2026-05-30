import React, { useState } from 'react';
import { Mail, Landmark, Users, CheckCircle, Smartphone, Award, ShieldAlert, FileText } from 'lucide-react';

export default function AboutAndContact() {
  
  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Safety Concern');
  const [msg, setMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // FAQ state index
  const [faqIndex, setFaqIndex] = useState<number | null>(null);

  const faqs = [
    { q: "Is KidGameFinder completely free?", a: "Yes, KidGameFinder is a 100% free community catalog and AI search assistant. Our mission is pure parent education, meaning there are never paywalls, credits, or hidden memberships to see reviews." },
    { q: "How do you rate games for safety?", a: "We gather physical structural reports from official bodies like ESRB, PEGI, and COPPA, then synthesize feedback from verified pediatric psychologists and parent play-testers." },
    { q: "Can I suggest games to be added to the catalog?", a: "Absolutely! Drop us a message using the active contact form on this page with the game's title, and our evaluation board will review and catalog it!" },
    { q: "How do I use the AI Game Advisor?", a: "Simply tap the 'AI Finder' button in the navigation bar, input your child's hardware and target studies parameters, and let Sparky immediately parse the matrix!" }
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim() && msg.trim()) {
      setSubmitted(true);
      // Reset form fields
      setName('');
      setEmail('');
      setMsg('');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6" id="about-zone-container">
      
      {/* Intro section */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 mb-12 items-center">
        
        {/* Texts */}
        <div className="space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-blue-600 bg-blue-50 dark:bg-blue-950/30 dark:text-blue-400 px-3 py-1 rounded-full">
            Our Mission & Core Values
          </span>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl text-slate-800 dark:text-slate-100">
            About KidGameFinder
          </h1>
          <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 font-medium">
            KidGameFinder was founded by pediatric development scientists and family software designers who grew exhausted scanning chaotic web forums seeking harmless, genuine learning toys for their own kids.
          </p>
          <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 font-medium font-mono">
            We believe beautiful video games can coordinate massive synaptic connections when selected correctly. Our platform is structured to classify safety grids neutrally, giving you complete visibility.
          </p>

          <div className="grid grid-cols-2 gap-3.5 pt-2">
            <div className="flex gap-2.5 items-start bg-slate-50/50 p-3 rounded-xl border border-slate-100 dark:bg-slate-950/20 dark:border-slate-800">
              <Users className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Parent Led Vetting</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Tested by real mothers, fathers and older siblings.</p>
              </div>
            </div>
            <div className="flex gap-2.5 items-start bg-slate-50/50 p-3 rounded-xl border border-slate-100 dark:bg-slate-950/20 dark:border-slate-800">
              <Award className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Syllabus Focused</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Standardized logic, maths, and biological categories.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Fancy visual frame */}
        <div className="rounded-3xl bg-blue-650 text-white p-6 shadow-xl shadow-blue-150/50 dark:shadow-none sm:p-8 text-center relative overflow-hidden bg-blue-600">
          <div className="relative z-10 space-y-3 max-w-sm mx-auto">
            <h2 className="text-xl font-black tracking-wide">The KidGameFinder Promise</h2>
            <div className="h-1.5 w-10 bg-blue-300 mx-auto rounded-full"></div>
            <p className="text-xs text-blue-50 font-medium leading-relaxed">
              We pledge to never inventory nor suggest games featuring dark casino lootboxes, raw global open vocality lobbies, or aggressive subscription traps.
            </p>
            <div className="flex justify-center gap-1 text-[10px] font-bold bg-blue-700/40 py-1 px-3 rounded-full uppercase tracking-wider">
              🛡️ COPPA GATED CLIENT PORT
            </div>
          </div>
          {/* Decorative shapes */}
          <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-white/10"></div>
          <div className="absolute -top-10 -left-10 h-32 w-32 rounded-full bg-white/10"></div>
        </div>

      </div>

      {/* FAQs and Contact Area Section */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        
        {/* Left Span 6: FAQs Accordion */}
        <div className="lg:col-span-6 space-y-4">
          <h2 className="text-lg font-black text-slate-800 dark:text-slate-100 uppercase tracking-widest border-b border-slate-100 pb-2 mb-4 dark:border-slate-850">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-100 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900 overflow-hidden"
              >
                <button
                  id={`faq-btn-${idx}`}
                  onClick={() => setFaqIndex(faqIndex === idx ? null : idx)}
                  className="w-full text-left p-4 flex items-center justify-between gap-2 text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-bold text-sm cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span className="text-lg font-bold shrink-0">{faqIndex === idx ? '−' : '+'}</span>
                </button>
                {faqIndex === idx && (
                  <div className="p-4 pt-0 border-t border-slate-50 text-xs leading-relaxed text-slate-500 dark:text-slate-400 dark:border-slate-800 md:text-sm animate-fade-in font-medium">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Span 6: Contact form */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-black text-slate-800 dark:text-slate-100 uppercase tracking-widest border-b border-slate-100 pb-2 mb-4 dark:border-slate-850">
            Report Concern or suggest game
          </h2>

          {submitted ? (
            <div className="rounded-xl bg-slate-50 p-6 border border-emerald-100 text-center dark:bg-slate-950/20 dark:border-slate-900 animate-fade-in">
              <CheckCircle className="h-10 w-10 text-emerald-500 mx-auto mb-2" />
              <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-sm">Message Sent Successfully!</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto leading-relaxed">
                Thank you for contributing! Our advisory rating board will review your message or recommendation guidelines and get in touch via email soon.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 rounded-xl border border-slate-200 bg-white px-4 py-1.5 text-xs font-bold text-slate-500 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 cursor-pointer"
              >
                Send another concern
              </button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Jennings"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs focus:border-blue-400 focus:outline-hidden dark:border-slate-800 dark:bg-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Your Email</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. sarah@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs focus:border-blue-400 focus:outline-hidden dark:border-slate-800 dark:bg-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Subject Matter</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs focus:border-blue-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                >
                  <option value="Safety Concern">Safety Concern & Reports</option>
                  <option value="Suggest Game">Suggest Game for evaluations</option>
                  <option value="General Feedback">General platform feedback</option>
                  <option value="AI Recommendation Issue">AI search query assistance</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Message Detail</label>
                <textarea
                  required
                  placeholder="Detail your request here. Please specify game titles or software configurations."
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  rows={4}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs focus:border-blue-400 focus:outline-hidden dark:border-slate-800 dark:bg-slate-900"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 py-2.5 text-xs font-black text-white hover:bg-blue-700 shadow-md transition-shadow cursor-pointer"
              >
                Send message to advisors
              </button>
            </form>
          )}

        </div>

      </div>

    </div>
  );
}
