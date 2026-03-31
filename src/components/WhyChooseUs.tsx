import { motion } from "framer-motion";
import { IndianRupee, Zap, Armchair, Users } from "lucide-react";

const POINTS = [
  { icon: IndianRupee, title: "Super Affordable", desc: "Full meals at just ₹150/person. Student-friendly pricing." },
  { icon: Zap, title: "Lightning Fast", desc: "Quick service so you never wait hungry." },
  { icon: Armchair, title: "Cozy Ambience", desc: "Rooftop feel with warm lighting & chill vibes." },
  { icon: Users, title: "Best Hangout Spot", desc: "Kota's favorite place for friends & study groups." },
];

const WhyChooseUs = () => (
  <section className="section-padding">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <p className="text-primary tracking-[0.2em] uppercase text-sm font-medium mb-3">Why Us</p>
        <h2 className="font-display text-4xl sm:text-5xl font-bold">
          Why Kota <span className="gradient-warm-text">Loves Us</span>
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {POINTS.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -6 }}
            className="glass rounded-2xl p-6 text-center group"
          >
            <div className="w-14 h-14 rounded-xl gradient-warm flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <p.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="font-semibold text-lg mb-2 text-foreground">{p.title}</h3>
            <p className="text-muted-foreground text-sm">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
