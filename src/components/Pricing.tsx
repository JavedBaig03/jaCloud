import { Link } from "react-router-dom";
import RevealSection from "@/components/RevealSection";

const plans = [
  {
    name: "Basic",
    price: "₹8,999",
    popular: false,
    features: ["Simple website", "Mobile responsive", "Best for online presence"],
  },
  {
    name: "Premium",
    price: "₹24,999",
    popular: true,
    features: ["Custom design", "Up to 5 pages", "Better experience", "Priority support"],
  },
  {
    name: "Business",
    price: "₹39,999",
    popular: false,
    features: [
      "Website + brand identity",
      "Social creatives",
      "Launch support",
      "Ongoing guidance",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section-container section-spacing">
      <RevealSection className="text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
          Pricing
        </p>
        <h2 className="text-3xl md:text-5xl font-bold">
          Simple, transparent pricing.
        </h2>
        <p className="mt-4 text-base text-muted-foreground">
          One-time payment. No subscriptions. No hidden fees.
        </p>
      </RevealSection>

      <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-5">
        {plans.map((plan, i) => (
          <RevealSection key={plan.name} delay={i * 120}>
            <div
              className={`relative rounded-2xl md:rounded-3xl p-8 md:p-10 h-full flex flex-col transition-all duration-300 ${
                plan.popular
                  ? "bg-foreground text-primary-foreground"
                  : "bg-surface"
              }`}
            >
              {plan.popular && (
                <span className="absolute top-6 right-6 text-[10px] uppercase tracking-widest opacity-50 font-medium">
                  Most Popular
                </span>
              )}
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className="mt-2 text-4xl font-bold">{plan.price}</p>
              <p
                className={`text-xs mt-1 ${
                  plan.popular ? "opacity-40" : "text-muted-foreground"
                }`}
              >
                One-time payment
              </p>

              <ul className="mt-8 space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className={`text-sm ${
                      plan.popular ? "opacity-75" : "text-muted-foreground"
                    }`}
                  >
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                to={`/payment?plan=${plan.name.toLowerCase()}`}
                className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-opacity hover:opacity-85 ${
                  plan.popular
                    ? "bg-primary-foreground text-foreground"
                    : "bg-foreground text-primary-foreground"
                }`}
              >
                Continue
              </Link>
            </div>
          </RevealSection>
        ))}
      </div>
    </section>
  );
}
