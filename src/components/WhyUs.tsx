import RevealSection from "@/components/RevealSection";

const points = [
  "No monthly fees.",
  "Startup-friendly pricing.",
  "We handle the tech.",
  "You focus on your business.",
];

export default function WhyUs() {
  return (
    <section className="bg-surface">
      <div className="section-container section-spacing text-center">
        <RevealSection>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
            Why Us
          </p>
          <h2 className="text-3xl md:text-5xl font-bold">Why JA Cloud Studio</h2>
        </RevealSection>

        <div className="mt-16 md:mt-20 max-w-xl mx-auto space-y-6">
          {points.map((p, i) => (
            <RevealSection key={i} delay={i * 100}>
              <p className="text-xl md:text-2xl font-medium text-foreground/80">
                {p}
              </p>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
