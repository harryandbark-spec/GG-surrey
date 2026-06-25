import { motion } from "framer-motion";
import { Link } from "wouter";
import { DiamondLogo } from "@/components/ui/DiamondLogo";
import { SiInstagram } from "react-icons/si";
import { ArrowUpRight } from "lucide-react";
import bridalFull1 from "@/assets/gallery/bridal-full-1.png";
import eventsMehndi1 from "@/assets/gallery/events-mehndi-1.png";
import bridalEyes1 from "@/assets/gallery/bridal-eyes-1.png";
import bridalFull2 from "@/assets/gallery/bridal-full-2.png";
import partyGlam1 from "@/assets/gallery/party-glam-1.png";
import eventsJaggo1 from "@/assets/gallery/events-jaggo-1.png";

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
    <div className="min-h-screen bg-[var(--ivory)] text-[var(--charcoal)]">
      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center pt-[70px] overflow-hidden bg-[var(--ivory)]">
        {/* Watercolour blush wash */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_20%,rgba(210,140,140,0.18)_0%,transparent_48%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_88%_60%,rgba(196,154,34,0.08)_0%,transparent_40%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_80%,rgba(210,140,140,0.10)_0%,transparent_42%)]"></div>
        </div>

        {/* Large ghost diamond */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 0.055, scale: 1 }}
          transition={{ duration: 1.4, ease: "easeOut", delay: 0.1 }}
          className="absolute right-[-30px] top-1/2 -translate-y-1/2 w-[min(520px,50vw)] pointer-events-none hidden lg:block"
        >
          <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <polygon points="200,20 380,140 200,380 20,140" stroke="#C49A22" strokeWidth="1.5" fill="none"/>
            <polygon points="200,70 340,152 200,320 60,152" stroke="#C49A22" strokeWidth="1" fill="none"/>
            <polygon points="200,110 310,162 200,274 90,162" stroke="#C49A22" strokeWidth="0.75" fill="none"/>
            <line x1="20" y1="140" x2="380" y2="140" stroke="#C49A22" strokeWidth="0.75"/>
            <line x1="60" y1="152" x2="340" y2="152" stroke="#C49A22" strokeWidth="0.5"/>
            <text x="200" y="190" textAnchor="middle" fontFamily="Cormorant Garamond,serif" fontSize="52" fontStyle="italic" fill="#C49A22" fontWeight="300" opacity="0.6">GG</text>
          </svg>
        </motion.div>

        <div className="relative z-10 px-[52px] py-[80px] max-w-[780px] max-[768px]:px-[22px] max-[768px]:py-[64px]">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.2 }}
            className="inline-flex items-center gap-[12px] text-[var(--gold)] text-[0.64rem] tracking-[0.26em] uppercase font-medium mb-[26px]"
          >
            <span className="block w-[26px] h-[1px] bg-[var(--gold)]"></span>
            Hair & Makeup Artist &mdash; Delta, BC
          </motion.p>

          <h1 className="font-serif text-[clamp(3.2rem,7vw,5.8rem)] font-light leading-[1.05] mb-[30px] tracking-[-0.01em] overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              className="block"
            >
              Every Occasion
            </motion.span>
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.51 }}
              className="block italic"
            >
              Deserves a <span className="text-[var(--gold)]">Flawless</span> Look
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.9 }}
            className="text-[0.95rem] text-[var(--brown-mid)] mb-[52px] max-w-[490px] font-light leading-[1.95]"
          >
            Full glam hair & makeup for your Mehndi nights, birthdays, bridal events, and every celebration that matters. Personal, polished, and made for you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 1.1 }}
            className="flex flex-wrap items-center gap-[14px]"
          >
            <a href="tel:7788910082" className="inline-flex items-center gap-2 px-[38px] py-[16px] bg-[var(--gold)] text-white text-[0.68rem] font-medium tracking-[0.16em] uppercase hover:bg-[var(--gold-rich)] transition-all duration-300 hover:-translate-y-[2px]" data-testid="link-hero-call">
              Call to Book &mdash; (778) 891-0082
            </a>
            <a href="https://wa.me/17788910082" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-[38px] py-[15px] border border-[var(--gold-rule)] text-[var(--charcoal)] text-[0.68rem] font-medium tracking-[0.16em] uppercase hover:border-[var(--gold)] hover:text-[var(--gold)] hover:bg-[rgba(196,154,34,0.06)] transition-all duration-300" data-testid="link-hero-whatsapp">
              WhatsApp Kiran
            </a>
          </motion.div>
        </div>

        {/* 5-star badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 1.5 }}
          className="absolute right-[52px] bottom-[72px] z-10 text-right max-[768px]:hidden"
        >
          <div className="text-[var(--gold)] text-[1rem] tracking-[5px] mb-[6px]">
            {"\u2605\u2605\u2605\u2605\u2605"}
          </div>
          <div className="font-serif text-[0.85rem] text-[var(--brown-mid)] tracking-[0.07em] italic">
            5.0 on Google Reviews
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 1.8 }}
          className="absolute left-1/2 -translate-x-1/2 bottom-[28px] z-10 flex flex-col items-center gap-[8px] max-[768px]:hidden"
        >
          <span className="text-[0.58rem] tracking-[0.22em] uppercase text-[var(--brown-mid)]/60 font-light">Scroll</span>
          <div className="w-[1px] h-[28px] bg-[linear-gradient(to_bottom,var(--gold),transparent)] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[12px] bg-[var(--gold)] animate-scroll-down"></div>
          </div>
        </motion.div>
      </section>

      {/* Marquee */}
      <div className="w-full bg-[var(--ivory-deep)] border-t border-b border-[var(--gold-rule)] py-[14px] overflow-hidden flex whitespace-nowrap">
        <div className="animate-marquee flex items-center gap-[22px] min-w-max text-[0.63rem] tracking-[0.22em] uppercase font-light">
          {Array(3).fill(null).map((_, i) => (
            <span key={i} className="flex items-center gap-[22px]">
              <span>Full Glam</span><span className="text-[var(--gold)]">&#10022;</span>
              <span>Hair & Makeup</span><span className="text-[var(--gold)]">&#10022;</span>
              <span>Delta BC</span><span className="text-[var(--gold)]">&#10022;</span>
              <span>South Asian Events</span><span className="text-[var(--gold)]">&#10022;</span>
              <span>Bridal</span><span className="text-[var(--gold)]">&#10022;</span>
              <span>Parties & Birthdays</span><span className="text-[var(--gold)]">&#10022;</span>
              <span>Mehndi Nights</span><span className="text-[var(--gold)]">&#10022;</span>
              <span>Jaggo</span><span className="text-[var(--gold)]">&#10022;</span>
              <span>Available for Travel</span><span className="text-[var(--gold)]">&#10022;</span>
            </span>
          ))}
        </div>
      </div>

      {/* About Preview */}
      <section id="about" className="py-[110px] px-[52px] max-[768px]:py-[80px] max-[768px]:px-[22px] bg-[var(--ivory-deep)] border-t border-[var(--gold-rule)] border-b">
        <div className="max-w-[1140px] mx-auto">
          <div className="grid grid-cols-[1fr_1fr] gap-[88px] max-[768px]:grid-cols-1 max-[768px]:gap-[48px] items-center">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-88px" }}
                transition={{ duration: 0.85, ease: "easeOut" }}
                className="inline-flex items-center gap-[12px] text-[0.63rem] tracking-[0.26em] uppercase text-[var(--gold)] mb-[18px]"
              >
                <span className="block w-[22px] h-[1px] bg-[var(--gold)]"></span>
                About
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-88px" }}
                transition={{ duration: 0.85, ease: "easeOut", delay: 0.1 }}
                className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] font-light leading-[1.12] text-[var(--charcoal)] mb-[44px]"
              >
                Meet<br/><em className="text-[var(--gold)]">Kirandeep</em>
              </motion.h2>

              <div className="h-[1px] bg-[linear-gradient(to_right,var(--gold),transparent)] mb-[36px] w-[120px]"></div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-88px" }}
                transition={{ duration: 0.85, ease: "easeOut", delay: 0.2 }}
                className="text-[0.96rem] leading-[1.95] text-[var(--brown-mid)] mb-[38px]"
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
                  className="flex items-center gap-[14px] text-[0.72rem] tracking-[0.12em] uppercase text-[var(--brown-mid)] py-[14px] border-b border-[var(--gold-rule)]"
                >
                  <span className="text-[var(--gold)] text-[0.75rem] flex-shrink-0">&#10022;</span>
                  {detail}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-[3/4] max-[768px]:aspect-[4/3] bg-[linear-gradient(145deg,var(--ivory-card)_0%,var(--ivory-deep)_100%)] border border-[var(--gold-rule)] flex items-center justify-center overflow-hidden hover:border-[var(--gold)] transition-colors duration-400"
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_30%,rgba(210,140,140,0.14)_0%,transparent_60%)] pointer-events-none"></div>
              <span className="font-serif text-[0.88rem] text-[var(--brown-mid)] opacity-40 italic relative z-10">Portrait Photo</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-[110px] px-[52px] max-[768px]:py-[80px] max-[768px]:px-[22px] bg-[var(--ivory)]">
        <div className="max-w-[1140px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-[44px]"
          >
            <p className="inline-flex items-center gap-[12px] text-[0.63rem] tracking-[0.26em] uppercase text-[var(--gold)] mb-[18px]">
              <span className="block w-[22px] h-[1px] bg-[var(--gold)]"></span>
              Services
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] font-light leading-[1.12] text-[var(--charcoal)]">
              What Kiran <em className="text-[var(--gold)]">Offers</em>
            </h2>
          </motion.div>

          <div className="grid grid-cols-[1fr_1fr_1fr] gap-[1px] bg-[var(--gold-rule)] border border-[var(--gold-rule)] max-[768px]:grid-cols-1">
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
                className="bg-[var(--ivory-card)] p-[52px_38px] relative overflow-hidden group hover:bg-[var(--ivory-deep)] transition-colors duration-300"
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-[linear-gradient(to_right,var(--gold),var(--gold-rule))] scale-x-0 group-hover:scale-x-100 transition-transform duration-[450ms] origin-left"></div>
                <span className="text-[var(--gold)] text-[1.3rem] mb-[22px] block">&#10022;</span>
                <h3 className="font-serif text-[1.55rem] font-normal text-[var(--charcoal)] mb-[14px] leading-[1.2]">{service.title}</h3>
                <p className="text-[0.86rem] leading-[1.9] text-[var(--brown-mid)] mb-[30px]">{service.desc}</p>
                <Link href="/services" className="text-[0.63rem] tracking-[0.2em] uppercase text-[var(--gold)] hover:text-[var(--gold-rich)] transition-colors inline-flex items-center gap-[8px] hover:gap-[14px] duration-300">
                  Inquire to Book<span className="text-sm">&rarr;</span>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="bg-[var(--ivory-deep)] border border-[var(--gold-rule)] border-t-none py-[22px] px-[38px] flex items-center gap-[22px] flex-wrap mt-0">
            <span className="text-[0.62rem] tracking-[0.22em] uppercase text-[var(--gold)] flex-shrink-0">Add-Ons Available</span>
            <span className="w-[1px] h-[16px] bg-[var(--gold-rule)] flex-shrink-0"></span>
            <span className="text-[0.8rem] text-[var(--brown-mid)]">Bridal & Event Trials</span>
            <span className="w-[1px] h-[16px] bg-[var(--gold-rule)] flex-shrink-0"></span>
            <span className="text-[0.8rem] text-[var(--brown-mid)]">Lash Application</span>
            <span className="w-[1px] h-[16px] bg-[var(--gold-rule)] flex-shrink-0"></span>
            <span className="text-[0.8rem] text-[var(--gold)]">Call to inquire &mdash; (778) 891-0082</span>
          </div>
        </div>
      </section>

      {/* Instagram Preview Section */}
      <section className="py-[110px] px-[52px] max-[768px]:py-[80px] max-[768px]:px-[22px] bg-[var(--ivory-deep)] border-t border-[var(--gold-rule)]">
        <div className="max-w-[1140px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-[44px]"
          >
            <p className="inline-flex items-center gap-[12px] text-[0.63rem] tracking-[0.26em] uppercase text-[var(--gold)] mb-[18px]">
              <span className="block w-[22px] h-[1px] bg-[var(--gold)]"></span>
              Instagram
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] font-light leading-[1.12] text-[var(--charcoal)]">
              Behind the <em className="text-[var(--gold)]">Brush</em>
            </h2>
          </motion.div>

          <div className="grid grid-cols-[1fr_1fr_1fr_1fr] gap-[1px] bg-[var(--gold-rule)] border border-[var(--gold-rule)] mb-[22px] max-[768px]:grid-cols-2">
            {instagramPreview.map((img, idx) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-84px" }}
                transition={{ delay: idx * 0.12, duration: 0.8, ease: "easeOut" }}
                className="aspect-square bg-[linear-gradient(145deg,var(--ivory-card),var(--ivory-deep))] flex items-center justify-center overflow-hidden group cursor-pointer hover:opacity-[0.85] transition-opacity duration-400 hover:scale-[1.04]"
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
              className="inline-flex items-center gap-[8px] text-[0.68rem] tracking-[0.18em] uppercase text-[var(--gold)] hover:text-[var(--gold-rich)] hover:gap-[14px] transition-all duration-300"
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
      <section id="reviews" className="py-[110px] px-[52px] max-[768px]:py-[80px] max-[768px]:px-[22px] bg-[var(--ivory)]">
        <div className="max-w-[1140px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-[44px]"
          >
            <p className="inline-flex items-center gap-[12px] text-[0.63rem] tracking-[0.26em] uppercase text-[var(--gold)] mb-[18px]">
              <span className="block w-[22px] h-[1px] bg-[var(--gold)]"></span>
              Reviews
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] font-light leading-[1.12] text-[var(--charcoal)]">
              What Clients <em className="text-[var(--gold)]">Say</em>
            </h2>
          </motion.div>

          <div className="grid grid-cols-[1fr_1fr] gap-[1px] bg-[var(--gold-rule)] border border-[var(--gold-rule)] mb-[52px] max-[768px]:grid-cols-1">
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
                className="bg-[var(--ivory-card)] p-[48px] relative overflow-hidden group hover:bg-[var(--ivory-deep)] transition-colors duration-300"
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-[linear-gradient(to_right,var(--gold),rgba(196,154,34,0.2))] scale-x-0 group-hover:scale-x-100 transition-transform duration-[450ms] origin-left"></div>
                <div className="text-[var(--gold)] text-[0.8rem] tracking-[5px] mb-[20px]">
                  {"\u2605\u2605\u2605\u2605\u2605"}
                </div>
                <p className="font-serif text-[1.18rem] font-light italic leading-[1.75] text-[var(--charcoal)] mb-[22px]">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <p className="text-[0.67rem] tracking-[0.16em] uppercase text-[var(--gold-dark)]">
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
            <div className="inline-flex items-center gap-[28px] bg-[var(--gold)] px-[56px] py-[28px] max-[768px]:px-[32px] max-[768px]:py-[22px] shadow-[0_8px_40px_rgba(196,154,34,0.3)]">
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
      <section className="py-[110px] px-[52px] max-[768px]:py-[80px] max-[768px]:px-[22px] bg-[var(--ivory-deep)] border-t border-[var(--gold-rule)]">
        <div className="max-w-[1140px] mx-auto grid grid-cols-[1fr_1fr] gap-[88px] max-[768px]:grid-cols-1 max-[768px]:gap-[48px] items-start">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-88px" }}
              transition={{ duration: 0.85, ease: "easeOut" }}
              className="inline-flex items-center gap-[12px] text-[0.63rem] tracking-[0.26em] uppercase text-[var(--gold)] mb-[18px]"
            >
              <span className="block w-[22px] h-[1px] bg-[var(--gold)]"></span>
              Contact
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-88px" }}
              transition={{ duration: 0.85, ease: "easeOut", delay: 0.1 }}
              className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] font-light leading-[1.12] text-[var(--charcoal)] mb-[44px]"
            >
              Book Your <em className="text-[var(--gold)]">Look</em>
            </motion.h2>

            <div className="h-[1px] bg-[linear-gradient(to_right,var(--gold),transparent)] mb-[36px] w-[120px]"></div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-88px" }}
              transition={{ duration: 0.85, ease: "easeOut", delay: 0.2 }}
              className="flex flex-col gap-0"
            >
              <div className="flex flex-col gap-[6px] py-[28px] border-b border-[var(--gold-rule)]">
                <span className="text-[0.62rem] tracking-[0.22em] uppercase text-[var(--gold)]">Call or Text</span>
                <a href="tel:7788910082" className="font-serif text-[1.5rem] font-light text-[var(--charcoal)] hover:text-[var(--gold)] transition-colors duration-300" data-testid="link-home-phone">
                  (778) 891-0082
                </a>
              </div>
              <div className="flex flex-col gap-[6px] py-[28px] border-b border-[var(--gold-rule)]">
                <span className="text-[0.62rem] tracking-[0.22em] uppercase text-[var(--gold)]">WhatsApp</span>
                <a href="https://wa.me/17788910082" target="_blank" rel="noopener noreferrer" className="font-serif text-[1.5rem] font-light text-[var(--charcoal)] hover:text-[var(--gold)] transition-colors duration-300" data-testid="link-home-whatsapp-contact">
                  Message Kiran
                </a>
                <span className="text-[0.78rem] text-[var(--brown-mid)] mt-[3px]">Tap to open WhatsApp</span>
              </div>
              <div className="flex flex-col gap-[6px] py-[28px] border-b border-[var(--gold-rule)]">
                <span className="text-[0.62rem] tracking-[0.22em] uppercase text-[var(--gold)]">Studio</span>
                <span className="font-serif text-[1.15rem] font-light text-[var(--charcoal)]">118a 74 Ave, Delta, BC</span>
                <span className="text-[0.78rem] text-[var(--brown-mid)] mt-[3px]">On-location available across the Lower Mainland</span>
              </div>
              <div className="flex flex-col gap-[6px] py-[28px]">
                <span className="text-[0.62rem] tracking-[0.22em] uppercase text-[var(--gold)]">Instagram</span>
                <a href="https://www.instagram.com/glamandglow_bykiran/" target="_blank" rel="noopener noreferrer" className="font-serif text-[1.05rem] font-light text-[var(--gold)] hover:text-[var(--gold-rich)] transition-colors duration-300" data-testid="link-home-instagram-contact">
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
            className="border border-[var(--gold-rule)] overflow-hidden h-[400px] hover:border-[var(--gold)] transition-colors duration-400"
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
      <section className="py-[110px] px-[52px] max-[768px]:py-[80px] max-[768px]:px-[22px] bg-[var(--charcoal)] text-center">
        <div className="max-w-[1140px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: "easeOut" }}
          >
            <h2 className="font-serif text-[clamp(2.5rem,5vw,3.75rem)] text-[var(--ivory)] mb-8">
              Ready for your <span className="text-[var(--gold)] italic">flawless</span> look?
            </h2>
            <p className="text-[var(--ivory-deep)] opacity-80 mb-10 max-w-xl mx-auto text-[0.95rem] leading-[1.95]">
              Contact me today to discuss your vision and reserve your date. I can&apos;t wait to help you celebrate.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-[38px] py-[16px] bg-[var(--gold)] text-white text-[0.68rem] font-medium tracking-[0.16em] uppercase hover:bg-[var(--gold-rich)] transition-colors duration-300" data-testid="link-home-bottom-book">
              Inquire Now
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
