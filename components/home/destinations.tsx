"use client"

import Image from "next/image"
import { mockDestinations } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { TrendingUp } from "lucide-react"

export function Destinations() {
  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h2 className="font-display text-3xl font-bold text-foreground">Popular Destinations</h2>
          <p className="mt-2 text-muted-foreground">Explore trending destinations at the best prices</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {mockDestinations.map((dest) => (
            <div
              key={dest.id}
              className="group relative overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {dest.isHolidayPricing && (
                  <Badge className="absolute right-3 top-3 bg-warning text-warning-foreground">
                    <TrendingUp className="mr-1 h-3 w-3" />
                    {"Holiday Price +"}{dest.holidayMarkup}{"%"}
                  </Badge>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-foreground">{dest.name}</h3>
                <p className="text-sm text-muted-foreground">{dest.tagline}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Starting from</span>
                  <span className="text-lg font-bold text-primary">
                    {"₹"}{dest.startingPrice.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
