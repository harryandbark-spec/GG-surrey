import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { DiamondLogo } from "@/components/ui/DiamondLogo";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "About", href: "/#about" },
    { name: "Services", href: "/services" },
    { name: "Gallery", href: "/gallery" },
    { name: "Reviews", href: "/#reviews" },
    { name: "Contact", href: "/contact" }
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-[var(--ivory)]/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group" data-testid="link-home-logo">
          <DiamondLogo className="w-10 h-10 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-serif text-xl tracking-wide text-[var(--charcoal)] leading-none">
              Glam <span className="text-[var(--gold)]">&</span> Glow
            </span>
            <span className="font-serif italic text-sm text-[var(--gold-dark)] leading-none mt-1">
              by Kiran
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className={`text-sm tracking-widest uppercase transition-colors duration-200 hover:text-[var(--gold)] ${
                location === link.href ? "text-[var(--gold)] font-medium" : "text-[var(--charcoal)]"
              }`}
              data-testid={`link-nav-${link.name.toLowerCase()}`}
            >
              {link.name}
            </Link>
          ))}
          <a 
            href="https://wa.me/17788910082" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-5 py-2 border border-[var(--gold)] text-[var(--gold-dark)] hover:bg-[var(--gold)] hover:text-white transition-colors duration-300 font-sans tracking-wider uppercase text-xs"
            data-testid="link-nav-book"
          >
            Book Now
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-[var(--charcoal)] p-2"
          onClick={() => setMobileMenuOpen(true)}
          data-testid="button-mobile-menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-y-0 right-0 w-full max-w-sm bg-[var(--ivory-card)] shadow-2xl z-50 flex flex-col"
          >
            <div className="p-5 flex justify-end">
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-[var(--charcoal)] hover:text-[var(--gold)]"
                data-testid="button-close-menu"
              >
                <X className="w-8 h-8" />
              </button>
            </div>
            <div className="flex flex-col items-center gap-8 pt-10">
              <DiamondLogo className="w-16 h-16 mb-4" />
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className="font-serif text-2xl text-[var(--charcoal)] hover:text-[var(--gold)] transition-colors"
                  data-testid={`link-mobile-nav-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </Link>
              ))}
              <a 
                href="https://wa.me/17788910082" 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-8 px-8 py-3 bg-[var(--gold)] text-white font-sans tracking-widest uppercase text-sm"
                data-testid="link-mobile-nav-book"
              >
                Book Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 md:hidden" 
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </header>
  );
}
