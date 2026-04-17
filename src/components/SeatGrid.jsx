import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { generateSeatLayout, getCategoryLabel, getCategoryColor } from '../data/seats';
import { useBooking } from '../context/BookingContext';

const SeatGrid = ({ showtimeId, prices }) => {
  const { isDark } = useTheme();
  const { selectedSeats, toggleSeat } = useBooking();

  const layout = useMemo(() => generateSeatLayout(showtimeId), [showtimeId]);

  const selectedIds = new Set(selectedSeats.map(s => s.id));

  const getSeatStyle = (seat) => {
    if (seat.status === 'aisle') return 'invisible';
    if (seat.status === 'booked') {
      return isDark
        ? 'bg-gray-700/50 text-gray-600 cursor-not-allowed border-gray-700'
        : 'bg-gray-300 text-gray-400 cursor-not-allowed border-gray-300';
    }
    if (selectedIds.has(seat.id)) {
      return 'bg-seat-selected text-white border-seat-selected shadow-lg shadow-blue-500/30 scale-110';
    }
    // Available - color by category
    const cat = seat.category;
    if (cat === 'platinum') {
      return isDark
        ? 'bg-transparent border-platinum text-platinum hover:bg-platinum/20 cursor-pointer'
        : 'bg-purple-50 border-platinum text-purple-700 hover:bg-purple-100 cursor-pointer';
    }
    if (cat === 'gold') {
      return isDark
        ? 'bg-transparent border-gold text-gold hover:bg-gold/20 cursor-pointer'
        : 'bg-yellow-50 border-gold text-yellow-700 hover:bg-yellow-100 cursor-pointer';
    }
    return isDark
      ? 'bg-transparent border-silver text-silver hover:bg-silver/20 cursor-pointer'
      : 'bg-gray-50 border-silver text-gray-600 hover:bg-gray-100 cursor-pointer';
  };

  const handleSeatClick = (seat) => {
    if (seat.status === 'booked' || seat.status === 'aisle') return;
    const price = prices[seat.category] || 0;
    toggleSeat({ ...seat, price });
  };

  // Group rows by category for labels
  let lastCategory = '';

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Screen */}
      <div className="mb-8 text-center">
        <div className="relative mx-auto w-3/4 h-2 rounded-t-full bg-gradient-to-r from-transparent via-primary/60 to-transparent mb-1" />
        <div className="relative mx-auto w-2/3">
          <div className="h-8 rounded-b-[100%] bg-gradient-to-b from-primary/20 to-transparent" />
        </div>
        <p className={`text-xs font-medium uppercase tracking-widest mt-1 ${isDark ? 'text-dark-muted' : 'text-gray-400'}`}>
          Screen This Way
        </p>
      </div>

      {/* Seat Grid */}
      <div className="space-y-1.5">
        {layout.map((rowData) => {
          const showCategoryLabel = rowData.category !== lastCategory;
          lastCategory = rowData.category;

          return (
            <div key={rowData.row}>
              {/* Category divider */}
              {showCategoryLabel && (
                <div className="flex items-center gap-3 my-3">
                  <div className={`flex-1 h-px ${isDark ? 'bg-dark-border' : 'bg-gray-200'}`} />
                  <span
                    className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full"
                    style={{
                      color: getCategoryColor(rowData.category),
                      backgroundColor: `${getCategoryColor(rowData.category)}15`
                    }}
                  >
                    {getCategoryLabel(rowData.category)} — ₹{prices[rowData.category]}
                  </span>
                  <div className={`flex-1 h-px ${isDark ? 'bg-dark-border' : 'bg-gray-200'}`} />
                </div>
              )}

              <div className="flex items-center justify-center gap-[3px] md:gap-1">
                {/* Row label */}
                <span className={`w-6 text-center text-xs font-semibold ${isDark ? 'text-dark-muted' : 'text-gray-400'}`}>
                  {rowData.row}
                </span>

                {rowData.seats.map((seat) => (
                  <motion.button
                    key={seat.id}
                    whileHover={seat.status === 'available' ? { scale: 1.2 } : {}}
                    whileTap={seat.status === 'available' ? { scale: 0.9 } : {}}
                    onClick={() => handleSeatClick(seat)}
                    disabled={seat.status === 'booked' || seat.status === 'aisle'}
                    className={`w-6 h-6 md:w-7 md:h-7 rounded-t-lg text-[9px] md:text-[10px] font-semibold border-2 transition-all duration-200 flex items-center justify-center ${getSeatStyle(seat)}`}
                  >
                    {seat.status !== 'aisle' && seat.number}
                  </motion.button>
                ))}

                {/* Row label right */}
                <span className={`w-6 text-center text-xs font-semibold ${isDark ? 'text-dark-muted' : 'text-gray-400'}`}>
                  {rowData.row}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
        <div className="flex items-center gap-2">
          <div className={`w-5 h-5 rounded-t-md border-2 ${isDark ? 'border-success bg-transparent' : 'border-green-500 bg-green-50'}`} />
          <span className={`text-xs ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-t-md bg-seat-selected border-2 border-seat-selected" />
          <span className={`text-xs ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className={`w-5 h-5 rounded-t-md ${isDark ? 'bg-gray-700/50 border-2 border-gray-700' : 'bg-gray-300 border-2 border-gray-300'}`} />
          <span className={`text-xs ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>Booked</span>
        </div>
      </div>
    </div>
  );
};

export default SeatGrid;
