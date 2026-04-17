import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, CreditCard, Download, CheckCircle, PartyPopper, Home } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useBooking } from '../context/BookingContext';
import BookingSummaryCard from '../components/BookingSummaryCard';

// Simple confetti component
const Confetti = () => {
  const colors = ['#DC2626', '#F59E0B', '#10B981', '#3B82F6', '#A78BFA', '#FBBF24'];
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {Array.from({ length: 50 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{
            x: Math.random() * window.innerWidth,
            y: -20,
            rotate: 0,
            opacity: 1
          }}
          animate={{
            y: window.innerHeight + 20,
            rotate: Math.random() * 720 - 360,
            opacity: 0
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            delay: Math.random() * 0.5,
            ease: 'easeOut'
          }}
          className="absolute w-3 h-3 rounded-sm"
          style={{
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
            left: `${Math.random() * 100}%`
          }}
        />
      ))}
    </div>
  );
};

const BookingSummaryPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { selectedMovie, selectedTheater, selectedShowtime, selectedSeats, totalPrice, completeBooking, resetBooking, bookingComplete } = useBooking();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);

  // Redirect if no booking state
  if (!selectedMovie || !selectedTheater || !selectedShowtime || selectedSeats.length === 0) {
    navigate(`/showtimes/${id}`);
    return null;
  }

  const handlePayment = () => {
    setShowPaymentModal(true);
    setPaymentProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setPaymentProcessing(false);
      setShowConfetti(true);
      completeBooking();

      setTimeout(() => setShowConfetti(false), 4000);
    }, 2500);
  };

  const handleGoHome = () => {
    resetBooking();
    navigate('/');
  };

  const bookingId = `CB${Date.now().toString(36).toUpperCase()}`;

  return (
    <div className="min-h-screen pt-20 pb-12">
      {showConfetti && <Confetti />}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        {!bookingComplete && (
          <>
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={() => navigate(-1)}
                className={`p-2 rounded-xl transition-colors ${isDark ? 'hover:bg-white/10 text-dark-muted hover:text-white' : 'hover:bg-gray-100 text-gray-600'}`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className={`text-xl md:text-2xl font-bold font-[Outfit] ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Booking Summary
                </h1>
                <p className={`text-sm ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>
                  Review your booking details
                </p>
              </div>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center justify-center gap-2 mb-8">
              {['Showtime', 'Seats', 'Summary'].map((step, idx) => (
                <div key={step} className="flex items-center gap-2">
                  <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
                    idx === 2
                      ? 'gradient-primary text-white'
                      : isDark ? 'bg-success/20 text-success border border-success/30' : 'bg-green-100 text-green-600 border border-green-200'
                  }`}>
                    <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px] font-bold">
                      {idx < 2 ? '✓' : idx + 1}
                    </span>
                    {step}
                  </div>
                  {idx < 2 && (
                    <ChevronRight className={`w-4 h-4 ${isDark ? 'text-dark-border' : 'text-gray-300'}`} />
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        {/* Booking Complete State */}
        {bookingComplete ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-success/20 flex items-center justify-center mb-4">
                <CheckCircle className="w-10 h-10 text-success" />
              </div>
            </motion.div>

            <div>
              <h2 className={`text-2xl md:text-3xl font-bold font-[Outfit] ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Booking Confirmed! 🎉
              </h2>
              <p className={`text-sm mt-2 ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>
                Your booking ID: <span className="font-mono font-bold text-primary">{bookingId}</span>
              </p>
            </div>

            {/* Summary Card */}
            <div className="max-w-md mx-auto">
              <BookingSummaryCard />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border ${
                  isDark ? 'border-dark-border text-white hover:bg-white/5' : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Download className="w-4 h-4" />
                Download Ticket
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleGoHome}
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white gradient-primary shadow-lg shadow-red-500/30"
              >
                <Home className="w-4 h-4" />
                Back to Home
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <>
            {/* Summary Card */}
            <BookingSummaryCard />

            {/* Pay Button */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handlePayment}
              className="w-full mt-6 flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-white gradient-primary shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transition-shadow text-lg"
            >
              <CreditCard className="w-5 h-5" />
              Proceed to Pay — ₹{totalPrice + Math.round(totalPrice * 0.05)}
            </motion.button>

            <p className={`text-center text-xs mt-3 ${isDark ? 'text-dark-muted' : 'text-gray-400'}`}>
              By proceeding, you agree to our Terms & Conditions
            </p>
          </>
        )}
      </div>

      {/* Payment Processing Modal */}
      <AnimatePresence>
        {showPaymentModal && paymentProcessing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className={`p-8 rounded-2xl text-center max-w-sm mx-4 ${isDark ? 'bg-dark-card border border-dark-border' : 'bg-white shadow-2xl'}`}
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full gradient-primary flex items-center justify-center animate-pulse-glow">
                <CreditCard className="w-8 h-8 text-white" />
              </div>
              <h3 className={`text-lg font-bold font-[Outfit] mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Processing Payment
              </h3>
              <p className={`text-sm ${isDark ? 'text-dark-muted' : 'text-gray-500'}`}>
                Please wait while we confirm your booking...
              </p>
              <div className="mt-4 w-full h-1.5 rounded-full bg-dark-border overflow-hidden">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2.5, ease: 'linear' }}
                  className="h-full gradient-primary rounded-full"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BookingSummaryPage;
