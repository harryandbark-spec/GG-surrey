import { SiWhatsapp } from "react-icons/si";

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/17788910082"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-[28px] right-[28px] z-[999] flex items-center justify-center w-[56px] h-[56px] bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#1ebc5a] hover:-translate-y-[3px] transition-all duration-300 group"
      data-testid="link-floating-whatsapp"
      aria-label="Chat on WhatsApp"
    >
      <div className="absolute inset-0 rounded-full bg-[#25D366] z-[-1] animate-wa-pulse"></div>
      <SiWhatsapp size={27} className="relative z-[1]" />
    </a>
  );
}
