import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { Flight, Hotel, RoomType, Seat } from "@/lib/types"

interface BookingState {
  selectedFlight: Flight | null
  selectedHotel: Hotel | null
  selectedRoom: RoomType | null
  selectedSeats: Seat[]
  passengers: number
  checkIn: string | null
  checkOut: string | null
  searchParams: {
    source: string
    destination: string
    date: string
    returnDate: string
    travelers: number
    type: "flights" | "hotels"
  }
}

const initialState: BookingState = {
  selectedFlight: null,
  selectedHotel: null,
  selectedRoom: null,
  selectedSeats: [],
  passengers: 1,
  checkIn: null,
  checkOut: null,
  searchParams: {
    source: "",
    destination: "",
    date: "",
    returnDate: "",
    travelers: 1,
    type: "flights",
  },
}

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setSelectedFlight: (state, action: PayloadAction<Flight | null>) => {
      state.selectedFlight = action.payload
    },
    setSelectedHotel: (state, action: PayloadAction<Hotel | null>) => {
      state.selectedHotel = action.payload
    },
    setSelectedRoom: (state, action: PayloadAction<RoomType | null>) => {
      state.selectedRoom = action.payload
    },
    toggleSeat: (state, action: PayloadAction<Seat>) => {
      const idx = state.selectedSeats.findIndex((s) => s.id === action.payload.id)
      if (idx >= 0) {
        state.selectedSeats.splice(idx, 1)
      } else {
        state.selectedSeats.push(action.payload)
      }
    },
    clearSeats: (state) => {
      state.selectedSeats = []
    },
    setPassengers: (state, action: PayloadAction<number>) => {
      state.passengers = action.payload
    },
    setCheckIn: (state, action: PayloadAction<string | null>) => {
      state.checkIn = action.payload
    },
    setCheckOut: (state, action: PayloadAction<string | null>) => {
      state.checkOut = action.payload
    },
    setSearchParams: (state, action: PayloadAction<Partial<BookingState["searchParams"]>>) => {
      state.searchParams = { ...state.searchParams, ...action.payload }
    },
    resetBooking: () => initialState,
  },
})

export const {
  setSelectedFlight,
  setSelectedHotel,
  setSelectedRoom,
  toggleSeat,
  clearSeats,
  setPassengers,
  setCheckIn,
  setCheckOut,
  setSearchParams,
  resetBooking,
} = bookingSlice.actions
export default bookingSlice.reducer
