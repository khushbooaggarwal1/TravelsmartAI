"use client";
import React from 'react';
import { motion } from "framer-motion";

export default function ProductCard({ product, selected, onClick }) {
  const { name, brand, category } = product;

  // Render Premium Text Initials Fallback
  const getInitials = (brandName) => {
    if (!brandName) return "TS";
    const words = brandName.split(' ');
    if (words.length > 1) return (words[0][0] + words[1][0]).toUpperCase();
    return brandName.substring(0, 2).toUpperCase();
  };

  // Basic color mapping for initial backgrounds to make it look intentionally premium
  const getBrandColor = (brandName) => {
    const map = {
      'Apple': 'bg-slate-100 text-slate-900',
      'Rolex': 'bg-emerald-900 text-emerald-100',
      'Gucci': 'bg-red-900 text-amber-100',
      'Louis Vuitton': 'bg-amber-900 text-amber-100',
      'Chanel': 'bg-zinc-900 text-white',
      'Cartier': 'bg-rose-900 text-rose-100',
      'Omega': 'bg-red-800 text-white'
    };
    return map[brandName] || 'bg-indigo-900 text-indigo-100';
  };

  return (
    <motion.div 
      whileHover={{ scale: selected ? 1 : 1.03, y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`relative cursor-pointer rounded-3xl p-6 border transition-all duration-300 min-w-[240px] flex-shrink-0 snap-center ${
        selected 
          ? 'bg-gradient-to-br from-indigo-900/80 to-blue-900/80 border-indigo-500 shadow-[0_0_30px_rgba(99,102,241,0.2)]' 
          : 'bg-slate-900/50 border-slate-800/80 hover:bg-slate-800/50 hover:border-slate-700/80 shadow-xl'
      } backdrop-blur-xl`}
    >
      <div className="flex justify-between items-start mb-12">
        {/* Logo / Initials Area Top Left */}
        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm tracking-widest ring-1 ring-white/10 shadow-lg ${getBrandColor(brand)}`}>
           {getInitials(brand)}
        </div>
        
        {/* Selection checkmark */}
        {selected && (
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center text-white"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </motion.div>
        )}
      </div>

      <div>
        <h3 className={`text-xl font-bold mb-1 ${selected ? 'text-white' : 'text-slate-100'}`}>{name}</h3>
        <p className="text-sm font-medium text-slate-400 opacity-80 uppercase tracking-wider">{brand} • {category}</p>
      </div>
    </motion.div>
  );
}
