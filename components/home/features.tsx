import { Shield, Zap, Headphones, CreditCard } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Secure Booking",
    description: "Your payments and personal data are protected with enterprise-grade security.",
  },
  {
    icon: Zap,
    title: "Instant Confirmation",
    description: "Get instant booking confirmations and e-tickets delivered to your inbox.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our dedicated support team is available around the clock to assist you.",
  },
  {
    icon: CreditCard,
    title: "Best Price Guarantee",
    description: "Find a lower price elsewhere? We will match it and give you an extra discount.",
  },
]

export function Features() {
  return (
    <section className="bg-card px-4 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-bold text-foreground">Why Choose TripGo</h2>
          <p className="mt-2 text-muted-foreground">Trusted by millions of travelers worldwide</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                <feature.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-2 text-base font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
