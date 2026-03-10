import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const dishes = [
  {
    name: "General Tao Chicken",
    description: "Crispy chicken in our signature sweet & spicy sauce",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69b0450dfa82065c1ea5b6ec/894037f24_generated_cd65757c.png",
    tag: "Most Popular",
  },
  {
    name: "Beef & Broccoli",
    description: "Tender beef stir-fried with fresh broccoli",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69b0450dfa82065c1ea5b6ec/dffc4db9c_generated_8a6c9a42.png",
    tag: "Customer Favorite",
  },
  {
    name: "Shrimp Lo Mein",
    description: "Plump shrimp tossed with egg noodles & vegetables",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69b0450dfa82065c1ea5b6ec/bb6baf1ad_generated_7e36307f.png",
    tag: "Chef's Pick",
  },
  {
    name: "Sweet & Sour Pork",
    description: "Crispy pork with colorful peppers & pineapple",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69b0450dfa82065c1ea5b6ec/37cde390d_generated_4057c531.png",
    tag: "Classic",
  },
];

export default function FeaturedDishes() {
  return (
    <section className="py-24 px-6 bg-[#1A1A1A] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 chinese-pattern opacity-30" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-[#D4A017]" />
            <Star className="w-4 h-4 text-[#D4A017]" />
            <div className="w-8 h-[1px] bg-[#D4A017]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-[#D4A017]">Signature</span> Dishes
          </h2>
          <p className="text-white/60 text-lg max-w-md mx-auto font-sans">
            Crafted with love and served with pride — discover what keeps our guests coming back
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#D4A017]/30 transition-all duration-500">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#B91C1C] text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {dish.tag}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-white mb-1">{dish.name}</h3>
                  <p className="text-white/50 text-sm font-sans">{dish.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}