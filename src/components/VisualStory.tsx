import RevealSection from "@/components/RevealSection";
import { useParallax } from "@/hooks/useParallax";
import workspaceImg from "@/assets/workspace.jpg";
import devicesImg from "@/assets/devices.jpg";
import teamImg from "@/assets/team.jpg";

const stories = [
  {
    image: workspaceImg,
    alt: "Premium workspace",
    headline: "Designed to look premium.",
    sub: "Every pixel crafted for your brand.",
  },
  {
    image: devicesImg,
    alt: "Multi-device experience",
    headline: "Built to work everywhere.",
    sub: "Responsive from phone to desktop.",
  },
  {
    image: teamImg,
    alt: "Startup team",
    headline: "Made for startups.",
    sub: "From idea to launch, we're with you.",
  },
];

function StoryBlock({
  image,
  alt,
  headline,
  sub,
  reverse,
}: {
  image: string;
  alt: string;
  headline: string;
  sub: string;
  reverse: boolean;
}) {
  const { ref, offset } = useParallax(0.08);

  return (
    <RevealSection>
      <div
        className={`flex flex-col ${
          reverse ? "md:flex-row-reverse" : "md:flex-row"
        } items-center gap-10 md:gap-16 lg:gap-24`}
      >
        <div className="flex-1 w-full" ref={ref}>
          <div
            className="rounded-2xl md:rounded-3xl overflow-hidden"
            style={{ transform: `translateY(${offset}px)` }}
          >
            <img
              src={image}
              alt={alt}
              className="w-full h-auto object-cover aspect-square md:aspect-[4/3]"
              loading="lazy"
            />
          </div>
        </div>
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            {headline}
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground">
            {sub}
          </p>
        </div>
      </div>
    </RevealSection>
  );
}

export default function VisualStory() {
  return (
    <section className="section-container section-spacing space-y-24 md:space-y-40">
      {stories.map((s, i) => (
        <StoryBlock key={i} {...s} reverse={i % 2 === 1} />
      ))}
    </section>
  );
}
