import type { Flight, Hotel, Booking, Review, Destination, Seat, PriceHistory, Recommendation } from "./types"

export const mockFlights: Flight[] = [
  {
    id: "fl-1",
    airline: "Air India",
    airlineLogo: "AI",
    flightNumber: "AI-302",
    source: "New Delhi",
    sourceCode: "DEL",
    destination: "Mumbai",
    destinationCode: "BOM",
    departureTime: "06:00",
    arrivalTime: "08:15",
    duration: "2h 15m",
    price: 4500,
    seatsAvailable: 45,
    status: "On Time",
    stops: 0,
    class: "Economy",
  },
  {
    id: "fl-2",
    airline: "IndiGo",
    airlineLogo: "6E",
    flightNumber: "6E-201",
    source: "New Delhi",
    sourceCode: "DEL",
    destination: "Mumbai",
    destinationCode: "BOM",
    departureTime: "09:30",
    arrivalTime: "12:00",
    duration: "2h 30m",
    price: 3800,
    seatsAvailable: 12,
    status: "Delayed",
    delayInfo: "Delayed by 1h due to weather",
    stops: 0,
    class: "Economy",
  },
  {
    id: "fl-3",
    airline: "SpiceJet",
    airlineLogo: "SG",
    flightNumber: "SG-118",
    source: "New Delhi",
    sourceCode: "DEL",
    destination: "Mumbai",
    destinationCode: "BOM",
    departureTime: "14:00",
    arrivalTime: "16:45",
    duration: "2h 45m",
    price: 3200,
    seatsAvailable: 30,
    status: "On Time",
    stops: 0,
    class: "Economy",
  },
  {
    id: "fl-4",
    airline: "Vistara",
    airlineLogo: "UK",
    flightNumber: "UK-945",
    source: "New Delhi",
    sourceCode: "DEL",
    destination: "Mumbai",
    destinationCode: "BOM",
    departureTime: "18:00",
    arrivalTime: "20:30",
    duration: "2h 30m",
    price: 6200,
    seatsAvailable: 8,
    status: "On Time",
    stops: 0,
    class: "Business",
  },
  {
    id: "fl-5",
    airline: "GoAir",
    airlineLogo: "G8",
    flightNumber: "G8-510",
    source: "New Delhi",
    sourceCode: "DEL",
    destination: "Mumbai",
    destinationCode: "BOM",
    departureTime: "21:00",
    arrivalTime: "23:45",
    duration: "2h 45m",
    price: 2900,
    seatsAvailable: 52,
    status: "On Time",
    stops: 1,
    class: "Economy",
  },
  {
    id: "fl-6",
    airline: "Air India",
    airlineLogo: "AI",
    flightNumber: "AI-680",
    source: "Mumbai",
    sourceCode: "BOM",
    destination: "Bangalore",
    destinationCode: "BLR",
    departureTime: "07:15",
    arrivalTime: "09:00",
    duration: "1h 45m",
    price: 3600,
    seatsAvailable: 20,
    status: "On Time",
    stops: 0,
    class: "Economy",
  },
]

export const mockHotels: Hotel[] = [
  {
    id: "ht-1",
    name: "The Taj Mahal Palace",
    location: "Mumbai, Maharashtra",
    image: "/images/hotel-1.jpg",
    rating: 4.8,
    reviewCount: 2345,
    pricePerNight: 15000,
    originalPrice: 18000,
    amenities: ["WiFi", "Pool", "Spa", "Restaurant", "Gym", "Parking"],
    roomTypes: [
      { id: "rt-1", name: "Deluxe Room", price: 15000, capacity: 2, amenities: ["King Bed", "City View", "Mini Bar"], image: "/images/room-1.jpg" },
      { id: "rt-2", name: "Superior Suite", price: 25000, capacity: 3, amenities: ["King Bed", "Sea View", "Living Room", "Mini Bar"], image: "/images/room-2.jpg" },
      { id: "rt-3", name: "Presidential Suite", price: 50000, capacity: 4, amenities: ["King Bed", "Panoramic View", "Private Pool", "Butler Service"], image: "/images/room-3.jpg" },
    ],
    description: "An iconic luxury hotel overlooking the Gateway of India and the Arabian Sea.",
  },
  {
    id: "ht-2",
    name: "ITC Grand Chola",
    location: "Chennai, Tamil Nadu",
    image: "/images/hotel-2.jpg",
    rating: 4.6,
    reviewCount: 1890,
    pricePerNight: 9500,
    originalPrice: 12000,
    amenities: ["WiFi", "Pool", "Spa", "Restaurant", "Gym"],
    roomTypes: [
      { id: "rt-4", name: "Tower Room", price: 9500, capacity: 2, amenities: ["Queen Bed", "City View"], image: "/images/room-1.jpg" },
      { id: "rt-5", name: "Executive Club", price: 14000, capacity: 2, amenities: ["King Bed", "Lounge Access", "Breakfast"], image: "/images/room-2.jpg" },
    ],
    description: "A palatial hotel inspired by the grandeur of the Chola dynasty.",
  },
  {
    id: "ht-3",
    name: "The Oberoi Udaivilas",
    location: "Udaipur, Rajasthan",
    image: "/images/hotel-3.jpg",
    rating: 4.9,
    reviewCount: 3100,
    pricePerNight: 28000,
    amenities: ["WiFi", "Pool", "Spa", "Restaurant", "Gym", "Lake View"],
    roomTypes: [
      { id: "rt-6", name: "Premier Room", price: 28000, capacity: 2, amenities: ["King Bed", "Garden View", "Private Pool"], image: "/images/room-1.jpg" },
      { id: "rt-7", name: "Luxury Suite", price: 45000, capacity: 3, amenities: ["King Bed", "Lake View", "Private Pool", "Butler"], image: "/images/room-2.jpg" },
    ],
    description: "A luxury resort set on the banks of Lake Pichola with spectacular views.",
  },
  {
    id: "ht-4",
    name: "Leela Palace",
    location: "New Delhi",
    image: "/images/hotel-4.jpg",
    rating: 4.7,
    reviewCount: 2100,
    pricePerNight: 18000,
    originalPrice: 22000,
    amenities: ["WiFi", "Pool", "Spa", "Restaurant", "Gym", "Parking"],
    roomTypes: [
      { id: "rt-8", name: "Grand Deluxe", price: 18000, capacity: 2, amenities: ["King Bed", "City View", "Lounge"], image: "/images/room-1.jpg" },
    ],
    description: "A modern palace hotel offering regal luxury in the heart of New Delhi.",
  },
]

export const mockBookings: Booking[] = [
  {
    id: "bk-1",
    userId: "user-1",
    type: "flight",
    status: "confirmed",
    bookingDate: "2026-02-10",
    flight: mockFlights[0],
    totalAmount: 4500,
    passengers: 1,
    seatNumbers: ["12A"],
  },
  {
    id: "bk-2",
    userId: "user-1",
    type: "hotel",
    status: "completed",
    bookingDate: "2026-01-20",
    hotel: mockHotels[0],
    roomType: mockHotels[0].roomTypes[0],
    totalAmount: 30000,
    checkIn: "2026-01-25",
    checkOut: "2026-01-27",
  },
  {
    id: "bk-3",
    userId: "user-1",
    type: "flight",
    status: "cancelled",
    bookingDate: "2026-01-15",
    flight: mockFlights[2],
    totalAmount: 3200,
    passengers: 2,
    seatNumbers: ["5A", "5B"],
    refundStatus: "partial",
    refundAmount: 1600,
    cancellationDate: "2026-01-18",
  },
]

export const mockReviews: Review[] = [
  {
    id: "rv-1",
    userId: "user-2",
    userName: "Priya Sharma",
    targetId: "ht-1",
    targetType: "hotel",
    rating: 5,
    comment: "Absolutely stunning hotel! The service was impeccable and the views of the Arabian Sea are breathtaking. Will definitely visit again.",
    date: "2026-02-05",
    helpfulCount: 24,
  },
  {
    id: "rv-2",
    userId: "user-3",
    userName: "Rahul Mehta",
    targetId: "ht-1",
    targetType: "hotel",
    rating: 4,
    comment: "Great stay overall. The rooms are luxurious and spacious. Food could have been slightly better for the price point.",
    date: "2026-01-28",
    helpfulCount: 12,
  },
  {
    id: "rv-3",
    userId: "user-4",
    userName: "Anita Desai",
    targetId: "fl-1",
    targetType: "flight",
    rating: 4,
    comment: "Comfortable flight with good legroom. On-time departure which is always appreciated. Crew was friendly.",
    date: "2026-02-01",
    helpfulCount: 8,
  },
  {
    id: "rv-4",
    userId: "user-5",
    userName: "Vikram Singh",
    targetId: "ht-2",
    targetType: "hotel",
    rating: 5,
    comment: "The architecture is stunning and rooms are spacious. The breakfast buffet is the best I have had in any hotel. Highly recommended!",
    date: "2026-01-30",
    helpfulCount: 18,
  },
]

export const mockDestinations: Destination[] = [
  { id: "d-1", name: "Goa", image: "/images/dest-goa.jpg", tagline: "Sun, Sand & Serenity", startingPrice: 4999 },
  { id: "d-2", name: "Manali", image: "/images/dest-manali.jpg", tagline: "Mountains Calling", startingPrice: 5999 },
  { id: "d-3", name: "Jaipur", image: "/images/dest-jaipur.jpg", tagline: "The Pink City", startingPrice: 3499 },
  { id: "d-4", name: "Kerala", image: "/images/dest-kerala.jpg", tagline: "God's Own Country", startingPrice: 6499, isHolidayPricing: true, holidayMarkup: 20 },
  { id: "d-5", name: "Udaipur", image: "/images/dest-udaipur.jpg", tagline: "City of Lakes", startingPrice: 4299 },
  { id: "d-6", name: "Andaman", image: "/images/dest-andaman.jpg", tagline: "Island Paradise", startingPrice: 8999, isHolidayPricing: true, holidayMarkup: 15 },
]

export function generateSeats(): Seat[] {
  const cols = ["A", "B", "C", "D", "E", "F"]
  const seats: Seat[] = []
  for (let row = 1; row <= 20; row++) {
    for (const col of cols) {
      const isPremium = row <= 3
      const isExit = row === 10
      const isBooked = Math.random() < 0.3
      seats.push({
        id: `${row}${col}`,
        row,
        col,
        type: isBooked ? "unavailable" : isPremium ? "premium" : isExit ? "exit" : "standard",
        price: isPremium ? 1200 : isExit ? 800 : 0,
        isBooked,
      })
    }
  }
  return seats
}

export function generatePriceHistory(): PriceHistory[] {
  const history: PriceHistory[] = []
  const basePrice = 12000
  for (let i = 30; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    history.push({
      date: date.toISOString().split("T")[0],
      price: basePrice + Math.round((Math.random() - 0.5) * 4000),
    })
  }
  return history
}

export const mockRecommendations: Recommendation[] = [
  {
    id: "rec-1",
    type: "hotel",
    item: mockHotels[2],
    reason: "Based on your interest in luxury stays and lake-side destinations",
    score: 95,
  },
  {
    id: "rec-2",
    type: "flight",
    item: mockFlights[0],
    reason: "Frequent route - you have booked Delhi to Mumbai 3 times",
    score: 90,
  },
  {
    id: "rec-3",
    type: "hotel",
    item: mockHotels[1],
    reason: "Similar to hotels you have previously enjoyed",
    score: 85,
  },
]
