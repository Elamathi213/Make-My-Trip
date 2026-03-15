"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { useAppDispatch } from "@/store/hooks"
import { setSelectedHotel } from "@/store/booking-slice"
import { mockHotels } from "@/lib/mock-data"
import { HotelCard } from "@/components/hotels/hotel-card"
import type { Hotel } from "@/lib/types"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"

export default function HotelsPage() {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 60000])
  const [sortBy, setSortBy] = useState("rating")
  const dispatch = useAppDispatch()
  const router = useRouter()

  const filteredHotels = useMemo(() => {
    let hotels = mockHotels.filter(
      (h) => h.pricePerNight >= priceRange[0] && h.pricePerNight <= priceRange[1]
    )
    switch (sortBy) {
      case "price-low":
        hotels.sort((a, b) => a.pricePerNight - b.pricePerNight)
        break
      case "price-high":
        hotels.sort((a, b) => b.pricePerNight - a.pricePerNight)
        break
      case "rating":
        hotels.sort((a, b) => b.rating - a.rating)
        break
    }
    return hotels
  }, [priceRange, sortBy])

  const handleSelect = (hotel: Hotel) => {
    dispatch(setSelectedHotel(hotel))
    router.push(`/hotels/${hotel.id}`)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">Hotels</h1>
          <p className="mt-1 text-muted-foreground">{filteredHotels.length} properties found</p>
        </div>
        <div className="flex items-end gap-4">
          <div className="w-48">
            <Label className="mb-1.5 block text-xs text-muted-foreground">Price Range</Label>
            <Slider
              min={0}
              max={60000}
              step={1000}
              value={priceRange}
              onValueChange={(val) => setPriceRange(val as [number, number])}
            />
            <div className="mt-1 flex justify-between text-xs text-muted-foreground">
              <span>{"₹"}{priceRange[0].toLocaleString()}</span>
              <span>{"₹"}{priceRange[1].toLocaleString()}</span>
            </div>
          </div>
          <div className="w-44">
            <Label className="mb-1.5 block text-xs text-muted-foreground">Sort By</Label>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Top Rated</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {filteredHotels.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-16">
            <p className="text-lg font-medium text-foreground">No hotels found</p>
            <p className="text-sm text-muted-foreground">Try adjusting your filters</p>
          </div>
        ) : (
          filteredHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} onSelect={handleSelect} />
          ))
        )}
      </div>
    </div>
  )
}
