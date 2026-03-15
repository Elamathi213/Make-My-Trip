"use client"

import type { Seat } from "@/lib/types"
import { useAppSelector, useAppDispatch } from "@/store/hooks"
import { toggleSeat } from "@/store/booking-slice"
import { cn } from "@/lib/utils"

interface SeatSelectionProps {
  seats: Seat[]
}

export function SeatSelection({ seats }: SeatSelectionProps) {
  const selectedSeats = useAppSelector((s) => s.booking.selectedSeats)
  const dispatch = useAppDispatch()

  const rows = Array.from(new Set(seats.map((s) => s.row))).sort((a, b) => a - b)

  const getSeatColor = (seat: Seat) => {
    if (seat.isBooked) return "bg-muted text-muted-foreground cursor-not-allowed"
    if (selectedSeats.find((s) => s.id === seat.id))
      return "bg-primary text-primary-foreground ring-2 ring-primary/50"
    if (seat.type === "premium") return "bg-accent text-accent-foreground hover:bg-accent/80"
    if (seat.type === "exit") return "bg-success/20 text-success hover:bg-success/30"
    return "bg-card text-foreground border border-border hover:bg-secondary"
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded border border-border bg-card" />
          <span className="text-muted-foreground">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-primary" />
          <span className="text-muted-foreground">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-accent" />
          <span className="text-muted-foreground">{"Premium (+₹1,200)"}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-success/20" />
          <span className="text-muted-foreground">{"Exit Row (+₹800)"}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-muted" />
          <span className="text-muted-foreground">Unavailable</span>
        </div>
      </div>

      {/* Airplane body */}
      <div className="mx-auto w-full max-w-xs">
        {/* Nose */}
        <div className="mx-auto mb-4 h-8 w-32 rounded-t-full bg-muted/50" />

        <div className="flex flex-col gap-1.5">
          {/* Column headers */}
          <div className="flex items-center justify-center gap-1.5">
            {["A", "B", "C"].map((c) => (
              <div key={c} className="flex h-6 w-8 items-center justify-center text-xs font-medium text-muted-foreground">
                {c}
              </div>
            ))}
            <div className="w-6" />
            {["D", "E", "F"].map((c) => (
              <div key={c} className="flex h-6 w-8 items-center justify-center text-xs font-medium text-muted-foreground">
                {c}
              </div>
            ))}
          </div>

          {rows.map((row) => {
            const rowSeats = seats.filter((s) => s.row === row)
            const leftSeats = rowSeats.filter((s) => ["A", "B", "C"].includes(s.col))
            const rightSeats = rowSeats.filter((s) => ["D", "E", "F"].includes(s.col))
            return (
              <div key={row} className="flex items-center justify-center gap-1.5">
                {leftSeats.map((seat) => (
                  <button
                    key={seat.id}
                    disabled={seat.isBooked}
                    onClick={() => dispatch(toggleSeat(seat))}
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded text-[10px] font-medium transition-colors",
                      getSeatColor(seat)
                    )}
                    aria-label={`Seat ${seat.id}`}
                  >
                    {seat.id}
                  </button>
                ))}
                <div className="flex w-6 items-center justify-center text-[10px] text-muted-foreground">
                  {row}
                </div>
                {rightSeats.map((seat) => (
                  <button
                    key={seat.id}
                    disabled={seat.isBooked}
                    onClick={() => dispatch(toggleSeat(seat))}
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded text-[10px] font-medium transition-colors",
                      getSeatColor(seat)
                    )}
                    aria-label={`Seat ${seat.id}`}
                  >
                    {seat.id}
                  </button>
                ))}
              </div>
            )
          })}
        </div>
      </div>

      {/* Selected seats summary */}
      {selectedSeats.length > 0 && (
        <div className="rounded-lg bg-primary/5 p-4">
          <p className="mb-1 text-sm font-medium text-foreground">
            Selected: {selectedSeats.map((s) => s.id).join(", ")}
          </p>
          <p className="text-xs text-muted-foreground">
            Extra charges: {"₹"}{selectedSeats.reduce((sum, s) => sum + s.price, 0).toLocaleString()}
          </p>
        </div>
      )}
    </div>
  )
}
