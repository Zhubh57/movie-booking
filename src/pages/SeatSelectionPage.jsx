import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useBooking } from '../context/BookingContext';
import SeatGrid from '../components/SeatGrid';
import BookingSummaryCard from '../components/BookingSummaryCard';

const SeatSelectionPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { selectedMovie, selectedTheater, selectedShowtime, selectedSeats, totalPrice } = useBooking();

  // Redirect if no booking state
  if (!selectedMovie || !selectedTheater || !selectedShowtime) {
    navigate(`/showtimes/${id}`);
    return null;
  }

  const handleProceed = () => {
    if (selectedSeats.length > 0) {
      navigate(`/booking-summary/${id}`);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate(-1)}
            className={`p-2 rounded-xl transition-colors ${isDark ? 'hover:bg-white/10 text-dark-muted hover:text-white' : 'hover:bg-gray-100 text-gray-600'}`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className={`text-xl md:text-2xl font-bold font-[Outfit] ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Select Seats
            </h1>
            <p className={`text-sm ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>
              {selectedMovie.title} • {selectedTheater.name} • {selectedShowtime.time}
            </p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {['Showtime', 'Seats', 'Summary'].map((step, idx) => (
            <div key={step} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
                idx <= 1
                  ? idx === 1
                    ? 'gradient-primary text-white'
                    : isDark ? 'bg-success/20 text-success border border-success/30' : 'bg-green-100 text-green-600 border border-green-200'
                  : isDark
                    ? 'bg-dark-card text-dark-muted border border-dark-border'
                    : 'bg-gray-100 text-gray-400 border border-gray-200'
              }`}>
                <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px] font-bold">
                  {idx < 1 ? '✓' : idx + 1}
                </span>
                {step}
              </div>
              {idx < 2 && (
                <ChevronRight className={`w-4 h-4 ${isDark ? 'text-dark-border' : 'text-gray-300'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Seat Grid */}
          <div className="lg:col-span-2">
            <div className={`rounded-2xl p-4 md:p-6 border ${isDark ? 'bg-dark-card border-dark-border' : 'bg-white border-gray-200 shadow-sm'}`}>
              <SeatGrid
                showtimeId={selectedShowtime.id}
                prices={selectedShowtime.price}
              />
            </div>
          </div>

          {/* Summary Sidebar */}
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <BookingSummaryCard />

              {selectedSeats.length > 0 && (
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleProceed}
                  className="w-full mt-4 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white gradient-primary shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transition-shadow"
                >
                  Proceed — ₹{totalPrice + Math.round(totalPrice * 0.05)}
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              )}

              <p className={`text-center text-xs mt-3 ${isDark ? 'text-dark-muted' : 'text-gray-400'}`}>
                Max 10 seats per booking
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Bar */}
      {selectedSeats.length > 0 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className={`fixed bottom-0 left-0 right-0 z-40 lg:hidden border-t ${isDark ? 'glass border-dark-border' : 'glass-light border-gray-200 shadow-lg'}`}
        >
          <div className="px-4 py-4 flex items-center justify-between">
            <div>
              <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {selectedSeats.length} Seat{selectedSeats.length > 1 ? 's' : ''} Selected
              </p>
              <p className="text-lg font-bold text-gradient">₹{totalPrice + Math.round(totalPrice * 0.05)}</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleProceed}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white gradient-primary shadow-lg shadow-red-500/30"
            >
              Proceed
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default SeatSelectionPage;
