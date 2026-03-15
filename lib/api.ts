const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "/api"

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options?.headers as Record<string, string>),
  }

  if (token) {
    headers["Authorization"] = `Bearer ${token}`
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  })

  if (!res.ok) {
    throw new Error(`API Error: ${res.status}`)
  }

  return res.json()
}

export const api = {
  auth: {
    login: (email: string, password: string) =>
      request<{ token: string; user: import("./types").User }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      }),
    signup: (data: { name: string; email: string; password: string }) =>
      request<{ token: string; user: import("./types").User }>("/auth/signup", {
        method: "POST",
        body: JSON.stringify(data),
      }),
  },
  flights: {
    search: (params: Record<string, string>) =>
      request<import("./types").Flight[]>(`/flights?${new URLSearchParams(params)}`),
    getById: (id: string) => request<import("./types").Flight>(`/flights/${id}`),
    getSeats: (flightId: string) =>
      request<import("./types").Seat[]>(`/flights/${flightId}/seats`),
  },
  hotels: {
    search: (params: Record<string, string>) =>
      request<import("./types").Hotel[]>(`/hotels?${new URLSearchParams(params)}`),
    getById: (id: string) => request<import("./types").Hotel>(`/hotels/${id}`),
    getPriceHistory: (id: string) =>
      request<import("./types").PriceHistory[]>(`/hotels/${id}/price-history`),
    freezePrice: (id: string) =>
      request<{ success: boolean }>(`/hotels/${id}/freeze-price`, { method: "POST" }),
  },
  bookings: {
    getAll: () => request<import("./types").Booking[]>("/bookings"),
    getById: (id: string) => request<import("./types").Booking>(`/bookings/${id}`),
    create: (data: Partial<import("./types").Booking>) =>
      request<import("./types").Booking>("/bookings", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    cancel: (id: string) =>
      request<import("./types").Booking>(`/bookings/${id}/cancel`, { method: "POST" }),
  },
  reviews: {
    getByTarget: (targetId: string) =>
      request<import("./types").Review[]>(`/reviews?targetId=${targetId}`),
    create: (data: Partial<import("./types").Review>) =>
      request<import("./types").Review>("/reviews", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    markHelpful: (id: string) =>
      request<void>(`/reviews/${id}/helpful`, { method: "POST" }),
    flag: (id: string) =>
      request<void>(`/reviews/${id}/flag`, { method: "POST" }),
  },
  recommendations: {
    get: () => request<import("./types").Recommendation[]>("/recommendations"),
    feedback: (id: string, liked: boolean) =>
      request<void>(`/recommendations/${id}/feedback`, {
        method: "POST",
        body: JSON.stringify({ liked }),
      }),
  },
  admin: {
    getFlights: () => request<import("./types").Flight[]>("/admin/flights"),
    getHotels: () => request<import("./types").Hotel[]>("/admin/hotels"),
    getBookings: () => request<import("./types").Booking[]>("/admin/bookings"),
    getUsers: () => request<import("./types").User[]>("/admin/users"),
    updatePricing: (type: string, id: string, price: number) =>
      request<void>(`/admin/${type}/${id}/pricing`, {
        method: "PUT",
        body: JSON.stringify({ price }),
      }),
  },
}
