import { motion } from "framer-motion";
import { Link } from "wouter";
import { SiInstagram } from "react-icons/si";
import { MessageCircle } from "lucide-react";
import bridalFull1 from "@/assets/gallery/bridal-full-1.png";
import eventsMehndi1 from "@/assets/gallery/events-mehndi-1.png";
import bridalEyes1 from "@/assets/gallery/bridal-eyes-1.png";
import bridalFull2 from "@/assets/gallery/bridal-full-2.png";
import partyGlam1 from "@/assets/gallery/party-glam-1.png";
import eventsJaggo1 from "@/assets/gallery/events-jaggo-1.png";
import heroImage from "@/assets/gallery/bridal-full-1.png";

const instagramPreview = [
  { id: 1, src: bridalFull1, alt: "Bridal glam" },
  { id: 2, src: eventsMehndi1, alt: "Mehndi night" },
  { id: 3, src: bridalEyes1, alt: "Bridal eyes" },
  { id: 4, src: bridalFull2, alt: "Bridal portrait" },
  { id: 5, src: partyGlam1, alt: "Party glam" },
  { id: 6, src: eventsJaggo1, alt: "Jaggo celebration" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--off-white)] text-[var(--near-black)]">
      {/* Hero Section — Split Layout */}
      <section className="relative min-h-[100dvh] flex flex-col max-[768px]:flex-col max-[768px]:min-h-0 lg:flex-row bg-[var(--off-white)]">
        {/* Left Column — Text */}
        <div className="lg:w-[45%] flex flex-col justify-center px-[80px] py-[120px] max-[768px]:px-[24px] max-[768px]:py-[48px] max-[768px]:order-2 z-10">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-[24px]"
          >
            <span className="inline-flex items-center gap-[12px] text-[var(--muted-gray)] text-[12px] tracking-[0.18em] uppercase font-light">
              <span className="block w-[32px] h-[1px] bg-[var(--champagne)]"></span>
              Bridal · Editorial · Special Events
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
            className="font-serif italic text-[72px] max-[768px]:text-[44px] text-[var(--near-black)] leading-[1.1] tracking-[-0.02em] mb-[24px]"
          >
            Where every look<br />
            tells your <span className="text-[var(--champagne)]">story</span>.
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            className="text-[15px] text-[var(--muted-gray)] font-light leading-[1.7] max-w-[340px] mb-[36px]"
          >
            Luxury makeup artistry for South Asian brides and events — Fraser Valley & beyond.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.45 }}
            className="flex flex-col gap-[12px] max-w-[260px] mb-[28px]"
          >
            <a
              href="https://wa.me/17788910082"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-[10px] px-[32px] py-[16px] bg-[var(--champagne)] text-white text-[13px] font-medium tracking-[0.1em] uppercase hover:bg-[var(--champagne-hover)] transition-colors duration-200"
              style={{ borderRadius: "2px" }}
              data-testid="link-hero-whatsapp"
            >
              <MessageCircle size={16} />
              Book via WhatsApp
            </a>
            <a
              href="tel:17788910082"
              className="inline-flex items-center justify-center gap-[10px] px-[32px] py-[14px] border border-[var(--champagne)] text-[var(--champagne)] text-[13px] font-medium tracking-[0.1em] uppercase hover:bg-[var(--blush-cream)] transition-colors duration-200"
              style={{ borderRadius: "2px" }}
              data-testid="link-hero-call"
            >
              Call Kiran
            </a>
          </motion.div>

          {/* Social Proof */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.55 }}
            className="text-[12px] text-[var(--muted-gray)] font-light tracking-[0.02em]"
          >
            <span className="text-[var(--champagne)] mr-[6px]">&#10022;</span>
            Trusted by 200+ brides across the Fraser Valley
          </motion.p>
        </div>

        {/* Right Panel — Image */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="lg:w-[55%] lg:absolute lg:right-0 lg:top-0 lg:bottom-0 relative max-[768px]:order-1 max-[768px]:h-[60vh]"
        >
          {/* Warm overlay */}
          <div className="absolute inset-0 bg-[rgba(201,168,124,0.08)] z-[1] pointer-events-none"></div>
          <img
            src={heroImage}
            alt="Glam & Glow by Kiran — luxury makeup artist"
            className="w-full h-full object-cover object-[center_top]"
          />
        </motion.div>
      </section>

      {/* Marquee */}
      <div className="w-full bg-[var(--blush-cream)] border-t border-b border-[rgba(201,168,124,0.2)] py-[14px] overflow-hidden flex whitespace-nowrap">
        <div className="animate-marquee flex items-center gap-[22px] min-w-max text-[0.63rem] tracking-[0.22em] uppercase font-light text-[var(--muted-gray)]">
          {Array(3).fill(null).map((_, i) => (
            <span key={i} className="flex items-center gap-[22px]">
              <span>Full Glam</span><span className="text-[var(--champagne)]">&#10022;</span>
              <span>Hair & Makeup</span><span className="text-[var(--champagne)]">&#10022;</span>
              <span>Delta BC</span><span className="text-[var(--champagne)]">&#10022;</span>
              <span>South Asian Events</span><span className="text-[var(--champagne)]">&#10022;</span>
              <span>Bridal</span><span className="text-[var(--champagne)]">&#10022;</span>
              <span>Parties & Birthdays</span><span className="text-[var(--champagne)]">&#10022;</span>
              <span>Mehndi Nights</span><span className="text-[var(--champagne)]">&#10022;</span>
              <span>Jaggo</span><span className="text-[var(--champagne)]">&#10022;</span>
              <span>Available for Travel</span><span className="text-[var(--champagne)]">&#10022;</span>
            </span>
          ))}
        </div>
      </div>

      {/* About Preview */}
      <section id="about" className="py-[110px] px-[52px] max-[768px]:py-[80px] max-[768px]:px-[22px] bg-[var(--blush-cream)] border-t border-[rgba(201,168,124,0.2)] border-b">
        <div className="max-w-[1140px] mx-auto">
          <div className="grid grid-cols-[1fr_1fr] gap-[88px] max-[768px]:grid-cols-1 max-[768px]:gap-[48px] items-center">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-88px" }}
                transition={{ duration: 0.85, ease: "easeOut" }}
                className="inline-flex items-center gap-[12px] text-[0.63rem] tracking-[0.26em] uppercase text-[var(--champagne)] mb-[18px]"
              >
                <span className="block w-[22px] h-[1px] bg-[var(--champagne)]"></span>
                About
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-88px" }}
                transition={{ duration: 0.85, ease: "easeOut", delay: 0.1 }}
                className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] font-light leading-[1.12] text-[var(--near-black)] mb-[44px]"
              >
                Meet<br/><em className="text-[var(--champagne)]">Kirandeep</em>
              </motion.h2>

              <div className="h-[1px] bg-[linear-gradient(to_right,var(--champagne),transparent)] mb-[36px] w-[120px]"></div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-88px" }}
                transition={{ duration: 0.85, ease: "easeOut", delay: 0.2 }}
                className="text-[0.96rem] leading-[1.95] text-[var(--muted-gray)] mb-[38px]"
              >
                Kirandeep Sandhar is a Delta-based hair and makeup artist known for making every client feel truly seen. Specializing in full glam for South Asian events, bridal, and celebrations of all kinds, she brings warmth and artistry to every look.
              </motion.p>

              {[
                "Studio-based in Delta, BC",
                "On-location across the Lower Mainland",
                "Available for travel",
                "Hair & makeup &mdash; one complete glam package"
              ].map((detail, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-88px" }}
                  transition={{ duration: 0.85, ease: "easeOut", delay: 0.25 + i * 0.1 }}
                  className="flex items-center gap-[14px] text-[0.72rem] tracking-[0.12em] uppercase text-[var(--muted-gray)] py-[14px] border-b border-[rgba(201,168,124,0.2)]"
                >
                  <span className="text-[var(--champagne)] text-[0.75rem] flex-shrink-0">&#10022;</span>
                  {detail}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-[3/4] max-[768px]:aspect-[4/3] bg-[linear-gradient(145deg,var(--ivory-card)_0%,var(--blush-cream)_100%)] border border-[rgba(201,168,124,0.2)] flex items-center justify-center overflow-hidden hover:border-[var(--champagne)] transition-colors duration-400"
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_30%,rgba(210,140,140,0.14)_0%,transparent_60%)] pointer-events-none"></div>
              <span className="font-serif text-[0.88rem] text-[var(--muted-gray)] opacity-40 italic relative z-10">Portrait Photo</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-[110px] px-[52px] max-[768px]:py-[80px] max-[768px]:px-[22px] bg-[var(--off-white)]">
        <div className="max-w-[1140px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-[44px]"
          >
            <p className="inline-flex items-center gap-[12px] text-[0.63rem] tracking-[0.26em] uppercase text-[var(--champagne)] mb-[18px]">
              <span className="block w-[22px] h-[1px] bg-[var(--champagne)]"></span>
              Services
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] font-light leading-[1.12] text-[var(--near-black)]">
              What Kiran <em className="text-[var(--champagne)]">Offers</em>
            </h2>
          </motion.div>

          <div className="grid grid-cols-[1fr_1fr_1fr] gap-[1px] bg-[rgba(201,168,124,0.2)] border border-[rgba(201,168,124,0.2)] max-[768px]:grid-cols-1">
            {[
              {
                title: "Pre-Wedding Events",
                desc: "Mehndi nights, Jaggo celebrations, and every function leading up to the big day. Full glam hair and makeup so you look and feel your best at every event in the series.",
              },
              {
                title: "Parties & Birthdays",
                desc: "Milestone birthdays, family gatherings, or a night out &mdash; arrive with a look that turns heads. Studio appointments or on-location, whichever works best for you.",
              },
              {
                title: "Bridal",
                desc: "Single-day bridal or a full wedding series &mdash; Kiran works with you to create the look you&apos;ve always envisioned. Timeless, personal, and made to last through every photograph.",
              }
            ].map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-84px" }}
                transition={{ delay: idx * 0.12, duration: 0.8, ease: "easeOut" }}
                className="bg-[var(--off-white)] p-[52px_38px] relative overflow-hidden group hover:bg-[var(--blush-cream)] transition-colors duration-300"
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-[linear-gradient(to_right,var(--champagne),rgba(201,168,124,0.2))] scale-x-0 group-hover:scale-x-100 transition-transform duration-[450ms] origin-left"></div>
                <span className="text-[var(--champagne)] text-[1.3rem] mb-[22px] block">&#10022;</span>
                <h3 className="font-serif text-[1.55rem] font-normal text-[var(--near-black)] mb-[14px] leading-[1.2]">{service.title}</h3>
                <p className="text-[0.86rem] leading-[1.9] text-[var(--muted-gray)] mb-[30px]">{service.desc}</p>
                <Link href="/services" className="text-[0.63rem] tracking-[0.2em] uppercase text-[var(--champagne)] hover:text-[var(--champagne-hover)] transition-colors inline-flex items-center gap-[8px] hover:gap-[14px] duration-300">
                  Inquire to Book<span className="text-sm">&rarr;</span>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="bg-[var(--blush-cream)] border border-[rgba(201,168,124,0.2)] border-t-none py-[22px] px-[38px] flex items-center gap-[22px] flex-wrap mt-0">
            <span className="text-[0.62rem] tracking-[0.22em] uppercase text-[var(--champagne)] flex-shrink-0">Add-Ons Available</span>
            <span className="w-[1px] h-[16px] bg-[rgba(201,168,124,0.2)] flex-shrink-0"></span>
            <span className="text-[0.8rem] text-[var(--muted-gray)]">Bridal & Event Trials</span>
            <span className="w-[1px] h-[16px] bg-[rgba(201,168,124,0.2)] flex-shrink-0"></span>
            <span className="text-[0.8rem] text-[var(--muted-gray)]">Lash Application</span>
            <span className="w-[1px] h-[16px] bg-[rgba(201,168,124,0.2)] flex-shrink-0"></span>
            <span className="text-[0.8rem] text-[var(--champagne)]">Call to inquire &mdash; (778) 891-0082</span>
          </div>
        </div>
      </section>

      {/* Instagram Preview Section */}
      <section className="py-[110px] px-[52px] max-[768px]:py-[80px] max-[768px]:px-[22px] bg-[var(--blush-cream)] border-t border-[rgba(201,168,124,0.2)]">
        <div className="max-w-[1140px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-[44px]"
          >
            <p className="inline-flex items-center gap-[12px] text-[0.63rem] tracking-[0.26em] uppercase text-[var(--champagne)] mb-[18px]">
              <span className="block w-[22px] h-[1px] bg-[var(--champagne)]"></span>
              Instagram
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] font-light leading-[1.12] text-[var(--near-black)]">
              Behind the <em className="text-[var(--champagne)]">Brush</em>
            </h2>
          </motion.div>

          <div className="grid grid-cols-[1fr_1fr_1fr_1fr] gap-[1px] bg-[rgba(201,168,124,0.2)] border border-[rgba(201,168,124,0.2)] mb-[22px] max-[768px]:grid-cols-2">
            {instagramPreview.map((img, idx) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-84px" }}
                transition={{ delay: idx * 0.12, duration: 0.8, ease: "easeOut" }}
                className="aspect-square bg-[linear-gradient(145deg,var(--ivory-card),var(--blush-cream))] flex items-center justify-center overflow-hidden group cursor-pointer hover:opacity-[0.85] transition-opacity duration-400 hover:scale-[1.04]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-400"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>

          <div className="mt-[22px] text-center">
            <a
              href="https://www.instagram.com/glamandglow_bykiran/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[8px] text-[0.68rem] tracking-[0.18em] uppercase text-[var(--champagne)] hover:text-[var(--champagne-hover)] hover:gap-[14px] transition-all duration-300"
              data-testid="link-home-instagram"
            >
              <SiInstagram size={14} />
              Follow @glamandglow_bykiran on Instagram
              <span className="text-sm">&rarr;</span>
            </a>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-[110px] px-[52px] max-[768px]:py-[80px] max-[768px]:px-[22px] bg-[var(--off-white)]">
        <div className="max-w-[1140px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-[44px]"
          >
            <p className="inline-flex items-center gap-[12px] text-[0.63rem] tracking-[0.26em] uppercase text-[var(--champagne)] mb-[18px]">
              <span className="block w-[22px] h-[1px] bg-[var(--champagne)]"></span>
              Reviews
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] font-light leading-[1.12] text-[var(--near-black)]">
              What Clients <em className="text-[var(--champagne)]">Say</em>
            </h2>
          </motion.div>

          <div className="grid grid-cols-[1fr_1fr] gap-[1px] bg-[rgba(201,168,124,0.2)] border border-[rgba(201,168,124,0.2)] mb-[52px] max-[768px]:grid-cols-1">
            {[
              {
                quote: "She pays attention to details and treats you like your family. Great makeup artist and human being. Highly recommend.",
                author: "Parm Randhawa",
              },
              {
                quote: "My makeup and hair was stunning! Everyone said I looked gorgeous. Kiran was very sweet and listened to what I want.",
                author: "Harmeet Kaur Sandhar",
              },
            ].map((review, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-84px" }}
                transition={{ delay: idx * 0.12, duration: 0.8, ease: "easeOut" }}
                className="bg-[var(--off-white)] p-[48px] relative overflow-hidden group hover:bg-[var(--blush-cream)] transition-colors duration-300"
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-[linear-gradient(to_right,var(--champagne),rgba(196,154,34,0.2))] scale-x-0 group-hover:scale-x-100 transition-transform duration-[450ms] origin-left"></div>
                <div className="text-[var(--champagne)] text-[0.8rem] tracking-[5px] mb-[20px]">
                  {"\u2605\u2605\u2605\u2605\u2605"}
                </div>
                <p className="font-serif text-[1.18rem] font-light italic leading-[1.75] text-[var(--near-black)] mb-[22px]">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <p className="text-[0.67rem] tracking-[0.16em] uppercase text-[var(--champagne)]">
                  &mdash; {review.author}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Score Badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="flex items-center justify-center"
          >
            <div className="inline-flex items-center gap-[28px] bg-[var(--champagne)] px-[56px] py-[28px] max-[768px]:px-[32px] max-[768px]:py-[22px] shadow-[0_8px_40px_rgba(196,154,34,0.3)]">
              <span className="font-serif text-[3.6rem] max-[768px]:text-[2.5rem] font-light text-white leading-none tracking-[-0.02em]">5.0</span>
              <div>
                <div className="text-[0.67rem] tracking-[0.14em] uppercase text-white/82 leading-[2.2]">
                  Perfect Score<br/>Google Reviews
                </div>
                <div className="text-white/90 text-[0.85rem] tracking-[3px]">
                  {"\u2605\u2605\u2605\u2605\u2605"}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-[110px] px-[52px] max-[768px]:py-[80px] max-[768px]:px-[22px] bg-[var(--blush-cream)] border-t border-[rgba(201,168,124,0.2)]">
        <div className="max-w-[1140px] mx-auto grid grid-cols-[1fr_1fr] gap-[88px] max-[768px]:grid-cols-1 max-[768px]:gap-[48px] items-start">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-88px" }}
              transition={{ duration: 0.85, ease: "easeOut" }}
              className="inline-flex items-center gap-[12px] text-[0.63rem] tracking-[0.26em] uppercase text-[var(--champagne)] mb-[18px]"
            >
              <span className="block w-[22px] h-[1px] bg-[var(--champagne)]"></span>
              Contact
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-88px" }}
              transition={{ duration: 0.85, ease: "easeOut", delay: 0.1 }}
              className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] font-light leading-[1.12] text-[var(--near-black)] mb-[44px]"
            >
              Book Your <em className="text-[var(--champagne)]">Look</em>
            </motion.h2>

            <div className="h-[1px] bg-[linear-gradient(to_right,var(--champagne),transparent)] mb-[36px] w-[120px]"></div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-88px" }}
              transition={{ duration: 0.85, ease: "easeOut", delay: 0.2 }}
              className="flex flex-col gap-0"
            >
              <div className="flex flex-col gap-[6px] py-[28px] border-b border-[rgba(201,168,124,0.2)]">
                <span className="text-[0.62rem] tracking-[0.22em] uppercase text-[var(--champagne)]">Call or Text</span>
                <a href="tel:7788910082" className="font-serif text-[1.5rem] font-light text-[var(--near-black)] hover:text-[var(--champagne)] transition-colors duration-300" data-testid="link-home-phone">
                  (778) 891-0082
                </a>
              </div>
              <div className="flex flex-col gap-[6px] py-[28px] border-b border-[rgba(201,168,124,0.2)]">
                <span className="text-[0.62rem] tracking-[0.22em] uppercase text-[var(--champagne)]">WhatsApp</span>
                <a href="https://wa.me/17788910082" target="_blank" rel="noopener noreferrer" className="font-serif text-[1.5rem] font-light text-[var(--near-black)] hover:text-[var(--champagne)] transition-colors duration-300" data-testid="link-home-whatsapp-contact">
                  Message Kiran
                </a>
                <span className="text-[0.78rem] text-[var(--muted-gray)] mt-[3px]">Tap to open WhatsApp</span>
              </div>
              <div className="flex flex-col gap-[6px] py-[28px] border-b border-[rgba(201,168,124,0.2)]">
                <span className="text-[0.62rem] tracking-[0.22em] uppercase text-[var(--champagne)]">Studio</span>
                <span className="font-serif text-[1.15rem] font-light text-[var(--near-black)]">118a 74 Ave, Delta, BC</span>
                <span className="text-[0.78rem] text-[var(--muted-gray)] mt-[3px]">On-location available across the Lower Mainland</span>
              </div>
              <div className="flex flex-col gap-[6px] py-[28px]">
                <span className="text-[0.62rem] tracking-[0.22em] uppercase text-[var(--champagne)]">Instagram</span>
                <a href="https://www.instagram.com/glamandglow_bykiran/" target="_blank" rel="noopener noreferrer" className="font-serif text-[1.05rem] font-light text-[var(--champagne)] hover:text-[var(--champagne-hover)] transition-colors duration-300" data-testid="link-home-instagram-contact">
                  @glamandglow_bykiran
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="border border-[rgba(201,168,124,0.2)] overflow-hidden h-[400px] hover:border-[var(--champagne)] transition-colors duration-400"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2610.6!2d-122.895!3d49.1378!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5485d9d5bf427615%3A0x4ea4d8a2c8e99aa3!2sGlam%20%26%20Glow%20by%20Kiran!5e0!3m2!1sen!2sca!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Glam & Glow by Kiran location"
            ></iframe>
          </motion.div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-[110px] px-[52px] max-[768px]:py-[80px] max-[768px]:px-[22px] bg-[var(--near-black)] text-center">
        <div className="max-w-[1140px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: "easeOut" }}
          >
            <h2 className="font-serif text-[clamp(2.5rem,5vw,3.75rem)] text-[var(--off-white)] mb-8">
              Ready for your <span className="text-[var(--champagne)] italic">flawless</span> look?
            </h2>
            <p className="text-[var(--blush-cream)] opacity-80 mb-10 max-w-xl mx-auto text-[0.95rem] leading-[1.95]">
              Contact me today to discuss your vision and reserve your date. I can&apos;t wait to help you celebrate.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-[38px] py-[16px] bg-[var(--champagne)] text-white text-[0.68rem] font-medium tracking-[0.16em] uppercase hover:bg-[var(--champagne-hover)] transition-colors duration-300" data-testid="link-home-bottom-book">
              Inquire Now
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
