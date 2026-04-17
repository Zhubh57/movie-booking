export const theaters = [
  {
    id: 1,
    name: "CineMax IMAX",
    location: "Phoenix Mall, Whitefield",
    amenities: ["IMAX", "Dolby Atmos", "Recliner", "F&B"],
    showtimes: [
      { id: "s1", time: "10:00 AM", format: "IMAX 3D", price: { platinum: 550, gold: 420, silver: 280 } },
      { id: "s2", time: "01:30 PM", format: "IMAX 3D", price: { platinum: 600, gold: 450, silver: 300 } },
      { id: "s3", time: "05:00 PM", format: "IMAX 2D", price: { platinum: 500, gold: 380, silver: 250 } },
      { id: "s4", time: "09:00 PM", format: "IMAX 3D", price: { platinum: 650, gold: 480, silver: 320 } }
    ]
  },
  {
    id: 2,
    name: "PVR Luxe",
    location: "Orion Mall, Rajajinagar",
    amenities: ["4K Laser", "Dolby Atmos", "Luxury Seating", "Lounge"],
    showtimes: [
      { id: "s5", time: "11:00 AM", format: "2D", price: { platinum: 400, gold: 300, silver: 200 } },
      { id: "s6", time: "02:30 PM", format: "3D", price: { platinum: 480, gold: 360, silver: 240 } },
      { id: "s7", time: "06:15 PM", format: "2D", price: { platinum: 450, gold: 340, silver: 220 } },
      { id: "s8", time: "09:45 PM", format: "3D", price: { platinum: 520, gold: 400, silver: 260 } }
    ]
  },
  {
    id: 3,
    name: "INOX Megaplex",
    location: "Mantri Square, Malleswaram",
    amenities: ["Dolby Atmos", "4DX", "F&B", "Parking"],
    showtimes: [
      { id: "s9", time: "09:30 AM", format: "2D", price: { platinum: 350, gold: 260, silver: 180 } },
      { id: "s10", time: "12:45 PM", format: "4DX", price: { platinum: 700, gold: 550, silver: 400 } },
      { id: "s11", time: "04:00 PM", format: "2D", price: { platinum: 380, gold: 280, silver: 200 } },
      { id: "s12", time: "07:30 PM", format: "3D", price: { platinum: 450, gold: 340, silver: 230 } },
      { id: "s13", time: "10:30 PM", format: "2D", price: { platinum: 320, gold: 240, silver: 170 } }
    ]
  },
  {
    id: 4,
    name: "Cinepolis VIP",
    location: "ETA Mall, Electronic City",
    amenities: ["VIP Lounge", "Recliner", "Gourmet F&B", "Valet Parking"],
    showtimes: [
      { id: "s14", time: "10:30 AM", format: "2D", price: { platinum: 600, gold: 450, silver: 350 } },
      { id: "s15", time: "02:00 PM", format: "3D", price: { platinum: 700, gold: 530, silver: 400 } },
      { id: "s16", time: "06:00 PM", format: "2D", price: { platinum: 650, gold: 480, silver: 380 } },
      { id: "s17", time: "09:30 PM", format: "3D", price: { platinum: 750, gold: 560, silver: 420 } }
    ]
  },
  {
    id: 5,
    name: "Miraj Cinemas",
    location: "Royal Meenakshi Mall, Bannerghatta",
    amenities: ["Dolby 7.1", "Recliner", "F&B"],
    showtimes: [
      { id: "s18", time: "11:30 AM", format: "2D", price: { platinum: 300, gold: 220, silver: 150 } },
      { id: "s19", time: "03:00 PM", format: "2D", price: { platinum: 320, gold: 240, silver: 160 } },
      { id: "s20", time: "06:30 PM", format: "3D", price: { platinum: 380, gold: 280, silver: 200 } },
      { id: "s21", time: "10:00 PM", format: "2D", price: { platinum: 280, gold: 200, silver: 140 } }
    ]
  },
  {
    id: 6,
    name: "AGS Cinemas",
    location: "Garuda Mall, MG Road",
    amenities: ["Dolby Atmos", "4K Projection", "F&B", "Metro Connectivity"],
    showtimes: [
      { id: "s22", time: "10:00 AM", format: "2D", price: { platinum: 350, gold: 260, silver: 180 } },
      { id: "s23", time: "01:00 PM", format: "3D", price: { platinum: 420, gold: 320, silver: 220 } },
      { id: "s24", time: "04:30 PM", format: "2D", price: { platinum: 380, gold: 280, silver: 200 } },
      { id: "s25", time: "08:00 PM", format: "3D", price: { platinum: 450, gold: 340, silver: 240 } },
      { id: "s26", time: "11:00 PM", format: "2D", price: { platinum: 300, gold: 220, silver: 160 } }
    ]
  }
];

export const getTheaterById = (id) => theaters.find(t => t.id === parseInt(id));
