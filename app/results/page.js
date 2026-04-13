"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

// --- Subcomponent: AI Advice Card ---
function AiCard({ title, items, icon, color }) {
  return (
    <div className={`bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 relative overflow-hidden ring-1 ring-white/5`}>
      <div className={`absolute top-0 right-0 w-32 h-32 opacity-20 rounded-bl-[100px] ${color} pointer-events-none`}></div>
      <h3 className="text-xl font-bold mb-4 flex items-center text-slate-100">
         <span className="text-2xl mr-3">{icon}</span> {title}
      </h3>
      <ul className="space-y-3">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start text-slate-300 text-sm leading-relaxed">
            <span className="text-indigo-400 mr-2 mt-0.5">•</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

// --- Main Dashboard Logic ---
function ResultsDashboard() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const product = searchParams.get('product');
  const home = searchParams.get('home');
  const dest = searchParams.get('dest');

  const [pricing, setPricing] = useState(null);
  const [aiData, setAiData] = useState(null);
  
  const [loadingPricing, setLoadingPricing] = useState(true);
  const [loadingAi, setLoadingAi] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!product || !home || !dest) {
       router.push('/');
       return;
    }

    const payload = { product, homeCountry: home, destinationCountry: dest };

    // Parallel Request 1: Hard Data
    fetch('/api/compare', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(r => r.json())
      .then(data => {
        if (data.error) throw new Error(data.error);
        setPricing(data);
        setLoadingPricing(false);
      })
      .catch(e => {
        setError(e.message);
        setLoadingPricing(false);
      });

    // Parallel Request 2: Generative AI
    fetch('/api/recommend', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(r => r.json())
      .then(data => {
        setAiData(data);
        setLoadingAi(false);
      })
      .catch(() => {
        // Failing AI shouldn't block the UI
        setLoadingAi(false); 
      });

  }, [product, home, dest, router]);

  // Loading Screen
  if (loadingPricing) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-white">
         <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} className="w-16 h-16 border-4 border-slate-800 border-t-indigo-500 rounded-full mb-8"></motion.div>
         <h2 className="text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">Computing Global Prices...</h2>
      </div>
    );
  }

  if (error) {
    return (
       <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-white text-center">
         <div className="text-5xl mb-4">⚠️</div>
         <h2 className="text-2xl font-bold mb-2">Error computing prices</h2>
         <p className="text-slate-400 mb-6">{error}</p>
         <button onClick={() => router.push('/')} className="px-6 py-3 bg-slate-800 rounded-full hover:bg-slate-700 transition">Go Back</button>
       </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white relative flex flex-col pb-24">
      {/* Dynamic Background */}
      <div className="fixed top-0 left-0 w-full h-96 bg-gradient-to-b from-indigo-900/20 to-transparent pointer-events-none"></div>

      <div className="max-w-6xl mx-auto w-full px-6 pt-16 z-10 flex-grow">
        
        {/* Navigation & Header */}
        <button onClick={() => router.push('/')} className="text-indigo-400 hover:text-indigo-300 font-medium flex items-center mb-10 transition">
          <svg className="w-5 h-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          Back to Search
        </button>

        <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4">
          Price Comparison for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">{pricing?.product || product}</span>
        </h1>
        <p className="text-lg text-slate-400 mb-12 flex items-center font-medium">
          <span className="bg-slate-800/50 px-3 py-1 rounded-full border border-slate-700/50 mr-3">🏠 {home}</span>
           → 
          <span className="bg-slate-800/50 px-3 py-1 rounded-full border border-slate-700/50 ml-3">✈️ {dest}</span>
        </p>

        {/* 1. Core Analytics Grid */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          
          <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 flex flex-col justify-center">
            <div className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-wide">Home Price ({home})</div>
            <div className="text-3xl font-semibold opacity-90">₹{pricing?.homePrice?.toLocaleString()}</div>
          </div>

          <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 flex flex-col justify-center">
             <div className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-wide">Dest Price ({dest})</div>
             <div className="text-3xl font-semibold">₹{pricing?.destinationPrice?.toLocaleString()}</div>
             <div className="mt-4 flex items-center text-emerald-400 text-sm font-medium bg-emerald-400/10 w-fit px-3 py-1.5 rounded-full border border-emerald-400/20">
               <span>Tax Refund Included (-₹{pricing?.taxRefund?.toLocaleString()})</span>
             </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-500/10 to-teal-800/20 border border-emerald-500/30 rounded-3xl p-8 flex flex-col justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] relative overflow-hidden">
            <div className="absolute -right-6 -top-6 text-9xl opacity-5">💰</div>
            <div className="text-emerald-400 text-sm font-bold mb-2 uppercase tracking-wider">Your Final Savings</div>
            <div className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 tracking-tighter">
              ₹{pricing?.savings?.toLocaleString()}
            </div>
          </div>

        </motion.div>

        {/* 2. AI Recommendation Engine */}
        <div className="pt-8 border-t border-slate-800/60 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-900 border border-indigo-500/30 text-indigo-400 text-xs font-black uppercase tracking-widest px-6 py-2 rounded-full flex items-center">
             <svg className="w-4 h-4 mr-2 text-indigo-500 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
             Powered By AI
          </div>

          <h2 className="text-3xl font-bold mb-8 text-white">Smart Recommendations for You</h2>

          <AnimatePresence mode="wait">
            {loadingAi ? (
              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center py-20 bg-slate-900/30 rounded-3xl border border-slate-800/50 border-dashed">
                 <div className="flex space-x-2 mb-6">
                    <div className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                 </div>
                 <h3 className="text-lg font-medium text-indigo-300">Finding the absolute best deals for you...</h3>
              </motion.div>
            ) : aiData ? (
              <motion.div key="ai-data" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {/* Top 3 Alternatives */}
                 <AiCard title="Cheaper Alternatives" icon="🎯" color="bg-blue-500" items={aiData.alternatives || []} />
                 
                 {/* Dest Deals */}
                 <AiCard title={`Better Deals in ${dest}`} icon="🏷️" color="bg-emerald-500" items={aiData.betterDeals || aiData.destinationDeals || []} />
                 
                 {/* Luxury Buys */}
                 <AiCard title="Luxury Items Worth Buying" icon="💎" color="bg-purple-500" items={aiData.luxuryItems || aiData.luxury || []} />
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">Loading Interface...</div>}>
      <ResultsDashboard />
    </Suspense>
  );
}
