import { motion } from "framer-motion";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/917742010559?text=Hi%2C%20I%20want%20to%20order%20from%20The%20Corner%20Cafe";

const LocationSection = () => (
  <section id="contact" className="section-padding">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <p className="text-primary tracking-[0.2em] uppercase text-sm font-medium mb-3">Find Us</p>
        <h2 className="font-display text-4xl sm:text-5xl font-bold">
          Visit <span className="gradient-warm-text">Us Today</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl overflow-hidden h-[300px] sm:h-[400px]"
        >
          <iframe
            title="The Corner Cafe Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.123!2d75.8567!3d25.1234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDA3JzI0LjQiTiA3NcKwNTEnMjQuMSJF!5e0!3m2!1sen!2sin!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-8 flex flex-col justify-center gap-6"
        >
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-xl gradient-warm flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">Address</h3>
              <p className="text-muted-foreground text-sm">2nd Floor, Above Jockey Showroom, Rangbari Rd, Veer Sawarkar Nagar, Kota, Rajasthan 324005</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-xl gradient-warm flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">Phone</h3>
              <a href="tel:+917742010559" className="text-muted-foreground text-sm hover:text-primary transition-colors">+91 77420 10559</a>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-xl gradient-warm flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">Timings</h3>
              <p className="text-muted-foreground text-sm">10:00 AM – 10:00 PM (All Days)</p>
            </div>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 gradient-warm text-primary-foreground font-semibold py-3 rounded-xl mt-2 glow-primary-hover transition-shadow"
          >
            <MessageCircle className="w-5 h-5" />
            Order on WhatsApp
          </a>
        </motion.div>
      </div>
    </div>
  </section>
);

export default LocationSection;
