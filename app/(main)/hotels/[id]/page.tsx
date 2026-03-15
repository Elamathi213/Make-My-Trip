"use client"

import { use, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { useAppSelector, useAppDispatch } from "@/store/hooks"
import { setSelectedHotel, setSelectedRoom } from "@/store/booking-slice"
import { mockHotels, mockReviews } from "@/lib/mock-data"
import { PriceHistoryChart } from "@/components/hotels/price-history-chart"
import { ReviewCard } from "@/components/reviews/review-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Star,
  MapPin,
  ArrowLeft,
  Lock,
  Users,
  Wifi,
  Car,
  Dumbbell,
  UtensilsCrossed,
  Waves,
  Sparkles,
  Box,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import type { RoomType } from "@/lib/types"

const amenityIcons: Record<string, React.ElementType> = {
  WiFi: Wifi,
  Parking: Car,
  Gym: Dumbbell,
  Restaurant: UtensilsCrossed,
  Pool: Waves,
  Spa: Sparkles,
}

export default function HotelDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const hotel = mockHotels.find((h) => h.id === id)
  const [selectedRoomType, setSelectedRoomType] = useState<RoomType | null>(null)
  const [priceFrozen, setPriceFrozen] = useState(false)
  const { isAuthenticated } = useAppSelector((s) => s.auth)
  const dispatch = useAppDispatch()
  const router = useRouter()

  const hotelReviews = mockReviews.filter((r) => r.targetId === id)

  if (!hotel) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-muted-foreground">Hotel not found.</p>
      </div>
    )
  }

  const handleBook = () => {
    if (!isAuthenticated) {
      toast.error("Please login to book a hotel")
      router.push("/login")
      return
    }
    if (!selectedRoomType) {
      toast.error("Please select a room type")
      return
    }
    dispatch(setSelectedHotel(hotel))
    dispatch(setSelectedRoom(selectedRoomType))
    toast.success("Proceeding to booking summary!")
    router.push(`/bookings/new?type=hotel&id=${hotel.id}`)
  }

  const handleFreezePrice = () => {
    setPriceFrozen(true)
    toast.success("Price has been frozen for 24 hours!")
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Link href="/hotels" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" />
        Back to hotels
      </Link>

      {/* Hero */}
      <div className="mb-8 overflow-hidden rounded-xl">
        <div className="relative h-72 w-full md:h-96">
          <Image src={hotel.image} alt={hotel.name} fill className="object-cover" />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr,340px]">
        <div className="flex flex-col gap-6">
          {/* Hotel Info */}
          <div>
            <div className="flex items-start justify-between">
              <div>
                <h1 className="font-display text-3xl font-bold text-foreground">{hotel.name}</h1>
                <p className="mt-1 flex items-center gap-1 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {hotel.location}
                </p>
              </div>
              <div className="flex items-center gap-1 rounded-lg bg-success/10 px-3 py-1.5">
                <Star className="h-4 w-4 fill-success text-success" />
                <span className="text-lg font-bold text-success">{hotel.rating}</span>
                <span className="text-sm text-muted-foreground">({hotel.reviewCount})</span>
              </div>
            </div>
            <p className="mt-4 leading-relaxed text-muted-foreground">{hotel.description}</p>

            <div className="mt-4 flex flex-wrap gap-3">
              {hotel.amenities.map((a) => {
                const Icon = amenityIcons[a]
                return (
                  <Badge key={a} variant="secondary" className="gap-1.5 px-3 py-1.5">
                    {Icon ? <Icon className="h-4 w-4" /> : null}
                    {a}
                  </Badge>
                )
              })}
            </div>
          </div>

          <Tabs defaultValue="rooms">
            <TabsList>
              <TabsTrigger value="rooms">Rooms</TabsTrigger>
              <TabsTrigger value="price-history">Price History</TabsTrigger>
              <TabsTrigger value="3d-preview">3D Preview</TabsTrigger>
              <TabsTrigger value="reviews">Reviews ({hotelReviews.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="rooms" className="mt-4">
              <div className="flex flex-col gap-4">
                {hotel.roomTypes.map((room) => (
                  <Card
                    key={room.id}
                    className={cn(
                      "cursor-pointer transition-colors",
                      selectedRoomType?.id === room.id && "ring-2 ring-primary"
                    )}
                    onClick={() => setSelectedRoomType(room)}
                  >
                    <CardContent className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-foreground">{room.name}</h3>
                        <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                          <Users className="h-4 w-4" />
                          Up to {room.capacity} guests
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {room.amenities.map((a) => (
                            <Badge key={a} variant="outline" className="text-xs">
                              {a}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-foreground">
                          {"₹"}{room.price.toLocaleString()}
                        </p>
                        <p className="text-xs text-muted-foreground">per night</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="price-history" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    Price Trend (Last 30 Days)
                    <Button
                      variant={priceFrozen ? "secondary" : "outline"}
                      size="sm"
                      onClick={handleFreezePrice}
                      disabled={priceFrozen}
                      className="gap-1.5"
                    >
                      <Lock className="h-3.5 w-3.5" />
                      {priceFrozen ? "Price Frozen" : "Freeze Price"}
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <PriceHistoryChart />
                  {priceFrozen && (
                    <p className="mt-3 text-center text-sm text-success">
                      Price frozen at current rate for 24 hours
                    </p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="3d-preview" className="mt-4">
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-16">
                  <Box className="mb-4 h-16 w-16 text-muted-foreground/30" />
                  <h3 className="text-lg font-medium text-foreground">3D Room Preview</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Interactive 3D room tour coming soon
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Connect to your 3D model endpoint to enable this feature
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reviews" className="mt-4">
              <div className="flex flex-col gap-4">
                {hotelReviews.length === 0 ? (
                  <Card>
                    <CardContent className="py-8 text-center">
                      <p className="text-muted-foreground">No reviews yet.</p>
                    </CardContent>
                  </Card>
                ) : (
                  hotelReviews.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                  ))
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Booking Sidebar */}
        <div className="lg:sticky lg:top-24">
          <Card>
            <CardHeader>
              <CardTitle>Booking Summary</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {hotel.originalPrice && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Original Price</span>
                  <span className="text-muted-foreground line-through">
                    {"₹"}{hotel.originalPrice.toLocaleString()}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Price per night</span>
                <span className="text-foreground">{"₹"}{hotel.pricePerNight.toLocaleString()}</span>
              </div>
              {selectedRoomType && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Room</span>
                  <span className="text-foreground">{selectedRoomType.name}</span>
                </div>
              )}
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-base font-semibold text-foreground">Per Night</span>
                <span className="text-xl font-bold text-primary">
                  {"₹"}{(selectedRoomType?.price || hotel.pricePerNight).toLocaleString()}
                </span>
              </div>
              <Button size="lg" className="mt-2 w-full" onClick={handleBook}>
                Book Now
              </Button>
              {priceFrozen && (
                <p className="text-center text-xs text-success">Price locked for 24h</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
