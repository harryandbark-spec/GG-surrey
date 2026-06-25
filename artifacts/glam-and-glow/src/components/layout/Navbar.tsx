import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location === "/";

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled || !isHome
          ? "bg-[var(--off-white)]/95 backdrop-blur-sm py-[18px]"
          : "bg-transparent py-[24px]"
      }`}
    >
      <div className="flex items-center justify-between px-[48px] max-[768px]:px-[24px]">
        {/* Wordmark */}
        <Link
          href="/"
          className="font-serif italic text-[18px] text-[var(--near-black)] leading-none tracking-[-0.01em]"
          data-testid="link-home-logo"
        >
          Glam & Glow by Kiran
        </Link>

        {/* Desktop minimal nav */}
        <nav className="hidden md:flex items-center gap-[28px]">
          <Link
            href="/gallery"
            className="text-[13px] text-[var(--muted-gray)] tracking-[0.08em] hover:text-[var(--near-black)] transition-colors duration-200"
            data-testid="link-nav-gallery"
          >
            Gallery
          </Link>
          <Link
            href="/services"
            className="text-[13px] text-[var(--muted-gray)] tracking-[0.08em] hover:text-[var(--near-black)] transition-colors duration-200"
            data-testid="link-nav-services"
          >
            Services
          </Link>
        </nav>
      </div>
    </header>
  );
}
