import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, UtensilsCrossed } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69b0450dfa82065c1ea5b6ec/6e7b95a15_generated_fb83bd17.png"
          alt="Huang's Restaurant interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-8 left-8 w-24 h-24 border-l-2 border-t-2 border-[#D4A017]/40 hidden lg:block" />
      <div className="absolute bottom-8 right-8 w-24 h-24 border-r-2 border-b-2 border-[#D4A017]/40 hidden lg:block" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          {/* Gold Accent Line */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-[2px] bg-[#D4A017]" />
            <span className="text-[#D4A017] text-sm tracking-[0.3em] uppercase font-medium">
              Est. in Glace Bay
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4 leading-[0.9]">
            Huang's
            <span className="block text-[#D4A017]">Restaurant</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/80 font-light mb-3 font-sans">
            Authentic Chinese Cuisine in Glace Bay
          </p>

          <p className="text-base text-white/60 mb-10 max-w-lg font-sans leading-relaxed">
            Savor the taste of tradition with our handcrafted dishes, made fresh daily
            using the finest ingredients and time-honored family recipes.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link to={createPageUrl("Menu")}>
              <Button className="bg-[#B91C1C] hover:bg-[#991B1B] text-white px-8 py-6 text-base rounded-full gap-2 shadow-lg shadow-red-900/30">
                <UtensilsCrossed className="w-5 h-5" />
                View Menu
              </Button>
            </Link>
            <a href="tel:+19025551234">
              <Button variant="outline" className="border-[#D4A017] text-[#D4A017] hover:bg-[#D4A017] hover:text-black px-8 py-6 text-base rounded-full gap-2 bg-transparent">
                <Phone className="w-5 h-5" />
                Call to Order
              </Button>
            </a>
            <a href="https://maps.google.com/?q=Glace+Bay+Nova+Scotia" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-base rounded-full gap-2 bg-transparent">
                <MapPin className="w-5 h-5" />
                Get Directions
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}