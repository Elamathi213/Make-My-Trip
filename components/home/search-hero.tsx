"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAppDispatch } from "@/store/hooks"
import { setSearchParams } from "@/store/booking-slice"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plane, Hotel, MapPin, Calendar, Users, ArrowRightLeft } from "lucide-react"

export function SearchHero() {
  const [tab, setTab] = useState<"flights" | "hotels">("flights")
  const [source, setSource] = useState("")
  const [destination, setDestination] = useState("")
  const [date, setDate] = useState("")
  const [returnDate, setReturnDate] = useState("")
  const [travelers, setTravelers] = useState(1)
  const dispatch = useAppDispatch()
  const router = useRouter()

  const handleSearch = () => {
    dispatch(setSearchParams({ source, destination, date, returnDate, travelers, type: tab }))
    router.push(tab === "flights" ? "/flights" : "/hotels")
  }

  const swapLocations = () => {
    setSource(destination)
    setDestination(source)
  }

  return (
    <section className="relative overflow-hidden bg-foreground px-4 pb-20 pt-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <h1 className="mb-3 font-display text-4xl font-bold tracking-tight text-background md:text-5xl lg:text-6xl">
            <span className="text-balance">Your Next Adventure Awaits</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-background/70">
            Search flights and hotels across hundreds of destinations. Book with confidence.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <Tabs value={tab} onValueChange={(v) => setTab(v as "flights" | "hotels")}>
            <TabsList className="mb-4 grid w-full max-w-xs grid-cols-2 mx-auto">
              <TabsTrigger value="flights" className="gap-2">
                <Plane className="h-4 w-4" />
                Flights
              </TabsTrigger>
              <TabsTrigger value="hotels" className="gap-2">
                <Hotel className="h-4 w-4" />
                Hotels
              </TabsTrigger>
            </TabsList>

            <TabsContent value="flights">
              <div className="rounded-xl bg-card p-6 shadow-lg">
                <div className="grid gap-4 md:grid-cols-[1fr,auto,1fr,1fr,1fr,auto]">
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-muted-foreground">
                      <MapPin className="mr-1 inline h-3 w-3" />
                      From
                    </Label>
                    <Input
                      placeholder="New Delhi"
                      value={source}
                      onChange={(e) => setSource(e.target.value)}
                    />
                  </div>

                  <div className="flex items-end pb-1">
                    <Button variant="ghost" size="icon" onClick={swapLocations} aria-label="Swap locations" className="rounded-full">
                      <ArrowRightLeft className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-muted-foreground">
                      <MapPin className="mr-1 inline h-3 w-3" />
                      To
                    </Label>
                    <Input
                      placeholder="Mumbai"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-muted-foreground">
                      <Calendar className="mr-1 inline h-3 w-3" />
                      Departure
                    </Label>
                    <Input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-muted-foreground">
                      <Users className="mr-1 inline h-3 w-3" />
                      Travelers
                    </Label>
                    <Input
                      type="number"
                      min={1}
                      max={9}
                      value={travelers}
                      onChange={(e) => setTravelers(Number(e.target.value))}
                    />
                  </div>

                  <div className="flex items-end">
                    <Button onClick={handleSearch} size="lg" className="w-full md:w-auto">
                      Search
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="hotels">
              <div className="rounded-xl bg-card p-6 shadow-lg">
                <div className="grid gap-4 md:grid-cols-[1fr,1fr,1fr,1fr,auto]">
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-muted-foreground">
                      <MapPin className="mr-1 inline h-3 w-3" />
                      Destination
                    </Label>
                    <Input
                      placeholder="Mumbai"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-muted-foreground">
                      <Calendar className="mr-1 inline h-3 w-3" />
                      Check-in
                    </Label>
                    <Input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-muted-foreground">
                      <Calendar className="mr-1 inline h-3 w-3" />
                      Check-out
                    </Label>
                    <Input
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs font-medium text-muted-foreground">
                      <Users className="mr-1 inline h-3 w-3" />
                      Guests
                    </Label>
                    <Input
                      type="number"
                      min={1}
                      max={9}
                      value={travelers}
                      onChange={(e) => setTravelers(Number(e.target.value))}
                    />
                  </div>

                  <div className="flex items-end">
                    <Button onClick={handleSearch} size="lg" className="w-full md:w-auto">
                      Search
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  )
}
