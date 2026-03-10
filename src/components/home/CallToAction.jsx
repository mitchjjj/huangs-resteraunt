import React from "react";
import { motion } from "framer-motion";
import { Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CallToAction() {
  return (
    <section className="py-20 px-6 bg-[#B91C1C] relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-white/5" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center relative z-10"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Ready to <span className="text-[#F0D060]">Order?</span>
        </h2>
        <p className="text-white/80 text-lg mb-8 font-sans max-w-lg mx-auto">
          Call us now for takeout or dine-in. Fresh, hot, and ready when you are!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <a href="tel:+19025551234">
            <Button className="bg-white text-[#B91C1C] hover:bg-white/90 px-10 py-6 text-lg rounded-full gap-3 font-semibold shadow-lg">
              <Phone className="w-5 h-5" />
              (902) 555-1234
            </Button>
          </a>
        </div>

        <div className="flex items-center justify-center gap-2 text-white/70 font-sans">
          <Clock className="w-4 h-4" />
          <span className="text-sm">Open Daily: 11:00 AM – 10:00 PM</span>
        </div>
      </motion.div>
    </section>
  );
}