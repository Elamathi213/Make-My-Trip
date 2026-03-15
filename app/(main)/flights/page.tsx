"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { useAppDispatch } from "@/store/hooks"
import { setSelectedFlight } from "@/store/booking-slice"
import { mockFlights } from "@/lib/mock-data"
import { FlightCard } from "@/components/flights/flight-card"
import { FlightFilters } from "@/components/flights/flight-filters"
import type { Flight } from "@/lib/types"

export default function FlightsPage() {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000])
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("price-low")
  const dispatch = useAppDispatch()
  const router = useRouter()

  const airlines = useMemo(() => [...new Set(mockFlights.map((f) => f.airline))], [])

  const toggleAirline = (airline: string) => {
    setSelectedAirlines((prev) =>
      prev.includes(airline) ? prev.filter((a) => a !== airline) : [...prev, airline]
    )
  }

  const filteredFlights = useMemo(() => {
    let flights = mockFlights.filter(
      (f) => f.price >= priceRange[0] && f.price <= priceRange[1]
    )
    if (selectedAirlines.length > 0) {
      flights = flights.filter((f) => selectedAirlines.includes(f.airline))
    }
    switch (sortBy) {
      case "price-low":
        flights.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        flights.sort((a, b) => b.price - a.price)
        break
      case "duration":
        flights.sort((a, b) => a.duration.localeCompare(b.duration))
        break
      case "departure":
        flights.sort((a, b) => a.departureTime.localeCompare(b.departureTime))
        break
    }
    return flights
  }, [priceRange, selectedAirlines, sortBy])

  const handleSelect = (flight: Flight) => {
    dispatch(setSelectedFlight(flight))
    router.push(`/flights/${flight.id}`)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-foreground">Available Flights</h1>
        <p className="mt-1 text-muted-foreground">
          {filteredFlights.length} flights found
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px,1fr]">
        <aside className="hidden lg:block">
          <FlightFilters
            priceRange={priceRange}
            onPriceChange={setPriceRange}
            airlines={airlines}
            selectedAirlines={selectedAirlines}
            onAirlineChange={toggleAirline}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        </aside>

        <div className="flex flex-col gap-4">
          {filteredFlights.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-16">
              <p className="text-lg font-medium text-foreground">No flights found</p>
              <p className="text-sm text-muted-foreground">Try adjusting your filters</p>
            </div>
          ) : (
            filteredFlights.map((flight) => (
              <FlightCard key={flight.id} flight={flight} onSelect={handleSelect} />
            ))
          )}
        </div>
      </div>
    </div>
  )
}
