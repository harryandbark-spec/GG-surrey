import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Services() {
  const services = [
    {
      id: "pre-wedding",
      title: "Pre-Wedding Events",
      subtitle: "Mehndi, Jaggo, Dholki & Sangeet",
      description: "The celebrations before the wedding are filled with vibrant colors, dancing, and joy. I create long-lasting, radiant looks that perfectly complement your outfits and the energetic atmosphere. Full glam hair and makeup so the bride and her people look stunning at every single event in the series.",
      includes: [
        "Consultation & vision boarding",
        "Full face flawless base application",
        "Custom eye look & lashes",
        "Intricate hair styling (updos, braids, or waves)",
        "Jewelry pinning & setting",
        "Dupatta/outfit draping & setting"
      ]
    },
    {
      id: "parties",
      title: "Parties & Birthdays",
      subtitle: "Milestones, Gatherings & Nights Out",
      description: "Whether you're celebrating a milestone birthday, attending a gala, or just wanting to feel exceptional for a family gathering, this service is designed to elevate your natural beauty. Available for studio appointments or on-location styling.",
      includes: [
        "Skin prep & prime",
        "Soft or full glam makeup",
        "Lash application",
        "Elegant hair styling (blowouts, waves, or soft updos)",
        "Touch-up kit for the evening"
      ]
    },
    {
      id: "bridal",
      title: "Bridal Styling",
      subtitle: "Your Wedding Day Look",
      description: "Your wedding day is your moment. I offer single-day bridal styling or comprehensive packages for a full wedding series. The approach is timeless, personal, and meticulously applied to last through tears, dancing, and every photograph.",
      includes: [
        "Extensive bridal consultation",
        "Premium skin prep & long-wear base",
        "Custom bridal eye makeup & premium lashes",
        "Specialized bridal hair styling with extensions (if desired)",
        "Extensive jewelry pinning (Maang Tikka, Nath, Matha Patti)",
        "Heavy dupatta & bridal outfit draping",
        "Mini emergency touch-up kit"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--ivory)] text-[var(--charcoal)] pt-24">
      {/* Header Section */}
      <section className="py-16 md:py-24 px-4 bg-[var(--ivory-deep)] text-center relative overflow-hidden">
        <div className="container mx-auto max-w-4xl relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-sans text-xs tracking-[0.2em] uppercase text-[var(--gold-dark)] mb-4 block">
              Glam & Glow Offerings
            </span>
            <h1 className="font-serif text-5xl md:text-7xl mb-6">
              Signature <span className="italic text-[var(--gold)]">Services</span>
            </h1>
            <p className="text-lg text-[var(--brown-mid)] max-w-2xl mx-auto font-light leading-relaxed">
              Every appointment is a personalized experience. Step into a warm, inviting space and let me take care of the details while you prepare to celebrate.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-5xl flex flex-col gap-16 md:gap-24">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col md:flex-row gap-8 md:gap-16 ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
            >
              {/* Decorative Number / Graphic block */}
              <div className="md:w-1/3 flex-shrink-0 bg-[var(--ivory-card)] border border-[var(--gold-rule)] p-8 flex flex-col items-center justify-center relative min-h-[300px] overflow-hidden group">
                <div className="absolute top-0 w-full h-1 bg-[var(--gold)] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                <div className="font-serif text-8xl text-[var(--gold)] opacity-10 absolute -right-4 -bottom-8">
                  0{index + 1}
                </div>
                <h3 className="font-serif text-3xl text-center z-10 relative mb-4 text-[var(--charcoal)]">{service.title}</h3>
                <span className="text-[var(--gold-dark)] font-sans text-xs tracking-widest uppercase text-center relative z-10">
                  {service.subtitle}
                </span>
              </div>

              {/* Content Block */}
              <div className="md:w-2/3 flex flex-col justify-center">
                <p className="text-[var(--brown-mid)] text-lg leading-relaxed mb-8">
                  {service.description}
                </p>
                
                <div className="bg-[var(--ivory-card)] p-6 border border-[var(--gold-rule)]/50">
                  <h4 className="font-serif text-xl text-[var(--charcoal)] mb-4 flex items-center gap-2">
                    <span className="text-[var(--gold)] text-xs">✦</span> What's Included
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-y-3 gap-x-6">
                    {service.includes.map((item, i) => (
                      <li key={i} className="text-sm text-[var(--brown-mid)] flex items-start gap-2">
                        <span className="text-[var(--gold-dark)] mt-1 opacity-60 text-[10px]">■</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mt-8">
                  <Link 
                    href="/contact" 
                    className="inline-block px-8 py-3 bg-[var(--charcoal)] text-[var(--ivory)] text-xs tracking-widest uppercase hover:bg-[var(--gold)] transition-colors"
                    data-testid={`link-book-${service.id}`}
                  >
                    Inquire to Book
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-20 px-4 bg-[var(--ivory-deep)] border-t border-[var(--gold-rule)]">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-[var(--charcoal)] mb-8">Additional <span className="italic text-[var(--gold-dark)]">Enhancements</span></h2>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="bg-[var(--ivory-card)] border border-[var(--gold-rule)] py-4 px-8 rounded-sm">
              <span className="font-sans text-sm tracking-widest uppercase text-[var(--brown-mid)]">Bridal & Event Trials</span>
            </div>
            <div className="bg-[var(--ivory-card)] border border-[var(--gold-rule)] py-4 px-8 rounded-sm">
              <span className="font-sans text-sm tracking-widest uppercase text-[var(--brown-mid)]">Lash Application</span>
            </div>
            <div className="bg-[var(--ivory-card)] border border-[var(--gold-rule)] py-4 px-8 rounded-sm">
              <span className="font-sans text-sm tracking-widest uppercase text-[var(--brown-mid)]">Early Morning Styling</span>
            </div>
          </div>
          <p className="mt-8 text-[var(--brown-mid)] text-sm italic">
            * All add-ons are available upon request. Please mention your requirements in your inquiry.
          </p>
        </div>
      </section>
    </div>
  );
}
