"use client"

import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface FlightFiltersProps {
  priceRange: [number, number]
  onPriceChange: (value: [number, number]) => void
  airlines: string[]
  selectedAirlines: string[]
  onAirlineChange: (airline: string) => void
  sortBy: string
  onSortChange: (value: string) => void
}

export function FlightFilters({
  priceRange,
  onPriceChange,
  airlines,
  selectedAirlines,
  onAirlineChange,
  sortBy,
  onSortChange,
}: FlightFiltersProps) {
  return (
    <div className="flex flex-col gap-6 rounded-xl border border-border bg-card p-5">
      <div>
        <h3 className="mb-4 text-sm font-semibold text-foreground">Sort By</h3>
        <Select value={sortBy} onValueChange={onSortChange}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="duration">Duration</SelectItem>
            <SelectItem value="departure">Departure Time</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <h3 className="mb-4 text-sm font-semibold text-foreground">Price Range</h3>
        <Slider
          min={0}
          max={10000}
          step={100}
          value={priceRange}
          onValueChange={(val) => onPriceChange(val as [number, number])}
        />
        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
          <span>{"₹"}{priceRange[0].toLocaleString()}</span>
          <span>{"₹"}{priceRange[1].toLocaleString()}</span>
        </div>
      </div>

      <div>
        <h3 className="mb-4 text-sm font-semibold text-foreground">Airlines</h3>
        <div className="flex flex-col gap-3">
          {airlines.map((airline) => (
            <div key={airline} className="flex items-center gap-2">
              <Checkbox
                id={airline}
                checked={selectedAirlines.includes(airline)}
                onCheckedChange={() => onAirlineChange(airline)}
              />
              <Label htmlFor={airline} className="text-sm font-normal text-foreground">
                {airline}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-4 text-sm font-semibold text-foreground">Departure Time</h3>
        <div className="grid grid-cols-2 gap-2">
          {["Morning", "Afternoon", "Evening", "Night"].map((t) => (
            <button
              key={t}
              className="rounded-lg border border-border px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
