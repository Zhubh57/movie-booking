import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Wifi, Speaker, Armchair, Car, Utensils, Monitor, Tv } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useBooking } from '../context/BookingContext';
import { theaters } from '../data/theaters';

const amenityIcons = {
  'IMAX': Monitor,
  'Dolby Atmos': Speaker,
  'Dolby 7.1': Speaker,
  'Recliner': Armchair,
  'F&B': Utensils,
  'Gourmet F&B': Utensils,
  'Parking': Car,
  'Valet Parking': Car,
  'Lounge': Armchair,
  'VIP Lounge': Armchair,
  'Luxury Seating': Armchair,
  '4K Laser': Tv,
  '4K Projection': Tv,
  '4DX': Monitor,
  'Metro Connectivity': MapPin,
};

const ShowtimeSelector = () => {
  const { isDark } = useTheme();
  const { selectedDate, setDate, selectedTheater, setTheater, selectedShowtime, setShowtime } = useBooking();

  // Generate next 7 days
  const dates = useMemo(() => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      days.push({
        value: d.toISOString().split('T')[0],
        day: d.toLocaleDateString('en-US', { weekday: 'short' }),
        date: d.getDate(),
        month: d.toLocaleDateString('en-US', { month: 'short' }),
        isToday: i === 0
      });
    }
    return days;
  }, []);

  const getFormatColor = (format) => {
    if (format.includes('IMAX')) return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
    if (format.includes('4DX')) return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
    if (format.includes('3D')) return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    return isDark ? 'bg-white/5 text-dark-muted border-white/10' : 'bg-gray-100 text-gray-600 border-gray-200';
  };

  return (
    <div className="space-y-6">
      {/* Date Selector */}
      <div>
        <h3 className={`text-sm font-semibold uppercase tracking-wider mb-3 ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>
          Select Date
        </h3>
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
          {dates.map((d) => (
            <motion.button
              key={d.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setDate(d.value)}
              className={`flex-shrink-0 flex flex-col items-center px-4 py-3 rounded-xl transition-all border ${
                selectedDate === d.value
                  ? 'gradient-primary text-white border-primary shadow-lg shadow-red-500/20'
                  : isDark
                    ? 'bg-dark-card border-dark-border text-dark-muted hover:border-primary/50 hover:text-white'
                    : 'bg-white border-gray-200 text-gray-600 hover:border-primary/50'
              }`}
            >
              <span className="text-[10px] font-medium uppercase">{d.isToday ? 'Today' : d.day}</span>
              <span className="text-lg font-bold">{d.date}</span>
              <span className="text-[10px] uppercase">{d.month}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Theater List */}
      <div className="space-y-4">
        {theaters.map((theater) => (
          <motion.div
            key={theater.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-2xl border p-4 md:p-5 transition-all ${
              selectedTheater?.id === theater.id
                ? isDark
                  ? 'border-primary/50 bg-primary/5'
                  : 'border-primary/50 bg-red-50/50'
                : isDark
                  ? 'border-dark-border bg-dark-card hover:border-dark-muted/30'
                  : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            {/* Theater Info */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
              <div>
                <h3 className={`font-semibold text-base font-[Outfit] ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {theater.name}
                </h3>
                <div className="flex items-center gap-1.5 mt-1">
                  <MapPin className={`w-3 h-3 ${isDark ? 'text-dark-muted' : 'text-gray-400'}`} />
                  <span className={`text-xs ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>{theater.location}</span>
                </div>
              </div>
              {/* Amenities */}
              <div className="flex items-center gap-2 flex-wrap">
                {theater.amenities.slice(0, 4).map(amenity => {
                  const Icon = amenityIcons[amenity] || Monitor;
                  return (
                    <div
                      key={amenity}
                      className={`flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-medium ${
                        isDark ? 'bg-white/5 text-dark-muted' : 'bg-gray-100 text-gray-500'
                      }`}
                      title={amenity}
                    >
                      <Icon className="w-3 h-3" />
                      <span className="hidden sm:inline">{amenity}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Showtimes */}
            <div className="flex flex-wrap gap-2">
              {theater.showtimes.map((st) => (
                <motion.button
                  key={st.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setTheater(theater);
                    setShowtime(st);
                  }}
                  className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                    selectedShowtime?.id === st.id && selectedTheater?.id === theater.id
                      ? 'gradient-primary text-white border-primary shadow-lg shadow-red-500/20'
                      : isDark
                        ? 'border-dark-border text-white hover:border-primary/50 hover:text-primary bg-dark-surface'
                        : 'border-gray-200 text-gray-700 hover:border-primary/50 hover:text-primary bg-gray-50'
                  }`}
                >
                  <span className="block">{st.time}</span>
                  <span className={`block text-[10px] mt-0.5 px-1.5 py-0.5 rounded ${getFormatColor(st.format)}`}>
                    {st.format}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ShowtimeSelector;
