import { DiamondLogo } from "@/components/ui/DiamondLogo";
import { Link } from "wouter";
import { SiInstagram, SiWhatsapp } from "react-icons/si";

export function Footer() {
  return (
    <footer className="bg-[var(--ivory-deep)] py-16 border-t border-[var(--gold-rule)] mt-20">
      <div className="container mx-auto px-4 md:px-6 flex flex-col items-center text-center">
        <DiamondLogo className="w-12 h-12 mb-6" />
        
        <div className="mb-8">
          <h3 className="font-serif text-2xl tracking-wide text-[var(--charcoal)] mb-2">
            Glam <span className="text-[var(--gold)]">&</span> Glow
          </h3>
          <p className="font-serif italic text-lg text-[var(--gold-dark)]">
            by Kiran
          </p>
        </div>

        <div className="flex gap-6 mb-10">
          <a 
            href="https://www.instagram.com/glamandglow_bykiran/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full border border-[var(--gold)] flex items-center justify-center text-[var(--gold-dark)] hover:bg-[var(--gold)] hover:text-white transition-colors duration-300"
            data-testid="link-footer-instagram"
          >
            <SiInstagram size={18} />
          </a>
          <a 
            href="https://wa.me/17788910082" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full border border-[var(--gold)] flex items-center justify-center text-[var(--gold-dark)] hover:bg-[var(--gold)] hover:text-white transition-colors duration-300"
            data-testid="link-footer-whatsapp"
          >
            <SiWhatsapp size={18} />
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-10 text-sm text-[var(--brown-mid)] tracking-widest uppercase">
          <Link href="/#about" className="hover:text-[var(--gold)] transition-colors" data-testid="link-footer-about">About</Link>
          <Link href="/services" className="hover:text-[var(--gold)] transition-colors" data-testid="link-footer-services">Services</Link>
          <Link href="/gallery" className="hover:text-[var(--gold)] transition-colors" data-testid="link-footer-gallery">Gallery</Link>
          <Link href="/contact" className="hover:text-[var(--gold)] transition-colors" data-testid="link-footer-contact">Contact</Link>
        </div>

        <div className="text-sm text-[var(--brown-mid)] opacity-70 border-t border-[var(--gold-rule)] pt-8 w-full max-w-md">
          <p>© 2026 Glam & Glow by Kiran. Delta, BC.</p>
        </div>
      </div>
    </footer>
  );
}
