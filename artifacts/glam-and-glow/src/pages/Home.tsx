import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--ivory)] text-[var(--charcoal)]">
      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex flex-col items-center justify-center pt-20 px-4 overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(circle_at_center,_var(--ivory-deep)_0%,_var(--ivory)_100%)]"></div>
        
        <div className="text-center z-10 max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 flex justify-center"
          >
            <span className="px-4 py-1 border border-[var(--gold-rule)] rounded-full text-[var(--gold-dark)] text-xs tracking-[0.2em] uppercase font-medium bg-[var(--ivory-card)] shadow-sm">
              Delta, BC ✦ Professional Artistry
            </span>
          </motion.div>
          
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight mb-6 overflow-hidden">
            <motion.span 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              className="block"
            >
              Every Occasion
            </motion.span>
            <motion.span 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
              className="block italic text-[var(--gold-dark)]"
            >
              Deserves a Flawless Look
            </motion.span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="text-lg md:text-xl text-[var(--brown-mid)] mb-10 max-w-2xl mx-auto font-light"
          >
            Specializing in full glam for South Asian events, bridal, Mehndi nights, Jaggo celebrations, and every celebration that matters.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/contact" className="px-8 py-4 bg-[var(--gold)] text-white text-sm tracking-widest uppercase hover:bg-[var(--gold-rich)] transition-colors w-full sm:w-auto" data-testid="link-hero-book">
              Inquire to Book
            </Link>
            <a href="https://wa.me/17788910082" target="_blank" rel="noopener noreferrer" className="px-8 py-4 border border-[var(--gold)] text-[var(--gold-dark)] text-sm tracking-widest uppercase hover:bg-[var(--gold)] hover:text-white transition-colors w-full sm:w-auto" data-testid="link-hero-whatsapp">
              WhatsApp Me
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.6 }}
            className="mt-12 flex items-center justify-center gap-2 text-sm text-[var(--brown-mid)]"
          >
            <div className="flex text-amber-400">
              {"★★★★★".split("").map((star, i) => (
                <span key={i}>{star}</span>
              ))}
            </div>
            <span className="font-medium">5.0</span>
            <span>on Google</span>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="w-full bg-[var(--charcoal)] text-[var(--gold)] py-4 overflow-hidden flex whitespace-nowrap">
        <div className="animate-marquee flex items-center gap-8 min-w-max text-sm md:text-base tracking-widest uppercase font-light">
          {Array(3).fill(null).map((_, i) => (
            <span key={i} className="flex items-center gap-8">
              <span>Full Glam</span><span className="text-xs">✦</span>
              <span>Hair & Makeup</span><span className="text-xs">✦</span>
              <span>Delta BC</span><span className="text-xs">✦</span>
              <span>South Asian Events</span><span className="text-xs">✦</span>
              <span>Bridal</span><span className="text-xs">✦</span>
              <span>Parties & Birthdays</span><span className="text-xs">✦</span>
              <span>Mehndi Nights</span><span className="text-xs">✦</span>
              <span>Jaggo</span><span className="text-xs">✦</span>
              <span>Available for Travel</span><span className="text-xs">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* About Preview */}
      <section id="about" className="py-24 px-4 bg-[var(--ivory-deep)]">
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[3/4] bg-[var(--ivory-card)] p-4 shadow-sm border border-[var(--gold-rule)]"
            >
              <div className="w-full h-full bg-[var(--blush-wash)] flex items-center justify-center border border-[var(--gold-rule)]/50">
                <span className="font-serif italic text-2xl text-[var(--gold-dark)]">Kirandeep Sandhar</span>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="font-serif text-4xl md:text-5xl text-[var(--charcoal)] mb-6">
                Warm, Personal, <br/>
                <span className="italic text-[var(--gold-dark)]">Deeply Attentive.</span>
              </h2>
              <p className="text-[var(--brown-mid)] mb-6 text-lg leading-relaxed">
                Step into a warm, candlelit getting-ready room. This isn't just about makeup—it's about the energy before your big celebration. 
              </p>
              <p className="text-[var(--brown-mid)] mb-10 text-lg leading-relaxed">
                As a personal artistry business rooted in South Asian celebration culture, I ensure every client feels truly seen. Precise but deeply human, elegant without being cold.
              </p>
              <Link href="/gallery" className="inline-flex items-center gap-2 text-[var(--gold-dark)] uppercase tracking-widest text-sm font-medium hover:text-[var(--gold)] transition-colors border-b border-[var(--gold)] pb-1" data-testid="link-home-gallery">
                View Portfolio <span className="text-lg">→</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 px-4 bg-[var(--ivory)]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-4xl md:text-5xl text-[var(--charcoal)] mb-4"
            >
              Signature Services
            </motion.h2>
            <p className="text-[var(--brown-mid)] uppercase tracking-widest text-sm">Crafted for every celebration</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Pre-Wedding Events",
                desc: "Mehndi nights, Jaggo, Dholki, and every function in the wedding series. Full glam so you look stunning at every event."
              },
              {
                title: "Parties & Birthdays",
                desc: "Milestone birthdays, family gatherings, nights out. Available for studio appointments or on-location styling."
              },
              {
                title: "Bridal Styling",
                desc: "Single-day bridal or a full wedding series. Timeless, personal, made to last through every photograph."
              }
            ].map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.6 }}
                className="group bg-[var(--ivory-card)] p-8 border border-[var(--gold-rule)] hover:border-[var(--gold)] transition-colors duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-[var(--gold)] transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <h3 className="font-serif text-2xl text-[var(--charcoal)] mb-4 mt-2">{service.title}</h3>
                <p className="text-[var(--brown-mid)] mb-8 leading-relaxed text-sm md:text-base">
                  {service.desc}
                </p>
                <Link href="/services" className="text-[var(--gold-dark)] uppercase tracking-wider text-xs font-medium group-hover:text-[var(--gold)] transition-colors">
                  Learn More
                </Link>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/services" className="inline-block px-8 py-4 border border-[var(--gold)] text-[var(--charcoal)] text-sm tracking-widest uppercase hover:bg-[var(--gold)] hover:text-white transition-colors" data-testid="link-home-services">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 px-4 bg-[var(--ivory-deep)]">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-flex flex-col items-center justify-center mb-16">
            <div className="text-5xl font-serif text-[var(--charcoal)] mb-2">5.0</div>
            <div className="flex text-amber-400 text-xl mb-2">★★★★★</div>
            <div className="text-sm tracking-widest uppercase text-[var(--brown-mid)]">Perfect Score on Google</div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[var(--ivory-card)] p-8 border border-[var(--gold-rule)] relative"
            >
              <div className="text-4xl text-[var(--gold)] font-serif italic absolute top-6 left-6 opacity-30">"</div>
              <p className="relative z-10 text-[var(--charcoal)] font-serif text-xl italic leading-relaxed mb-6">
                She pays attention to details and treats you like your family. Great makeup artist and human being. Highly recommend.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[var(--blush-wash)] flex items-center justify-center text-[var(--gold-dark)] font-serif italic">PR</div>
                <div>
                  <div className="font-medium text-sm tracking-wide text-[var(--charcoal)] uppercase">Parm Randhawa</div>
                  <div className="text-xs text-[var(--brown-mid)]">Bridal Client</div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-[var(--ivory-card)] p-8 border border-[var(--gold-rule)] relative"
            >
              <div className="text-4xl text-[var(--gold)] font-serif italic absolute top-6 left-6 opacity-30">"</div>
              <p className="relative z-10 text-[var(--charcoal)] font-serif text-xl italic leading-relaxed mb-6">
                My makeup and hair was stunning! Everyone said I looked gorgeous. Kiran was very sweet and listened to what I want.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[var(--blush-wash)] flex items-center justify-center text-[var(--gold-dark)] font-serif italic">HS</div>
                <div>
                  <div className="font-medium text-sm tracking-wide text-[var(--charcoal)] uppercase">Harmeet Kaur Sandhar</div>
                  <div className="text-xs text-[var(--brown-mid)]">Event Client</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Booking Teaser / Footer lead in */}
      <section className="py-32 px-4 bg-[var(--charcoal)] text-center">
        <div className="container mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl md:text-6xl text-[var(--ivory)] mb-8">
            Ready for your <span className="text-[var(--gold)] italic">flawless</span> look?
          </h2>
          <p className="text-[var(--ivory-deep)] opacity-80 mb-10 max-w-xl mx-auto">
            Contact me today to discuss your vision and reserve your date. I can't wait to help you celebrate.
          </p>
          <Link href="/contact" className="inline-block px-10 py-4 bg-[var(--gold)] text-white text-sm tracking-widest uppercase hover:bg-[var(--gold-rich)] transition-colors" data-testid="link-home-bottom-book">
            Inquire Now
          </Link>
        </div>
      </section>
    </div>
  );
}
