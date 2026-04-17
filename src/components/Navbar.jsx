import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, Moon, Sun, Menu, X, Film, ChevronDown } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import { movies } from '../data/movies';

const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const { favorites } = useFavorites();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSearch(false);
        setSearchQuery('');
        setSearchResults([]);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      const results = movies.filter(m =>
        m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.genre.some(g => g.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const handleMovieClick = (id) => {
    navigate(`/movie/${id}`);
    setShowSearch(false);
    setSearchQuery('');
    setSearchResults([]);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? isDark ? 'glass shadow-lg shadow-black/20' : 'glass-light shadow-lg shadow-black/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center shadow-lg shadow-red-500/25 group-hover:shadow-red-500/40 transition-shadow">
              <Film className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold font-[Outfit] tracking-tight">
              <span className="text-gradient">Cine</span>
              <span className={isDark ? 'text-white' : 'text-gray-900'}>Book</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className={`text-sm font-medium transition-colors hover:text-primary ${isDark ? 'text-dark-muted hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}>
              Home
            </Link>
            <Link to="/" className={`text-sm font-medium transition-colors hover:text-primary ${isDark ? 'text-dark-muted hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}>
              Movies
            </Link>
            <Link to="/favorites" className={`text-sm font-medium transition-colors hover:text-primary ${isDark ? 'text-dark-muted hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}>
              Favorites
            </Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <div className="relative" ref={searchRef}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowSearch(!showSearch)}
                className={`p-2.5 rounded-xl transition-colors ${isDark ? 'hover:bg-white/10 text-dark-muted hover:text-white' : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'}`}
              >
                <Search className="w-5 h-5" />
              </motion.button>

              <AnimatePresence>
                {showSearch && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className={`absolute right-0 top-14 w-80 rounded-2xl overflow-hidden shadow-2xl ${isDark ? 'glass' : 'glass-light'}`}
                  >
                    <div className="p-3">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search movies, genres..."
                        autoFocus
                        className={`w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-colors ${
                          isDark
                            ? 'bg-white/5 text-white placeholder-dark-muted focus:bg-white/10 border border-white/10 focus:border-primary/50'
                            : 'bg-gray-100 text-gray-900 placeholder-gray-400 focus:bg-gray-50 border border-gray-200 focus:border-primary/50'
                        }`}
                      />
                    </div>
                    {searchResults.length > 0 && (
                      <div className="px-2 pb-2">
                        {searchResults.map(movie => (
                          <button
                            key={movie.id}
                            onClick={() => handleMovieClick(movie.id)}
                            className={`w-full flex items-center gap-3 p-2.5 rounded-xl transition-colors text-left ${
                              isDark ? 'hover:bg-white/5' : 'hover:bg-gray-50'
                            }`}
                          >
                            <img src={movie.poster} alt={movie.title} className="w-10 h-14 rounded-lg object-cover" />
                            <div>
                              <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{movie.title}</p>
                              <p className={`text-xs ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>{movie.genre.slice(0, 2).join(', ')}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                    {searchQuery && searchResults.length === 0 && (
                      <p className={`px-4 pb-3 text-sm ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>No movies found</p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Favorites */}
            <Link to="/favorites">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative p-2.5 rounded-xl transition-colors ${isDark ? 'hover:bg-white/10 text-dark-muted hover:text-white' : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'}`}
              >
                <Heart className="w-5 h-5" />
                {favorites.length > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                  >
                    {favorites.length}
                  </motion.span>
                )}
              </motion.div>
            </Link>

            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className={`p-2.5 rounded-xl transition-colors ${isDark ? 'hover:bg-white/10 text-dark-muted hover:text-white' : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'}`}
            >
              <AnimatePresence mode="wait">
                {isDark ? (
                  <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                    <Sun className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                    <Moon className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile Menu */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2.5 rounded-xl transition-colors ${isDark ? 'hover:bg-white/10 text-dark-muted' : 'hover:bg-gray-100 text-gray-600'}`}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className={`py-4 space-y-1 border-t ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${isDark ? 'text-dark-muted hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}`}>
                  Home
                </Link>
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${isDark ? 'text-dark-muted hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}`}>
                  Movies
                </Link>
                <Link to="/favorites" onClick={() => setIsMobileMenuOpen(false)} className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${isDark ? 'text-dark-muted hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}`}>
                  Favorites ({favorites.length})
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
