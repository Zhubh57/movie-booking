const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
const seatsPerRow = 14;

const seatCategories = {
  'A': 'platinum', 'B': 'platinum', 'C': 'platinum',
  'D': 'gold', 'E': 'gold', 'F': 'gold', 'G': 'gold',
  'H': 'silver', 'I': 'silver', 'J': 'silver'
};

// Generate a deterministic set of booked seats based on showtime id
const generateBookedSeats = (showtimeId) => {
  const booked = new Set();
  // Simple hash from showtime id to generate consistent "random" booked seats
  let seed = 0;
  for (let i = 0; i < showtimeId.length; i++) {
    seed = ((seed << 5) - seed) + showtimeId.charCodeAt(i);
    seed = seed & seed;
  }

  const numBooked = 15 + Math.abs(seed % 25); // 15-40 booked seats
  for (let i = 0; i < numBooked; i++) {
    const pseudoRand = Math.abs((seed * (i + 1) * 2654435761) % (rows.length * seatsPerRow));
    const rowIdx = pseudoRand % rows.length;
    const seatIdx = (pseudoRand >> 3) % seatsPerRow;
    booked.add(`${rows[rowIdx]}${seatIdx + 1}`);
  }
  return booked;
};

export const generateSeatLayout = (showtimeId) => {
  const bookedSeats = generateBookedSeats(showtimeId);

  return rows.map(row => ({
    row,
    category: seatCategories[row],
    seats: Array.from({ length: seatsPerRow }, (_, i) => {
      const seatNumber = i + 1;
      const seatId = `${row}${seatNumber}`;
      // Create aisle gap (no seat at positions 4 and 11 for realism)
      const isAisle = seatNumber === 4 || seatNumber === 11;
      return {
        id: seatId,
        row,
        number: seatNumber,
        category: seatCategories[row],
        status: isAisle ? 'aisle' : bookedSeats.has(seatId) ? 'booked' : 'available',
        price: 0 // Will be set based on showtime
      };
    })
  }));
};

export const getCategoryLabel = (category) => {
  switch (category) {
    case 'platinum': return 'Platinum';
    case 'gold': return 'Gold';
    case 'silver': return 'Silver';
    default: return category;
  }
};

export const getCategoryColor = (category) => {
  switch (category) {
    case 'platinum': return '#A78BFA';
    case 'gold': return '#FBBF24';
    case 'silver': return '#9CA3AF';
    default: return '#6B7280';
  }
};
