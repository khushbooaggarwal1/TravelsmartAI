"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';

export const CATALOG = {
  trending: [
    { id: 1, name: "iPhone 15 Pro Max", category: "Electronics", brand: "Apple" },
    { id: 2, name: "Submariner Date", category: "Watches", brand: "Rolex" },
    { id: 3, name: "GG Marmont", category: "Luxury Bags", brand: "Gucci" },
    { id: 4, name: "Classic Flap Bag", category: "Luxury Bags", brand: "Chanel" },
    { id: 5, name: "Love Bracelet", category: "Jewellery", brand: "Cartier" },
  ],
  deals: {
    UAE: [
      { id: 6, name: "Speedmaster", category: "Watches", brand: "Omega" },
      { id: 7, name: "MacBook Pro M3", category: "Electronics", brand: "Apple" },
      { id: 8, name: "Monogram Canvas", category: "Luxury Bags", brand: "Louis Vuitton" },
    ],
    Singapore: [
      { id: 9, name: "Return To Tiffany", category: "Jewellery", brand: "Tiffany" },
      { id: 10, name: "Prada Cleo", category: "Luxury Bags", brand: "Prada" },
      { id: 11, name: "Apple Watch Ultra", category: "Electronics", brand: "Apple" },
    ]
  }
};

export default function Home() {
  const router = useRouter();
  const [homeCountry, setHomeCountry] = useState('India');
  const [destCountry, setDestCountry] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleCompare = () => {
    if (selectedProduct && homeCountry && destCountry) {
      const url = `/results?product=${encodeURIComponent(selectedProduct.name)}&home=${encodeURIComponent(homeCountry)}&dest=${encodeURIComponent(destCountry)}`;
      router.push(url);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col p-6 lg:p-12 text-white relative overflow-hidden bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.2),rgba(255,255,255,0))]">
      {/* Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[128px] mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[128px] mix-blend-screen pointer-events-none"></div>
      
      <div className="relative z-10 w-full max-w-7xl mx-auto space-y-16">
        
        {/* Header */}
        <header className="text-center pt-10">
          <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="inline-flex items-center px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-sm font-semibold mb-6">
            TravelSmart AI Console
          </motion.div>
          <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="text-5xl lg:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 drop-shadow-sm">
            Where are you travelling?
          </motion.h1>
        </header>

        {/* Dynamic Country Selectors */}
        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 }} className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-900/60 p-8 rounded-3xl border border-slate-800 backdrop-blur-md shadow-2xl">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">My Home Country</label>
            <select 
              value={homeCountry} onChange={e => setHomeCountry(e.target.value)}
              className="w-full bg-slate-950/50 border border-slate-700/50 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-lg appearance-none"
            >
              <option value="India">🇮🇳 India</option>
              <option value="USA">🇺🇸 USA</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">My Destination</label>
            <select 
              value={destCountry} onChange={e => { setDestCountry(e.target.value); setSelectedProduct(null); }}
              className="w-full bg-slate-950/50 border border-slate-700/50 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-lg appearance-none text-white overflow-hidden"
            >
              <option value="" disabled>Select a destination...</option>
              <option value="UAE">🇦🇪 UAE (Dubai)</option>
              <option value="Singapore">🇸🇬 Singapore</option>
            </select>
          </div>
        </motion.div>

        {/* Product Discovery Area */}
        <AnimatePresence>
          {destCountry && (
             <motion.div 
               initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} transition={{ duration: 0.5 }}
               className="space-y-12 pb-32"
             >
                {/* Section: Best Deals */}
                {CATALOG.deals[destCountry] && (
                  <div>
                    <h2 className="text-2xl font-semibold mb-6 flex items-center text-slate-200">
                      <span className="text-emerald-400 mr-2">✦</span> Best Deals mathematically found in {destCountry}
                    </h2>
                    <div className="flex overflow-x-auto pb-8 pt-4 -mt-4 gap-6 snap-x hide-scrollbar" style={{ scrollbarWidth: 'none' }}>
                       {CATALOG.deals[destCountry].map((product) => (
                         <ProductCard 
                           key={product.id} product={product} 
                           selected={selectedProduct?.id === product.id} 
                           onClick={() => setSelectedProduct(product)} 
                         />
                       ))}
                    </div>
                  </div>
                )}

                {/* Section: Trending Global */}
                <div>
                  <h2 className="text-2xl font-semibold mb-6 flex items-center text-slate-200">
                    <span className="text-blue-400 mr-2">🔥</span> Trending Tax-Free Worldwide
                  </h2>
                  <div className="flex overflow-x-auto pb-8 pt-4 -mt-4 gap-6 snap-x hide-scrollbar" style={{ scrollbarWidth: 'none' }}>
                     {CATALOG.trending.map((product) => (
                       <ProductCard 
                         key={product.id} product={product} 
                         selected={selectedProduct?.id === product.id} 
                         onClick={() => setSelectedProduct(product)} 
                       />
                     ))}
                  </div>
                </div>
             </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Action Bar */}
        <AnimatePresence>
          {selectedProduct && destCountry && (
             <motion.div 
               initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }}
               className="fixed bottom-0 left-0 w-full p-6 z-50 pointer-events-none"
             >
               <div className="max-w-2xl mx-auto bg-slate-900/90 backdrop-blur-xl border border-slate-700 p-4 rounded-3xl shadow-2xl pointer-events-auto flex items-center justify-between ring-1 ring-white/10">
                 <div className="px-4 hidden sm:block">
                   <div className="text-sm text-slate-400">Selected Item</div>
                   <div className="font-bold text-white text-lg">{selectedProduct.name}</div>
                 </div>
                 <button 
                    onClick={handleCompare}
                    className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-2xl font-bold transition-all shadow-lg shadow-indigo-500/25 active:scale-95"
                 >
                   Compare Prices Now →
                 </button>
               </div>
             </motion.div>
          )}
        </AnimatePresence>
        
      </div>
    </div>
  );
}
