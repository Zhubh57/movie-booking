import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Heart, Clock, Globe } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';

const MovieCard = ({ movie, index = 0 }) => {
  const { isDark } = useTheme();
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorited = isFavorite(movie.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <Link to={`/movie/${movie.id}`} className="block">
        <div className={`relative rounded-2xl overflow-hidden transition-all duration-500 ${
          isDark
            ? 'bg-dark-card shadow-lg shadow-black/20 group-hover:shadow-2xl group-hover:shadow-primary/10'
            : 'bg-white shadow-md group-hover:shadow-xl group-hover:shadow-primary/10'
        }`}>
          {/* Poster */}
          <div className="relative aspect-[2/3] overflow-hidden">
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

            {/* Rating Badge */}
            <div className="absolute top-3 left-3">
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-md border border-white/10">
                <Star className="w-3.5 h-3.5 text-accent fill-accent" />
                <span className="text-white text-xs font-semibold">{movie.rating}</span>
              </div>
            </div>

            {/* Status Badge */}
            {movie.status === 'comingSoon' && (
              <div className="absolute top-3 right-3">
                <div className="px-2.5 py-1 rounded-lg bg-accent/90 backdrop-blur-md">
                  <span className="text-black text-[10px] font-bold uppercase tracking-wider">Coming Soon</span>
                </div>
              </div>
            )}

            {/* Hover Overlay */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2.5 rounded-xl font-semibold text-sm text-white gradient-primary shadow-lg shadow-red-500/30"
              >
                {movie.status === 'nowShowing' ? 'Book Now' : 'Details'}
              </motion.div>
            </div>

            {/* Bottom Info on Poster */}
            <div className="absolute bottom-0 left-0 right-0 p-3">
              <div className="flex items-center gap-2 flex-wrap">
                {movie.genre.slice(0, 2).map(g => (
                  <span key={g} className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-white/15 backdrop-blur-sm text-white border border-white/10">
                    {g}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="p-4">
            <h3 className={`font-semibold text-sm line-clamp-1 mb-1.5 font-[Outfit] ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {movie.title}
            </h3>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Clock className={`w-3 h-3 ${isDark ? 'text-dark-muted' : 'text-gray-400'}`} />
                <span className={`text-xs ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>{movie.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <Globe className={`w-3 h-3 ${isDark ? 'text-dark-muted' : 'text-gray-400'}`} />
                <span className={`text-xs ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>{movie.language}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>

      {/* Favorite Button */}
      <motion.button
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.8 }}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleFavorite(movie.id);
        }}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-all ${
          favorited
            ? 'bg-primary text-white shadow-lg shadow-primary/30'
            : 'bg-black/40 backdrop-blur-md text-white/70 hover:text-white hover:bg-black/60'
        }`}
      >
        <Heart className={`w-4 h-4 ${favorited ? 'fill-white' : ''}`} />
      </motion.button>
    </motion.div>
  );
};

export default MovieCard;
