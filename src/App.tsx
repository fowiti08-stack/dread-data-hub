import { useState, useMemo } from 'react';
import { Toaster } from '@/components/ui/sonner';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovieGrid from './components/MovieGrid';
import NewsSection from './components/NewsSection';
import Footer from './components/Footer';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <div className="min-h-screen bg-black text-slate-100 selection:bg-red-600 selection:text-white font-sans">
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      
      <main>
        <Hero />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white border-l-4 border-red-600 pl-4">
                LATEST RELEASES
              </h2>
              <p className="text-slate-400 mt-2">Fresh nightmares delivered daily</p>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {['All', 'Supernatural', 'Slasher', 'Psychological', 'Cosmic'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === cat
                      ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.5)]'
                      : 'bg-zinc-900 text-slate-400 hover:bg-zinc-800 border border-zinc-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <MovieGrid searchQuery={searchQuery} activeCategory={activeCategory} />
          
          <div className="mt-24">
            <h2 className="text-3xl font-bold text-white border-l-4 border-red-600 pl-4 mb-12">
              HORROR UPDATES
            </h2>
            <NewsSection />
          </div>
        </div>
      </main>

      <Footer />
      <Toaster position="bottom-right" />
    </div>
  );
}

export default App;