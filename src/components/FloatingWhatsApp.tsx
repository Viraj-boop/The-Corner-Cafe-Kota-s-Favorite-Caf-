import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/917742010559?text=Hi%2C%20I%20want%20to%20order%20from%20The%20Corner%20Cafe";

const FloatingWhatsApp = () => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Order on WhatsApp"
    className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 rounded-full bg-[hsl(142,70%,45%)] text-[hsl(0,0%,100%)] shadow-lg whatsapp-pulse hover:scale-110 transition-transform duration-200"
  >
    <MessageCircle className="w-7 h-7" />
  </a>
);

export default FloatingWhatsApp;
