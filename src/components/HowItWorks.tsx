import RevealSection from "@/components/RevealSection";

const steps = [
  { num: "01", title: "Pay", desc: "Choose your plan and make a one-time payment." },
  { num: "02", title: "We Build", desc: "Our team designs and develops your website." },
  { num: "03", title: "You Launch", desc: "Go live with a premium online presence." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-surface">
      <div className="section-container section-spacing text-center">
        <RevealSection>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
            Process
          </p>
          <h2 className="text-3xl md:text-5xl font-bold">How It Works</h2>
        </RevealSection>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
          {steps.map((step, i) => (
            <RevealSection key={step.num} delay={i * 150}>
              <div className="flex flex-col items-center">
                <span className="text-5xl md:text-6xl font-bold text-border">
                  {step.num}
                </span>
                <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-[200px]">
                  {step.desc}
                </p>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
