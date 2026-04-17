import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Armchair, Ticket } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useBooking } from '../context/BookingContext';

const BookingSummaryCard = () => {
  const { isDark } = useTheme();
  const { selectedMovie, selectedTheater, selectedShowtime, selectedDate, selectedSeats, totalPrice } = useBooking();

  if (!selectedMovie) return null;

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl overflow-hidden ${isDark ? 'bg-dark-card border border-dark-border' : 'bg-white border border-gray-200 shadow-lg'}`}
    >
      {/* Movie Header */}
      <div className="relative h-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${selectedMovie.backdrop || selectedMovie.poster})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/80" />
        </div>
        <div className="relative h-full flex items-end p-4">
          <div className="flex items-end gap-3">
            <img
              src={selectedMovie.poster}
              alt={selectedMovie.title}
              className="w-14 h-20 rounded-lg object-cover border-2 border-white/20 shadow-lg"
            />
            <div>
              <h3 className="text-white font-bold font-[Outfit] text-lg leading-tight">{selectedMovie.title}</h3>
              <p className="text-white/60 text-xs mt-0.5">{selectedMovie.genre.join(' • ')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Ticket Details */}
      <div className="p-4 space-y-3">
        {/* Dashed divider (ticket perforation) */}
        <div className="ticket-edge">
          <div className={`border-t-2 border-dashed ${isDark ? 'border-dark-border' : 'border-gray-200'}`} />
        </div>

        {selectedTheater && (
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{selectedTheater.name}</p>
              <p className={`text-xs ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>{selectedTheater.location}</p>
            </div>
          </div>
        )}

        {selectedDate && (
          <div className="flex items-center gap-3">
            <Calendar className="w-4 h-4 text-primary flex-shrink-0" />
            <p className={`text-sm ${isDark ? 'text-dark-text' : 'text-gray-700'}`}>{formatDate(selectedDate)}</p>
          </div>
        )}

        {selectedShowtime && (
          <div className="flex items-center gap-3">
            <Clock className="w-4 h-4 text-primary flex-shrink-0" />
            <p className={`text-sm ${isDark ? 'text-dark-text' : 'text-gray-700'}`}>
              {selectedShowtime.time} • {selectedShowtime.format}
            </p>
          </div>
        )}

        {selectedSeats.length > 0 && (
          <>
            <div className="flex items-start gap-3">
              <Armchair className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {selectedSeats.length} Seat{selectedSeats.length > 1 ? 's' : ''}
                </p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedSeats.map(seat => (
                    <span
                      key={seat.id}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-seat-selected/20 text-seat-selected"
                    >
                      {seat.id}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className={`border-t-2 border-dashed pt-3 ${isDark ? 'border-dark-border' : 'border-gray-200'}`}>
              <div className="space-y-1.5">
                {/* Group by category */}
                {['platinum', 'gold', 'silver'].map(cat => {
                  const catSeats = selectedSeats.filter(s => s.category === cat);
                  if (catSeats.length === 0) return null;
                  const catTotal = catSeats.reduce((sum, s) => sum + s.price, 0);
                  return (
                    <div key={cat} className="flex justify-between text-sm">
                      <span className={isDark ? 'text-dark-muted' : 'text-gray-500'}>
                        {cat.charAt(0).toUpperCase() + cat.slice(1)} × {catSeats.length}
                      </span>
                      <span className={isDark ? 'text-dark-text' : 'text-gray-700'}>₹{catTotal}</span>
                    </div>
                  );
                })}
                <div className="flex justify-between text-sm">
                  <span className={isDark ? 'text-dark-muted' : 'text-gray-500'}>Convenience Fee</span>
                  <span className={isDark ? 'text-dark-text' : 'text-gray-700'}>₹{Math.round(totalPrice * 0.05)}</span>
                </div>
              </div>

              <div className={`flex justify-between items-center mt-3 pt-3 border-t ${isDark ? 'border-dark-border' : 'border-gray-200'}`}>
                <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Total</span>
                <span className="text-xl font-bold text-gradient">₹{totalPrice + Math.round(totalPrice * 0.05)}</span>
              </div>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default BookingSummaryCard;
