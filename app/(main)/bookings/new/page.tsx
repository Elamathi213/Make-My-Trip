"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { useAppSelector, useAppDispatch } from "@/store/hooks"
import { resetBooking } from "@/store/booking-slice"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Plane, Hotel, MapPin, Calendar, Users, CreditCard, Shield } from "lucide-react"
import { toast } from "sonner"
import { Suspense } from "react"

function BookingSummaryContent() {
  const searchParams = useSearchParams()
  const type = searchParams.get("type")
  const { selectedFlight, selectedHotel, selectedRoom, selectedSeats } = useAppSelector(
    (s) => s.booking
  )
  const { isAuthenticated, user } = useAppSelector((s) => s.auth)
  const dispatch = useAppDispatch()
  const router = useRouter()

  if (!isAuthenticated) {
    router.push("/login")
    return null
  }

  const isFlightBooking = type === "flight"
  const item = isFlightBooking ? selectedFlight : selectedHotel

  if (!item) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-medium text-foreground">No booking selected</p>
          <p className="text-sm text-muted-foreground">Please select a flight or hotel first</p>
          <Button className="mt-4" onClick={() => router.push("/")}>
            Go Home
          </Button>
        </div>
      </div>
    )
  }

  const seatCharges = selectedSeats.reduce((sum, s) => sum + s.price, 0)
  const basePrice = isFlightBooking ? selectedFlight!.price : (selectedRoom?.price || selectedHotel!.pricePerNight)
  const totalPrice = basePrice + seatCharges

  const handleConfirmBooking = () => {
    toast.success("Booking confirmed! Check your dashboard for details.")
    dispatch(resetBooking())
    router.push("/dashboard")
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-6 font-display text-3xl font-bold text-foreground">Booking Summary</h1>

      <div className="flex flex-col gap-6">
        {/* Booking Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {isFlightBooking ? <Plane className="h-5 w-5 text-primary" /> : <Hotel className="h-5 w-5 text-primary" />}
              {isFlightBooking ? "Flight Details" : "Hotel Details"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isFlightBooking && selectedFlight ? (
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">{selectedFlight.airline}</span>
                  <Badge variant="secondary">{selectedFlight.flightNumber}</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    {selectedFlight.source} ({selectedFlight.sourceCode})
                  </div>
                  <Plane className="h-4 w-4 text-primary" />
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    {selectedFlight.destination} ({selectedFlight.destinationCode})
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>Departure: {selectedFlight.departureTime}</span>
                  <span>Duration: {selectedFlight.duration}</span>
                  <span>Arrival: {selectedFlight.arrivalTime}</span>
                </div>
                {selectedSeats.length > 0 && (
                  <div className="text-sm text-muted-foreground">
                    Seats: {selectedSeats.map((s) => s.id).join(", ")}
                  </div>
                )}
              </div>
            ) : selectedHotel ? (
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">{selectedHotel.name}</span>
                  <Badge variant="secondary" className="gap-1">
                    <MapPin className="h-3 w-3" />
                    {selectedHotel.location}
                  </Badge>
                </div>
                {selectedRoom && (
                  <div className="text-sm text-muted-foreground">
                    Room: {selectedRoom.name} (up to {selectedRoom.capacity} guests)
                  </div>
                )}
              </div>
            ) : null}
          </CardContent>
        </Card>

        {/* Traveler Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Traveler Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name</span>
                <span className="text-foreground">{user?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Email</span>
                <span className="text-foreground">{user?.email}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Price Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              Fare Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Base Fare</span>
              <span className="text-foreground">{"₹"}{basePrice.toLocaleString()}</span>
            </div>
            {seatCharges > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Seat Charges</span>
                <span className="text-foreground">{"₹"}{seatCharges.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Taxes & Fees</span>
              <span className="text-foreground">Included</span>
            </div>
            <Separator />
            <div className="flex justify-between text-lg font-bold">
              <span className="text-foreground">Total</span>
              <span className="text-primary">{"₹"}{totalPrice.toLocaleString()}</span>
            </div>
          </CardContent>
        </Card>

        {/* Refund Policy */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              Cancellation & Refund Policy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
                {"Free cancellation up to 24 hours before departure / check-in"}
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-warning" />
                {"50% refund if cancelled within 24 hours of departure / check-in"}
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                {"No refund for no-shows or cancellations after departure / check-in"}
              </li>
            </ul>
          </CardContent>
        </Card>

        <Button size="lg" className="w-full" onClick={handleConfirmBooking}>
          Confirm & Pay {"₹"}{totalPrice.toLocaleString()}
        </Button>
      </div>
    </div>
  )
}

export default function BookingSummaryPage() {
  return (
    <Suspense fallback={<div className="flex min-h-[50vh] items-center justify-center"><p className="text-muted-foreground">Loading...</p></div>}>
      <BookingSummaryContent />
    </Suspense>
  )
}
