import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Trash2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import { movies } from '../data/movies';
import MovieCard from '../components/MovieCard';

const FavoritesPage = () => {
  const { isDark } = useTheme();
  const { favorites } = useFavorites();

  const favoriteMovies = movies.filter(m => favorites.includes(m.id));

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary fill-primary" />
            </div>
            <h1 className={`text-2xl md:text-3xl font-bold font-[Outfit] ${isDark ? 'text-white' : 'text-gray-900'}`}>
              My Favorites
            </h1>
          </div>
          <p className={`text-sm ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>
            {favorites.length} movie{favorites.length !== 1 ? 's' : ''} saved
          </p>
        </div>

        {/* Favorites Grid */}
        {favoriteMovies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {favoriteMovies.map((movie, index) => (
              <MovieCard key={movie.id} movie={movie} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-center py-20 rounded-2xl border ${isDark ? 'bg-dark-card border-dark-border' : 'bg-gray-50 border-gray-200'}`}
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
              <Heart className={`w-8 h-8 ${isDark ? 'text-dark-muted' : 'text-gray-400'}`} />
            </div>
            <h3 className={`text-lg font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              No favorites yet
            </h3>
            <p className={`text-sm mb-6 ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>
              Start adding movies to your favorites by clicking the heart icon
            </p>
            <Link to="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-xl font-semibold text-sm text-white gradient-primary shadow-lg shadow-red-500/30"
              >
                Browse Movies
              </motion.button>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;
