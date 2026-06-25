import { useState } from "react";
import { motion } from "framer-motion";
import { SiWhatsapp, SiInstagram } from "react-icons/si";
import { Phone, MapPin } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    eventType: "Bridal",
    date: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Kiran, I'd like to inquire about booking:

Name: ${formData.name}
Phone: ${formData.phone}
Event Type: ${formData.eventType}
Date: ${formData.date}

Message: ${formData.message}`;

    window.open(`https://wa.me/17788910082?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-[var(--ivory)] text-[var(--charcoal)] pt-24 pb-20">
      <div className="container mx-auto max-w-6xl px-4">
        
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-sans text-xs tracking-[0.2em] uppercase text-[var(--gold-dark)] mb-4 block">
              Reserve Your Date
            </span>
            <h1 className="font-serif text-5xl md:text-7xl mb-6">
              Book Your <span className="italic text-[var(--gold)]">Look</span>
            </h1>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Left Column: Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-10"
          >
            <div>
              <h2 className="font-serif text-3xl mb-6">Get in Touch</h2>
              <p className="text-[var(--brown-mid)] text-lg font-light leading-relaxed mb-8">
                Please fill out the inquiry form to check availability for your date. All form submissions are sent directly to my WhatsApp to ensure a quick and personal response.
              </p>
              
              <div className="flex flex-col gap-6">
                <a href="https://wa.me/17788910082" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group" data-testid="contact-whatsapp">
                  <div className="w-12 h-12 rounded-full border border-[var(--gold-rule)] flex items-center justify-center text-[var(--gold)] group-hover:bg-[var(--gold)] group-hover:text-white transition-colors">
                    <SiWhatsapp size={20} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-[var(--brown-mid)] mb-1">WhatsApp</div>
                    <div className="font-serif text-xl">(778) 891-0082</div>
                  </div>
                </a>

                <a href="tel:+17788910082" className="flex items-center gap-4 group" data-testid="contact-phone">
                  <div className="w-12 h-12 rounded-full border border-[var(--gold-rule)] flex items-center justify-center text-[var(--gold)] group-hover:bg-[var(--gold)] group-hover:text-white transition-colors">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-[var(--brown-mid)] mb-1">Phone</div>
                    <div className="font-serif text-xl">(778) 891-0082</div>
                  </div>
                </a>

                <a href="https://www.instagram.com/glamandglow_bykiran/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group" data-testid="contact-instagram">
                  <div className="w-12 h-12 rounded-full border border-[var(--gold-rule)] flex items-center justify-center text-[var(--gold)] group-hover:bg-[var(--gold)] group-hover:text-white transition-colors">
                    <SiInstagram size={20} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-[var(--brown-mid)] mb-1">Instagram</div>
                    <div className="font-serif text-xl">@glamandglow_bykiran</div>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-[var(--gold-rule)] flex items-center justify-center text-[var(--gold)]">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-[var(--brown-mid)] mb-1">Studio</div>
                    <div className="font-serif text-xl">118a 74 Ave, Delta, BC</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Embed */}
            <div className="w-full h-64 bg-[var(--ivory-card)] border border-[var(--gold-rule)] p-2 shadow-sm">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2610.6!2d-122.895!3d49.1378!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5485d9d5bf427615%3A0x4ea4d8a2c8e99aa3!2sGlam%20%26%20Glow%20by%20Kiran!5e0!3m2!1sen!2sca!4v1" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Studio Location Map"
              ></iframe>
            </div>
          </motion.div>

          {/* Right Column: Inquiry Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-[var(--ivory-card)] p-8 md:p-12 border border-[var(--gold-rule)] shadow-sm"
          >
            <h3 className="font-serif text-2xl mb-8 border-b border-[var(--gold-rule)] pb-4">Inquiry Details</h3>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs uppercase tracking-widest text-[var(--brown-mid)]">Full Name</label>
                <input 
                  type="text" 
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  data-testid="input-name"
                  className="w-full bg-transparent border-b border-[var(--gold-rule)] py-3 text-[var(--charcoal)] focus:outline-none focus:border-[var(--gold)] transition-colors rounded-none"
                  placeholder="Your Name"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="text-xs uppercase tracking-widest text-[var(--brown-mid)]">Phone / WhatsApp Number</label>
                <input 
                  type="tel" 
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  data-testid="input-phone"
                  className="w-full bg-transparent border-b border-[var(--gold-rule)] py-3 text-[var(--charcoal)] focus:outline-none focus:border-[var(--gold)] transition-colors rounded-none"
                  placeholder="(123) 456-7890"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="eventType" className="text-xs uppercase tracking-widest text-[var(--brown-mid)]">Event Type</label>
                <select 
                  id="eventType"
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  data-testid="select-event-type"
                  className="w-full bg-transparent border-b border-[var(--gold-rule)] py-3 text-[var(--charcoal)] focus:outline-none focus:border-[var(--gold)] transition-colors rounded-none cursor-pointer"
                >
                  <option value="Bridal">Bridal</option>
                  <option value="Pre-Wedding Events">Pre-Wedding Events</option>
                  <option value="Parties & Birthdays">Parties & Birthdays</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="date" className="text-xs uppercase tracking-widest text-[var(--brown-mid)]">Event Date</label>
                <input 
                  type="date" 
                  id="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  data-testid="input-date"
                  className="w-full bg-transparent border-b border-[var(--gold-rule)] py-3 text-[var(--charcoal)] focus:outline-none focus:border-[var(--gold)] transition-colors rounded-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs uppercase tracking-widest text-[var(--brown-mid)]">Tell me about your vision</label>
                <textarea 
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  data-testid="input-message"
                  className="w-full bg-transparent border-b border-[var(--gold-rule)] py-3 text-[var(--charcoal)] focus:outline-none focus:border-[var(--gold)] transition-colors resize-none rounded-none"
                  placeholder="Any details about the look, time, or location..."
                ></textarea>
              </div>

              <button 
                type="submit"
                data-testid="button-submit-inquiry"
                className="mt-6 w-full py-4 bg-[var(--gold)] text-white text-sm tracking-widest uppercase hover:bg-[var(--gold-rich)] transition-colors flex items-center justify-center gap-2"
              >
                Send Inquiry via WhatsApp <SiWhatsapp size={16} />
              </button>

              <p className="text-center text-xs text-[var(--brown-mid)] italic mt-2">
                Clicking submit will open WhatsApp with your details pre-filled.
              </p>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
