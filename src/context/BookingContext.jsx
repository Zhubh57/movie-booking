import { createContext, useContext, useReducer } from 'react';

const BookingContext = createContext();

const initialState = {
  selectedMovie: null,
  selectedTheater: null,
  selectedShowtime: null,
  selectedDate: new Date().toISOString().split('T')[0],
  selectedSeats: [],
  totalPrice: 0,
  bookingComplete: false
};

const bookingReducer = (state, action) => {
  switch (action.type) {
    case 'SET_MOVIE':
      return { ...state, selectedMovie: action.payload, selectedTheater: null, selectedShowtime: null, selectedSeats: [], totalPrice: 0 };
    case 'SET_THEATER':
      return { ...state, selectedTheater: action.payload, selectedShowtime: null, selectedSeats: [], totalPrice: 0 };
    case 'SET_SHOWTIME':
      return { ...state, selectedShowtime: action.payload, selectedSeats: [], totalPrice: 0 };
    case 'SET_DATE':
      return { ...state, selectedDate: action.payload };
    case 'TOGGLE_SEAT': {
      const seat = action.payload;
      const exists = state.selectedSeats.find(s => s.id === seat.id);
      let newSeats;
      if (exists) {
        newSeats = state.selectedSeats.filter(s => s.id !== seat.id);
      } else {
        if (state.selectedSeats.length >= 10) return state; // Max 10 seats
        newSeats = [...state.selectedSeats, seat];
      }
      const totalPrice = newSeats.reduce((sum, s) => sum + s.price, 0);
      return { ...state, selectedSeats: newSeats, totalPrice };
    }
    case 'COMPLETE_BOOKING':
      return { ...state, bookingComplete: true };
    case 'RESET_BOOKING':
      return { ...initialState };
    default:
      return state;
  }
};

export const BookingProvider = ({ children }) => {
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  const setMovie = (movie) => dispatch({ type: 'SET_MOVIE', payload: movie });
  const setTheater = (theater) => dispatch({ type: 'SET_THEATER', payload: theater });
  const setShowtime = (showtime) => dispatch({ type: 'SET_SHOWTIME', payload: showtime });
  const setDate = (date) => dispatch({ type: 'SET_DATE', payload: date });
  const toggleSeat = (seat) => dispatch({ type: 'TOGGLE_SEAT', payload: seat });
  const completeBooking = () => dispatch({ type: 'COMPLETE_BOOKING' });
  const resetBooking = () => dispatch({ type: 'RESET_BOOKING' });

  return (
    <BookingContext.Provider value={{
      ...state,
      setMovie,
      setTheater,
      setShowtime,
      setDate,
      toggleSeat,
      completeBooking,
      resetBooking
    }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) throw new Error('useBooking must be used within BookingProvider');
  return context;
};
