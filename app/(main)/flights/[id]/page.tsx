"use client"

import { use, useMemo } from "react"
import { useRouter } from "next/navigation"
import { useAppSelector, useAppDispatch } from "@/store/hooks"
import { setSelectedFlight } from "@/store/booking-slice"
import { mockFlights, generateSeats } from "@/lib/mock-data"
import { SeatSelection } from "@/components/flights/seat-selection"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Plane, Clock, AlertTriangle, ArrowLeft } from "lucide-react"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import Link from "next/link"

export default function FlightDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const flight = mockFlights.find((f) => f.id === id)
  const selectedSeats = useAppSelector((s) => s.booking.selectedSeats)
  const { isAuthenticated } = useAppSelector((s) => s.auth)
  const dispatch = useAppDispatch()
  const router = useRouter()
  const seats = useMemo(() => generateSeats(), [])

  if (!flight) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-muted-foreground">Flight not found.</p>
      </div>
    )
  }

  const seatCharges = selectedSeats.reduce((sum, s) => sum + s.price, 0)
  const totalPrice = flight.price + seatCharges

  const handleBooking = () => {
    if (!isAuthenticated) {
      toast.error("Please login to book a flight")
      router.push("/login")
      return
    }
    dispatch(setSelectedFlight(flight))
    toast.success("Proceeding to booking summary!")
    router.push(`/bookings/new?type=flight&id=${flight.id}`)
  }

  const statusColor = {
    "On Time": "bg-success text-success-foreground",
    Delayed: "bg-warning text-warning-foreground",
    Cancelled: "bg-destructive text-destructive-foreground",
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <Link href="/flights" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" />
        Back to flights
      </Link>

      <div className="grid gap-6 lg:grid-cols-[1fr,340px]">
        <div className="flex flex-col gap-6">
          {/* Flight Info Card */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted text-sm font-bold text-foreground">
                    {flight.airlineLogo}
                  </div>
                  <div>
                    <CardTitle>{flight.airline}</CardTitle>
                    <p className="text-sm text-muted-foreground">{flight.flightNumber} | {flight.class}</p>
                  </div>
                </div>
                <Badge className={cn("gap-1", statusColor[flight.status])}>
                  {flight.status === "Delayed" && <AlertTriangle className="h-3 w-3" />}
                  {flight.status}
                </Badge>
              </div>
              {flight.delayInfo && (
                <p className="text-sm text-warning">{flight.delayInfo}</p>
              )}
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-center">
                  <p className="text-3xl font-bold text-foreground">{flight.departureTime}</p>
                  <p className="text-sm text-muted-foreground">{flight.source}</p>
                  <p className="text-xs text-muted-foreground">{flight.sourceCode}</p>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <p className="text-xs font-medium text-muted-foreground">{flight.duration}</p>
                  <div className="flex items-center gap-2">
                    <div className="h-px w-20 bg-border" />
                    <Plane className="h-4 w-4 text-primary" />
                    <div className="h-px w-20 bg-border" />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {flight.stops === 0 ? "Non-stop" : `${flight.stops} Stop`}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-foreground">{flight.arrivalTime}</p>
                  <p className="text-sm text-muted-foreground">{flight.destination}</p>
                  <p className="text-xs text-muted-foreground">{flight.destinationCode}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Seat Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select Your Seat</CardTitle>
            </CardHeader>
            <CardContent>
              <SeatSelection seats={seats} />
            </CardContent>
          </Card>
        </div>

        {/* Booking Summary Sidebar */}
        <div className="lg:sticky lg:top-24">
          <Card>
            <CardHeader>
              <CardTitle>Fare Summary</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Base Fare</span>
                <span className="text-foreground">{"₹"}{flight.price.toLocaleString()}</span>
              </div>
              {seatCharges > 0 && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    Seat ({selectedSeats.map((s) => s.id).join(", ")})
                  </span>
                  <span className="text-foreground">{"₹"}{seatCharges.toLocaleString()}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Taxes & Fees</span>
                <span className="text-foreground">Included</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-base font-semibold text-foreground">Total</span>
                <span className="text-xl font-bold text-primary">{"₹"}{totalPrice.toLocaleString()}</span>
              </div>
              <Button size="lg" className="mt-2 w-full" onClick={handleBooking}>
                Book Flight
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                {flight.seatsAvailable} seats remaining
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
