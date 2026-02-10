import RevealSection from "@/components/RevealSection";

export default function FinalCTA() {
  return (
    <section className="section-container section-spacing text-center">
      <RevealSection>
        <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-balance max-w-4xl mx-auto">
          Launch your business
          <br className="hidden sm:block" />
          without complexity.
        </h2>
        <div className="mt-10">
          <a
            href="#pricing"
            className="bg-primary text-primary-foreground px-8 py-3.5 rounded-full text-sm font-medium hover:opacity-85 transition-opacity inline-block"
          >
            Start Your Website
          </a>
        </div>
      </RevealSection>
    </section>
  );
}
