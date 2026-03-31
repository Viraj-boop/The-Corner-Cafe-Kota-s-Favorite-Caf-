import { motion } from "framer-motion";
import gallery2 from "@/assets/gallery-2.jpg";

const AboutSection = () => (
  <section id="about" className="section-padding">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative"
      >
        <div className="rounded-2xl overflow-hidden">
          <img src={gallery2} alt="Latte art at The Corner Cafe" loading="lazy" width={800} height={1000} className="w-full h-[400px] sm:h-[500px] object-cover" />
        </div>
        <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl gradient-warm opacity-20 blur-2xl" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="text-primary tracking-[0.2em] uppercase text-sm font-medium mb-3">Our Story</p>
        <h2 className="font-display text-4xl sm:text-5xl font-bold mb-6">
          More Than Just a <span className="gradient-warm-text">Café</span>
        </h2>
        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            Nestled on the 2nd floor above Jockey Showroom on Rangbari Road, The Corner Cafe has become Kota's most beloved hangout spot for students, friends, and families alike.
          </p>
          <p>
            We believe great food doesn't have to cost a fortune. With meals averaging just ₹150 per person, we serve up everything from crispy pizzas and loaded burgers to steaming momos and artisanal coffee — all in a cozy, rooftop-feel ambiance that makes you want to stay all day.
          </p>
          <p>
            Whether you're cramming for exams, catching up with friends, or just need a perfect cup of coffee, The Corner Cafe is your second home in Kota.
          </p>
        </div>
        <div className="mt-8 flex gap-8">
          {[
            { num: "4.3★", label: "Google Rating" },
            { num: "500+", label: "Happy Regulars" },
            { num: "50+", label: "Menu Items" },
          ].map((s) => (
            <div key={s.label}>
              <p className="font-display text-2xl font-bold gradient-warm-text">{s.num}</p>
              <p className="text-muted-foreground text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default AboutSection;
