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
    <div className="min-h-screen bg-[var(--off-white)] text-[var(--near-black)] pt-24">
      {/* Header Section */}
      <section className="py-[60px] md:py-[80px] px-[52px] max-[768px]:px-[22px] bg-[var(--blush-cream)] text-center relative overflow-hidden border-b border-[rgba(201,168,124,0.2)]">
        <div className="max-w-[1140px] mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="inline-flex items-center gap-[12px] text-[0.63rem] tracking-[0.26em] uppercase text-[var(--champagne)] mb-[18px]">
              <span className="block w-[22px] h-[1px] bg-[var(--champagne)]"></span>
              Glam & Glow Offerings
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,5vw,3.75rem)] font-light leading-[1.05] mb-6">
              Signature <em className="text-[var(--champagne)]">Services</em>
            </h1>
            <p className="text-[0.95rem] text-[var(--muted-gray)] max-w-[490px] mx-auto font-light leading-[1.95]">
              Every appointment is a personalized experience. Step into a warm, inviting space and let me take care of the details while you prepare to celebrate.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-[80px] px-[52px] max-[768px]:py-[60px] max-[768px]:px-[22px]">
        <div className="max-w-[1140px] mx-auto flex flex-col gap-[80px] md:gap-[96px]">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`grid grid-cols-[1fr_2fr] gap-[48px] md:gap-[64px] max-[768px]:grid-cols-1 ${index % 2 === 1 ? "md:grid-cols-[2fr_1fr]" : ""}`}
            >
              {/* Decorative Number / Graphic block */}
              <div className={`bg-[var(--off-white)] border border-[rgba(201,168,124,0.2)] p-[32px] flex flex-col items-center justify-center relative min-h-[300px] overflow-hidden group hover:border-[var(--champagne)] transition-colors duration-400 ${index % 2 === 1 ? "md:order-2" : ""}`}>
                <div className="absolute top-0 w-full h-[3px] bg-[var(--champagne)] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                <div className="font-serif text-[8rem] text-[var(--champagne)] opacity-[0.08] absolute -right-4 -bottom-8 leading-none">
                  0{index + 1}
                </div>
                <h3 className="font-serif text-[2rem] text-center z-10 relative mb-[12px] text-[var(--near-black)]">{service.title}</h3>
                <span className="text-[var(--champagne)] font-sans text-[0.62rem] tracking-[0.22em] uppercase text-center relative z-10">
                  {service.subtitle}
                </span>
              </div>

              {/* Content Block */}
              <div className={`flex flex-col justify-center ${index % 2 === 1 ? "md:order-1" : ""}`}>
                <p className="text-[var(--muted-gray)] text-[0.96rem] leading-[1.95] mb-[32px]">
                  {service.description}
                </p>

                <div className="bg-[var(--off-white)] p-[24px] border border-[rgba(201,168,124,0.2)]/50">
                  <h4 className="font-serif text-[1.25rem] text-[var(--near-black)] mb-[16px] flex items-center gap-[8px]">
                    <span className="text-[var(--champagne)] text-[0.75rem]">&#10022;</span> What&apos;s Included
                  </h4>
                  <ul className="grid grid-cols-2 gap-y-[12px] gap-x-[24px] max-[768px]:grid-cols-1">
                    {service.includes.map((item, i) => (
                      <li key={i} className="text-[0.8rem] text-[var(--muted-gray)] flex items-start gap-[8px]">
                        <span className="text-[var(--champagne)] mt-[2px] opacity-60 text-[8px]">&#9632;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-[32px]">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-[8px] px-[38px] py-[14px] bg-[var(--near-black)] text-[var(--off-white)] text-[0.63rem] tracking-[0.2em] uppercase hover:bg-[var(--champagne)] transition-colors duration-300"
                    data-testid={`link-book-${service.id}`}
                  >
                    Inquire to Book <span className="text-sm">&rarr;</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-[80px] px-[52px] max-[768px]:py-[60px] max-[768px]:px-[22px] bg-[var(--blush-cream)] border-t border-[rgba(201,168,124,0.2)]">
        <div className="max-w-[1140px] mx-auto text-center">
          <h2 className="font-serif text-[clamp(2rem,3vw,2.5rem)] font-light text-[var(--near-black)] mb-[32px]">
            Additional <em className="text-[var(--champagne)]">Enhancements</em>
          </h2>
          <div className="flex flex-wrap justify-center gap-[14px]">
            <div className="bg-[var(--off-white)] border border-[rgba(201,168,124,0.2)] py-[16px] px-[32px]">
              <span className="font-sans text-[0.62rem] tracking-[0.22em] uppercase text-[var(--muted-gray)]">Bridal & Event Trials</span>
            </div>
            <div className="bg-[var(--off-white)] border border-[rgba(201,168,124,0.2)] py-[16px] px-[32px]">
              <span className="font-sans text-[0.62rem] tracking-[0.22em] uppercase text-[var(--muted-gray)]">Lash Application</span>
            </div>
            <div className="bg-[var(--off-white)] border border-[rgba(201,168,124,0.2)] py-[16px] px-[32px]">
              <span className="font-sans text-[0.62rem] tracking-[0.22em] uppercase text-[var(--muted-gray)]">Early Morning Styling</span>
            </div>
          </div>
          <p className="mt-[32px] text-[var(--muted-gray)] text-[0.78rem] italic">
            * All add-ons are available upon request. Please mention your requirements in your inquiry.
          </p>
        </div>
      </section>
    </div>
  );
}
