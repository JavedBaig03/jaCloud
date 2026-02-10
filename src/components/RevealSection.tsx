import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

interface RevealSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}

export default function RevealSection({ children, className, id, delay = 0 }: RevealSectionProps) {
  const { ref, visible } = useScrollReveal();

  return (
    <div
      id={id}
      ref={ref}
      className={cn("transition-all duration-1000 ease-out", className)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(50px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
