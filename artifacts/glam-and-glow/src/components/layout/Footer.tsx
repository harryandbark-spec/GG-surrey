import { Link } from "wouter";
import { SiInstagram, SiWhatsapp } from "react-icons/si";

export function Footer() {
  return (
    <footer className="bg-[var(--off-white)] py-[64px] border-t border-[rgba(201,168,124,0.2)]">
      <div className="max-w-[1140px] mx-auto px-[48px] max-[768px]:px-[24px]">
        <div className="flex flex-col items-center text-center">
          {/* Wordmark */}
          <div className="mb-[28px]">
            <span className="font-serif italic text-[20px] text-[var(--near-black)] tracking-[-0.01em]">
              Glam & Glow by Kiran
            </span>
          </div>

          {/* Social Links */}
          <div className="flex gap-[20px] mb-[32px]">
            <a
              href="https://www.instagram.com/glamandglow_bykiran/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-[40px] h-[40px] border border-[var(--champagne)] flex items-center justify-center text-[var(--champagne)] hover:bg-[var(--champagne)] hover:text-white transition-colors duration-200"
              style={{ borderRadius: "2px" }}
              data-testid="link-footer-instagram"
            >
              <SiInstagram size={16} />
            </a>
            <a
              href="https://wa.me/17788910082"
              target="_blank"
              rel="noopener noreferrer"
              className="w-[40px] h-[40px] border border-[var(--champagne)] flex items-center justify-center text-[var(--champagne)] hover:bg-[var(--champagne)] hover:text-white transition-colors duration-200"
              style={{ borderRadius: "2px" }}
              data-testid="link-footer-whatsapp"
            >
              <SiWhatsapp size={16} />
            </a>
          </div>

          {/* Nav Links */}
          <div className="flex flex-wrap justify-center gap-x-[32px] gap-y-[12px] mb-[32px] text-[13px] text-[var(--muted-gray)] tracking-[0.08em] font-light">
            <Link href="/" className="hover:text-[var(--near-black)] transition-colors duration-200" data-testid="link-footer-home">Home</Link>
            <Link href="/services" className="hover:text-[var(--near-black)] transition-colors duration-200" data-testid="link-footer-services">Services</Link>
            <Link href="/gallery" className="hover:text-[var(--near-black)] transition-colors duration-200" data-testid="link-footer-gallery">Gallery</Link>
            <Link href="/contact" className="hover:text-[var(--near-black)] transition-colors duration-200" data-testid="link-footer-contact">Contact</Link>
          </div>

          {/* Copyright */}
          <div className="text-[12px] text-[var(--muted-gray)] opacity-70 tracking-[0.02em]">
            <p>© 2026 Glam & Glow by Kiran. Delta, BC.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
