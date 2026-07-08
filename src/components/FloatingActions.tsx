import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      {/* WhatsApp Button */}
      <motion.a
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        href="https://wa.me/971588716292?text=Hello,%20I%20need%20car%20recovery%20assistance."
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:bg-[#20bd5a] transition-colors flex items-center justify-center group relative"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle size={28} />
        {/* Tooltip */}
        <span className="absolute right-full mr-4 bg-slate-900 text-white text-sm px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          WhatsApp Now
        </span>
      </motion.a>

      {/* Phone Button (Mobile Only, or always visible if desired) */}
      <motion.a
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
        href="tel:0588716292"
        className="md:hidden bg-primary text-white p-4 rounded-full shadow-xl hover:bg-blue-700 transition-colors flex items-center justify-center"
        aria-label="Call Now"
      >
        <Phone size={28} />
      </motion.a>
    </div>
  );
}
