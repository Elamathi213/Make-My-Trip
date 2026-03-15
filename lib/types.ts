export interface User {
  id: string
  name: string
  email: string
  role: "user" | "admin"
  phone?: string
  avatar?: string
}

export interface Flight {
  id: string
  airline: string
  airlineLogo: string
  flightNumber: string
  source: string
  sourceCode: string
  destination: string
  destinationCode: string
  departureTime: string
  arrivalTime: string
  duration: string
  price: number
  seatsAvailable: number
  status: "On Time" | "Delayed" | "Cancelled"
  delayInfo?: string
  stops: number
  class: "Economy" | "Business" | "First"
}

export interface Seat {
  id: string
  row: number
  col: string
  type: "standard" | "premium" | "exit" | "unavailable"
  price: number
  isBooked: boolean
}

export interface Hotel {
  id: string
  name: string
  location: string
  image: string
  rating: number
  reviewCount: number
  pricePerNight: number
  originalPrice?: number
  amenities: string[]
  roomTypes: RoomType[]
  description: string
  isPriceFrozen?: boolean
}

export interface RoomType {
  id: string
  name: string
  price: number
  capacity: number
  amenities: string[]
  image: string
}

export interface Booking {
  id: string
  userId: string
  type: "flight" | "hotel"
  status: "confirmed" | "cancelled" | "pending" | "completed"
  bookingDate: string
  flight?: Flight
  hotel?: Hotel
  roomType?: RoomType
  totalAmount: number
  passengers?: number
  checkIn?: string
  checkOut?: string
  seatNumbers?: string[]
  refundStatus?: "none" | "pending" | "partial" | "full"
  refundAmount?: number
  cancellationDate?: string
}

export interface Review {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  targetId: string
  targetType: "flight" | "hotel"
  rating: number
  comment: string
  images?: string[]
  date: string
  helpfulCount: number
  isFlagged?: boolean
}

export interface Recommendation {
  id: string
  type: "flight" | "hotel"
  item: Flight | Hotel
  reason: string
  score: number
}

export interface PriceHistory {
  date: string
  price: number
}

export interface Destination {
  id: string
  name: string
  image: string
  tagline: string
  startingPrice: number
  isHolidayPricing?: boolean
  holidayMarkup?: number
}
