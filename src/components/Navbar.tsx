import { Search, Skull, Ghost, Menu, X, Bell } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Navbar({ searchQuery, setSearchQuery }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <Skull className="w-8 h-8 text-red-600 animate-pulse" />
            <span className="text-2xl font-black tracking-tighter text-white">
              HORROR<span className="text-red-600">VAULT</span>
            </span>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search movies, news, ratings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg py-2 pl-10 pr-4 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-red-600/50 focus:border-red-600 transition-all"
              />
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-medium text-slate-300 hover:text-red-600 transition-colors">Movies</a>
            <a href="#" className="text-sm font-medium text-slate-300 hover:text-red-600 transition-colors">Ratings</a>
            <a href="#" className="text-sm font-medium text-slate-300 hover:text-red-600 transition-colors">News</a>
            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full"></span>
            </button>
            <button className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg text-sm font-bold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-red-900/20">
              JOIN CLUB
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-300">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-zinc-900 border-b border-zinc-800 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <div className="py-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search movies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-black border border-zinc-800 rounded-lg py-2 pl-10 pr-4 text-sm text-slate-200"
                />
              </div>
            </div>
            <a href="#" className="block px-3 py-4 text-base font-medium text-slate-300 hover:text-red-600 hover:bg-black rounded-md">Movies</a>
            <a href="#" className="block px-3 py-4 text-base font-medium text-slate-300 hover:text-red-600 hover:bg-black rounded-md">Ratings</a>
            <a href="#" className="block px-3 py-4 text-base font-medium text-slate-300 hover:text-red-600 hover:bg-black rounded-md">News</a>
            <div className="pt-4">
              <button className="w-full bg-red-600 text-white py-3 rounded-lg font-bold">JOIN CLUB</button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}