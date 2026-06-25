import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Import generated images
import bridalEyes1 from "@/assets/gallery/bridal-eyes-1.png";
import bridalFull1 from "@/assets/gallery/bridal-full-1.png";
import eventsMehndi1 from "@/assets/gallery/events-mehndi-1.png";
import eventsJaggo1 from "@/assets/gallery/events-jaggo-1.png";
import partySoft1 from "@/assets/gallery/party-soft-1.png";
import bridalDetail1 from "@/assets/gallery/bridal-detail-1.png";
import bridalFull2 from "@/assets/gallery/bridal-full-2.png";
import bridalEyes2 from "@/assets/gallery/bridal-eyes-2.png";
import eventsMehndi2 from "@/assets/gallery/events-mehndi-2.png";
import partyGlam1 from "@/assets/gallery/party-glam-1.png";

type Category = "All" | "Bridal" | "Events" | "Parties";

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<Category>("All");

  const images = [
    { id: 1, src: bridalFull1, category: "Bridal", alt: "South Asian full bridal glam" },
    { id: 2, src: bridalEyes1, category: "Bridal", alt: "South Asian bridal eye makeup" },
    { id: 3, src: eventsMehndi1, category: "Events", alt: "Mehndi night makeup look" },
    { id: 4, src: partySoft1, category: "Parties", alt: "Soft glam party look" },
    { id: 5, src: bridalDetail1, category: "Bridal", alt: "Bridal jewelry and makeup detail" },
    { id: 6, src: eventsJaggo1, category: "Events", alt: "Jaggo celebration hair makeup" },
    { id: 7, src: bridalFull2, category: "Bridal", alt: "South Asian bridal portrait" },
    { id: 8, src: partyGlam1, category: "Parties", alt: "Party glam makeup" },
    { id: 9, src: eventsMehndi2, category: "Events", alt: "Mehndi night celebration" },
    { id: 10, src: bridalEyes2, category: "Bridal", alt: "South Asian bridal eye look" },
  ];

  const filteredImages = activeTab === "All" 
    ? images 
    : images.filter(img => img.category === activeTab);

  return (
    <div className="min-h-screen bg-[var(--off-white)] text-[var(--near-black)] pt-24 pb-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-sans text-xs tracking-[0.2em] uppercase text-[var(--champagne)] mb-4 block">
            Portfolio
          </span>
          <h1 className="font-serif text-5xl md:text-7xl mb-8">
            The <span className="italic text-[var(--champagne)]">Gallery</span>
          </h1>

          {/* Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4">
            {(["All", "Bridal", "Events", "Parties"] as Category[]).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                data-testid={`button-filter-${tab.toLowerCase()}`}
                className={`px-6 py-2 text-xs md:text-sm tracking-widest uppercase transition-colors duration-300 border ${
                  activeTab === tab 
                    ? "bg-[var(--champagne)] text-white border-[var(--champagne)]" 
                    : "bg-[var(--off-white)] text-[var(--muted-gray)] border-[rgba(201,168,124,0.2)] hover:border-[var(--champagne)]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Masonry-style Grid */}
        <motion.div 
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence>
            {filteredImages.map((img) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="break-inside-avoid relative group overflow-hidden border border-[rgba(201,168,124,0.2)] bg-[var(--off-white)]"
              >
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--near-black)]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-[var(--off-white)] font-sans text-xs tracking-widest uppercase">
                    {img.alt}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-20 text-center border-t border-[rgba(201,168,124,0.2)] pt-16">
          <p className="font-serif text-2xl text-[var(--near-black)] mb-6">Want to see more?</p>
          <a 
            href="https://www.instagram.com/glamandglow_bykiran/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 border border-[var(--champagne)] text-[var(--near-black)] text-sm tracking-widest uppercase hover:bg-[var(--champagne)] hover:text-white transition-colors"
            data-testid="link-gallery-instagram"
          >
            Follow on Instagram
          </a>
        </div>
      </div>
    </div>
  );
}
