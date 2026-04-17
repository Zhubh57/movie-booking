import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useBooking } from '../context/BookingContext';
import { getMovieById } from '../data/movies';
import ShowtimeSelector from '../components/ShowtimeSelector';

const ShowtimeSelectionPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { selectedTheater, selectedShowtime, setMovie } = useBooking();

  const movie = getMovieById(id);

  if (!movie) {
    navigate('/');
    return null;
  }

  // Ensure movie is set in context
  if (!useBooking().selectedMovie || useBooking().selectedMovie.id !== movie.id) {
    setMovie(movie);
  }

  const handleProceed = () => {
    if (selectedTheater && selectedShowtime) {
      navigate(`/seats/${movie.id}`);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className={`p-2 rounded-xl transition-colors ${isDark ? 'hover:bg-white/10 text-dark-muted hover:text-white' : 'hover:bg-gray-100 text-gray-600'}`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <img src={movie.poster} alt={movie.title} className="w-12 h-16 rounded-lg object-cover" />
            <div>
              <h1 className={`text-xl md:text-2xl font-bold font-[Outfit] ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {movie.title}
              </h1>
              <p className={`text-sm ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>
                {movie.genre.join(', ')} • {movie.duration}
              </p>
            </div>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {['Showtime', 'Seats', 'Summary'].map((step, idx) => (
            <div key={step} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
                idx === 0
                  ? 'gradient-primary text-white'
                  : isDark
                    ? 'bg-dark-card text-dark-muted border border-dark-border'
                    : 'bg-gray-100 text-gray-400 border border-gray-200'
              }`}>
                <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px] font-bold">
                  {idx + 1}
                </span>
                {step}
              </div>
              {idx < 2 && (
                <ChevronRight className={`w-4 h-4 ${isDark ? 'text-dark-border' : 'text-gray-300'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Showtime Selector */}
        <ShowtimeSelector />
      </div>

      {/* Bottom Bar */}
      {selectedTheater && selectedShowtime && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className={`fixed bottom-0 left-0 right-0 z-40 border-t ${isDark ? 'glass border-dark-border' : 'glass-light border-gray-200 shadow-lg'}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div>
              <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{selectedTheater.name}</p>
              <p className={`text-xs ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>
                {selectedShowtime.time} • {selectedShowtime.format}
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleProceed}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white gradient-primary shadow-lg shadow-red-500/30"
            >
              Select Seats
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ShowtimeSelectionPage;
