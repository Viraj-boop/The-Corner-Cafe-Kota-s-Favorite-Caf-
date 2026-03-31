import { MessageCircle } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border/30 py-10 px-4">
    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
      <div>
        <p className="font-display text-lg font-bold gradient-warm-text">The Corner Cafe</p>
        <p className="text-muted-foreground text-xs mt-1">Kota's Favorite Café · Since Day One</p>
      </div>
      <div className="flex items-center gap-6 text-muted-foreground text-sm">
        <a href="tel:+917742010559" className="hover:text-foreground transition-colors">Call Us</a>
        <a
          href="https://wa.me/917742010559?text=Hi%2C%20I%20want%20to%20order%20from%20The%20Corner%20Cafe"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors inline-flex items-center gap-1"
        >
          <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
        </a>
      </div>
      <p className="text-muted-foreground text-xs">© {new Date().getFullYear()} The Corner Cafe. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
