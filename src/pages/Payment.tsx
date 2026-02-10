import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RevealSection from "@/components/RevealSection";

const planData: Record<string, { name: string; price: string; features: string[] }> = {
  basic: {
    name: "Basic",
    price: "₹8,999",
    features: ["Simple website", "Mobile responsive", "Best for online presence"],
  },
  premium: {
    name: "Premium",
    price: "₹24,999",
    features: ["Custom design", "Up to 5 pages", "Better experience", "Priority support"],
  },
  business: {
    name: "Business",
    price: "₹39,999",
    features: ["Website + brand identity", "Social creatives", "Launch support", "Ongoing guidance"],
  },
};

export default function Payment() {
  const [params] = useSearchParams();
  const planKey = params.get("plan") || "basic";
  const plan = planData[planKey] || planData.basic;

  const [form, setForm] = useState({ name: "", email: "", business: "" });

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 section-container pt-28 pb-20 md:pt-36 md:pb-28">
        <RevealSection>
          <Link
            to="/#pricing"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to plans
          </Link>
        </RevealSection>

        <div className="mt-10 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Plan summary */}
          <RevealSection>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                Selected Plan
              </p>
              <h1 className="text-3xl md:text-4xl font-bold">{plan.name}</h1>
              <p className="mt-2 text-4xl md:text-5xl font-bold">{plan.price}</p>
              <p className="mt-1 text-sm text-muted-foreground">One-time payment</p>

              <div className="mt-10 space-y-3">
                <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground mb-3">
                  What's Included
                </p>
                {plan.features.map((f) => (
                  <div key={f} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-foreground/30 mt-1.5 shrink-0" />
                    <span className="text-sm text-muted-foreground">{f}</span>
                  </div>
                ))}
              </div>

              {/* Plan switcher */}
              <div className="mt-10 flex gap-2">
                {Object.entries(planData).map(([key, p]) => (
                  <Link
                    key={key}
                    to={`/payment?plan=${key}`}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                      key === planKey
                        ? "bg-foreground text-primary-foreground"
                        : "bg-surface text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {p.name}
                  </Link>
                ))}
              </div>
            </div>
          </RevealSection>

          {/* Right: Form */}
          <RevealSection delay={150}>
            <div>
              <h2 className="text-xl font-semibold mb-8">Your Details</h2>

              <div className="space-y-5">
                <div>
                  <label className="block text-xs text-muted-foreground mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    className="w-full bg-surface border-0 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-foreground/10 transition-shadow"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    className="w-full bg-surface border-0 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-foreground/10 transition-shadow"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted-foreground mb-2">
                    Business Name
                  </label>
                  <input
                    type="text"
                    value={form.business}
                    onChange={(e) => update("business", e.target.value)}
                    className="w-full bg-surface border-0 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-foreground/10 transition-shadow"
                    placeholder="Your startup"
                  />
                </div>
              </div>

              <button className="mt-8 w-full bg-foreground text-primary-foreground rounded-full py-3.5 text-sm font-medium hover:opacity-85 transition-opacity">
                Proceed to Payment
              </button>

              <p className="mt-4 text-center text-xs text-muted-foreground">
                Secure. One-time payment. No hidden fees.
              </p>
            </div>
          </RevealSection>
        </div>
      </main>

      <Footer />
    </div>
  );
}
