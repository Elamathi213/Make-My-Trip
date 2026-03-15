"use client"

import type { Flight } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Plane, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"

interface FlightCardProps {
  flight: Flight
  onSelect: (flight: Flight) => void
}

export function FlightCard({ flight, onSelect }: FlightCardProps) {
  const statusColor = {
    "On Time": "bg-success text-success-foreground",
    Delayed: "bg-warning text-warning-foreground",
    Cancelled: "bg-destructive text-destructive-foreground",
  }

  return (
    <div className="group rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-md">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Airline Info */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted text-sm font-bold text-foreground">
            {flight.airlineLogo}
          </div>
          <div>
            <p className="font-semibold text-foreground">{flight.airline}</p>
            <p className="text-xs text-muted-foreground">{flight.flightNumber}</p>
          </div>
        </div>

        {/* Route & Time */}
        <div className="flex flex-1 items-center justify-center gap-4">
          <div className="text-center">
            <p className="text-xl font-bold text-foreground">{flight.departureTime}</p>
            <p className="text-xs text-muted-foreground">{flight.sourceCode}</p>
          </div>

          <div className="flex flex-col items-center gap-1">
            <p className="text-xs text-muted-foreground">{flight.duration}</p>
            <div className="flex items-center gap-1">
              <div className="h-px w-16 bg-border md:w-24" />
              <Plane className="h-4 w-4 text-primary" />
              <div className="h-px w-16 bg-border md:w-24" />
            </div>
            <p className="text-xs text-muted-foreground">
              {flight.stops === 0 ? "Non-stop" : `${flight.stops} Stop`}
            </p>
          </div>

          <div className="text-center">
            <p className="text-xl font-bold text-foreground">{flight.arrivalTime}</p>
            <p className="text-xs text-muted-foreground">{flight.destinationCode}</p>
          </div>
        </div>

        {/* Status & Price */}
        <div className="flex items-center gap-4 md:flex-col md:items-end">
          <Badge className={cn("gap-1", statusColor[flight.status])}>
            {flight.status === "Delayed" && <AlertTriangle className="h-3 w-3" />}
            {flight.status}
          </Badge>
          {flight.delayInfo && (
            <p className="text-xs text-warning">{flight.delayInfo}</p>
          )}
          <div className="text-right">
            <p className="text-2xl font-bold text-foreground">
              {"₹"}{flight.price.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">{flight.seatsAvailable} seats left</p>
          </div>
          <Button onClick={() => onSelect(flight)}>Book Now</Button>
        </div>
      </div>
    </div>
  )
}
