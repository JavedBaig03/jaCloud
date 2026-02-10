import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="section-container flex items-center justify-between h-12 md:h-14">
        <Link to="/" className="text-sm font-semibold tracking-wide">
          JA Cloud Studio
        </Link>
        <div className="flex items-center gap-6 md:gap-8">
          {location.pathname !== "/" ? (
            <Link
              to="/"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Home
            </Link>
          ) : (
            <>
              <a
                href="#how-it-works"
                className="hidden md:block text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                How It Works
              </a>
              <a
                href="#pricing"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Pricing
              </a>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
