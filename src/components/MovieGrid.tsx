import { motion } from 'framer-motion';
import MovieCard from './MovieCard';
import { movies } from '../data/movies';

interface MovieGridProps {
  searchQuery: string;
  activeCategory: string;
}

export default function MovieGrid({ searchQuery, activeCategory }: MovieGridProps) {
  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || movie.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  if (filteredMovies.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-slate-500 text-xl italic font-serif">No horror found... this time.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {filteredMovies.map((movie, index) => (
        <motion.div
          key={movie.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <MovieCard movie={movie} />
        </motion.div>
      ))}
    </div>
  );
}