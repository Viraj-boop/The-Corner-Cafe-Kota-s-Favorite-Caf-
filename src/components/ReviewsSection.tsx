import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";

const REVIEWS = [
  { name: "Rahul S.", text: "Best café in Kota, hands down! The momos are addictive and the vibes are unmatched. My go-to study spot.", rating: 5 },
  { name: "Priya M.", text: "Affordable, tasty, and such a cozy place. The cold coffee is literally the best I've had. Love the ambience!", rating: 5 },
  { name: "Arjun K.", text: "Perfect hangout spot after coaching classes. Pizza is amazing and the staff is super friendly. Highly recommend!", rating: 4 },
  { name: "Sneha D.", text: "The chocolate shake is to die for! Great place to chill with friends. Prices are very student-friendly.", rating: 5 },
  { name: "Vikram T.", text: "Tried the paneer tikka pizza — absolutely loved it. Clean place, good food, reasonable prices. What more do you need?", rating: 4 },
];

const ReviewsSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % REVIEWS.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="reviews" className="section-padding">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-primary tracking-[0.2em] uppercase text-sm font-medium mb-3">Reviews</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
            What People <span className="gradient-warm-text">Say</span>
          </h2>
          <div className="flex items-center justify-center gap-1 mb-10">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`w-5 h-5 ${i < 4 ? "fill-primary text-primary" : "fill-primary/40 text-primary/40"}`} />
            ))}
            <span className="ml-2 text-muted-foreground text-sm">4.3 on Google</span>
          </div>
        </motion.div>

        <div className="relative h-[200px] sm:h-[180px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <p className="text-lg sm:text-xl text-foreground leading-relaxed mb-6 max-w-2xl italic font-display">
                "{REVIEWS[current].text}"
              </p>
              <div className="flex items-center gap-1 mb-1">
                {Array.from({ length: REVIEWS[current].rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm font-medium">{REVIEWS[current].name}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-4">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === current ? "gradient-warm w-8" : "bg-muted-foreground/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
