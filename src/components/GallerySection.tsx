import { motion } from "framer-motion";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

const IMAGES = [
  { src: g1, alt: "Artisan pizza", span: "col-span-1 row-span-1" },
  { src: g2, alt: "Latte art coffee", span: "col-span-1 row-span-2" },
  { src: g3, alt: "Gourmet burger", span: "col-span-1 row-span-1" },
  { src: g4, alt: "Steamed momos", span: "col-span-1 row-span-1" },
  { src: g5, alt: "Chocolate shake", span: "col-span-1 row-span-2" },
  { src: g6, alt: "Creamy pasta", span: "col-span-1 row-span-1" },
];

const GallerySection = () => (
  <section id="gallery" className="section-padding">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <p className="text-primary tracking-[0.2em] uppercase text-sm font-medium mb-3">Gallery</p>
        <h2 className="font-display text-4xl sm:text-5xl font-bold">
          A Feast for Your <span className="gradient-warm-text">Eyes</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 auto-rows-[200px] sm:auto-rows-[250px]">
        {IMAGES.map((img, i) => (
          <motion.div
            key={img.alt}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ scale: 1.03 }}
            className={`${img.span} rounded-xl overflow-hidden relative group cursor-pointer`}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <span className="text-foreground font-medium text-sm">{img.alt}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;
