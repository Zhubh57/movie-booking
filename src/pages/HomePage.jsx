import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Filter, ChevronDown } from 'lucide-react';
import Banner from '../components/Banner';
import MovieCard from '../components/MovieCard';
import { getNowShowing, getComingSoon, genres, languages } from '../data/movies';
import { useTheme } from '../context/ThemeContext';

const HomePage = () => {
  const { isDark } = useTheme();
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const nowShowing = getNowShowing();
  const comingSoon = getComingSoon();

  const filteredNowShowing = useMemo(() => {
    return nowShowing.filter(m => {
      if (selectedGenre !== 'All' && !m.genre.includes(selectedGenre)) return false;
      if (selectedLanguage !== 'All' && m.language !== selectedLanguage) return false;
      return true;
    });
  }, [nowShowing, selectedGenre, selectedLanguage]);

  const filteredComingSoon = useMemo(() => {
    return comingSoon.filter(m => {
      if (selectedGenre !== 'All' && !m.genre.includes(selectedGenre)) return false;
      if (selectedLanguage !== 'All' && m.language !== selectedLanguage) return false;
      return true;
    });
  }, [comingSoon, selectedGenre, selectedLanguage]);

  return (
    <div className="min-h-screen">
      {/* Banner */}
      <Banner />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Section Header: Now Showing */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className={`text-2xl md:text-3xl font-bold font-[Outfit] ${isDark ? 'text-white' : 'text-gray-900'}`}>
              🎬 Now Showing
            </h2>
            <p className={`text-sm mt-1 ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>
              Currently playing in theaters near you
            </p>
          </div>

          {/* Filter Toggle */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${
              showFilters
                ? 'gradient-primary text-white border-primary'
                : isDark
                  ? 'border-dark-border text-dark-muted hover:border-primary/50 hover:text-white bg-dark-card'
                  : 'border-gray-200 text-gray-600 hover:border-primary/50 bg-white'
            }`}
          >
            <Filter className="w-4 h-4" />
            Filters
            <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </motion.button>
        </div>

        {/* Filters */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`rounded-2xl p-4 md:p-5 mb-6 border ${isDark ? 'bg-dark-card border-dark-border' : 'bg-white border-gray-200'}`}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Genre Filter */}
              <div>
                <label className={`text-xs font-semibold uppercase tracking-wider mb-2 block ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>
                  Genre
                </label>
                <div className="flex flex-wrap gap-2">
                  {genres.slice(0, 10).map(genre => (
                    <button
                      key={genre}
                      onClick={() => setSelectedGenre(genre)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        selectedGenre === genre
                          ? 'gradient-primary text-white shadow-md shadow-red-500/20'
                          : isDark
                            ? 'bg-white/5 text-dark-muted hover:bg-white/10 hover:text-white border border-dark-border'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-200'
                      }`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              {/* Language Filter */}
              <div>
                <label className={`text-xs font-semibold uppercase tracking-wider mb-2 block ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>
                  Language
                </label>
                <div className="flex flex-wrap gap-2">
                  {languages.map(lang => (
                    <button
                      key={lang}
                      onClick={() => setSelectedLanguage(lang)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        selectedLanguage === lang
                          ? 'gradient-primary text-white shadow-md shadow-red-500/20'
                          : isDark
                            ? 'bg-white/5 text-dark-muted hover:bg-white/10 hover:text-white border border-dark-border'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-200'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Now Showing Grid */}
        {filteredNowShowing.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {filteredNowShowing.map((movie, index) => (
              <MovieCard key={movie.id} movie={movie} index={index} />
            ))}
          </div>
        ) : (
          <div className={`text-center py-16 rounded-2xl border ${isDark ? 'bg-dark-card border-dark-border' : 'bg-gray-50 border-gray-200'}`}>
            <p className={`text-lg ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>No movies found for selected filters</p>
          </div>
        )}

        {/* Coming Soon Section */}
        <div className="mt-16">
          <div className="mb-6">
            <h2 className={`text-2xl md:text-3xl font-bold font-[Outfit] ${isDark ? 'text-white' : 'text-gray-900'}`}>
              🔜 Coming Soon
            </h2>
            <p className={`text-sm mt-1 ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>
              Upcoming movies to look forward to
            </p>
          </div>

          {filteredComingSoon.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
              {filteredComingSoon.map((movie, index) => (
                <MovieCard key={movie.id} movie={movie} index={index} />
              ))}
            </div>
          ) : (
            <div className={`text-center py-16 rounded-2xl border ${isDark ? 'bg-dark-card border-dark-border' : 'bg-gray-50 border-gray-200'}`}>
              <p className={`text-lg ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>No upcoming movies for selected filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
