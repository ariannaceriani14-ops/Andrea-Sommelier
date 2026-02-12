
import React, { useState } from 'react';
import { getWineDetails } from './services/geminiService';
import { GeminiResponse } from './types';
import { WineCard } from './components/WineCard';

const App: React.FC = () => {
  const [wineInput, setWineInput] = useState('');
  const [result, setResult] = useState<GeminiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wineInput.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await getWineDetails(wineInput);
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Non è stato possibile reperire i dettagli per questo vino.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col font-sans selection:bg-amber-900/50">
      {/* Sfondo Immersivo con l'immagine del vigneto fornita */}
      <div 
        className="fixed inset-0 z-[-1] bg-cover bg-center transition-all duration-1000 scale-100"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1504275107627-0c2ba7a43dba?auto=format&fit=crop&q=80&w=1920")', 
          filter: 'brightness(0.35) contrast(1.1) saturate(1.1)'
        }}
      />
      
      {/* Overlay a gradiente per profondità */}
      <div className="fixed inset-0 z-[-1] bg-gradient-to-b from-black/60 via-transparent to-black/80 pointer-events-none" />

      {/* Header Raffinato */}
      <header className="w-full py-8 px-6 md:px-12 flex justify-between items-baseline z-10 border-b border-white/5 bg-black/20 backdrop-blur-sm">
        <div className="flex flex-col group cursor-pointer">
          <h1 className="text-2xl md:text-3xl font-bold text-amber-500 serif italic tracking-tighter transition-all duration-300 group-hover:text-amber-400">
            Andrea <span className="text-stone-300 font-light not-italic tracking-widest text-lg ml-1">Sommelier</span>
          </h1>
          <div className="h-0.5 w-16 bg-amber-600 mt-1 transition-all duration-300 group-hover:w-24"></div>
        </div>
        <nav className="hidden md:flex gap-10 text-[10px] uppercase tracking-[0.4em] text-stone-400 font-bold">
          <a href="#" className="hover:text-amber-500 transition-colors border-b border-transparent hover:border-amber-900 pb-1">Selezione</a>
          <a href="#" className="hover:text-amber-500 transition-colors border-b border-transparent hover:border-amber-900 pb-1">Territori</a>
          <a href="#" className="hover:text-amber-500 transition-colors border-b border-transparent hover:border-amber-900 pb-1">Contatti</a>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-6 py-12 flex flex-col items-center z-10">
        <div className="text-center mb-16 max-w-4xl animate-fade-in-up">
          <div className="inline-block px-6 py-1.5 border border-amber-800/40 rounded-full text-amber-600 text-[11px] uppercase tracking-[0.5em] mb-8 font-bold bg-amber-950/30 backdrop-blur-md">
            Expert Wine Advisory
          </div>
          <h2 className="text-5xl md:text-8xl font-bold mb-10 serif text-stone-100 leading-[1.1] tracking-tight">
            Il Cuore della <span className="italic text-amber-600">Vigna</span> nel tuo Calice.
          </h2>
          <p className="text-xl md:text-2xl text-stone-300 font-light italic leading-relaxed mb-12 max-w-3xl mx-auto opacity-90">
            "Benvenuto. Sono Andrea. In questa terra di vigne e sapori, ti guiderò alla scoperta del vino perfetto per ogni tua occasione. Quale etichetta desideri approfondire?"
          </p>

          <form onSubmit={handleSearch} className="relative w-full max-w-2xl mx-auto group">
            <div className="absolute -inset-2 bg-gradient-to-r from-amber-900/40 to-stone-800/40 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition duration-700"></div>
            <div className="relative flex items-center shadow-2xl rounded-full overflow-hidden border border-white/10">
              <input 
                type="text"
                value={wineInput}
                onChange={(e) => setWineInput(e.target.value)}
                placeholder="Nome del vino (es. Amarone, Sassicaia, Barolo...)"
                className="w-full bg-stone-900/80 backdrop-blur-xl text-stone-100 py-6 px-10 focus:outline-none transition-all text-xl placeholder:text-stone-500 italic"
              />
              <button 
                type="submit"
                disabled={loading}
                className="absolute right-3 bg-amber-700 hover:bg-amber-600 text-stone-100 p-4 rounded-full transition-all duration-300 disabled:opacity-50 group-active:scale-95"
              >
                {loading ? (
                  <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                )}
              </button>
            </div>
          </form>
        </div>

        {error && (
          <div className="bg-red-950/60 backdrop-blur-md border border-red-900/50 text-red-300 px-10 py-5 rounded-3xl mb-12 animate-pulse text-sm font-medium tracking-wide flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-red-500"></div>
             {error}
          </div>
        )}

        {result && <WineCard data={result} />}

        {!result && !loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-20 w-full animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            {[
              { 
                title: "Analisi Terroir", 
                desc: "Scopri come il microclima e la geologia influenzano il carattere unico di ogni annata.",
                icon: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zM7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 2.88-2.88 7.19-5 9.88C9.92 16.21 7 11.85 7 9z" 
              },
              { 
                title: "Abbinamenti Gourmet", 
                desc: "Dall'alta cucina ai sapori della tradizione: l'armonia perfetta tra cibo e vino.",
                icon: "M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9Z M16,6V14H18.5V22H21V2C18.24,2 16,4.24 16,6Z" 
              },
              { 
                title: "Canali Verificati", 
                desc: "Acquista con sicurezza tramite link diretti alle cantine e ai distributori ufficiali.",
                icon: "M7,18c-1.1,0-1.99,0.9-1.99,2S5.9,22,7,22s2-0.9,2-2S8.1,18,7,18z M1,2v2h2l3.6,7.59l-1.35,2.45c-0.16,0.28-0.25,0.61-0.25,0.96 c0,1.1,0.9,2,2,2h12v-2H7.42c-0.14,0-0.25-0.11-0.25-0.25l0.03-0.12L8.1,13h7.45c0.75,0,1.41-0.41,1.75-1.03l3.58-6.49 C21.1,5.14,20.84,4,19.89,4H5.21L4.27,2H1z M17,18c-1.1,0-1.99,0.9-1.99,2s0.89,2,1.99,2s2-0.9,2-2S18.1,18,17,18z" 
              }
            ].map((feature, i) => (
              <div key={i} className="group p-8 bg-black/30 backdrop-blur-md rounded-[2.5rem] border border-white/5 hover:border-amber-900/30 transition-all duration-700 hover:bg-black/40">
                <div className="mb-8 inline-flex p-5 rounded-full bg-amber-900/10 text-amber-600 group-hover:bg-amber-800 group-hover:text-amber-100 transition-all duration-500 shadow-inner">
                  <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                    <path d={feature.icon} />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 serif text-stone-200 tracking-wide group-hover:text-amber-500 transition-colors">{feature.title}</h3>
                <p className="text-stone-400 leading-relaxed font-light text-lg">{feature.desc}</p>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer Elegante */}
      <footer className="w-full py-14 px-8 md:px-20 flex flex-col md:flex-row justify-between items-center bg-black/60 backdrop-blur-xl border-t border-white/5 z-10">
        <div className="mb-8 md:mb-0 flex items-center gap-3">
           <div className="w-8 h-8 rounded-full border border-amber-800 flex items-center justify-center text-amber-800 text-[10px] font-bold">AS</div>
           <p className="text-xs uppercase tracking-[0.6em] text-stone-500 font-medium">Andrea Sommelier • Wine Experience</p>
        </div>
        <div className="flex gap-12 text-stone-500 text-[10px] uppercase tracking-[0.3em] font-bold">
          <a href="#" className="hover:text-amber-500 transition-colors">Etica</a>
          <a href="#" className="hover:text-amber-500 transition-colors">Manifesto</a>
          <a href="#" className="hover:text-amber-500 transition-colors">Sostenibilità</a>
        </div>
      </footer>
    </div>
  );
};

export default App;
