import { Download, Star, Share2, Info } from 'lucide-react';
import { toast } from 'sonner';

interface Movie {
  id: number;
  title: string;
  image: string;
  ratings: {
    movieBox: string;
    netflix: string;
  };
  category: string;
  size: string;
  quality: string;
  year: number;
}

export default function MovieCard({ movie }: { movie: Movie }) {
  const handleDownload = () => {
    toast.success(`Starting download: ${movie.title} (${movie.quality})`, {
      description: 'Your movie will be ready in a few minutes.',
    });
  };

  return (
    <div className="group relative bg-zinc-900/50 rounded-2xl overflow-hidden border border-zinc-800 hover:border-red-600/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(220,38,38,0.15)]">
      {/* Image Container */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={movie.image}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        {/* Quick Actions Overlay */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 transform translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
          <button className="p-2 bg-black/60 backdrop-blur-md rounded-lg text-white hover:bg-red-600 transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
          <button className="p-2 bg-black/60 backdrop-blur-md rounded-lg text-white hover:bg-red-600 transition-colors">
            <Info className="w-4 h-4" />
          </button>
        </div>

        {/* Labels */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          <span className="bg-red-600/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded">
            {movie.quality}
          </span>
          <span className="bg-zinc-900/90 backdrop-blur-sm text-slate-300 text-[10px] font-bold px-2 py-0.5 rounded">
            {movie.year}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-white mb-3 line-clamp-1 group-hover:text-red-500 transition-colors">
          {movie.title}
        </h3>

        {/* Ratings Section */}
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-zinc-800/50">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">MovieBox</span>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-red-600 fill-current" />
              <span className="text-sm font-bold text-white">{movie.ratings.movieBox}</span>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Netflix</span>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-red-600 fill-current" />
              <span className="text-sm font-bold text-white">{movie.ratings.netflix}</span>
            </div>
          </div>
        </div>

        {/* Metadata & CTA */}
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs text-slate-500 font-medium">Size: {movie.size}</span>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 bg-zinc-800 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all active:scale-95 group/btn"
          >
            <Download className="w-4 h-4 group-hover/btn:animate-bounce" />
            DOWNLOAD
          </button>
        </div>
      </div>
    </div>
  );
}