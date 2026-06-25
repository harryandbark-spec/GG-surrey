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
      <div className="max-w-[1140px] mx-auto px-[52px] max-[768px]:px-[22px]">

        <div className="text-center mb-[64px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="inline-flex items-center gap-[12px] text-[0.63rem] tracking-[0.26em] uppercase text-[var(--gold)] mb-[18px]">
              <span className="block w-[22px] h-[1px] bg-[var(--gold)]"></span>
              Reserve Your Date
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,5vw,3.75rem)] font-light leading-[1.05] mb-6">
              Book Your <em className="text-[var(--gold)]">Look</em>
            </h1>
          </motion.div>
        </div>

        <div className="grid grid-cols-[1fr_1fr] gap-[88px] max-[768px]:grid-cols-1 max-[768px]:gap-[48px]">

          {/* Left Column: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-[40px]"
          >
            <div>
              <h2 className="font-serif text-[1.75rem] mb-[24px]">Get in Touch</h2>
              <p className="text-[var(--brown-mid)] text-[0.96rem] font-light leading-[1.95] mb-[32px]">
                Please fill out the inquiry form to check availability for your date. All form submissions are sent directly to my WhatsApp to ensure a quick and personal response.
              </p>

              <div className="flex flex-col gap-[24px]">
                <a href="https://wa.me/17788910082" target="_blank" rel="noopener noreferrer" className="flex items-center gap-[16px] group" data-testid="contact-whatsapp">
                  <div className="w-[48px] h-[48px] rounded-full border border-[var(--gold-rule)] flex items-center justify-center text-[var(--gold)] group-hover:bg-[var(--gold)] group-hover:text-white transition-colors duration-300">
                    <SiWhatsapp size={20} />
                  </div>
                  <div>
                    <div className="text-[0.62rem] uppercase tracking-[0.22em] text-[var(--brown-mid)] mb-[4px]">WhatsApp</div>
                    <div className="font-serif text-[1.25rem] font-light">(778) 891-0082</div>
                  </div>
                </a>

                <a href="tel:+17788910082" className="flex items-center gap-[16px] group" data-testid="contact-phone">
                  <div className="w-[48px] h-[48px] rounded-full border border-[var(--gold-rule)] flex items-center justify-center text-[var(--gold)] group-hover:bg-[var(--gold)] group-hover:text-white transition-colors duration-300">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="text-[0.62rem] uppercase tracking-[0.22em] text-[var(--brown-mid)] mb-[4px]">Phone</div>
                    <div className="font-serif text-[1.25rem] font-light">(778) 891-0082</div>
                  </div>
                </a>

                <a href="https://www.instagram.com/glamandglow_bykiran/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-[16px] group" data-testid="contact-instagram">
                  <div className="w-[48px] h-[48px] rounded-full border border-[var(--gold-rule)] flex items-center justify-center text-[var(--gold)] group-hover:bg-[var(--gold)] group-hover:text-white transition-colors duration-300">
                    <SiInstagram size={20} />
                  </div>
                  <div>
                    <div className="text-[0.62rem] uppercase tracking-[0.22em] text-[var(--brown-mid)] mb-[4px]">Instagram</div>
                    <div className="font-serif text-[1.25rem] font-light">@glamandglow_bykiran</div>
                  </div>
                </a>

                <div className="flex items-center gap-[16px]">
                  <div className="w-[48px] h-[48px] rounded-full border border-[var(--gold-rule)] flex items-center justify-center text-[var(--gold)]">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="text-[0.62rem] uppercase tracking-[0.22em] text-[var(--brown-mid)] mb-[4px]">Studio</div>
                    <div className="font-serif text-[1.25rem] font-light">118a 74 Ave, Delta, BC</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Embed */}
            <div className="w-full h-[300px] bg-[var(--ivory-card)] border border-[var(--gold-rule)] p-[4px] hover:border-[var(--gold)] transition-colors duration-400">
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
            className="bg-[var(--ivory-card)] p-[32px] md:p-[48px] border border-[var(--gold-rule)] shadow-sm"
          >
            <h3 className="font-serif text-[1.5rem] mb-[24px] border-b border-[var(--gold-rule)] pb-[16px]">Inquiry Details</h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-[24px]">

              <div className="flex flex-col gap-[8px]">
                <label htmlFor="name" className="text-[0.62rem] uppercase tracking-[0.22em] text-[var(--brown-mid)]">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  data-testid="input-name"
                  className="w-full bg-transparent border-b border-[var(--gold-rule)] py-[12px] text-[var(--charcoal)] focus:outline-none focus:border-[var(--gold)] transition-colors duration-300 rounded-none"
                  placeholder="Your Name"
                />
              </div>

              <div className="flex flex-col gap-[8px]">
                <label htmlFor="phone" className="text-[0.62rem] uppercase tracking-[0.22em] text-[var(--brown-mid)]">Phone / WhatsApp Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  data-testid="input-phone"
                  className="w-full bg-transparent border-b border-[var(--gold-rule)] py-[12px] text-[var(--charcoal)] focus:outline-none focus:border-[var(--gold)] transition-colors duration-300 rounded-none"
                  placeholder="(123) 456-7890"
                />
              </div>

              <div className="flex flex-col gap-[8px]">
                <label htmlFor="eventType" className="text-[0.62rem] uppercase tracking-[0.22em] text-[var(--brown-mid)]">Event Type</label>
                <select
                  id="eventType"
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  data-testid="select-event-type"
                  className="w-full bg-transparent border-b border-[var(--gold-rule)] py-[12px] text-[var(--charcoal)] focus:outline-none focus:border-[var(--gold)] transition-colors duration-300 rounded-none cursor-pointer"
                >
                  <option value="Bridal">Bridal</option>
                  <option value="Pre-Wedding Events">Pre-Wedding Events</option>
                  <option value="Parties & Birthdays">Parties & Birthdays</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="flex flex-col gap-[8px]">
                <label htmlFor="date" className="text-[0.62rem] uppercase tracking-[0.22em] text-[var(--brown-mid)]">Event Date</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  data-testid="input-date"
                  className="w-full bg-transparent border-b border-[var(--gold-rule)] py-[12px] text-[var(--charcoal)] focus:outline-none focus:border-[var(--gold)] transition-colors duration-300 rounded-none"
                />
              </div>

              <div className="flex flex-col gap-[8px]">
                <label htmlFor="message" className="text-[0.62rem] uppercase tracking-[0.22em] text-[var(--brown-mid)]">Tell me about your vision</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  data-testid="input-message"
                  className="w-full bg-transparent border-b border-[var(--gold-rule)] py-[12px] text-[var(--charcoal)] focus:outline-none focus:border-[var(--gold)] transition-colors duration-300 resize-none rounded-none"
                  placeholder="Any details about the look, time, or location..."
                ></textarea>
              </div>

              <button
                type="submit"
                data-testid="button-submit-inquiry"
                className="mt-[8px] w-full py-[16px] bg-[var(--gold)] text-white text-[0.68rem] font-medium tracking-[0.16em] uppercase hover:bg-[var(--gold-rich)] transition-colors duration-300 flex items-center justify-center gap-[8px]"
              >
                Send Inquiry via WhatsApp <SiWhatsapp size={16} />
              </button>

              <p className="text-center text-[0.7rem] text-[var(--brown-mid)] italic mt-[4px]">
                Clicking submit will open WhatsApp with your details pre-filled.
              </p>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
