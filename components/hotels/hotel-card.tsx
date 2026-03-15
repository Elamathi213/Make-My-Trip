"use client"

import Image from "next/image"
import type { Hotel } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, MapPin, Wifi, Car, Dumbbell } from "lucide-react"

interface HotelCardProps {
  hotel: Hotel
  onSelect: (hotel: Hotel) => void
}

const amenityIcons: Record<string, React.ElementType> = {
  WiFi: Wifi,
  Parking: Car,
  Gym: Dumbbell,
}

export function HotelCard({ hotel, onSelect }: HotelCardProps) {
  return (
    <div className="group overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md">
      <div className="flex flex-col md:flex-row">
        <div className="relative h-56 w-full md:h-auto md:w-72">
          <Image
            src={hotel.image}
            alt={hotel.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {hotel.originalPrice && (
            <Badge className="absolute left-3 top-3 bg-destructive text-destructive-foreground">
              {Math.round(((hotel.originalPrice - hotel.pricePerNight) / hotel.originalPrice) * 100)}{"% OFF"}
            </Badge>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="mb-1 flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-foreground">{hotel.name}</h3>
                <p className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  {hotel.location}
                </p>
              </div>
              <div className="flex items-center gap-1 rounded-lg bg-success/10 px-2 py-1">
                <Star className="h-3.5 w-3.5 fill-success text-success" />
                <span className="text-sm font-semibold text-success">{hotel.rating}</span>
              </div>
            </div>

            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {hotel.description}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {hotel.amenities.slice(0, 4).map((a) => {
                const Icon = amenityIcons[a]
                return (
                  <Badge key={a} variant="secondary" className="gap-1 text-xs">
                    {Icon && <Icon className="h-3 w-3" />}
                    {a}
                  </Badge>
                )
              })}
              {hotel.amenities.length > 4 && (
                <Badge variant="secondary" className="text-xs">
                  +{hotel.amenities.length - 4} more
                </Badge>
              )}
            </div>
          </div>

          <div className="mt-4 flex items-end justify-between">
            <div>
              {hotel.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  {"₹"}{hotel.originalPrice.toLocaleString()}
                </span>
              )}
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-foreground">
                  {"₹"}{hotel.pricePerNight.toLocaleString()}
                </span>
                <span className="text-sm text-muted-foreground">/ night</span>
              </div>
              <p className="text-xs text-muted-foreground">{hotel.reviewCount.toLocaleString()} reviews</p>
            </div>
            <Button onClick={() => onSelect(hotel)}>View Details</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
