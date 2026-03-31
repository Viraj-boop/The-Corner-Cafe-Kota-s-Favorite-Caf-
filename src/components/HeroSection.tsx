import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import heroImg from "@/assets/hero-cafe.jpg";

const WHATSAPP_URL = "https://wa.me/917742010559?text=Hi%2C%20I%20want%20to%20order%20from%20The%20Corner%20Cafe";

const HeroSection = () => (
  <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0">
      <img src={heroImg} alt="The Corner Cafe ambiance" width={1920} height={1080} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/60 to-transparent" />
    </div>

    {/* Content */}
    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-primary font-medium tracking-[0.3em] uppercase text-sm mb-6"
      >
        Welcome to Kota's Favorite Café
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] mb-6 text-shadow-warm"
      >
        Your Favorite
        <br />
        <span className="gradient-warm-text">Café in Kota</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-muted-foreground text-lg sm:text-xl max-w-xl mx-auto mb-10"
      >
        Cozy vibes, incredible food, and the most affordable café experience in town. Come for the coffee, stay for the memories.
      </motion.p>

      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="inline-flex items-center gap-3 gradient-warm text-primary-foreground font-semibold text-lg px-8 py-4 rounded-full glow-primary glow-primary-hover transition-shadow duration-300"
      >
        <MessageCircle className="w-5 h-5" />
        Order on WhatsApp
      </motion.a>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-14 flex items-center justify-center gap-8 text-sm text-muted-foreground"
      >
        <span>⭐ 4.3 Google Rating</span>
        <span className="w-px h-4 bg-border" />
        <span>Open 10 AM – 10 PM</span>
        <span className="w-px h-4 bg-border hidden sm:block" />
        <span className="hidden sm:inline">~₹150/person</span>
      </motion.div>
    </div>

    {/* Scroll indicator */}
    <motion.div
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2"
    >
      <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1.5">
        <div className="w-1.5 h-2.5 rounded-full bg-primary" />
      </div>
    </motion.div>
  </section>
);

export default HeroSection;
