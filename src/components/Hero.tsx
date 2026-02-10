import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";
import { useParallax } from "@/hooks/useParallax";

export default function Hero() {
  const { ref, offset } = useParallax(0.1);

  return (
    <section className="relative overflow-hidden">
      {/* Text content */}
      <div className="section-container pt-32 pb-16 md:pt-44 md:pb-20 text-center relative z-10">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6 animate-fade-in">
          JA Cloud Studio
        </p>
        <h1
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] text-balance opacity-0 animate-fade-up"
        >
          Everything you need
          <br className="hidden sm:block" />
          to launch your
          <br className="hidden sm:block" />
          business online.
        </h1>
        <p
          className="mt-6 md:mt-8 text-base md:text-lg text-muted-foreground opacity-0 animate-fade-up"
          style={{ animationDelay: "200ms" }}
        >
          Pay once. We build it. You launch.
        </p>
        <div
          className="mt-8 md:mt-10 flex items-center justify-center gap-4 opacity-0 animate-fade-up"
          style={{ animationDelay: "400ms" }}
        >
          <a
            href="#pricing"
            className="bg-primary text-primary-foreground px-7 py-3 rounded-full text-sm font-medium hover:opacity-85 transition-opacity"
          >
            View Pricing
          </a>
          <a
            href="#how-it-works"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Learn more →
          </a>
        </div>
      </div>

      {/* Hero image with parallax */}
      <div
        ref={ref}
        className="section-container pb-12 md:pb-20 opacity-0 animate-scale-in"
        style={{ animationDelay: "600ms" }}
      >
        <div
          className="rounded-2xl md:rounded-3xl overflow-hidden"
          style={{ transform: `translateY(${offset}px)` }}
        >
          <img
            src={heroBg}
            alt="Abstract premium design"
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
