
import React from 'react';
import { GeminiResponse } from '../types';

interface WineCardProps {
  data: GeminiResponse;
}

const ShoppingBagIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
  </svg>
);

const WineryIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);

const ExternalIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

export const WineCard: React.FC<WineCardProps> = ({ data }) => {
  const webLinks = data.links
    .filter(chunk => chunk.web)
    .map(chunk => {
      const title = chunk.web?.title || 'Approfondimento';
      const url = chunk.web?.uri || '#';
      
      // Heuristic to determine icon
      const lowerTitle = title.toLowerCase();
      const lowerUrl = url.toLowerCase();
      
      let type: 'shop' | 'winery' | 'general' = 'general';
      if (lowerTitle.includes('shop') || lowerTitle.includes('acquist') || lowerTitle.includes('tannico') || lowerTitle.includes('callmewine') || lowerTitle.includes('vino.it')) {
        type = 'shop';
      } else if (lowerTitle.includes('cantina') || lowerTitle.includes('winery') || lowerTitle.includes('sito ufficiale') || lowerTitle.includes('produttore')) {
        type = 'winery';
      }

      return { title, url, type };
    });

  const sections = data.text.split('\n\n');

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 animate-fade-in-up">
      <div className="glass-panel rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden border border-amber-900/30">
        {/* Header della Scheda */}
        <div className="bg-gradient-to-br from-stone-900 via-stone-900 to-stone-800 p-8 md:p-12 border-b border-amber-900/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none transform translate-x-4 -translate-y-4">
            <svg className="w-48 h-48 text-amber-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11,3L13,3L13,10L17,10L17,12L7,12L7,10L11,10L11,3M12,14C15.87,14 19,15.5 19,17.5V19H5V17.5C5,15.5 8.13,14 12,14Z" />
            </svg>
          </div>
          <div className="flex flex-col md:flex-row md:items-center gap-6">
             <div className="h-16 w-1 bg-gradient-to-b from-amber-600 to-transparent"></div>
             <div>
               <h3 className="text-amber-600 uppercase tracking-[0.3em] text-[10px] font-black mb-2">Andrea Sommelier Selection</h3>
               <h2 className="text-4xl md:text-5xl text-stone-100 serif font-bold italic leading-tight">Analisi Organolettica</h2>
             </div>
          </div>
        </div>

        {/* Contenuto Principale */}
        <div className="p-8 md:p-12 space-y-10 bg-black/20">
          <div className="prose prose-invert prose-amber max-w-none">
            {sections.map((section, idx) => (
              <div key={idx} className="relative mb-8 last:mb-0">
                <p className="text-stone-300 leading-relaxed text-lg md:text-xl whitespace-pre-line italic font-light">
                  {section}
                </p>
              </div>
            ))}
          </div>

          {/* Sezione Link e Risorse Raffinata */}
          {webLinks.length > 0 && (
            <div className="pt-10 border-t border-amber-900/20">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-amber-600"></div>
                  <h4 className="text-lg font-bold text-amber-100 serif tracking-widest uppercase text-xs">Risorse e Canali d'Acquisto</h4>
                </div>
                <div className="hidden md:block h-px flex-grow ml-6 bg-gradient-to-r from-amber-900/30 to-transparent"></div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {webLinks.map((link, idx) => (
                  <a 
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex items-center p-5 rounded-2xl bg-stone-900/40 border border-white/5 hover:border-amber-700/40 hover:bg-stone-800/60 transition-all duration-500 overflow-hidden shadow-lg"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-900/0 via-amber-900/0 to-amber-900/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    <div className="relative z-10 w-12 h-12 rounded-xl bg-stone-800 flex items-center justify-center mr-5 group-hover:bg-amber-900/30 group-hover:scale-110 transition-all duration-500 shadow-inner border border-white/5">
                      <span className="text-amber-600 group-hover:text-amber-400">
                        {link.type === 'shop' ? <ShoppingBagIcon /> : 
                         link.type === 'winery' ? <WineryIcon /> : 
                         <ExternalIcon />}
                      </span>
                    </div>

                    <div className="relative z-10 flex flex-col min-w-0 pr-4">
                      <span className="text-[9px] uppercase tracking-[0.2em] text-stone-500 font-bold mb-1 group-hover:text-amber-700 transition-colors">
                        {link.type === 'shop' ? 'Acquista' : 
                         link.type === 'winery' ? 'Sito Ufficiale' : 
                         'Approfondimento'}
                      </span>
                      <span className="text-stone-200 group-hover:text-white font-serif italic text-base truncate transition-colors">
                        {link.title}
                      </span>
                    </div>

                    <div className="ml-auto opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                      <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
        
        {/* Footer della Scheda */}
        <div className="bg-stone-900/90 p-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-stone-500 uppercase tracking-[0.3em] font-bold">
          <div className="flex items-center gap-3">
             <span className="w-1.5 h-1.5 rounded-full bg-amber-900"></span>
             <span>Consulenza Certificata Andrea Sommelier</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-amber-900/40">Premium Experience</span>
            <span className="text-amber-900/40">Vigneto Italia</span>
          </div>
        </div>
      </div>
    </div>
  );
};
