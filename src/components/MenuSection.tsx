import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Coffee, Pizza, Sandwich, IceCream } from "lucide-react";

const CATEGORIES = ["All", "Pizza", "Pasta", "Burgers", "Sandwiches", "Momos", "Rolls", "Chowmein", "Coffee", "Shakes"];

interface MenuItem {
  name: string;
  price: string;
  category: string;
  desc: string;
}

const MENU_ITEMS: MenuItem[] = [
  { name: "Margherita Pizza", price: "₹149", category: "Pizza", desc: "Classic cheese & basil" },
  { name: "Paneer Tikka Pizza", price: "₹179", category: "Pizza", desc: "Tandoori paneer loaded" },
  { name: "White Sauce Pasta", price: "₹129", category: "Pasta", desc: "Creamy cheesy goodness" },
  { name: "Red Sauce Pasta", price: "₹119", category: "Pasta", desc: "Tangy tomato blend" },
  { name: "Classic Veg Burger", price: "₹99", category: "Burgers", desc: "Crispy patty & fresh veggies" },
  { name: "Cheese Burst Burger", price: "₹129", category: "Burgers", desc: "Double cheese overload" },
  { name: "Club Sandwich", price: "₹109", category: "Sandwiches", desc: "Loaded triple-layer" },
  { name: "Grilled Paneer Sandwich", price: "₹99", category: "Sandwiches", desc: "Smoky grilled perfection" },
  { name: "Steamed Momos", price: "₹79", category: "Momos", desc: "Juicy classic momos" },
  { name: "Fried Momos", price: "₹89", category: "Momos", desc: "Crispy golden bites" },
  { name: "Paneer Roll", price: "₹89", category: "Rolls", desc: "Spicy paneer wrapped tight" },
  { name: "Veg Chowmein", price: "₹79", category: "Chowmein", desc: "Stir-fried noodle heaven" },
  { name: "Cappuccino", price: "₹99", category: "Coffee", desc: "Rich frothy espresso" },
  { name: "Cold Coffee", price: "₹109", category: "Coffee", desc: "Iced creamy blend" },
  { name: "Chocolate Shake", price: "₹119", category: "Shakes", desc: "Thick & indulgent" },
  { name: "Oreo Shake", price: "₹129", category: "Shakes", desc: "Cookies & cream bliss" },
];

const getWhatsAppLink = (item: string) =>
  `https://wa.me/917742010559?text=${encodeURIComponent(`Hi, I want to order ${item} from The Corner Cafe`)}`;

const getCategoryIcon = (cat: string) => {
  switch (cat) {
    case "Coffee": return <Coffee className="w-4 h-4" />;
    case "Pizza": return <Pizza className="w-4 h-4" />;
    case "Sandwiches": return <Sandwich className="w-4 h-4" />;
    case "Shakes": return <IceCream className="w-4 h-4" />;
    default: return null;
  }
};

const MenuSection = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.category === active);

  return (
    <section id="menu" className="section-padding max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <p className="text-primary tracking-[0.2em] uppercase text-sm font-medium mb-3">Our Menu</p>
        <h2 className="font-display text-4xl sm:text-5xl font-bold">
          Crafted with <span className="gradient-warm-text">Love</span>
        </h2>
      </motion.div>

      {/* Category filter */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-10 scrollbar-hide justify-start sm:justify-center">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-1.5 ${
              active === cat
                ? "gradient-warm text-primary-foreground glow-primary"
                : "glass text-muted-foreground hover:text-foreground"
            }`}
          >
            {getCategoryIcon(cat)}
            {cat}
          </button>
        ))}
      </div>

      {/* Items grid */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map((item) => (
          <motion.div
            key={item.name}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ scale: 1.03, y: -4 }}
            className="glass rounded-xl p-5 flex flex-col justify-between group cursor-pointer glow-primary-hover transition-shadow duration-300"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-foreground">{item.name}</h3>
                <span className="text-primary font-bold text-lg">{item.price}</span>
              </div>
              <p className="text-muted-foreground text-sm mb-4">{item.desc}</p>
            </div>
            <a
              href={getWhatsAppLink(item.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-sm font-semibold gradient-warm text-primary-foreground opacity-80 group-hover:opacity-100 transition-opacity"
            >
              <MessageCircle className="w-4 h-4" />
              Order Now
            </a>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default MenuSection;
