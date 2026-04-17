import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock, Globe, Calendar, Heart, ChevronLeft, Ticket } from 'lucide-react';
import { getMovieById, getNowShowing } from '../data/movies';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import { useBooking } from '../context/BookingContext';
import MovieCard from '../components/MovieCard';

const MovieDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { setMovie } = useBooking();

  const movie = getMovieById(id);

  if (!movie) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Movie not found</h2>
          <Link to="/" className="text-primary hover:underline">Go back home</Link>
        </div>
      </div>
    );
  }

  const favorited = isFavorite(movie.id);
  const similarMovies = getNowShowing().filter(m => m.id !== movie.id && m.genre.some(g => movie.genre.includes(g))).slice(0, 4);

  const handleBookTickets = () => {
    setMovie(movie);
    navigate(`/showtimes/${movie.id}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[450px] md:h-[550px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url(${movie.backdrop})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent" />
        </div>

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-end pb-10">
          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="absolute top-24 left-4 sm:left-6 lg:left-8 flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 backdrop-blur-md text-white text-sm hover:bg-white/20 transition-colors border border-white/10"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>

          <div className="flex flex-col md:flex-row items-start gap-6 w-full">
            {/* Poster */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-shrink-0"
            >
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-48 md:w-56 rounded-2xl shadow-2xl shadow-black/50 border-2 border-white/10"
              />
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-4 flex-1"
            >
              <div className="flex items-start justify-between gap-4">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-[Outfit] text-white leading-tight">
                  {movie.title}
                </h1>
                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                  onClick={() => toggleFavorite(movie.id)}
                  className={`flex-shrink-0 p-3 rounded-full transition-all ${
                    favorited
                      ? 'bg-primary text-white shadow-lg shadow-primary/30'
                      : 'bg-white/10 backdrop-blur-md text-white/70 hover:text-white hover:bg-white/20'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${favorited ? 'fill-white' : ''}`} />
                </motion.button>
              </div>

              {/* Meta Badges */}
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent/20 backdrop-blur-sm border border-accent/30">
                  <Star className="w-4 h-4 text-accent fill-accent" />
                  <span className="text-white font-semibold text-sm">{movie.rating}/10</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/10">
                  <Clock className="w-4 h-4 text-white/70" />
                  <span className="text-white/80 text-sm">{movie.duration}</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/10">
                  <Globe className="w-4 h-4 text-white/70" />
                  <span className="text-white/80 text-sm">{movie.language}</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/10">
                  <Calendar className="w-4 h-4 text-white/70" />
                  <span className="text-white/80 text-sm">{new Date(movie.releaseDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
              </div>

              {/* Genre Tags */}
              <div className="flex flex-wrap gap-2">
                {movie.genre.map(g => (
                  <span key={g} className="px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/30">
                    {g}
                  </span>
                ))}
              </div>

              {/* Director */}
              <p className="text-white/60 text-sm">
                Directed by <span className="text-white font-medium">{movie.director}</span>
              </p>

              {/* Book Button (visible on desktop) */}
              {movie.status === 'nowShowing' && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleBookTickets}
                  className="hidden md:flex items-center gap-2 px-8 py-3 rounded-xl font-semibold text-white gradient-primary shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transition-shadow"
                >
                  <Ticket className="w-5 h-5" />
                  Book Tickets
                </motion.button>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left: Description + Cast */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div>
              <h2 className={`text-xl font-bold font-[Outfit] mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                About the Movie
              </h2>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-dark-muted' : 'text-gray-600'}`}>
                {movie.description}
              </p>
            </div>

            {/* Cast */}
            <div>
              <h2 className={`text-xl font-bold font-[Outfit] mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Cast
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {movie.cast.map((member, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`text-center p-4 rounded-2xl ${isDark ? 'bg-dark-card border border-dark-border' : 'bg-white border border-gray-200 shadow-sm'}`}
                  >
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-16 h-16 rounded-full mx-auto mb-3 object-cover border-2 border-primary/30"
                    />
                    <p className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{member.name}</p>
                    <p className={`text-xs mt-0.5 ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>{member.role}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Mobile Book Button + Quick Info */}
          <div className="space-y-6">
            {movie.status === 'nowShowing' && (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleBookTickets}
                className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-white gradient-primary shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transition-shadow text-lg md:hidden"
              >
                <Ticket className="w-5 h-5" />
                Book Tickets
              </motion.button>
            )}

            {movie.status === 'comingSoon' && (
              <div className={`text-center p-6 rounded-2xl border ${isDark ? 'bg-dark-card border-dark-border' : 'bg-white border-gray-200'}`}>
                <p className="text-accent font-semibold text-lg mb-2">🎬 Coming Soon</p>
                <p className={`text-sm ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>
                  Releasing on {new Date(movie.releaseDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            )}

            {/* Quick Info Card */}
            <div className={`rounded-2xl p-5 border ${isDark ? 'bg-dark-card border-dark-border' : 'bg-white border-gray-200 shadow-sm'}`}>
              <h3 className={`font-semibold font-[Outfit] mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Quick Info</h3>
              <div className="space-y-3">
                {[
                  { label: 'Release Date', value: new Date(movie.releaseDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) },
                  { label: 'Duration', value: movie.duration },
                  { label: 'Language', value: movie.language },
                  { label: 'Rating', value: `${movie.rating}/10` },
                  { label: 'Director', value: movie.director },
                  { label: 'Genre', value: movie.genre.join(', ') }
                ].map(item => (
                  <div key={item.label} className="flex justify-between">
                    <span className={`text-sm ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>{item.label}</span>
                    <span className={`text-sm font-medium text-right ${isDark ? 'text-white' : 'text-gray-900'}`}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Similar Movies */}
        {similarMovies.length > 0 && (
          <div className="mt-16">
            <h2 className={`text-2xl font-bold font-[Outfit] mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Similar Movies
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
              {similarMovies.map((movie, index) => (
                <MovieCard key={movie.id} movie={movie} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetailsPage;
